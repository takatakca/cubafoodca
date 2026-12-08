# CUBAFOOD.CA — Agent handoff

**Updated:** 2026-10-16 · Repository: `takatakca/cubafoodca` · Branch: `main`.

## Last verified production release

- Code SHA before this change: `e3f766012d1184b7945539001d750acebe741ccb`.
- Same-SHA **success**: [CI 38625132202](https://github.com/takatakca/cubafoodca/actions/runs/38625132202), [sitemap 38625132229](https://github.com/takatakca/cubafoodca/actions/runs/38625132229), [MochaHost deployment 38625132193](https://github.com/takatakca/cubafoodca/actions/runs/38625132193), [Chrome Browser QA rerun 38625309171](https://github.com/takatakca/cubafoodca/actions/runs/38625309171).
- Browser QA first run 38625158556 failed; rerun succeeded without a code change. Inspect logs before declaring any future intermittent run stable.
- Production QA tests language FR/EN/ES, navigation, mobile overflow, keyboard focus, unavailable localStorage and first form-step validation, without submitting personal data.

## Task completed this session

- Verified current HEAD and the exact workflow evidence. Improved `scripts/browser-qa.mjs` to **fail**, not silently succeed, if `/healthz` identifies a different SHA than the triggered workflow.
- Updated `docs/PROJECT_STATUS.md`, `docs/TASK_QUEUE.md`, `docs/AGENT_HANDOFF.md` and `WORKLOG.md`. This commit's own SHA must be resolved after push; no future deployment is claimed in advance.

## Current task, commands and verification

- Observe same-SHA runs on the **new commit**: CI, sitemap, production and triggered Browser QA.
- Runner commands include `bun install --frozen-lockfile`, `bun run build`, `bun run typecheck`, `bun run lint`, `bun run sitemap:check`, `node --test scripts/smoke-public-site.test.mjs`, `node --test scripts/verify-release-health.test.mjs`, `bun test scripts/i18n-preferences.test.mjs`, and `node scripts/browser-qa.mjs https://cubafood.ca`. Only mark commands actually run by Actions as completed.
- Browser QA never sends a recruitment POST. Browser interaction tests are not staging end-to-end database verification.

## Known blockers and access required

- [CUBAFOOD #14](https://github.com/takatakca/cubafoodca/issues/14): approve FR/EN/ES privacy disclosures, separate marketing consent, controller/contact/retention; authorize staging trusted-edge anti-bot and Supabase INSERT/RLS migration with production-safe rollback.
- [TAKATAK master #161](https://github.com/takatakca/takatak-v1/issues/161): approved CUBAFOOD-scoped identity, service credential, tenant/entitlement APIs and verified test coverage. Do not invent integrations.
- Need authorized nonproduction form test environment and owner Google Search Console access for optional later checks; all production credentials remain in GitHub Actions protected environment, not in docs.

## Next exact action

1. Read newest `main` SHA and all workflows sharing that SHA. Diagnose failures via per-job logs, keep release rollback/health gates.
2. If all green, continue safe P1 SEO/canonical checks and responsive-media review. No synthetic participant insertion on production.
3. Keep this handoff up-to-date before another session ends and do not claim 100% completion until #14 and #161 are resolved.

## Continuation audit — 2026-12-08 (ChatGPT)

- `main` remains `028cdce1a4874e24e93baca764ba188f346e3435`; PR #17 remains draft on `fix/cubafood-finalisation-20261207`. At audit start its head was `fb15922b50e2748af20473abdd3fe83307201a33` (do not reuse older reported head SHAs without re-reading).
- Same-SHA Actions for that PR head: CI `47993688470` SUCCESS; sitemap `47993688345` SUCCESS; service lock validation `47993688324` SUCCESS; public LIVE proof `47993680076` FAILED at job step “Fetch public health and record served release”. Job metadata exposed no logs; the failure cause is not established.
- Read-only public fetch of `https://cubafood.ca` and `/healthz` was unavailable from the web client in this session. Do not claim fresh LIVE status or a served SHA.
- Code review of PR #17: `privacy-notice.tsx` is a footer-only disclosure plus localStorage tracking choice; it is not a per-form consent record. No registration modal or separate help bubble was found in the reviewed root composition. `intake.functions.ts` keeps intake disabled unless `INTAKE_SERVER_ENABLED=true`. Server services require `DATABASE_URL` (PostgreSQL TLS verify-full) and SMTP host/port/user/password/from. Existing Supabase client dependency and migrations remain in repository history; do not drop production tables or revoke grants yet.
- The current intake service dynamically inserts into pre-existing table names/columns; before enabling it, reconcile every `intakeSchemas` field with a reviewed PostgreSQL schema and the actual legacy Supabase schema, including UUID/defaults, uniqueness/idempotency, consent evidence and retention. Do not assume a data-preserving migration exists.
- No production DB, secrets, SMTP delivery, live form submissions, DNS, deployment or merge were changed. Do not enable intake, apply migrations, or merge/deploy on the basis of green build CI alone.
- Owner/legal gates: written approval of the privacy notice/controller/contact/purposes/retention/transfers and consent split (service contact vs optional marketing); trusted-edge bot/rate controls and staging abuse tests; provision an isolated Coolify PostgreSQL instance and secure SMTP variables; approve any later production migration/cutover and rollback. Never put credentials in GitHub or notes.
- Next exact work: inspect the failed public-health workflow configuration and obtain usable diagnostics; implement accessible trilingual registration invitation/help UI and explicit form consent only after approved wording and real subscription mechanics are specified; build/test schema-mapped PostgreSQL migration and SMTP service in isolated staging; run same-SHA CI and staging integration tests; verify language selector and site in a read-only browser; update this handoff and Drive note again. No completion email until the task is actually complete and explicitly authorized.
