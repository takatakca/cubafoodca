-- REVIEW CANDIDATE ONLY. Apply to approved staging first, never automatically.
-- Why: the five intake tables have RLS enabled with policies for anon/authenticated only,
-- so a dedicated application role is refused, and INSERT ... RETURNING id also needs
-- a SELECT policy. has_table_privilege() does not show this.
-- Column grant limits reads to "id"; no other registration data is readable.
-- The role is created without LOGIN or password: the operator sets those in Coolify.
-- Prerequisites on plain PostgreSQL: roles anon, authenticated, service_role must exist
-- before the files in supabase/migrations are applied; apply confirmation-outbox.review.sql,
-- then intake-consent-evidence.review.sql, then review the roles below.
BEGIN;
CREATE ROLE cubafood_app NOLOGIN NOSUPERUSER NOBYPASSRLS;
GRANT USAGE ON SCHEMA public, cubafood_private TO cubafood_app;
DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['participants','partner_inquiries','farmer_registrations','volunteer_interest','newsletter_subscribers']
  LOOP
    EXECUTE format('GRANT INSERT, SELECT (id) ON public.%I TO cubafood_app', t);
    EXECUTE format('CREATE POLICY cubafood_app_insert ON public.%I FOR INSERT TO cubafood_app WITH CHECK (true)', t);
    EXECUTE format('CREATE POLICY cubafood_app_return_id ON public.%I FOR SELECT TO cubafood_app USING (true)', t);
  END LOOP;
END $$;
GRANT INSERT ON cubafood_private.intake_consent_events TO cubafood_app;
GRANT INSERT (event_id, intake_table, registration_key, recipient)
  ON cubafood_private.confirmation_outbox TO cubafood_app;

-- Separate process and credentials. No read access to registration or consent rows.
CREATE ROLE cubafood_worker NOLOGIN NOSUPERUSER NOBYPASSRLS;
GRANT USAGE ON SCHEMA cubafood_private TO cubafood_worker;
GRANT SELECT (event_id, recipient, state, attempts, available_at, lease_token, lease_until),
      UPDATE (state, attempts, available_at, recipient, lease_token, lease_until, accepted_at)
  ON cubafood_private.confirmation_outbox TO cubafood_worker;
COMMIT;
