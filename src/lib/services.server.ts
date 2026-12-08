import nodemailer from "nodemailer";
import { Pool } from "pg";
import { readServiceConfig } from "./service-config.server";
import { intakeSchemas, type IntakeTable } from "./intake-schema.server";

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
