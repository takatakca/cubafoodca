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

test("both database clients reject ambiguous TLS settings without echoing credentials", () => {
  for (const query of [
    "sslmode=verify-full&sslmode=disable",
    "sslmode=disable&sslmode=verify-full",
    "sslmode=verify-full&%73slmode=no-verify",
    "sslmode=verify-full&sslmode=verify-full",
    "sslmode=verify-full&ssl=0",
    "sslmode=verify-full&application_name=invalid%",
    "sslmode=verify-full&application_name=raw space",
  ]) {
    const DATABASE_URL = "postgresql://fixture:private@localhost/test?" + query;
    for (const read of [readIntakeDatabaseUrl, readServiceConfig]) {
      expect(() => read({ ...env, DATABASE_URL })).toThrow(/^Invalid server service configuration$/);
    }
  }
  for (const read of [readIntakeDatabaseUrl, readServiceConfig]) {
    expect(() => read({ ...env, DATABASE_URL: "invalid-fixture" })).toThrow(/^Invalid server service configuration$/);
    expect(() => read({ ...env, DATABASE_URL: env.DATABASE_URL + "&application_name=closed%20test" })).not.toThrow();
  }
});
