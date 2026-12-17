import type { ParticipantRecord } from "@/content/types";
import type { ParticipantSubmission } from "./submissions";

/** Free-text skills and selected contribution roles have independent meanings. */
export function participantSubmission(
  data: Partial<ParticipantRecord>,
  selections: string[],
  country: string,
  lang: string,
  participantTypeFallback: string,
  sourcePage: string,
): ParticipantSubmission {
  return {
    first_name: data.first_name?.trim() ?? "",
    last_name: data.last_name ?? "",
    country,
    province: data.province,
    municipality: data.municipality,
    city: data.city,
    phone: data.phone,
    whatsapp: data.whatsapp,
    email: data.email,
    preferred_language: lang,
    participant_type: selections[0] ?? data.participant_type ?? participantTypeFallback,
    profession: data.profession,
    skills: data.skills?.trim() || undefined,
    agricultural_experience: data.experience,
    organization: data.organization,
    availability: data.availability,
    equipment_offered: data.equipment_offered,
    support_requested: data.support_requested,
    contribution_types: selections,
    message: data.message,
    source_page: sourcePage,
  };
}
