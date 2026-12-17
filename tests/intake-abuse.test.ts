import { describe, expect, test } from "bun:test";
import {
  assertTrustedEdgeAbuseProof,
  readIntakeAbuseConfig,
} from "../src/lib/intake-abuse.server";

const env = {
  INTAKE_ABUSE_PROOF_HEADER: "x-cubafood-abuse-proof",
  INTAKE_ABUSE_PROOF_VALUE: "fixture-proof",
};

describe("trusted edge abuse proof", () => {
  test("has no implicit defaults", () => {
    expect(() => readIntakeAbuseConfig({})).toThrow("Intake abuse protection is not configured");
    expect(() => readIntakeAbuseConfig({ INTAKE_ABUSE_PROOF_HEADER: "x-proof" })).toThrow();
  });

  test("rejects missing or incorrect proof", () => {
    expect(() => assertTrustedEdgeAbuseProof(() => undefined, env)).toThrow("Registration temporarily unavailable");
    expect(() => assertTrustedEdgeAbuseProof(() => "wrong", env)).toThrow("Registration temporarily unavailable");
  });

  test("accepts only the configured opaque proof", () => {
    expect(() => assertTrustedEdgeAbuseProof((name) => (
      name === env.INTAKE_ABUSE_PROOF_HEADER ? env.INTAKE_ABUSE_PROOF_VALUE : undefined
    ), env)).not.toThrow();
  });
});


import { runIntakeRequest } from "../src/lib/intake-request.server";
import type { IntakeTable } from "../src/lib/intake-schema.server";

const activeEnv = { ...env, INTAKE_SERVER_ENABLED: "true" };
const requestConsent = { requestContact: true, projectUpdates: false, language: "fr" } as const;
const newsletterConsent = { requestContact: false, projectUpdates: true, language: "es" } as const;
const attempt = "00000000-0000-4000-8000-000000000001";
const request = { table: "participants" as const, row: { first_name: " Fixture ", source_page: "/cuba" }, consent: requestConsent, attempt };

function fakeServices(options: { factoryFails?: boolean; insertFails?: boolean; closeFails?: boolean } = {}) {
  const calls = { factory: 0, insert: 0, close: 0, args: [] as unknown[] };
  const createServices = async () => {
    calls.factory++;
    if (options.factoryFails) throw new Error("fixture factory failure");
    return {
      async insertIntakeWithConsent(...args: unknown[]) {
        calls.insert++;
        calls.args = args;
        if (options.insertFails) throw new Error("fixture write failure");
      },
      async close() {
        calls.close++;
        if (options.closeFails) throw new Error("fixture cleanup failure");
      },
    };
  };
  return { calls, createServices };
}

