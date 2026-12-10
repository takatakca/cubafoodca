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
