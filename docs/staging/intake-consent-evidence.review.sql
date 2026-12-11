-- REVIEW ONLY — DO NOT APPLY TO PRODUCTION.
-- No retention period, legal notice version or role grants are invented here.
-- Owner/legal approval and actual staging schema reconciliation remain required.

CREATE SCHEMA IF NOT EXISTS cubafood_private;

CREATE TABLE IF NOT EXISTS cubafood_private.intake_consent_events (
  event_id uuid PRIMARY KEY,
  intake_table text NOT NULL CHECK (
    intake_table IN (
      'participants',
      'partner_inquiries',
      'farmer_registrations',
      'volunteer_interest',
      'newsletter_subscribers'
    )
  ),
  registration_key text NOT NULL,
  purpose text NOT NULL CHECK (purpose IN ('request_contact', 'project_updates')),
  granted boolean NOT NULL,
  language text NOT NULL CHECK (language IN ('fr', 'en', 'es')),
  captured_at timestamptz NOT NULL,
  source_page text,
  UNIQUE (intake_table, registration_key, purpose)
);

REVOKE ALL ON cubafood_private.intake_consent_events FROM PUBLIC;
-- Deliberately no GRANT here: the real application role and least-privilege
-- policy must be reconciled in authorized staging before activation.
