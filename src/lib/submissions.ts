import { submitIntake } from "./intake.functions";
import type { IntakeConsent } from "./privacy-consent";

/** Public submissions use the validated server endpoint. */

export type ParticipantSubmission = {
  first_name: string;
  last_name?: string | undefined;
  country?: string | undefined;
  province?: string | undefined;
  municipality?: string | undefined;
  city?: string | undefined;
  phone?: string | undefined;
  whatsapp?: string | undefined;
  email?: string | undefined;
  preferred_language?: string | undefined;
  participant_type?: string | undefined;
  profession?: string | undefined;
  skills?: string | undefined;
  agricultural_experience?: string | undefined;
  machinery_experience?: string | undefined;
  driver_license?: string | undefined;
  organization?: string | undefined;
  availability?: string | undefined;
  equipment_offered?: string | undefined;
  support_requested?: string | undefined;
  contribution_types?: string[] | undefined;
  message?: string | undefined;
  source_page: string;
};

export type PartnerSubmission = {
  company: string;
  contact_name: string;
  country?: string | undefined;
  province?: string | undefined;
  city?: string | undefined;
  website?: string | undefined;
  email?: string | undefined;
  phone?: string | undefined;
  whatsapp?: string | undefined;
  industry?: string | undefined;
  contribution_types?: string[] | undefined;
  equipment_description?: string | undefined;
  expertise_description?: string | undefined;
  message?: string | undefined;
  source_page: string;
};

export type FarmerSubmission = {
  name: string;
  phone?: string | undefined;
  whatsapp?: string | undefined;
  email?: string | undefined;
  province?: string | undefined;
  municipality?: string | undefined;
  farm_type?: string | undefined;
  cooperative_name?: string | undefined;
  crops?: string | undefined;
  current_needs?: string | undefined;
  equipment?: string | undefined;
  irrigation?: string | undefined;
  transport?: string | undefined;
  storage?: string | undefined;
  collaboration_interest?: string | undefined;
  message?: string | undefined;
};

export type VolunteerSubmission = {
  first_name: string;
  last_name?: string | undefined;
  country?: string | undefined;
  location?: string | undefined;
  phone?: string | undefined;
  whatsapp?: string | undefined;
  email?: string | undefined;
  languages?: string | undefined;
  professional_background?: string | undefined;
  skills?: string | undefined;
  volunteer_categories?: string[] | undefined;
  availability?: string | undefined;
  message?: string | undefined;
};

export type NewsletterSubmission = {
  name?: string | undefined;
  email: string;
  country?: string | undefined;
  preferred_language?: string | undefined;
  source_page: string;
};

type Defined<T> = { [K in keyof T]: Exclude<T[K], undefined> };

function clean<T extends Record<string, unknown>>(row: T): Defined<T> {
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(row)) {
    if (v === undefined || v === "") continue;
    out[k] = v;
  }
  return out as Defined<T>;
}

export async function submitParticipant(row: ParticipantSubmission, consent: IntakeConsent, attempt: string) {
  await submitIntake({ data: { table: "participants", row: clean(row), consent, attempt } });
}

export async function submitPartnerInquiry(row: PartnerSubmission, consent: IntakeConsent, attempt: string) {
  await submitIntake({ data: { table: "partner_inquiries", row: clean(row), consent, attempt } });
}

export async function submitFarmerRegistration(row: FarmerSubmission, consent: IntakeConsent, attempt: string) {
  await submitIntake({ data: { table: "farmer_registrations", row: clean(row), consent, attempt } });
}

export async function submitVolunteerInterest(row: VolunteerSubmission, consent: IntakeConsent, attempt: string) {
  await submitIntake({ data: { table: "volunteer_interest", row: clean(row), consent, attempt } });
}

export async function subscribeToNewsletter(row: NewsletterSubmission, consent: IntakeConsent, attempt: string) {
  await submitIntake({ data: { table: "newsletter_subscribers", row: clean(row), consent, attempt } });
}
