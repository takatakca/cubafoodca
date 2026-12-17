import { assertTrustedEdgeAbuseProof } from "./intake-abuse.server";
import { intakeSchemas, type IntakeTable } from "./intake-schema.server";
import { consentMatchesPurpose, type IntakeConsent } from "./privacy-consent";

type IntakeRequest = {
  table: IntakeTable;
  row: unknown;
  consent: IntakeConsent;
  attempt: string;
};
type IntakeServices = {
  insertIntakeWithConsent: (table: IntakeTable, row: unknown, consent: IntakeConsent, attempt: string) => Promise<void>;
  close: () => Promise<void>;
};
type Dependencies = {
  env: NodeJS.ProcessEnv;
  readHeader: (name: string) => string | undefined;
  createServices: () => IntakeServices | Promise<IntakeServices>;
};

function unavailable(): never {
  throw new Error("Registration temporarily unavailable");
}

// The trusted edge must still strip client-supplied proof headers and enforce its
// own rate/bot policy. This is not a substitute for the approved edge or RLS.
export async function runIntakeRequest(data: IntakeRequest, deps: Dependencies) {
  if (deps.env["INTAKE_SERVER_ENABLED"] !== "true") unavailable();
  if (!Object.prototype.hasOwnProperty.call(intakeSchemas, data.table)) unavailable();
  if (!consentMatchesPurpose(data.table, data.consent)) unavailable();
  try {
    assertTrustedEdgeAbuseProof(deps.readHeader, deps.env);
  } catch {
    unavailable();
  }

  // Reject malformed fields before creating any database service. The storage
  // layer retains its independent validation and transactional consent checks.
  const row = intakeSchemas[data.table].safeParse(data.row);
  if (!row.success) throw new Error("Registration could not be saved");

  let services: IntakeServices | undefined;
  try {
    services = await deps.createServices();
    await services.insertIntakeWithConsent(data.table, row.data, data.consent, data.attempt);
    return { ok: true as const };
  } catch {
    throw new Error("Registration could not be saved");
  } finally {
    if (services) {
      try {
        await services.close();
      } catch {
        // Cleanup must not override a committed registration or the original error.
        console.error("Intake service cleanup failed");
      }
    }
  }
}
