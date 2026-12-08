# Isolated service acceptance — no production writes

Run only in an owner-approved isolated staging environment with synthetic data. Keep INTAKE_SERVER_ENABLED=false until legal, schema and abuse gates pass. Never copy credentials into logs.

## PostgreSQL
Use the application role with DATABASE_URL and sslmode=verify-full. Verify SELECT 1 and SELECT ssl FROM pg_stat_ssl WHERE pid=pg_backend_pid(); require true. Inventory information_schema.columns for public.participants, partner_inquiries, farmer_registrations, volunteer_interest, newsletter_subscribers; compare every field in src/lib/intake-schema.server.ts, including array types, nullable fields, defaults, unique constraints and UUIDs. Verify grants and absence of anonymous access. Test synthetic insert and duplicate newsletter email in a rollback-only transaction; separately test actual application path in disposable staging. Record counts and pass/fail only, never row contents. No production migration.

## SMTP
Set SMTP_HOST, SMTP_PORT (465 or 587), SMTP_USER, SMTP_PASSWORD, SMTP_FROM in protected staging configuration. Require TLS certificate validation. Run transport.verify(), then send one unique correlation ID to an explicitly authorized test mailbox. Record SMTP acceptance separately from actual mailbox receipt. No external recipient without approval. Test failure/retry without losing the database registration.

## FR/EN/ES
Test each locale with keyboard and mobile viewport, consent per purpose, rejection and withdrawal, duplicate submission, network failure, and language persistence. Do not invent discounts or enable intake before approval. Test server-side abuse controls and durable retry.

## Release
CI 48022979958 verified synthetic merge SHA 2c67c35a2ef01eb419ad6119390eff20241e4da1. Public run 48022966321 returned HTTP 200 with null release_sha. Matt must authorize production release; compare active artifact and public SHA after deployment. No claim of live certification from staging or CI.
