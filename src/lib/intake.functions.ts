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
      await services.insertIntake(data.table, data.row);
      return { ok: true };
    } catch {
      throw new Error("Registration could not be saved");
    } finally {
      await services.close();
    }
  });
