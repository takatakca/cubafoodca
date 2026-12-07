import nodemailer from "nodemailer";
import { Pool } from "pg";
import { readServiceConfig } from "./service-config.server";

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
    async verifyPostgres() {
      const result = await pool.query("SELECT 1 AS ok");
      if (result.rows[0]?.ok !== 1) throw new Error("PostgreSQL probe failed");
    },
    async close() {
      smtp.close();
      await pool.end();
    },
  };
}
