import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { consentMatchesPurpose } from "./privacy-consent";

const envelope = z.object({
  table: z.enum(["participants", "partner_inquiries", "farmer_registrations", "volunteer_interest", "newsletter_subscribers"]),
  row: z.record(z.unknown()),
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

    const [{ getRequestHeader }, { assertTrustedEdgeAbuseProof }, { createServerServices }] = await Promise.all([
      import("@tanstack/react-start/server"),
      import("./intake-abuse.server"),
      import("./services.server"),
    ]);
    assertTrustedEdgeAbuseProof((name) => getRequestHeader(name), process.env);

    const services = createServerServices();
    try {
      const saved = await services.insertIntakeWithConsent(data.table, data.row, data.consent);
      // Never report a failed registration after the database has accepted it.
      // Durable retry and abuse controls are required before enabling intake.
      if (saved.inserted && saved.email) {
        try {
          await services.sendText(
            saved.email,
            "Cuba Food — Confirmation / Confirmación",
            "Votre inscription a été reçue. / Your registration was received. / Recibimos su inscripción.",
          );
        } catch {
          return { ok: true, confirmationSent: false };
        }
      }
      return { ok: true, confirmationSent: Boolean(saved.inserted && saved.email) };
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
