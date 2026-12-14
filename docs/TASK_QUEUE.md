# CUBAFOOD.CA — task queue

## PR #30 final exact-head evidence — 2026-12-14
| Priority | Status | Acceptance / next action |
|---|---|---|
| P0 | PR #30 HEAD `54995e86155ce0d66b5b0cabd012a5eb5d7b656f` OPEN/DRAFT; CI 49303838898 SUCCESS + Sitemap 49303838932 SUCCESS | Exact-head candidate checks green (CI job 151702932771 all 17 steps; sitemap job 151702895060). Still stacked on #19; no merge/deploy. Previous IN_PROGRESS and older-head run results are superseded. |

## PR #30 re-verification delta — 2026-12-14
| Priority | Status | Acceptance / next action |
|---|---|---|
| P0 | PR #30 OPEN/DRAFT; current HEAD `54995e86155ce0d66b5b0cabd012a5eb5d7b656f`; CI 49303838898 + Sitemap 49303838932 IN_PROGRESS | Wait for exact-head results and inspect the final changed files; previous green `17f328...` results are superseded. Intermediate `563836...` CI 49303792386 was CANCELLED. No merge or deployment. |

## Current decision-ready queue — 2026-12-14 (supersedes older rows where they conflict)

| Priority | Status | Acceptance / next action |
|---|---|---|
| P0 | BLOCKED — owner #22 | Explicit A/B product identity decision. A = agricultural Canada–Cuba initiative in Matanzas; B = separate Montréal restaurant requiring its own legal identity/domain/repository and approved data. No menu, commerce, pricing or fulfilment additions until resolved. |
| P0 | BLOCKED — operator access | Authorized read-only confirmation of actual production origin/app, repository/ref, deployed build SHA, unique trigger, rollback image/path and media volume. No DNS, restart or Coolify mutation. |
| P0 | BLOCKED — authentic field assets | Provide five original MP4s and five original JPG posters with rights, provenance, dates and consent; run PR #20 staged-media verifier; require 10/10 SHA-256 matches before and after build. No synthetic substitutions. |
| P0 | BLOCKED — separate owner approvals | PR #19 stays OPEN/DRAFT. Obtain explicit merge approval and separate deployment approval only after origin/rollback/media are proven. After an authorized release, require fresh public 4/4 proof, exact SHA on apex/www, 29 canonicals/one main and 10/10 HTTP/MIME/SHA media. |
| P0 | BLOCKED — legal/security/staging | PR #17/#21 remain non-live until approved trilingual privacy/consent/retention terms, trusted-edge anti-abuse, RLS/grants migration, real isolated staging PostgreSQL/SMTP and tests are evidenced. #14/#161 closure is not proof of completion. |
| P1 | OPEN — media accessibility | PR #25–#29 remain drafts; reconcile overlapping #28/#29 edits before merge. Validate keyboard/mobile controls, reduced motion and rejected-play retry with real browser evidence. |
| P1 | OPEN — SEO/route acceptance | After approved release, verify each of 29 URLs, unique correct canonical, exactly one main landmark, robots, sitemap, links and genuine 404. Search Console requires owner access. |
| P1 | OPEN — performance evidence | PR #27 async decoding is not merged. Obtain fresh Lighthouse/Core Web Vitals and media loading/playback measures; no current performance certification. |
| P2 | OWNER EVIDENCE | Publish land area, institutional approvals, partner identities, operational reports or crop/aid outcomes only when documented and dated. |

**Execution boundary:** current branch update is documentation-only. Do not push these notes to `main` because main's deployment workflow triggers on push. No merge, deploy, DNS, Coolify/host action, remote SQL, SMTP, live form POST, secret access, purchase, payment or email.

**Drive:** `DISABLED_BY_ADMIN` / `NOT_AVAILABLE`; no synchronization/read-back possible in this session.

---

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

Do not equate UI checks with server-side abuse controls; #14 remains a gate until the approved migration is independently proven.


## Current release gates — 2026-12-13 (supersedes stale pre-December rows above)

| Priority | Current status | Acceptance / next action |
|---|---|---|
| P0 | PR #19 OPEN/DRAFT; code CI + sitemap green, public proof 1/4 | Do not merge/deploy. Operator must confirm the actual Coolify origin, source/branch, build-time SHA, trigger, rollback and media volume; obtain explicit merge approval and separate deployment approval. |
| P0 | PR #20 OPEN/DRAFT; CI + sitemap green; 6/6 media-verifier tests pass | Recover the ten authentic files from an approved source, run node scripts/verify-staged-field-media.mjs <directory>, require 10/10 SHA-256. Do not fabricate, substitute or pull from public 404 URLs. |
| P0 | PR #17 OPEN/DRAFT; exact-SHA CI, sitemap and service-lock green; disposable PostgreSQL tests pass | Still blocked on approved privacy/consent policy FR/EN/ES, trusted-edge anti-abuse, actual staging schema/RLS/grants, authorized staging PostgreSQL/SMTP, and TAKATAK #161. No real SMTP or production form submission. |
| P1 | Public acceptance blocked pending authorized release | After deployment only: fresh 4/4 public jobs, exact release SHA on apex and www, 29 pages with one main and compliant canonical, and 10/10 authentic media HTTP 200/MIME/SHA-256. |
| P1 | Media performance review pending originals | Review responsive image/video loading only after the authentic files are recovered; keep original field documentation. |
| P2 | Owner evidence | Add verified land area, approvals, partners, reports or crop/aid outcomes only with source records. |

No paid Supabase plan, no email, no external send, no purchase/payment, no DNS change, no merge/deploy, no remote SQL or form POST without separate authorization.


| P0 | PR #21 OPEN/DRAFT; code HEAD CI/sitemap passed, WORKLOG-only successor CI pending | Strict envelope and 3 added boundary regressions pass on code HEAD 93a3a40e. Verify exact HEAD c07a17f CI; then obtain operator proof that the real edge strips client proof headers, is the only ingress, and direct Supabase writes are denied in authorized staging. No live edge/RLS claim. |


**PR #21 update:** exact HEAD c07a17f765fb947551af99ebf67c6c133af73334 is now CI 49204701470 SUCCESS + sitemap 49204701352 SUCCESS. Keep OPEN/DRAFT. Next acceptance remains operator-approved edge stripping/only-ingress and remote staging RLS/grants; do not treat offline tests as production security proof.


| P0 | OPEN — owner product-scope confirmation (#22) | Confirm this repository is the CUBAFOOD.CA agricultural initiative (current README/routes) or a separate Montréal restaurant. Until confirmed, no menu, pricing, cart, checkout, payment, pickup/delivery or menu-derived competitor work. Do not copy the unrelated BMBD Cuba Food listing. |
