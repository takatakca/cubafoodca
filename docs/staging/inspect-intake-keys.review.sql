-- Read-only staging catalog inspection; run only against approved staging.
BEGIN READ ONLY;
SELECT ssl FROM pg_stat_ssl WHERE pid=pg_backend_pid();
WITH expected(name) AS (VALUES ('participants'),('partner_inquiries'),('farmer_registrations'),('volunteer_interest'),('newsletter_subscribers'))
SELECT e.name, c.oid IS NOT NULL AS table_exists,
       format_type(a.atttypid,a.atttypmod) AS id_type,
       a.attnotnull AS id_not_null,
       EXISTS (SELECT 1 FROM pg_index i WHERE i.indrelid=c.oid AND i.indisprimary AND i.indnkeyatts=1 AND i.indkey[0]=a.attnum) AS id_is_single_primary_key,
       CASE WHEN c.oid IS NOT NULL THEN has_table_privilege(current_user,c.oid,'INSERT') END AS can_insert,
       CASE WHEN a.attnum IS NOT NULL THEN has_column_privilege(current_user,c.oid,a.attnum,'SELECT') END AS can_return_id
FROM expected e LEFT JOIN pg_namespace n ON n.nspname='public'
LEFT JOIN pg_class c ON c.relnamespace=n.oid AND c.relname=e.name AND c.relkind IN ('r','p')
LEFT JOIN pg_attribute a ON a.attrelid=c.oid AND a.attname='id' AND NOT a.attisdropped
ORDER BY e.name;
SELECT table_name,column_name,data_type,is_nullable,column_default
FROM information_schema.columns WHERE table_schema='public'
AND table_name IN ('participants','partner_inquiries','farmer_registrations','volunteer_interest','newsletter_subscribers')
ORDER BY table_name,ordinal_position;
SELECT table_schema,table_name,grantee,privilege_type FROM information_schema.table_privileges
WHERE (table_schema='public' AND table_name IN ('participants','partner_inquiries','farmer_registrations','volunteer_interest','newsletter_subscribers'))
OR (table_schema='cubafood_private' AND table_name IN ('confirmation_outbox','intake_consent_events'))
ORDER BY table_schema,table_name,grantee,privilege_type;
SELECT table_name, column_name, grantee, privilege_type
FROM information_schema.column_privileges
WHERE table_schema='cubafood_private' AND table_name IN ('confirmation_outbox','intake_consent_events')
ORDER BY table_name, column_name, grantee, privilege_type;
ROLLBACK;
