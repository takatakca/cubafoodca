import { createHash, randomUUID } from "node:crypto";
import { confirmationSender, processConfirmation } from "./confirmation-worker.server";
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

// Bind a random per-form nonce to normalized fields and the actual decision.
// UUIDv8 uses 122 bits of SHA-256. Never accept a client-selected primary key.
// No persistent retry cache, raw form log or separate deduplication transaction.
function registrationId(attempt: string, table: IntakeTable, entries: [string, unknown][], consent: IntakeConsent) {
  const fields = [...entries].sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0);
  const digest = createHash("sha256").update(JSON.stringify([
    "cubafood.intake.v1", attempt, table, fields, consent.language, consent.requestContact, consent.projectUpdates,
  ])).digest();
  digest[6] = (digest.readUInt8(6) & 0x0f) | 0x80;
  digest[8] = (digest.readUInt8(8) & 0x3f) | 0x80;
  return digest.subarray(0, 16).toString("hex");
}

// Keep registration, the two purpose decisions and any receipt in one transaction.
// Never disclose whether a newsletter address was already registered.
export async function storeIntake(pool: Pool, table: IntakeTable, input: unknown, consent: IntakeConsent, attempt: string = randomUUID()) {
  if (!Object.prototype.hasOwnProperty.call(intakeSchemas, table)) {
    throw new Error("Unknown intake type");
  }
  if (!consentMatchesPurpose(table, consent)) throw new Error("Incorrect consent purpose");
  const row = intakeSchemas[table].parse(input);
  const entries = Object.entries(row).filter(([, value]) => value !== undefined);
  entries.unshift(["id", registrationId(attempt, table, entries, consent)]);
  const columns = entries.map(([key]) => '"' + key + '"').join(", ");
  const placeholders = entries.map((_, index) => "$" + (index + 1)).join(", ");
  const duplicate = table === "newsletter_subscribers" ? " ON CONFLICT DO NOTHING" : " ON CONFLICT (id) DO NOTHING";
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
    insertIntakeWithConsent: (table: IntakeTable, input: unknown, consent: IntakeConsent, attempt: string) =>
      storeIntake(pool, table, input, consent, attempt),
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
  const send = confirmationSender(from, (mail) => smtp.sendMail(mail));
  return {
    async verifySmtp() {
      await smtp.verify();
    },
    async processQueuedConfirmation() {
      return processConfirmation(pool, send);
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
