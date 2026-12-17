import { describe, expect, test } from "bun:test";
import {
  CONSENT_COPY,
  CONSENT_HEADING,
  CONSENT_REQUIRED,
  consentForMode,
  consentMatchesPurpose,
} from "../src/lib/privacy-consent";

describe("purpose-separated consent", () => {
  test("request intake cannot imply project-update consent", () => {
    const consent = consentForMode("request", "fr", true);
    expect(consent).toEqual({
      requestContact: true,
      projectUpdates: false,
      language: "fr",
    });
    expect(consentMatchesPurpose("participants", consent)).toBe(true);
    expect(consentMatchesPurpose("newsletter_subscribers", consent)).toBe(false);
  });

  test("newsletter consent cannot imply request-contact consent", () => {
    const consent = consentForMode("newsletter", "en", true);
    expect(consent).toEqual({
      requestContact: false,
      projectUpdates: true,
      language: "en",
    });
    expect(consentMatchesPurpose("newsletter_subscribers", consent)).toBe(true);
    expect(consentMatchesPurpose("partner_inquiries", consent)).toBe(false);
  });

  test("denied or mixed purposes fail closed", () => {
    expect(consentMatchesPurpose("participants", consentForMode("request", "es", false))).toBe(false);
    expect(consentMatchesPurpose("newsletter_subscribers", consentForMode("newsletter", "es", false))).toBe(false);
    expect(consentMatchesPurpose("participants", {
      requestContact: true,
      projectUpdates: true,
      language: "fr",
    })).toBe(false);
  });

  test("all consent UI copy exists in FR EN ES", () => {
    for (const block of [CONSENT_HEADING, CONSENT_REQUIRED, ...Object.values(CONSENT_COPY)]) {
      for (const lang of ["fr", "en", "es"] as const) {
        expect(block[lang]?.trim().length).toBeGreaterThan(0);
      }
    }
  });
});
