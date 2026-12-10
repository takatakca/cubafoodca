import { randomUUID } from "node:crypto";
import { processConfirmation, smtpFailure } from "./confirmation-worker.server";
import nodemailer from "nodemailer";
import { Pool } from "pg";
import { readServiceConfig, readIntakeDatabaseUrl } from "./service-config.server";
import { intakeSchemas, type IntakeTable } from "./intake-schema.server";
import { consentMatchesPurpose, type IntakeConsent } from "./privacy-consent";

function databasePool(connectionString: string) {
  return new Pool({
    connectionString,
    connectionTimeoutMillis: 10000,
    max: 2,
    statement_timeout: 10000,
  });
}

// Keep registration, the two purpose decisions and any receipt in one transaction.
// Never disclose whether a newsletter address was already registered.
export async function storeIntake(pool: Pool, table: IntakeTable, input: unknown, consent: IntakeConsent) {
  if (!Object.prototype.hasOwnProperty.call(intakeSchemas, table)) {
    throw new Error("Unknown intake type");
  }
  if (!consentMatchesPurpose(table, consent)) throw new Error("Incorrect consent purpose");
  const row = intakeSchemas[table].parse(input);
  const entries = Object.entries(row).filter(([, value]) => value !== undefined);
  const columns = entries.map(([key]) => '"' + key + '"').join(", ");
  const placeholders = entries.map((_, index) => "$" + (index + 1)).join(", ");
  const duplicate = table === "newsletter_subscribers" ? " ON CONFLICT DO NOTHING" : "";
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const result = await client.query<{ registration_key: string }>(
      'INSERT INTO public."' + table + '" (' + columns + ") VALUES (" + placeholders + ")" + duplicate + " RETURNING id::text AS registration_key",
      entries.map(([, value]) => value),
    );
    const key = result.rows[0]?.registration_key;
    if (result.rowCount === 1 && !key) throw new Error("Missing registration key");
    if (key) {
      const sourcePage = typeof (row as Record<string, unknown>)["source_page"] === "string"
        ? String((row as Record<string, unknown>)["source_page"])
        : null;
      const capturedAt = new Date().toISOString();
      const purposes = [
        ["request_contact", consent.requestContact],
        ["project_updates", consent.projectUpdates],
      ] as const;
      for (const [purpose, granted] of purposes) {
        await client.query(
          "INSERT INTO cubafood_private.intake_consent_events (event_id, intake_table, registration_key, purpose, granted, language, captured_at, source_page) VALUES ($1,$2,$3,$4,$5,$6,$7,$8)",
          [randomUUID(), table, key, purpose, granted, consent.language, capturedAt, sourcePage],
        );
      }
      if (row.email) {
        await client.query(
          "INSERT INTO cubafood_private.confirmation_outbox (event_id, intake_table, registration_key, recipient) VALUES ($1,$2,$3,$4)",
          [randomUUID(), table, key, row.email],
        );
      }
    }
    await client.query("COMMIT");
  } catch (error) {
    try { await client.query("ROLLBACK"); } catch { console.error("Intake consent rollback failed"); }
    throw error;
  } finally {
    client.release();
  }
}

export function createIntakeServices(env: NodeJS.ProcessEnv = process.env) {
  const pool = databasePool(readIntakeDatabaseUrl(env));
  return {
    insertIntakeWithConsent: (table: IntakeTable, input: unknown, consent: IntakeConsent) =>
      storeIntake(pool, table, input, consent),
    close: () => pool.end(),
  };
}

// Worker process only. Its DATABASE_URL must use the separate queue role.
export function createServerServices(env: NodeJS.ProcessEnv = process.env) {
  const config = readServiceConfig(env);
  const { from, ...options } = config.smtp;
  const smtp = nodemailer.createTransport({
    ...options,
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
  });
  const pool = databasePool(config.databaseUrl);
  return {
    async verifySmtp() {
      await smtp.verify();
    },
    async processQueuedConfirmation() {
      return processConfirmation(pool, async (recipient, eventId) => {
        try {
          const result = await smtp.sendMail({
            from, to: recipient,
            subject: "Cuba Food — Confirmation / Confirmación",
            text: "Votre inscription a été reçue. / Your registration was received. / Recibimos su inscripción.",
            messageId: "<" + eventId + "@cubafood.ca>",
          });
          if (result.accepted.length === 1 && result.rejected.length === 0) return "accepted";
          if (result.accepted.length === 0 && result.rejected.length === 1) return "refused";
          return "uncertain";
        } catch (error) {
          return smtpFailure(error);
        }
      });
    },
    async verifyPostgres() {
      const result = await pool.query(
        "SELECT 1 AS ok, ssl FROM pg_stat_ssl WHERE pid = pg_backend_pid()",
      );
      if (result.rows[0]?.ok !== 1 || result.rows[0]?.ssl !== true) {
        throw new Error("PostgreSQL TLS probe failed");
      }
    },
    async close() {
      smtp.close();
      await pool.end();
    },
  };
}
