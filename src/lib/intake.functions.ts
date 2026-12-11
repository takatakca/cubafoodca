import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { consentMatchesPurpose } from "./privacy-consent";

const envelope = z.object({
  table: z.enum(["participants", "partner_inquiries", "farmer_registrations", "volunteer_interest", "newsletter_subscribers"]),
  row: z.record(z.unknown()),
  attempt: z.string().uuid(),
  consent: z.object({
    requestContact: z.boolean(),
    projectUpdates: z.boolean(),
    language: z.enum(["fr", "en", "es"]),
  }).strict(),
}).strict();

export const submitIntake = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => envelope.parse(input))
  .handler(async ({ data }) => {
    // Keep the new endpoint closed until consent, abuse protection and migration are approved.
    if (process.env["INTAKE_SERVER_ENABLED"] !== "true") {
      throw new Error("Registration temporarily unavailable");
    }
    if (!consentMatchesPurpose(data.table, data.consent)) {
      throw new Error("Registration temporarily unavailable");
    }

    const [{ getRequestHeader }, { assertTrustedEdgeAbuseProof }, { createIntakeServices }] = await Promise.all([
      import("@tanstack/react-start/server"),
      import("./intake-abuse.server"),
      import("./services.server"),
    ]);
    assertTrustedEdgeAbuseProof((name) => getRequestHeader(name), process.env);

    const services = createIntakeServices();
    try {
      await services.insertIntakeWithConsent(data.table, data.row, data.consent, data.attempt);
      return { ok: true };
    } catch {
      throw new Error("Registration could not be saved");
    } finally {
      try {
        await services.close();
      } catch {
        // Cleanup must not override a committed registration or the original error.
        console.error("Intake service cleanup failed");
      }
    }
  });
