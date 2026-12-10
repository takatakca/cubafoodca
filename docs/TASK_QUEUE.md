# CUBAFOOD.CA — task queue

## Current queue — 2026-12-10 (America/Toronto)

| Priority | Status | Acceptance / next step |
|---|---|---|
| P0 | BLOCKED — Matt/hosting admin decision | Choose the real production origin (public DNS 209.145.49.63 vs configured MochaHost 209.42.24.124); verify DNS A/AAAA, TLS, Node/Passenger app, process and rollback. Public /healthz is HTTP 200 but release_sha=null (run 48654513279); no exact live SHA. Do not edit DNS blindly. |
| P0 | CANDIDATE — PR #17 draft, not deployed | Head b84b8f49243044ffdb23b61fa42ff0056064ca84; CI 48654527224, sitemap 48654527355, service-lock 48654527283 successful; public proof fails. Keep draft until host route, intake staging and all owner/legal gates are resolved. |
| P0 | BLOCKED — owner/legal; issue #14 closed Not planned | Approve the data controller/contact, trilingual notice, registration vs marketing purposes, retention/deletion/transfers and consent wording. Issue closure is not approval. |
| P0 | BLOCKED — authorized isolated staging | Reconcile the five actual PostgreSQL tables, column types/IDs/defaults, RLS and least-privilege grants; test TLS verify-full, positive/negative abuse, duplicates, rollback and durable retry using synthetic staging data. Review-only SQL under docs/staging must not be applied without approval. |
| P0 | BLOCKED — SMTP acceptance | Provide protected staging SMTP config and an explicitly authorized test mailbox; test TLS, failure/retry, acceptance and receipt correlation. No real external sends are authorized. Current handler's direct SMTP call is not durable outbox delivery; worker/outbox candidate is not wired in. |
| P0 | BLOCKED — source owner | Recover the ten authentic field files (5 MP4 + 5 poster; 32,893,635 bytes) from an authorized source. Do not fabricate or replace with unrelated stock media. Candidate SafeImage/SafeVideo fallback is not asset recovery. |
| P0 | BLOCKED — TAKATAK contract; issue #161 closed | Master API remains restricted to source app 1lv. Obtain a separately approved CUBAFOOD app/identity/tenant/entitlement contract before any login or sync implementation; do not invent routes or reuse credentials. |
| P1 | WAIT — public origin first | Verify live robots.txt, sitemap.xml, 29 route statuses, canonical tags and Search Console when the correct production host is reachable. Candidate sitemap CI is not live SEO proof. |
| P1 | WAIT — origin/assets first | Measure production mobile performance and image/video delivery; no current Lighthouse/PageSpeed score is available. Validate real media sizes, responsive loading and player behavior after recovery. |
| P1 | CANDIDATE QA PASS | PR #17 CI currently reports trilingual mobile/help/privacy gates, consent/abuse tests, typecheck and lint green. These are candidate/build checks, not staging-backed form submissions or production proof. |

## Benchmark findings — 2026-12-10

- CARE Canada's She Produces Too is the closest food-sovereignty/agricultural development comparator in Matanzas. Its project page surfaces target groups, municipalities, duration, programme activities, numeric targets, partners and related stories. Global Affairs Canada's profile separates expected and achieved results and currently lists achieved results as N/A. CUBAFOOD should preserve this evidence separation and publish only sourced outcomes.
- AVISOREX is a commercial agricultural equipment comparator: product categories, machinery sales, rental, spare parts, repair, maintenance and training make the customer path explicit. CUBAFOOD should distinguish verified equipment needs, pledged items and delivered items without claiming inventory or commercial terms it cannot prove.
- Cuba Paisa is not a direct agricultural competitor. Its restaurant listing provides a cross-industry conversion example: menu, operating hours, phone, online order/delivery and reservation options. For CUBAFOOD, keep one clear participation action per page and visible next steps rather than copying restaurant mechanics.
- SEO: 29-route candidate sitemap check is green; production robots/sitemap/canonical/indexing could not be fetched in this audit. Performance: no reliable live Lighthouse/PageSpeed result was obtained. Conversion: candidate help control links to field journal/transparency and forms remain trilingual, but public intake is gated and must not be advertised as operational until approved staging is complete.

