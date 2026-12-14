import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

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
    // Keep the service module lazy; a rejected request cannot create a pool.
    const [{ getRequestHeader }, { runIntakeRequest }] = await Promise.all([
      import("@tanstack/react-start/server"),
      import("./intake-request.server"),
    ]);
    return runIntakeRequest(data, {
      env: process.env,
      readHeader: (name) => getRequestHeader(name),
      createServices: async () => (await import("./services.server")).createIntakeServices(),
    });
  });
