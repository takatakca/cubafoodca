import { z } from "zod";

const short = z.string().trim().min(1).max(250);
const optional = short.optional();
const long = z.string().trim().max(4000).optional();
const email = z.string().trim().email().max(254);
const contact = { email: email.optional(), phone: optional, whatsapp: optional };
const location = { country: optional, province: optional, city: optional };
const categories = z.array(short).max(30).optional();

export const intakeSchemas = {
  participants: z.object({
    first_name: short, last_name: optional, ...location, ...contact,
    municipality: optional, preferred_language: optional, participant_type: optional,
    profession: optional, skills: long, agricultural_experience: long,
    machinery_experience: long, driver_license: optional, organization: optional,
    availability: optional, equipment_offered: long, support_requested: long,
    contribution_types: categories, message: long, source_page: short,
  }).strict(),
  partner_inquiries: z.object({
    company: short, contact_name: short, ...location, ...contact,
    website: optional, industry: optional, contribution_types: categories,
    equipment_description: long, expertise_description: long, message: long,
    source_page: short,
  }).strict(),
  farmer_registrations: z.object({
    name: short, ...contact, province: optional, municipality: optional,
    farm_type: optional, cooperative_name: optional, crops: long,
    current_needs: long, equipment: long, irrigation: long, transport: long,
    storage: long, collaboration_interest: long, message: long,
  }).strict(),
  volunteer_interest: z.object({
    first_name: short, last_name: optional, country: optional, location: optional,
    ...contact, languages: optional, professional_background: long, skills: long,
    volunteer_categories: categories, availability: optional, message: long,
  }).strict(),
  newsletter_subscribers: z.object({
    name: optional, email, country: optional, preferred_language: optional,
    source_page: short,
  }).strict(),
};

export type IntakeTable = keyof typeof intakeSchemas;