describe("end-to-end server intake request gate with fake services", () => {
  test("missing, false or nonexact activation rejects without creating services", async () => {
    for (const value of [undefined, "false", "TRUE", "1", " true"]) {
      const fake = fakeServices();
      await expect(runIntakeRequest(request, {
        env: { ...env, INTAKE_SERVER_ENABLED: value },
        readHeader: () => env.INTAKE_ABUSE_PROOF_VALUE,
        createServices: fake.createServices,
      })).rejects.toThrow("Registration temporarily unavailable");
      expect(fake.calls.factory).toBe(0);
    }
  });

  test("wrong, absent, or unconfigured edge proof never creates services", async () => {
    for (const [gateEnv, proof] of [
      [activeEnv, undefined], [activeEnv, "wrong"], [{ INTAKE_SERVER_ENABLED: "true" }, "fixture-proof"],
    ] as const) {
      const fake = fakeServices();
      await expect(runIntakeRequest(request, {
        env: gateEnv, readHeader: () => proof, createServices: fake.createServices,
      })).rejects.toThrow("Registration temporarily unavailable");
      expect(fake.calls.factory).toBe(0);
    }
  });

  test("purpose mismatch and unrecognized intake type reject before creating services", async () => {
    for (const data of [
      { ...request, consent: newsletterConsent },
      { ...request, consent: { ...requestConsent, projectUpdates: true } },
      { ...request, table: "not_an_intake" as IntakeTable },
    ]) {
      const fake = fakeServices();
      await expect(runIntakeRequest(data, {
        env: activeEnv, readHeader: () => env.INTAKE_ABUSE_PROOF_VALUE, createServices: fake.createServices,
      })).rejects.toThrow("Registration temporarily unavailable");
      expect(fake.calls.factory).toBe(0);
    }
  });

  test("malformed, overlong or extra fields reject before creating services", async () => {
    for (const row of [{ first_name: "a".repeat(251), source_page: "/cuba" }, { ...request.row, admin: true }, { first_name: "Fixture" }]) {
      const fake = fakeServices();
      await expect(runIntakeRequest({ ...request, row }, {
        env: activeEnv, readHeader: () => env.INTAKE_ABUSE_PROOF_VALUE, createServices: fake.createServices,
      })).rejects.toThrow("Registration could not be saved");
      expect(fake.calls.factory).toBe(0);
    }
  });

  test("each of five intake types creates, writes and closes exactly once after validation", async () => {
    const cases = [
      request,
      { table: "partner_inquiries", row: { company: "Fixture", contact_name: "Fixture", source_page: "/partners" }, consent: requestConsent, attempt },
      { table: "farmer_registrations", row: { name: "Fixture" }, consent: requestConsent, attempt },
      { table: "volunteer_interest", row: { first_name: "Fixture" }, consent: requestConsent, attempt },
      { table: "newsletter_subscribers", row: { email: "fixture@example.invalid", source_page: "/journal" }, consent: newsletterConsent, attempt },
    ] as const;
    for (const data of cases) {
      const fake = fakeServices();
      expect(await runIntakeRequest(data, {
        env: activeEnv,
        readHeader: (name) => name === env.INTAKE_ABUSE_PROOF_HEADER ? env.INTAKE_ABUSE_PROOF_VALUE : undefined,
        createServices: fake.createServices,
      })).toEqual({ ok: true });
      expect([fake.calls.factory, fake.calls.insert, fake.calls.close]).toEqual([1, 1, 1]);
      expect(fake.calls.args[0]).toBe(data.table);
      expect(fake.calls.args[2]).toEqual(data.consent);
      expect(fake.calls.args[3]).toBe(attempt);
      if (data.table === "participants") expect(fake.calls.args[1]).toEqual({ first_name: "Fixture", source_page: "/cuba" });
    }
  });

  test("factory and write failures are generic and cleanup cannot override the result", async () => {
    for (const options of [{ factoryFails: true }, { insertFails: true, closeFails: true }, { closeFails: true }]) {
      const fake = fakeServices(options);
      const result = runIntakeRequest(request, {
        env: activeEnv, readHeader: () => env.INTAKE_ABUSE_PROOF_VALUE, createServices: fake.createServices,
      });
      if (options.factoryFails || options.insertFails) await expect(result).rejects.toThrow("Registration could not be saved");
      else expect(await result).toEqual({ ok: true });
      expect(fake.calls.factory).toBe(1);
      expect(fake.calls.close).toBe(options.factoryFails ? 0 : 1);
    }
  });
});


import { parseIntakeEnvelope } from "../src/lib/intake-envelope.server";

describe("strict HTTP envelope and trusted-edge boundary", () => {
  const validEnvelope = {
    table: "participants" as const,
    row: request.row,
    consent: requestConsent,
    attempt,
  };

  test("client JSON cannot smuggle proof values or header containers", () => {
    expect(parseIntakeEnvelope(validEnvelope)).toEqual(validEnvelope);
    for (const candidate of [
      { ...validEnvelope, proof: env.INTAKE_ABUSE_PROOF_VALUE },
      { ...validEnvelope, edgeProof: env.INTAKE_ABUSE_PROOF_VALUE },
      { ...validEnvelope, headers: { "x-cubafood-abuse-proof": env.INTAKE_ABUSE_PROOF_VALUE } },
      { ...validEnvelope, "x-cubafood-abuse-proof": env.INTAKE_ABUSE_PROOF_VALUE },
    ]) {
      expect(() => parseIntakeEnvelope(candidate)).toThrow();
    }
  });

  test("direct-origin request with body proof but no trusted edge header fails before services", async () => {
    const fake = fakeServices();
    const bodySpoof = { ...request, proof: env.INTAKE_ABUSE_PROOF_VALUE };
    await expect(runIntakeRequest(bodySpoof, {
      env: activeEnv,
      readHeader: () => undefined,
      createServices: fake.createServices,
    })).rejects.toThrow("Registration temporarily unavailable");
    expect(fake.calls.factory).toBe(0);
  });

  test("a value on an alternate client header name is not accepted", async () => {
    const fake = fakeServices();
    const names: string[] = [];
    await expect(runIntakeRequest(request, {
      env: activeEnv,
      readHeader: (name) => {
        names.push(name);
        return name === "x-client-provided-proof" ? env.INTAKE_ABUSE_PROOF_VALUE : undefined;
      },
      createServices: fake.createServices,
    })).rejects.toThrow("Registration temporarily unavailable");
    expect(names).toEqual([env.INTAKE_ABUSE_PROOF_HEADER]);
    expect(fake.calls.factory).toBe(0);
  });
});