Historical task inventory and recovery findings from 2026-12-05 follow; current statuses above supersede those rows where they conflict.


Read alongside `PROJECT_STATUS.md` and `AGENT_HANDOFF.md`. Choose the first **unclaimed, executable** item, and document evidence.

| Priority | Status | Acceptance |
|---|---|---|
| P0 | CODE PUSHED — VERIFY | SHA-based public `/healthz` and offline release verifier shipped in `0c6565b95a9b0cfd1a1fd21904f89a72ecf5396b`; require same-SHA green CI, sitemap and verified MochaHost deployment for the *latest* main commit. |
| P0 | BLOCKED — owner/legal | [CUBAFOOD #14](https://github.com/takatakca/cubafoodca/issues/14): approve FR/EN/ES privacy notice, controller/contact, processing purposes, data retention/deletion/transfers and consent (registration vs marketing). |
| P0 | BLOCKED — owner staging/migration authorization | #14: trusted server-edge validation, anti-bot/rate limiting, safe Supabase grants/RLS migration, staging tests for abuse, no public read, data isolation and legitimate submissions. Never disable live forms without backward-compatible staging proof. |
| P0 | BLOCKED — master service contract | [TAKATAK #161](https://github.com/takatakca/takatak-v1/issues/161): scoped app registration, server-side authentication, verified identity linking, tenant/entitlement enforcement, audit/replay protection and production approval. Do not reuse a 1LV credential. |
| P1 | DONE — production run 38623254684 | Read-only HTTP smoke validates sitemap, robots, HTML titles, 3 actual form pages, volunteer links and HTTP 404 with no synthetic submissions. |
| P1 | DONE — code SHA 398cb40f | Browser storage-denied FR/EN/ES selection guarded and tested with 5 Bun regression cases; [CI](https://github.com/takatakca/cubafoodca/actions/runs/38623971204) and [MochaHost](https://github.com/takatakca/cubafoodca/actions/runs/38623971248) verified. |
| P1 | DONE (read-only subset) | Chrome browser QA verifies language, keyboard focus, mobile overflow, and first-step form validation without submitting [run 38625309171](https://github.com/takatakca/cubafoodca/actions/runs/38625309171). Staging-backed end-to-end submission still requires approved environment. |
| P1 | NEXT EXECUTABLE | Verify public `robots.txt`, `sitemap.xml`, article/404 HTTP status and canonical tags after release; Search Console requires owner credentials. |
| P1 | EXECUTABLE | Review media performance and responsive image/video loading while keeping original field documentation. |
| P2 | OWNER EVIDENCE | Add verified land area, institutional approvals, partner identities, operational reports or crop/aid figures only when documented. |

Do not equate UI checks with server-side abuse controls; issue #14 is closed / Not planned, but its unresolved owner/legal and security acceptance requirements remain release gates.

## Recovery audit — 2026-12-05

| Priority | Status | Acceptance |
|---|---|---|
| P0 | OWNER DECISION REQUIRED — issue #14 closed Not planned (2026-11-29) | Owner/legal must decide and approve controller identity, FR/EN/ES privacy disclosures, purposes, retention/deletion, processors/transfers, and separate operational-contact vs marketing consent. Do not silently reopen the issue or invent legal wording. |
| P0 | BLOCKED — explicit staging/migration authorization | After owner/legal approval, authorize a staging-only trusted server-edge validation, anti-bot/rate limiting, bounded field validation, Supabase grants/RLS migration, no-public-read and tenant-boundary tests. Do not alter production grants/RLS or submit synthetic production records before staging evidence and explicit production authorization. |
| P0 | BLOCKED — TAKATAK master service contract | `takatak-v1#161` remains the separate dependency for any identity/entitlement integration; do not invent endpoints or reuse another app credential. |

Historical rows above that describe #14 as OPEN are superseded by this dated audit. Draft PR #16 records the recovery findings; no application or production changes are included.

— Taktak, 2026-12-05
