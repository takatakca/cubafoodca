import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const envelope = z.object({
  table: z.enum(["participants", "partner_inquiries", "farmer_registrations", "volunteer_interest", "newsletter_subscribers"]),
  row: z.record(z.unknown()),
}).strict();

export const submitIntake = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => envelope.parse(input))
  .handler(async ({ data }) => {
    // Keep the new endpoint closed until consent, abuse protection and migration are approved.
    if (process.env["INTAKE_SERVER_ENABLED"] !== "true") {
      throw new Error("Registration temporarily unavailable");
    }
    const { createServerServices } = await import("./services.server");
    const services = createServerServices();
    try {
      const saved = await services.insertIntake(data.table, data.row);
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
