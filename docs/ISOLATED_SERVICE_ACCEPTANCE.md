# Isolated service acceptance — no production writes

Run only in an owner-approved isolated staging environment with synthetic data. Keep INTAKE_SERVER_ENABLED=false until legal, schema and abuse gates pass. Never copy credentials into logs.

## PostgreSQL
Use the application role with DATABASE_URL and exactly one sslmode=verify-full. Do not mix it with ssl or duplicate the option. Verify SELECT 1 and SELECT ssl FROM pg_stat_ssl WHERE pid=pg_backend_pid(); require true. Inventory information_schema.columns for public.participants, partner_inquiries, farmer_registrations, volunteer_interest, newsletter_subscribers; compare every field in src/lib/intake-schema.server.ts, including array types, nullable fields, defaults, unique constraints and UUIDs. Verify grants and absence of anonymous access. Test synthetic insert and duplicate newsletter email in a rollback-only transaction; separately test actual application path in disposable staging. Record counts and pass/fail only, never row contents. No production migration.

## SMTP
Set SMTP_HOST, SMTP_PORT (465 or 587), SMTP_USER, SMTP_PASSWORD, SMTP_FROM in protected staging configuration. Require TLS certificate validation. Run transport.verify(), then send one unique correlation ID to an explicitly authorized test mailbox. Record SMTP acceptance separately from actual mailbox receipt. No external recipient without approval. Test failure/retry without losing the database registration.

## FR/EN/ES
Test each locale with keyboard and mobile viewport, consent per purpose, rejection and withdrawal, duplicate submission, network failure, and language persistence. Do not invent discounts or enable intake before approval. Test server-side abuse controls and durable retry.

## Release
CI 48022979958 verified synthetic merge SHA 2c67c35a2ef01eb419ad6119390eff20241e4da1. Public run 48022966321 returned HTTP 200 with null release_sha. Matt must authorize production release; compare active artifact and public SHA after deployment. No claim of live certification from staging or CI.

## Disposable regression checks and separate staging review (2026-12-10)

Run `bun scripts/test-intake-local.ts` with the PostgreSQL tools on PATH. It provisions a disposable cluster, applies the fixtures and candidate SQL there, and substitutes an in-memory transport. Real staging approval and verification remain outstanding.

The original browser roles can still insert into all five registration tables. The separate proposal `docs/staging/restrict-direct-intake.review.sql` is for a reviewed transition after the server path, trusted edge, consent, old-client compatibility and rollback have been demonstrated. It checks for residual client grants and expected app access. It is outside automatic migrations. Never run it against the site that still relies on direct writes. In isolated staging, compare grants, role membership, effective policies and PUBLIC privileges to an approved baseline, including any other exposed intake tables and functions. Restore the approved baseline when testing rollback.

Only an expired pre-dispatch lease is safe to reclaim. Before calling the transport, the worker commits an uncertain state, clears the recipient and releases the lease. Only a clear temporary SMTP refusal (4xx) permits a retry with the same message ID, up to five claims. A permanent refusal (5xx) ends attempts immediately. A rejection without an unambiguous code is held for review. Acceptance records the time. A lost reply, ambiguous response or failed acknowledgement cannot cause automatic redelivery. If the process stops between the database update and the transport call, the message may never have left. No exactly-once delivery guarantee.

For an uncertain event, first ensure the attempt has ended. Reconcile its Message-ID (<event_id@cubafood.ca>) with authorized transport logs, keeping addresses and message contents out of evidence. Do not automatically requeue uncertain rows. Escalate missing evidence for review. Record acceptance separately from receipt. Define reconciliation ownership, alerting and retention before enabling a scheduler.

In authorized staging, verify the actual trusted edge, abuse controls, consent persistence, app/worker separation, duplicate behavior, outages before and after dispatch, concurrent claims, and cleanup errors. A committed registration must survive cleanup failure. Use a closed test transport and synthetic identities only. No live migration or external mail is implied by these checks.
