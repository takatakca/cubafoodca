import { z } from "zod";

// Server-side configuration contract. No credentials are exposed to the browser.
// Transport and database probes must be wired separately before deployment.
const databaseUrl = z.string().url().refine((value) => {
  const url = new URL(value);
  return (url.protocol === "postgres:" || url.protocol === "postgresql:") &&
    url.searchParams.get("sslmode") === "verify-full";
});

export function readIntakeDatabaseUrl(env: NodeJS.ProcessEnv = process.env) {
  const result = databaseUrl.safeParse(env["DATABASE_URL"]);
  if (!result.success) throw new Error("Invalid server service configuration");
  return result.data;
}

const configSchema = z.object({
  SMTP_HOST: z.string().trim().min(1),
  SMTP_PORT: z.coerce.number().int().refine((port) => port === 465 || port === 587),
  SMTP_USER: z.string().min(1),
  SMTP_PASSWORD: z.string().min(1),
  SMTP_FROM: z.string().email(),
  DATABASE_URL: databaseUrl,
});

export function readServiceConfig(env: NodeJS.ProcessEnv = process.env) {
  const parsed = configSchema.safeParse(env);
  if (!parsed.success) {
    // Do not log Zod input or connection strings.
    throw new Error("Invalid server service configuration");
  }
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD, SMTP_FROM, DATABASE_URL } = parsed.data;
  return {
    smtp: {
      host: SMTP_HOST,
      port: SMTP_PORT,
      secure: SMTP_PORT === 465,
      requireTLS: SMTP_PORT === 587,
      auth: { user: SMTP_USER, pass: SMTP_PASSWORD },
      tls: { rejectUnauthorized: true },
      from: SMTP_FROM,
    },
    databaseUrl: DATABASE_URL,
  };
}
