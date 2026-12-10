# CUBAFOOD.CA — Agent handoff

## 2026-12-10 16:51 EST (ChatGPT) — finalization audit; production remains blocked

- Current published main is still 028cdce1a4874e24e93baca764ba188f346e3435 (commit dated 2026-10-16). Its same-SHA CI 38951431302, sitemap 38951431292, MochaHost deployment 38951431325 and Browser QA 38951538410 are historical successes from 2026-10-16; no new production-main release is established.
- Open PRs remain drafts: #16 documentation audit (head 0efb840), #17 application/service finalisation (head b84b8f49243044ffdb23b61fa42ff0056064ca84), and #18 isolated release-SHA correction (head 71dd0ed). None is merged or approved.
- PR #17 exact-head evidence: CI 48654527224 SUCCESS, sitemap 48654527355 SUCCESS, service-lock validation 48654527283 SUCCESS, push lockfile check 48654513184 SUCCESS. The latest Public LIVE proof 48654513279 FAILED its exact-release gate: GET https://cubafood.ca/healthz returned HTTP 200 but JSON was {"ok":true,"service":"cubafood-web","release_sha":null}. This is not an exact SHA and is not a live-release certification.
- Fresh read-only origin diagnostics recorded apex/www DNS as 209.145.49.63 and the configured deployment origin as 209.42.24.124. Direct HTTPS to the configured origin with cubafood.ca SNI/Host failed TLS/HTTP 000. The current public response is therefore not proven to come from the configured MochaHost deployment origin. Do not edit DNS, restart Passenger or deploy blindly; the actual public origin and host owner must be confirmed first.
- Direct browser fetches of the production homepage, health URL, robots.txt, sitemap.xml, key routes and media could not be completed in this pass. Do not claim fresh public SEO/canonical checks, visual acceptance or performance scores. GitHub's runner reached /healthz and supplied the evidence above.
- Candidate PR #17 contains 29-route sitemap/build checks, trilingual mobile/help/privacy browser gates, purpose-specific consent recording and fail-closed trusted-edge proof. The public intake handler remains disabled unless INTAKE_SERVER_ENABLED=true. Code review found the durable confirmation outbox/worker helpers are present but are not called by the current handler; the handler currently attempts immediate SMTP after the consent transaction. Real PostgreSQL schema/RLS/grant reconciliation, staging abuse/duplicate/rollback tests and authorized SMTP acceptance/mailbox receipt remain unverified. Keep intake disabled; do not apply review-only SQL or activate SMTP.
- Issue #14 is CLOSED / Not planned (2026-11-29; last updated 2026-12-10), not an open ticket and not legal approval. Its requirements remain unresolved: controller identity, trilingual privacy notice, purposes, retention/deletion/transfers, trusted-edge anti-abuse, safe grants/RLS and staged proof.
- TAKATAK master issue #161 is CLOSED (2026-11-29), but its body explicitly says the existing master API authorizes source application 1lv only. No CUBAFOOD app registration/contract is evidenced; do not invent an endpoint or reuse credentials.
- Ten original field media files (5 MP4s + 5 posters; 32,893,635 bytes) are not in the recovered Git history. The repository records all ten as unavailable/404; the source of truth/recovery permission is unknown. PR #17's SafeImage/SafeVideo fallback is a UI mitigation, not restoration of authentic footage.
- Competitor benchmark refreshed: CARE Canada's She Produces Too is the closest Matanzas food-sovereignty comparator (2022–2027; Perico/Jovellanos; women farmers, local food systems and explicit project targets). Global Affairs Canada's profile lists Operational, a maximum CAD 4.6M contribution and keeps achieved results as N/A; never reuse CARE figures or imply affiliation. AVISOREX is an agricultural equipment/commercial comparator (machinery, rental, parts, repair, maintenance and training). Cuba Paisa is not an agricultural competitor; its Montréal listing is used only as a UX/conversion cross-industry example for clear menu/order/phone/hours paths. See the competitor source documents on PR #17 and official sources: https://care.ca/projects/she-produces-too-cuba/ ; https://w05.international.gc.ca/projectbrowser-banqueprojets/project-projet/details/p009805001 ; https://avisorex.com/ ; https://www.restomontreal.ca/resto/cuba-paisa-montreal/12215/en/.
- CUBAFOOD candidate differentiators remain FR/EN/ES participation journeys, field journal and transparency pages. PR #17 adds an Expected outcomes / Verified achieved outcomes distinction and evidence links. No numeric Lighthouse/PageSpeed result was obtained; production pages were not fetchable, so performance must be measured only after the origin is restored. Candidate sitemap check covers 29 routes, but live robots/sitemap/canonical verification is outstanding.
- No DNS/config/secret/account changes, production database access or writes, migrations, SMTP test/send, participant form submissions, merge, deployment, purchase or external email were performed. Recent Gmail search after 2026-12-10 found no non-automated CUBAFOOD/hosting authorization; only automated GitHub workflow notices appeared.
- Google Drive connector is not available in this session; no Drive access was attempted or retried. GitHub remains the project record.
- Next: Matt/hosting admin must explicitly choose the actual public origin (current server at 209.145.49.63 or MochaHost at 209.42.24.124), verify DNS A/AAAA, TLS, running Node/Passenger app and rollback route, and authorize a maintenance/cutover plan. In parallel, identify an authorized source for the ten original media files, approve the trilingual privacy/controller/retention/consent policy, provision an isolated staging PostgreSQL endpoint with TLS verify-full and actual schema/grants, and provide protected staging SMTP settings plus an authorized test mailbox. Then run the documented staging acceptance and receive a separate approval for production merge/deploy/intake migration. Do not send TERMINÉ.


**Updated:** 2026-12-10 16:51 EST (current audit; see dated section below) · Repository: `takatakca/cubafoodca` · Branch: `main`.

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

## Recovery audit — 2026-12-05

- Current `main` is `028cdce1a4874e24e93baca764ba188f346e3435`. Same-SHA CI `38951431302`, sitemap `38951431292`, MochaHost deployment `38951431325`, and Browser QA `38951538410` are successful (2026-10-16). These are historical same-SHA release records, not a fresh HTTP check from this session.
- GitHub issue #14 is **closed / Not planned** as of 2026-11-29. Older sections in this handoff and queue that call it OPEN are stale. Its underlying legal/security requirements remain unresolved: anonymous browser INSERT with `WITH CHECK (true)` is still documented; no approved trusted-edge anti-abuse implementation or approved trilingual privacy/consent package has been evidenced.
- Do not silently reopen #14 or treat its closure as approval. Owner/legal must decide the disclosure/controller/retention/consent terms and authorize staging migration/testing before any production RLS/grant change. No synthetic production submissions.
- Direct public `/healthz`, `robots.txt`, and sitemap HTTP checks were attempted but this session's outbound DNS/network access failed. Do not claim fresh direct-live verification.
- Documentation audit is tracked in draft PR #16; it does not authorize a production change.

— Taktak, 2026-12-05
