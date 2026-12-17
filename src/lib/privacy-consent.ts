import type { Lang, T } from "@/i18n";

export type IntakeConsent = {
  requestContact: boolean;
  projectUpdates: boolean;
  language: Lang;
};

export type ConsentMode = "request" | "newsletter";

// Purpose labels only. They describe product behavior and do not claim legal review.
export const CONSENT_COPY: Record<ConsentMode, T> = {
  request: {
    fr: "Utiliser les renseignements de ce formulaire pour traiter cette demande et communiquer à son sujet.",
    en: "Use the information in this form to process this request and communicate about it.",
    es: "Usar la información de este formulario para tramitar esta solicitud y comunicarnos al respecto.",
  },
  newsletter: {
    fr: "M’inscrire aux mises à jour du projet envoyées par courriel.",
    en: "Subscribe me to project updates sent by email.",
    es: "Suscribirme a las actualizaciones del proyecto enviadas por correo electrónico.",
  },
};

export const CONSENT_HEADING: T = {
  fr: "Choix distinct par finalité",
  en: "Separate choice by purpose",
  es: "Elección separada por finalidad",
};

export const CONSENT_REQUIRED: T = {
  fr: "Ce choix est requis pour cette action.",
  en: "This choice is required for this action.",
  es: "Esta elección es obligatoria para esta acción.",
};

export function consentForMode(mode: ConsentMode, language: Lang, granted: boolean): IntakeConsent {
  return {
    requestContact: mode === "request" ? granted : false,
    projectUpdates: mode === "newsletter" ? granted : false,
    language,
  };
}

export function consentMatchesPurpose(
  table: "participants" | "partner_inquiries" | "farmer_registrations" | "volunteer_interest" | "newsletter_subscribers",
  consent: IntakeConsent,
): boolean {
  if (table === "newsletter_subscribers") {
    return consent.projectUpdates === true && consent.requestContact === false;
  }
  return consent.requestContact === true && consent.projectUpdates === false;
}
