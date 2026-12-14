## Current snapshot — 2026-12-14 14:34 HNE

**NON FINALISÉ — NOT CERTIFIED 100% LIVE.** main remains 028cdce1a4874e24e93baca764ba188f346e3435. Current open PR count is **14**, not 13: #16, #17, #18, #19, #20, #21, #23, #25, #26, #27, #28, #29, #30, #31. All exact-head CI/sitemap runs passed, but all are candidate evidence, not production release proof. Main same-SHA CI/sitemap/MochaHost runs 38951431302/38951431292/38951431325 are successful but dated 2026-10-16 and historical.

- PR #30 latest head 54995e86155ce0d66b5b0cabd012a5eb5d7b656f, OPEN/DRAFT/NON-MERGED; CI 49303838898 + sitemap 49303838932 SUCCESS. Workflow dispatch only; local built Nitro SHA preflight occurs before remote deployment mutation; no dispatch/deploy occurred. Main and PR #17 still have push-main deploy triggers; PR #19 is manual-only but lacks the #30 preflight.
- Issue #22 OPEN with 22 comments; Matt's explicit A/B product-scope decision remains absent.
- Latest full public campaign 49018774221 attempt 25 remains failed 3/4: release_sha null both hosts, 56 findings across 29 pages (28 duplicate main + 28 canonical failures), 0/10 media. Public-source 7/7 checks client assets only, not server identity. Five GETs this session were attempted but DNS failed before HTTP (curl code 6); no fresh HTTP status can be claimed.

P0 gates: owner A/B #22; read-only serving origin/source/build-SHA/trigger/active rollback/media volume; ten original media plus rights/provenance/consent; separate merge/deploy authorization; fresh 4/4 public proof after an authorized release. Keep #17/#21 staging PostgreSQL/RLS/grants, SMTP, FR/EN/ES consent, trusted-edge and TAKATAK #161 separate. See docs/SUCCESSOR_AUDIT_2026-12-14.md for the per-PR SHA table and exact logs.

---

## Current snapshot — 2026-12-14 (exact-head review)

**NOT COMPLETE — NOT CERTIFIED 100% LIVE.** Main remains `028cdce1a4874e24e93baca764ba188f346e3435`; no merge or deployment.

- #17: OPEN/DRAFT, head `d80c534a30b82d0ad2ad3cf420b0a866db1ba16e`; CI 48720287324, sitemap 48720287438, lockfile 48720287449 SUCCESS. Broad candidate; deploy workflow still has a push-to-main trigger.
- #21: OPEN/DRAFT, head `c07a17f765fb947551af99ebf67c6c133af73334`, stacked on #17; CI 49204701470 and sitemap 49204701352 SUCCESS. Synthetic fail-closed tests; real edge/staging/legal gates unproven.
- #31: OPEN/DRAFT, head `dd8e3ef67c84e51be96859311c3220cd6c7f0184`, stacked on #28 head `d7bfa1be119724ae6828b84c5e91f01a213192f4`; CI 49323222171 and sitemap 49323222165 SUCCESS. SSR/fixture tests only.
- Issue #22 remains OPEN; no owner A/B selection. Do not add restaurant commerce until B is confirmed and authoritative sources are supplied.
- Latest recorded public evidence remains 1/4 on run 49018774221: release_sha null on apex/www, 56 findings across 29 routes, 0/10 public media. No fresh public probe in this review.

Next gates: owner A/B; ten authentic media with rights/provenance/consent; authorized read-only origin/build/trigger/rollback/volume proof; real staging PostgreSQL/RLS/trusted-edge/SMTP/legal evidence; separate merge/deploy approval. See the exact-head review and A/B matrix in `docs/SUCCESSOR_AUDIT_2026-12-14.md`.

---

## Current snapshot — 2026-12-14 07:15 HNE

**NOT COMPLETE — NOT CERTIFIED 100% LIVE.** Main SHA `028cdce1a4874e24e93baca764ba188f346e3435`. Fresh public run 49018774221 attempt 25: health HTTP 200 but SHA null on apex/www; 56 findings across 29 pages; 0/10 authentic media. No deployment.

PR #29 head `33493eeda8a18e67adc1d093fd60bad6dcc06f02` and PR #30 head `8b21cd550ebb629bbaafba3e66b3851992512302` remain OPEN/DRAFT, exact-head CI/sitemap SUCCESS. #30 reconciles PR18's preflight with PR19's manual-only trigger. Main and production unchanged.

Blockers: #22 owner A/B, ten original media files/rights, Coolify/Contabo source/build/rollback/volume evidence, separate merge/deploy approval, browser origin context and DNS resolution. Drive journals synced and read back. No email, purchase, reset, logout, merge or deployment.

---

# CUBAFOOD.CA — project status

## Current snapshot — 2026-12-14 02:31 HNE

**NOT COMPLETE — NOT CERTIFIED 100% LIVE.** Current main SHA: `028cdce1a4874e24e93baca764ba188f346e3435`. Repository identity remains the Canada–Cuba agricultural development initiative in Matanzas, not an established restaurant ordering platform. Issue #22 remains OPEN; no explicit owner A/B decision is recorded.

