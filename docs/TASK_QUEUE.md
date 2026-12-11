## Continuation — 2026-12-10

| Priority | Status | Next action / acceptance |
|---|---|---|
| P0 | DONE — documentation preparation | Added `docs/OWNER_PRIVACY_STAGING_ACCEPTANCE_20261210.md` (commit `7386520ce12b612f3d00d1a57f0f37a89da9fd52`) with FR/EN/ES draft notice placeholders, owner/legal checklist, consent acceptance, staging PostgreSQL/RLS matrix, SMTP/outbox and trusted-edge tests. Not legal approval and not evidence that staging tests ran. |
| P0 | VERIFIED — documentary branch only | Pre-pack head `92e5716545eada5f9ba57ea38c340eb8756b1b55`: CI [48663023374](https://github.com/takatakca/cubafoodca/actions/runs/48663023374) and sitemap [48663024567](https://github.com/takatakca/cubafoodca/actions/runs/48663024567) both success. New docs commit requires new exact-head checks before marking its CI green. |
| P0 | BLOCKED — owner/legal | Complete and approve controller identity, privacy contact, purpose/data inventory, retention/deletion, processor/location/transfer, rights process, notice version and cookie/analytics audit. All placeholders in owner pack must be resolved by authorized owner/counsel. |
| P0 | BLOCKED — authorized staging DB | Provision isolated synthetic-data PostgreSQL, verify TLS hostname/CA, reconcile five real table schemas/types/PKs/RLS/grants, apply review SQL only after authorization, run positive/negative RLS/tenant/atomicity/duplicate/outbox/rollback tests and attach sanitized evidence. |
| P0 | BLOCKED — trusted edge + SMTP | Identify edge/WAF and secure proof injection/rate limits; provision staging SMTP TLS and approved mailbox; test verify, accepted/rejected, retry, failure, outbox and no-send-on-denial. No credentials/mailbox currently available. |
| P0 | CODE GAP — candidate PR #17 | Reconcile active intake handler with durable outbox worker; currently handler sends immediate SMTP while worker/outbox path exists separately. Wire only after schema and owner review; test on staging, keep intake disabled. |
| P0 | BLOCKED — production origin | Owner chooses Contabo or MochaHost, authorizes host/DNS maintenance. Public health still `release_sha:null`; do not change DNS/hosting without decision. |
| P0 | BLOCKED — TAKATAK contract | Obtain separate authorized CUBAFOOD app identity/tenant/entitlement API contract before signup/sync. |
| P1 | WAIT — after selected-origin deployment | Verify public exact SHA, all ten media, robots/sitemap/canonical, 29 routes, 404 behavior and browser/mobile/SEO/performance. |
| P1 | BLOCKED — Drive | No Google Drive connector/tool available in session; reconnect/authorize an accessible Drive source before mirroring continuity notes. |

# CUBAFOOD.CA — task queue

## Current queue — 2026-12-10 latest audit

| Priority | Status | Acceptance / next action |
|---|---|---|
| P0 | BLOCKED — owner chooses public origin | Public apex/www is Contabo `209.145.49.63`; GitHub deployment target is MochaHost `209.42.24.124`. Public `/healthz` is HTTP 200 but `release_sha:null` (PR17 proof run [48654513279](https://github.com/takatakca/cubafoodca/actions/runs/48654513279)). Owner/host admin must choose origin and explicitly authorize maintenance/cutover. No blind DNS/host change. |
| P0 | CANDIDATE ONLY — PR #19 draft | Head `4cd1b4e0f1306a82b10301e07aa86daf5145d16e`; CI [48658381552](https://github.com/takatakca/cubafoodca/actions/runs/48658381552) and sitemap [48658381568](https://github.com/takatakca/cubafoodca/actions/runs/48658381568) pass. SSH fallback restores build-time media from MochaHost active release with pinned SHA-256 and public build fingerprint tests. Do not merge/deploy until public origin is authorized. |
| P0 | BLOCKED — release SHA and media at chosen origin | Public build is main `028cdce1` but lacked `VITE_CUBAFOOD_RELEASE_SHA` and ten media assets. Ten authentic files are confirmed 10/10 on MochaHost (read-only runs [48657318062](https://github.com/takatakca/cubafoodca/actions/runs/48657318062), [48657703659](https://github.com/takatakca/cubafoodca/actions/runs/48657703659)); they are missing on Contabo, not lost. Restore to selected origin, deploy approved SHA, then require public health exact SHA match. |
| P0 | BLOCKED — owner/legal; issue #14 closed Not planned | Obtain approval for responsible controller/contact, FR/EN/ES notice, purposes, separate request-contact vs marketing consent, retention/deletion, processors/transfers and versioned consent evidence. Issue closure is not legal sign-off. |
| P0 | BLOCKED — authorized isolated staging | Provision approved staging PostgreSQL and test real schema/types, TLS `verify-full`, least-privilege grants/RLS, no public read, tenant separation, positive/negative abuse, duplicate handling and rollback. Review-only SQL remains unapplied. No production test submissions. |
| P0 | BLOCKED — SMTP acceptance | Provide protected staging SMTP configuration plus explicitly authorized test mailbox. Verify TLS, acceptance, receipt correlation, failure/retry and durable outbox. Current PR17 handler's SMTP path is not yet certified against a real service; do not enable intake. |
| P0 | BLOCKED — TAKATAK contract; issue #161 closed Not planned | Master API remains scoped to source app `1lv`. Obtain separate CUBAFOOD app registration, service credential, verified identity linking, tenant/entitlement contract, tests and production approval before signup/sync. Do not invent routes or reuse another product's secret. |
| P0 | CANDIDATE ONLY — PR #17 draft | Head `b84b8f49243044ffdb23b61fa42ff0056064ca84`; CI [48654527224](https://github.com/takatakca/cubafoodca/actions/runs/48654527224), sitemap [48654527355](https://github.com/takatakca/cubafoodca/actions/runs/48654527355), service-lock [48654527283](https://github.com/takatakca/cubafoodca/actions/runs/48654527283) reported green; public exact-SHA proof fails. Form handler remains disabled unless `INTAKE_SERVER_ENABLED=true`; no real staging DB/SMTP proof. Keep as draft. |
| P1 | WAIT — selected origin first | After deployment, verify public `/healthz`, `robots.txt`, `sitemap.xml`, the 29 public routes, canonical tags, article/404 behavior and Search Console ownership. Candidate sitemap CI is not a public live crawl. |
| P1 | WAIT — origin/assets first | Run production mobile/browser visual QA and PageSpeed/Lighthouse with responsive image/video loading after authentic media is available. No current live score is claimed. |
| P1 | DOCUMENTATION — PR #16 draft | This documentation-only branch is being refreshed with exact current evidence and blockers. Checks from the previous head do not prove the new docs commit; no production deploy is triggered from this branch. |

**Scope correction:** the ten authentic media assets are not lost; they are SHA-256-verified on MochaHost but absent from the currently public Contabo origin. Issue #14 and #161 are closed / Not planned; their acceptance requirements remain blockers, not open tickets or approvals.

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


## Current blockers — 2026-12-10 continuation

| Priority | Status | Exact next action / gate |
|---|---|---|
| P0 | BLOCKED — public release SHA | Published main is `028cdce1a4874e24e93baca764ba188f346e3435`; public proof [48669462024](https://github.com/takatakca/cubafoodca/actions/runs/48669462024) saw HTTP 200 but `release_sha:null`. Re-run current proof, then owner/host admin must reconcile Contabo public DNS with configured MochaHost deployment target. No DNS/hosting change without explicit approval. |
| P0 | CANDIDATE PASS — durable outbox; activation BLOCKED | PR #17 head `cae83cd700c5d9d654e4745df16d53408f400929`, CI [48669470469](https://github.com/takatakca/cubafoodca/actions/runs/48669470469), sitemap [48669470514](https://github.com/takatakca/cubafoodca/actions/runs/48669470514), service-lock [48669470850](https://github.com/takatakca/cubafoodca/actions/runs/48669470850) green. Next: owner-authorized staging schema/role/RLS inventory; convert review SQL into ordered migration after reconciliation; add and test isolated worker entry point/scheduler; authorized SMTP retry/restart/unknown-delivery tests; keep intake flag false until written legal/security approval. |
| P1 | BLOCKED — live canonical QA | Public read-only smoke on [48669462024](https://github.com/takatakca/cubafoodca/actions/runs/48669462024) read 29 routes and three form shells but canonical URL checks failed on 28 routes. Repair in candidate and repeat on public production only after authorized release. |
| P0 | OWNER DECISION — privacy and hosting | Approve controller, purpose, retention/deletion, transfer and trilingual notice; choose/authorize public host and media restoration. No staging/prod database or SMTP access exists in this session. |

Detailed plan/evidence: `docs/OUTBOX_IMPLEMENTATION_AND_STAGING_PLAN_20261210.md`. This plan is non-authorizing; no production changes.



| P0 | OWNER DECISION — choose one production deployment path | PR #18 handoff cites Coolify vps2/main, repository main-push workflow targets MochaHost, and previous public DNS evidence identifies Contabo. Verify the actual resource, webhook/build source, live origin and rollback path; resolve duplicate main-branch triggers with explicit owner authorization before any merge/deploy. Do not modify DNS or hosting. |

## 2026-12-10 20:03 EST / 2026-12-11 01:03 UTC — latest candidate and public evidence refresh

- Re-read all five continuity documents on this documentation branch before acting. Documentation HEAD before this update: `4ce8200d1a74284f3c03efd4ea323d9a14da15a1`. Published `main` remains `028cdce1a4874e24e93baca764ba188f346e3435`.
- PR #17 advanced to draft head `c843cc9bb87d60b178b9891cef11582f968b1fe4`. Exact-head CI [48686135554](https://github.com/takatakca/cubafoodca/actions/runs/48686135554), sitemap [48686135540](https://github.com/takatakca/cubafoodca/actions/runs/48686135540), and service-lock [48686135531](https://github.com/takatakca/cubafoodca/actions/runs/48686135531) are SUCCESS. Candidate includes exact build SHA fallback, SSR canonical generation, media manifest checks, and a manual-only MochaHost deployment workflow. These are candidate CI results, not live deployment.
- Fresh PR #17 public proof [48686129841](https://github.com/takatakca/cubafoodca/actions/runs/48686129841) remains FAILURE. Its public-source job succeeds: all 7 public client assets match exactly or after normalization against a fresh build of main; server release identity is explicitly not assessed by this fingerprint. Public health: apex and www both HTTP 200 but `release_sha:null`, expected main `028cdce1...`. Public pages: 29 pages and 3 forms GET successfully and unknown journal route returns 404, but 28 pages have missing/incorrect canonical and missing/incorrect main landmark. Public media: all 10 pinned assets return HTTP 404/incorrect media; 0/10 verified.
- PR #19 remains a separate draft at `da584fb1e4672b8945255271f022bf5ce3395460`; exact-head CI [48683374838](https://github.com/takatakca/cubafoodca/actions/runs/48683374838) and sitemap [48683374784](https://github.com/takatakca/cubafoodca/actions/runs/48683374784) SUCCESS. Its public evidence [48683366793](https://github.com/takatakca/cubafoodca/actions/runs/48683366793) failed: health SHA null, canonical links absent on current public site, media 0/10. Its deploy workflow is now `workflow_dispatch` only, so merge will not automatically deploy to MochaHost.
- PR #19's owner-only handoff identifies the public origin as Coolify project `CUBAFOOD`, app `azuneijc8tgcpodlva3ps0vd`, server `209.145.49.63`, repo/branch `takatakca/cubafoodca`/`main`; prior public evidence says the ten originals are on MochaHost and 404 on the public origin. Required owner actions: open the Coolify app, confirm a rollback target, enable build source commit availability if required, make all ten manifest-verified media available to the Coolify build/served volume, and explicitly authorize merge/deploy of PR #19 only. PR #17 remains separate. This is a documented owner instruction/request, not proof that Matt has completed or authorized those actions.
- Targeted Gmail searches for recent Cuba Food/Coolify/MochaHost/Contabo/PR #19 authorization and staging approvals returned no matching threads. No owner approval was found. Google Drive plugin is confirmed `DISABLED_BY_ADMIN` / `NOT_AVAILABLE`; Drive notes cannot be re-read or updated in this session.
- No merge, deploy, Coolify/host/DNS change, remote media write, production DB/RLS, SMTP send, intake POST, worker schedule, payment or completion email. Current project status: NOT 100% LIVE-verified. Next owner step is to inspect Coolify app `azuneijc8tgcpodlva3ps0vd`, confirm rollback, provide/enable source SHA and ten media, and explicitly authorize PR #19 merge/deploy. After that: rerun public proof and require exact /healthz SHA, 29 canonicals/main landmarks, 10/10 media hashes and public source fingerprint.
