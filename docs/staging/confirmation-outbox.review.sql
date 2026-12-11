-- REVIEW CANDIDATE ONLY. Do not apply without owner/legal approval.
-- Dedicated schema, no automatic migration or public API exposure.
BEGIN;
CREATE SCHEMA cubafood_private;
REVOKE ALL ON SCHEMA cubafood_private FROM PUBLIC;
CREATE TABLE cubafood_private.confirmation_outbox (
  event_id uuid PRIMARY KEY,
  intake_table text NOT NULL CHECK (intake_table IN ('participants','partner_inquiries','farmer_registrations','volunteer_interest','newsletter_subscribers')),
  registration_key text NOT NULL,
  recipient text,
  -- 'leased' is recoverable only before dispatch. 'uncertain' requires
  -- manual reconciliation by event_id and never stores the address.
  state text NOT NULL DEFAULT 'pending' CHECK (state IN ('pending','leased','uncertain','accepted','dead')),
  attempts integer NOT NULL DEFAULT 0 CHECK (attempts BETWEEN 0 AND 5),
  available_at timestamptz NOT NULL DEFAULT now(),
  lease_token uuid,
  lease_until timestamptz,
  accepted_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (intake_table, registration_key),
  CHECK (state = 'pending' OR attempts > 0),
  CHECK ((state = 'leased') = (lease_token IS NOT NULL AND lease_until IS NOT NULL)),
  CHECK ((lease_token IS NULL) = (lease_until IS NULL)),
  CHECK ((state = 'accepted') = (accepted_at IS NOT NULL)),
  CHECK ((state IN ('pending','leased')) = (recipient IS NOT NULL))
);
REVOKE ALL ON TABLE cubafood_private.confirmation_outbox FROM PUBLIC;
CREATE INDEX confirmation_outbox_ready ON cubafood_private.confirmation_outbox (available_at, event_id) WHERE state = 'pending';
CREATE INDEX confirmation_outbox_expired ON cubafood_private.confirmation_outbox (lease_until) WHERE state = 'leased';
-- Explicit app/worker grants, registration key mapping and retention policy
-- must be reviewed against actual staging roles/schema before use.
COMMIT;
