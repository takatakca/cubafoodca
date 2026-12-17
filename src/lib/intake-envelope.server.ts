import { z } from "zod";

// The HTTP body is deliberately not a source of trusted-edge credentials.
// Proof is read only from the server request header after the edge boundary.
const intakeEnvelope = z.object({
  table: z.enum(["participants", "partner_inquiries", "farmer_registrations", "volunteer_interest", "newsletter_subscribers"]),
  row: z.record(z.unknown()),
  attempt: z.string().uuid(),
  consent: z.object({
    requestContact: z.boolean(),
    projectUpdates: z.boolean(),
    language: z.enum(["fr", "en", "es"]),
  }).strict(),
}).strict();

export type IntakeEnvelope = z.infer<typeof intakeEnvelope>;

export function parseIntakeEnvelope(input: unknown): IntakeEnvelope {
  return intakeEnvelope.parse(input);
}
