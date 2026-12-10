import { randomUUID } from "node:crypto";
import { processConfirmation } from "./confirmation-worker.server";
import nodemailer from "nodemailer";
import { Pool } from "pg";
import { readServiceConfig } from "./service-config.server";
import { intakeSchemas, type IntakeTable } from "./intake-schema.server";
import type { IntakeConsent } from "./privacy-consent";

export function createServerServices(env: NodeJS.ProcessEnv = process.env) {
  const config = readServiceConfig(env);
  const { from, ...options } = config.smtp;
  const smtp = nodemailer.createTransport({
    ...options,
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
  });
  const pool = new Pool({
    connectionString: config.databaseUrl,
    connectionTimeoutMillis: 10000,
    max: 2,
    statement_timeout: 10000,
  });
  return {
    async verifySmtp() {
      await smtp.verify();
    },
    async sendText(to: string, subject: string, text: string) {
      const result = await smtp.sendMail({ from, to, subject, text });
      if (!result.accepted.length || result.rejected.length) {
        throw new Error("SMTP recipient not accepted");
      }
      return { messageId: result.messageId };
    },
    async insertIntake(table: IntakeTable, input: unknown) {
      if (!Object.prototype.hasOwnProperty.call(intakeSchemas, table)) {
        throw new Error("Unknown intake type");
      }
      const row = intakeSchemas[table].parse(input);
      const entries = Object.entries(row).filter(([, value]) => value !== undefined);
      const columns = entries.map(([key]) => '"' + key + '"').join(", ");
      const placeholders = entries.map((_, index) => "$" + (index + 1)).join(", ");
      const values = entries.map(([, value]) => value);
      const duplicate = table === "newsletter_subscribers" ? " ON CONFLICT DO NOTHING" : "";
      const result = await pool.query(
        'INSERT INTO public."' + table + '" (' + columns + ") VALUES (" + placeholders + ")" + duplicate,
        values,
      );
      return { inserted: result.rowCount === 1, email: row.email };
    },
    // Candidate path: registration and consent evidence commit atomically.
    // It stays unreachable while INTAKE_SERVER_ENABLED is off and fails if the
    // review-only consent table has not been approved/applied in staging.
    async insertIntakeWithConsent(table: IntakeTable, input: unknown, consent: IntakeConsent) {
      if (!Object.prototype.hasOwnProperty.call(intakeSchemas, table)) {
        throw new Error("Unknown intake type");
      }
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
        }
        await client.query("COMMIT");
        return { inserted: result.rowCount === 1, email: row.email };
      } catch (error) {
        try { await client.query("ROLLBACK"); } catch { console.error("Intake consent rollback failed"); }
        throw error;
      } finally {
        client.release();
      }
    },
    // Explicit staging candidate; never called by the public intake handler yet.
    async insertIntakeWithConfirmation(table: IntakeTable, input: unknown) {
      if (!Object.prototype.hasOwnProperty.call(intakeSchemas, table)) {
        throw new Error("Unknown intake type");
      }
      const row = intakeSchemas[table].parse(input);
      const entries = Object.entries(row).filter(([, value]) => value !== undefined);
      const columns = entries.map(([key]) => '"' + key + '"').join(", ");
      const placeholders = entries.map((_, index) => "$" + (index + 1)).join(", ");
      const duplicate = table === "newsletter_subscribers" ? " ON CONFLICT DO NOTHING" : "";
      const client = await pool.connect();
      try {
        await client.query("BEGIN");
        // Candidate assumes an id column; reconcile all five actual tables before use.
        const result = await client.query<{ registration_key: string }>(
          'INSERT INTO public."' + table + '" (' + columns + ") VALUES (" + placeholders + ")" + duplicate + " RETURNING id::text AS registration_key",
          entries.map(([, value]) => value),
        );
        const key = result.rows[0]?.registration_key;
        if (result.rowCount === 1 && !key) throw new Error("Missing registration key");
        if (key && row.email) {
          await client.query(
            "INSERT INTO cubafood_private.confirmation_outbox (event_id, intake_table, registration_key, recipient) VALUES ($1,$2,$3,$4)",
            [randomUUID(), table, key, row.email],
          );
        }
        await client.query("COMMIT");
        return { inserted: result.rowCount === 1, confirmationQueued: Boolean(key && row.email) };
      } catch (error) {
        try { await client.query("ROLLBACK"); } catch { console.error("Intake rollback failed"); }
        throw error;
      } finally {
        client.release();
      }
    },
    async processQueuedConfirmation() {
      return processConfirmation(pool, async (recipient, eventId) => {
        const result = await smtp.sendMail({
          from, to: recipient,
          subject: "Cuba Food — Confirmation / Confirmación",
          text: "Votre inscription a été reçue. / Your registration was received. / Recibimos su inscripción.",
          messageId: "<" + eventId + "@cubafood.ca>",
        });
        if (!result.accepted.length || result.rejected.length) {
          throw new Error("SMTP recipient not accepted");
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
