import { timingSafeEqual } from "node:crypto";
import { z } from "zod";

const abuseConfigSchema = z.object({
  INTAKE_ABUSE_PROOF_HEADER: z.string().trim().min(1),
  INTAKE_ABUSE_PROOF_VALUE: z.string().min(1),
});

export function readIntakeAbuseConfig(env: NodeJS.ProcessEnv = process.env) {
  const parsed = abuseConfigSchema.safeParse(env);
  if (!parsed.success) {
    throw new Error("Intake abuse protection is not configured");
  }
  return {
    header: parsed.data.INTAKE_ABUSE_PROOF_HEADER,
    value: parsed.data.INTAKE_ABUSE_PROOF_VALUE,
  };
}

function sameOpaqueValue(actual: string, expected: string) {
  const a = Buffer.from(actual);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

/**
 * The trusted edge is responsible for bot/rate policy. The application accepts
 * intake only after the edge adds the configured proof. There is intentionally
 * no default header, proof value, rate, threshold or bypass.
 */
export function assertTrustedEdgeAbuseProof(
  readHeader: (name: string) => string | undefined,
  env: NodeJS.ProcessEnv = process.env,
) {
  const config = readIntakeAbuseConfig(env);
  const proof = readHeader(config.header);
  if (!proof || !sameOpaqueValue(proof, config.value)) {
    throw new Error("Registration temporarily unavailable");
  }
}