- PR #2 is already merged; branch `codex/mochahost-ssh-ipv4` still exists at `d2005f2c57b7b1263504b7086eabd5c13cdb9696`. CI run `38037453652` and `verify` job `114170766921` SUCCESS; merge commit is an ancestor of main (90 ahead, 0 behind).
- Public evidence run `49018774221`: health HTTP 200 on apex/www but `release_sha=null`; fresh pages check 56 findings across 29 pages (duplicate main and missing canonical); fresh media check 0/10. The older 7/7 client fingerprint does not prove the server build.
- Origin is unresolved: main docs/workflow describe MochaHost; PR #19 changes that path to manual-only and labels Coolify/Contabo as current, but the actual Coolify application, trigger, active image, rollback and media volume were not inspected. Do not claim either as the verified current origin.
- PR #18–#21 and #23 remain OPEN/DRAFT. Green CI is not a live deployment. PR #23 is stacked on #19 and only hardens release-SHA attestation.
- Ten authentic field media and their rights/provenance remain unverified publicly. #17/#21 intake work remains gated by staging, consent/privacy, trusted-edge, RLS/grants, SMTP and TAKATAK #161.
- Competitor check: CARE She Produces Too is a Matanzas sector peer; IRACUBA and Mandao are commerce benchmarks, not direct competitors to the current agricultural scope.

**Next:** explicit owner A/B decision (#22); approved originals and rights; authorized read-only origin/build/rollback/volume evidence; separate PR #19/#23 merge and deploy approvals; then fresh 4/4 public verification, exact SHA on apex/www, 29/29 pages, 10/10 media and 5/5 video. No commerce implementation until scope and authoritative operating data are approved.

---


**Snapshot:** 2026-10-14. Repository: `takatakca/cubafoodca`; published branch: `main`.

## Last independently confirmed production baseline

- Full SHA `300997823d3fcd169543fee52244036f792f93f6`: [CI success](https://github.com/takatakca/cubafoodca/actions/runs/38610125815), [sitemap success](https://github.com/takatakca/cubafoodca/actions/runs/38610125840), [MochaHost production success](https://github.com/takatakca/cubafoodca/actions/runs/38610125772).
- That deployment checked SSH active release, HTTP health, 29 public routes and authentic project media.
- At session start, **0 open PRs**, **1 open local issue** (#14), former SSH issue #11 closed.
- A newer application commit `0c6565b95a9b0cfd1a1fd21904f89a72ecf5396b` adds exact SHA verification at `/healthz`; its CI and deployment must be evaluated separately.

## What exists

- Existing TanStack Start / React / Nitro / Vite editorial site for the Cuba–Canada agricultural collaboration, authentic field documentation and 29 public URLs.
- FR / EN / ES user interface; Cuba, Canada, farmers, partner and volunteer participation routes; documentary, journal, status and transparency pages.
- Supabase is CUBAFOOD-scoped operational submission storage, with anonymous browser INSERTs currently permitted; a lack of public SELECT does **not** prevent spam.
- GitHub Actions builds and deploys onto existing MochaHost Passenger/Node infrastructure. Site does not require Lovable runtime.
- Scope and facts: 24+ km denotes described corridor length **not area**; project coordination is not final government approval. Do not invent farm or approval metrics.

## What remains incomplete

- [#14](https://github.com/takatakca/cubafoodca/issues/14): approved privacy disclosure/consent, anti-abuse trusted edge, RLS/GRANT migration and staged tests.
- [TAKATAK master #161](https://github.com/takatakca/takatak-v1/issues/161): no live supported `cubafood` identity/entitlement/service event contract, so sign-in remains unavailable rather than fake.
- Browser/mobile/a11y and full end-to-end form tests still need verified staging coverage; Search Console account verification is external.

**Update 2026-10-14:** Last previously verified live SHA `69ea96f85ea8f55a0c84620d9bf9911509b605ae` ([CI](https://github.com/takatakca/cubafoodca/actions/runs/38614407296), [sitemap](https://github.com/takatakca/cubafoodca/actions/runs/38614407242), [deploy](https://github.com/takatakca/cubafoodca/actions/runs/38614407289)). A new read-only public smoke is being added to the release workflow; the new commit requires its own verification.

**New production baseline (2026-10-14):** `398cb40f04a846aa096409e4b243667f3f8a2c8b` passed [CI](https://github.com/takatakca/cubafoodca/actions/runs/38623971204), [sitemap](https://github.com/takatakca/cubafoodca/actions/runs/38623971435) and [MochaHost deployment](https://github.com/takatakca/cubafoodca/actions/runs/38623971248), including read-only public route acceptance. Storage-denied language switching protection is live. Any subsequent docs/code commit requires independent verification.

**Not 100% complete.** See `TASK_QUEUE.md` and `AGENT_HANDOFF.md`.

**Verification update — 2026-10-16:** `e3f766012d1184b7945539001d750acebe741ccb` has same-SHA successful CI [38625132202](https://github.com/takatakca/cubafoodca/actions/runs/38625132202), sitemap [38625132229](https://github.com/takatakca/cubafoodca/actions/runs/38625132229), MochaHost deploy [38625132193](https://github.com/takatakca/cubafoodca/actions/runs/38625132193), and headless Browser QA rerun [38625309171](https://github.com/takatakca/cubafoodca/actions/runs/38625309171). This update is a historical baseline, not proof of any subsequent commit.
