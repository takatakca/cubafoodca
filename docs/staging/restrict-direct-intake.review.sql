-- REVIEW ONLY. Separate cutover step after intake and rollback have been
-- approved and tested. This would disable legacy direct form writes.
-- Do not include in automatic migrations. Never use on a live site with old clients.
BEGIN;
REVOKE INSERT ON TABLE
  public.participants, public.partner_inquiries, public.farmer_registrations,
  public.volunteer_interest, public.newsletter_subscribers
  FROM anon, authenticated;
-- A leftover inherited, column or PUBLIC grant can bypass the server even
-- after a table-level revoke. Abort the whole change if that is the case.
DO $check$
DECLARE
  target regclass;
  client_role text;
BEGIN
  FOREACH target IN ARRAY ARRAY[
    'public.participants'::regclass, 'public.partner_inquiries'::regclass,
    'public.farmer_registrations'::regclass, 'public.volunteer_interest'::regclass,
    'public.newsletter_subscribers'::regclass
  ] LOOP
    FOREACH client_role IN ARRAY ARRAY['anon', 'authenticated'] LOOP
      IF has_any_column_privilege(client_role, target, 'INSERT')
          OR has_any_column_privilege(client_role, target, 'SELECT')
          OR has_any_column_privilege(client_role, target, 'UPDATE')
          OR has_table_privilege(client_role, target, 'DELETE') THEN
        RAISE EXCEPTION 'Review client privileges for % on %', client_role, target;
      END IF;
    END LOOP;
    IF NOT has_table_privilege('cubafood_app', target, 'INSERT')
        OR NOT has_column_privilege('cubafood_app', target, 'id', 'SELECT') THEN
      RAISE EXCEPTION 'Review application privileges on %', target;
    END IF;
  END LOOP;
END $check$;
COMMIT;
