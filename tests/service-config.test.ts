import { test, expect } from "bun:test";
import { readIntakeDatabaseUrl, readServiceConfig } from "../src/lib/service-config.server";

const env = {
  SMTP_HOST: "smtp.example.test",
  SMTP_PORT: "587",
  SMTP_USER: "test",
  SMTP_PASSWORD: "fixture-only",
  SMTP_FROM: "test@example.test",
  DATABASE_URL: "postgresql://test:test@localhost/test?sslmode=verify-full",
};

test("requires STARTTLS and validates certificates on port 587", () => {
  const { smtp } = readServiceConfig(env);
  expect(smtp.requireTLS).toBe(true);
  expect(smtp.secure).toBe(false);
  expect(smtp.tls.rejectUnauthorized).toBe(true);
});

test("uses implicit TLS on port 465", () => {
  expect(readServiceConfig({ ...env, SMTP_PORT: "465" }).smtp.secure).toBe(true);
});

test("rejects plaintext SMTP, missing auth and insecure database URLs", () => {
  for (const invalid of [
    { SMTP_PORT: "25" },
    { SMTP_PASSWORD: "" },
    { DATABASE_URL: "postgresql://localhost/test?sslmode=disable" },
    { DATABASE_URL: "https://localhost/test?sslmode=verify-full" },
  ]) {
    expect(() => readServiceConfig({ ...env, ...invalid })).toThrow(
      "Invalid server service configuration",
    );
  }
});

test("web intake requires a TLS database but no SMTP credentials", () => {
  expect(readIntakeDatabaseUrl({ DATABASE_URL: env.DATABASE_URL })).toBe(env.DATABASE_URL);
  expect(() => readIntakeDatabaseUrl({})).toThrow();
  expect(() => readIntakeDatabaseUrl({ DATABASE_URL: "postgresql://localhost/test?sslmode=disable" })).toThrow();
});
