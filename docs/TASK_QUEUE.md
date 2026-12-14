## Current P0/P1 queue — 2026-12-14 14:34 HNE

| Priority | Status | Acceptance / next action |
|---|---|---|
| P0 | BLOCKED — Matt decision | Resolve #22 explicitly: A = Canada–Cuba agricultural initiative in Matanzas, or B = distinct restaurant/business with legal identity, canonical domain/repository and approved offer. No inferred choice or commerce implementation. |
| P0 | BLOCKED — operator | Authorized read-only proof of actual serving origin, app/repo/ref, build/served SHA, unique trigger, active image, rollback and media volume; Coolify/Contabo vs MochaHost remains unresolved. |
| P0 | BLOCKED — source/rights | Obtain five authentic MP4s and five JPG posters with rights/provenance/credits/date/consent; run PR #20 manifest verifier for 10/10 SHA-256. Public evidence remains 0/10. |
| P0 | BLOCKED — authorization | Separate approval for merge and then publication after source/rollback/media readiness. Main and PR #17 still carry push-main deployment paths. PR #30 is a manual-only + built-SHA-preflight candidate, not authorization. |
| P0 | FAILED — public LIVE | Run 49018774221 attempt 25: health 200 but SHA null both hosts; 56 page findings across 29 routes; media 0/10. New direct GET attempts this session hit runtime DNS code 6 before HTTP. Require fresh post-release 4/4, exact SHA both hosts, 29/29 one-main/canonical, 10/10 HTTP/MIME/SHA, 5/5 real video playback. |
| P1 | CANDIDATE — PRs #16–#31 | 14 open drafts; current exact-head CI/sitemap are green. Review stacked dependencies and do not equate candidate tests with deployed UX/real media. Full head/run table in docs/SUCCESSOR_AUDIT_2026-12-14.md. |
| P1 | BLOCKED — intake #17/#21 | Keep separate: approved FR/EN/ES notice/consent, staging PostgreSQL/RLS/grants, controlled SMTP, trusted-edge/direct-origin proof, anti-abuse controls and TAKATAK #161 contract. Synthetic tests only. |

## Current P0/P1 queue — 2026-12-14 (exact-head review)

| Priority | Status | Next action / acceptance |
|---|---|---|
| P0 | BLOCKED — owner | Resolve issue #22 explicitly: A = Matanzas agricultural initiative, or B = separate Montréal restaurant with distinct legal identity, canonical domain/repository and owner-approved offer. No inferred choice or copied menu. |
| P0 | BLOCKED — source/rights | Obtain five authentic MP4s and five JPG posters with rights, provenance and consent; run the existing PR #20 manifest verifier for 10/10 SHA-256. Latest Drive checkpoint: 0/10 originals located. |
| P0 | BLOCKED — operator | Authorized read-only proof of serving app/origin, repo/ref, build SHA, unique trigger, active image, rollback and media volume; MochaHost vs Coolify/Contabo remains unresolved. |
| P0 | BLOCKED — authorization | No merge/deploy authorization. #21 is stacked on #17; #31 is stacked on #28. PR #17's candidate deploy workflow still triggers on push to main. |
| P0 | FAILED — public LIVE (latest recorded, not rerun here) | Run 49018774221 remains 1/4: apex/www HTTP 200 but release_sha null; 56 findings across 29 routes; media 0/10. After authorized publication require fresh 4/4, exact SHA on both hosts, 29/29 one-main/canonical, 10/10 HTTP/MIME/SHA and 5/5 playback. |
| P1 | CANDIDATE — PR #17 | Exact-head CI, sitemap and lockfile SUCCESS; broad 95-file candidate. Real staging PostgreSQL/TLS/RLS/grants, SMTP, legal consent, trusted-edge and serving-origin/trigger proof remain outstanding. |
| P1 | CANDIDATE — PR #21 | Exact-head CI and sitemap SUCCESS; synthetic request-gate composition tests only. Keep disabled until real proxy isolation, rate/bot policy, staging RLS/grants, SMTP and legal approval. |
| P1 | CANDIDATE — PR #31 | Exact-head CI and sitemap SUCCESS; manual hero playback/accessibility change stacked on PR #28. Browser E2E and authentic media remain unproven. |

# CUBAFOOD.CA — task queue

# CUBAFOOD.CA — task queue

## Current P0/P1 queue — 2026-12-14 02:31 HNE

| Priority | Status | Next action / acceptance |
|---|---|---|
| P0 | BLOCKED — owner | Resolve issue #22 explicitly: A = agricultural initiative in Matanzas, or B = separate restaurant with distinct legal identity, canonical domain/repository, and owner-approved current menu. No inferred choice. |
| P0 | BLOCKED — source/rights | Obtain exactly five authentic MP4s and five JPG posters with provenance, rights, and consent; verify all 10 against `deploy/cubafood-media.sha256` using existing PR #20 tooling. Public latest check: 0/10. |
| P0 | BLOCKED — operator evidence | Authorized read-only inspection of actual serving origin, repo/ref, build SHA, trigger, active image, rollback and media volume. Main currently documents MochaHost; PR #19 claims Coolify/Contabo but its own gate says the current configuration was not inspected. No reset or secret access. |
| P0 | BLOCKED — explicit authorization | PR #19 and stacked PR #23 remain draft. Require separate owner approval to merge and deploy; green CI is not permission and not LIVE proof. PR #2 is already merged and requires no further merge. |
| P0 | FAILED — public LIVE | Latest health: apex/www HTTP 200 but release SHA null; latest pages: 56 findings/29 pages; latest media: 0/10. After authorized release, require fresh 4/4 workflow gates, exact expected SHA on both hosts, 29/29 canonical and one-main checks, 10/10 HTTP/MIME/SHA, and 5/5 video playback. |
| P1 | BLOCKED — intake #17/#21 | Keep separate from release. Require approved FR/EN/ES privacy/consent, staging PostgreSQL/SMTP, trusted-edge/origin isolation, RLS/grants and TAKATAK #161 contract proof. |

PR #2 CI evidence: run `38037453652` / job `114170766921` SUCCESS; branch `codex/mochahost-ssh-ipv4` exists, but PR #2 is merged. Current main `028cdce1a4874e24e93baca764ba188f346e3435`.

Competitor context: CARE She Produces Too is a Matanzas sector comparator; IRACUBA and Mandao are adjacent commercial delivery benchmarks, not direct competitors to scope A. Do not copy their menu, price, payment, delivery or coverage promises.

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
