# CUBAFOOD.CA — project status

**Latest read-only snapshot: 2026-12-14.** Repository: `takatakca/cubafoodca`; release branch: `main`; current main SHA: `028cdce1a4874e24e93baca764ba188f346e3435` (last commit 2026-10-16).

## Final PR #30 exact-head re-check — 2026-12-14
Current HEAD `54995e86155ce0d66b5b0cabd012a5eb5d7b656f`, base PR #19, OPEN/DRAFT/unmerged. Exact-head CI [49303838898](https://github.com/takatakca/cubafoodca/actions/runs/49303838898) SUCCESS (job 151702932771, all 17 verification steps SUCCESS); exact-head Sitemap [49303838932](https://github.com/takatakca/cubafoodca/actions/runs/49303838932) SUCCESS (job 151702895060). This supersedes the preceding IN_PROGRESS snapshot and does not prove merge or production deployment. Main remains 028cdce1a4874e24e93baca764ba188f346e3435; PR #30 remains draft.

## Latest re-verification delta — PR #30 (2026-12-14)
The first notes commit was read back on the existing documentation branch; all four files contained the expected new sections. During the second GitHub re-check, PR #30 received concurrent commits: old HEAD `17f32878...` (CI 49300020333 + Sitemap 49300020297 SUCCESS) was superseded by `563836ec...` (CI 49303792386 CANCELLED; Sitemap 49303792389 SUCCESS), then by current HEAD `54995e86155ce0d66b5b0cabd012a5eb5d7b656f`. The current PR remains OPEN/DRAFT, based on PR #19; CI 49303838898 and Sitemap 49303838932 are IN_PROGRESS. Do not call PR #30 green on its current HEAD. Main remains unchanged at `028cdce1a4874e24e93baca764ba188f346e3435`; #22 remains OPEN.

## Current verification outcome — NOT FINALIZED
- 13 open pull requests, all DRAFT/unmerged: #16, #17, #18, #19, #20, #21, #23, #25, #26, #27, #28, #29, #30. Exact-head candidate CI/Sitemap statuses are documented in `AGENT_HANDOFF.md`; they do not attest to production.
- Main exact-SHA workflow history: CI 38951431302, Sitemap 38951431292, MochaHost Deploy 38951431325 SUCCESS on 2026-10-16 only.
- Existing public proof run 49018774221 is 1/4: public-health and public-pages and public-media failed; public-source passed client fingerprint only. Public health returned HTTP 200 but `release_sha:null` on apex and www; route acceptance found 56 findings across 29 pages (two `<main>` landmarks and no canonical on affected pages); authentic field media 0/10 (five MP4 + five JPG HTTP 404 or invalid URL/MIME).
- This session's direct DNS lookup failed with `Could not resolve host: cubafood.ca` / HTTP 000. No current direct HTTP status and no Coolify 503 were observed; do not interpret the runtime DNS failure as a site outage.
- Issue #22 remains OPEN; no explicit owner A/B identity decision. No commerce work is authorized.
- Issue #14 and master issue #161 are CLOSED administratively, but their bodies still define incomplete/legal/security/integration acceptance gates. Closure does not prove remediation.
- Google Drive is `DISABLED_BY_ADMIN` / `NOT_AVAILABLE`, Library search returned no project notes; no Drive update/read-back was possible in this session.
- No code release, merge, DNS, Coolify, database, SMTP, form submission, secret or production action was performed.

## Latest technical review
- The existing main sitemap generator enumerates static routes and published journal posts only, deduplicates output, and generates 29 current URLs; robots.txt allows crawlers and points to the sitemap. Localized FR/EN/ES variants share the same URL. Production public-pages proof nevertheless fails the canonical/landmark checks.
- Main `EditorialHero` still has autoplay/muted/loop video without a visible pause control or reduced-motion gate; main `VideoPlayer` does not explicitly catch a rejected `play()` promise. PR #25–#29 propose fixes but remain drafts. PR #27 async lazy-image decoding is likewise not merged. No Lighthouse/Core Web Vitals or live playback/performance results are available.
- Supabase public intake security is not certified: issue #14 body reports browser-side anonymous/authenticated INSERT with `WITH CHECK (true)`, no public SELECT, which does not prevent spam. Trusted-edge, legal consent, RLS/grants migration and staging proof remain unresolved.
- The TAKATAK contract remains unimplemented for `cubafood`; master #161 body says existing integration is scoped to `1lv`. Do not reuse it.

## Decision queue
1. Owner confirms #22 A/B product identity.
2. Operator provides authorized read-only proof of actual production origin, source/ref, build SHA, deployment trigger, rollback and media volume.
3. Supply ten authentic originals with provenance/rights/consents; require 10/10 manifest SHA-256 verification.
4. Obtain separate owner approvals for PR #19 merge and deployment.
5. Keep PR #17/#21 blocked pending approved legal/consent, trusted-edge anti-abuse, RLS/grants and actual staging PostgreSQL/SMTP tests.
6. Reconcile overlapping #28/#29 video files before any review/merge.
7. After an authorized release, repeat public proof requiring 4/4 jobs, exact SHA on both hosts, 29 good canonicals/one main, 10/10 verified media and accessible video playback.

**Drive sync:** unavailable in this session; no sync claimed.  
**Verdict:** NON FINALIZED / NO-GO LIVE.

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


## Verification update — 2026-12-13 (current; supersedes older snapshot)

- main remains 028cdce1a4874e24e93baca764ba188f346e3435.
- PR #17 remains OPEN/DRAFT at d80c534a30b82d0ad2ad3cf420b0a866db1ba16e. Exact-SHA CI 48720287324, sitemap 48720287438 and service-lock validation 48720287449 passed. CI logs confirm disposable PostgreSQL acceptance and simulated SMTP failure/retry cases; no remote staging or real mail.
- PR #19 remains OPEN/DRAFT at d8516d7b012d010f2bcb69db6b86969c57186ed7; CI 49018780518 and sitemap 49018780525 passed. Latest public evidence 49018774221 (attempt 11) is 1/4: release SHA null on apex/www, 56 page anomalies, 0/10 media; client asset comparison 7/7 does not assess server SHA.
- PR #20 remains OPEN/DRAFT at b14c87988671620ce0a30b8b3980b63df2512ce6, stacked on PR #19. CI 49201585729 and sitemap 49201585718 passed; 6/6 media verifier tests passed, including four new local-file cases. No original media staged.
- Google Drive search did not locate any of the ten original media files. Historically documented MochaHost storage is not currently accessible/confirmed; Coolify app azuneijc8tgcpodlva3ps0vd was not inspected in this session.
- Competitor benchmark refreshed against CARE Canada and Global Affairs Canada. See docs/COMPETITOR-CARE-SHE-PRODUCES-TOO-20261210.md; no third-party statistics were added to CUBAFOOD public content.

Production status: NOT LIVE / NOT CERTIFIED. Remaining gates: operator-confirmed host/source/build SHA/webhook/rollback/volume; ten authentic media files and 10/10 SHA; explicit approval to merge PR #19 and separately deploy; then fresh 4/4 public proof, exact SHA at both hosts, 29 canonical/main checks, and 10/10 HTTP/MIME/SHA checks. PR #17 additionally needs approved privacy/consent wording, trusted-edge anti-abuse, RLS/grants review, authorized PostgreSQL/SMTP staging, and TAKATAK #161. No DNS, merge, deploy, remote SQL, form POST, SMTP, purchase, payment, secret access or production mutation performed. Supabase free tier only; no paid plan.


## Additional security gate — 2026-12-13 (PR #21)

PR #21 adds a strict HTTP envelope parser and offline tests for body-proof/header smuggling, direct-origin requests without edge-injected proof, and alternate client header names. Code HEAD 93a3a40e passed CI 49204507086 and sitemap 49204507030. The follow-up WORKLOG-only HEAD is c07a17f; exact-head sitemap 49204701352 passed and exact-head CI 49204701470 was queued at last check.

This is not production edge certification. The proxy must strip client-supplied proof headers, inject its own secret, and be the only ingress. Production main's legacy direct Supabase intake path and browser-role grants remain until an authorized migration; the disposable PostgreSQL test is not remote proof. Keep intake disabled in PR17/21 until legal consent, trusted-edge, RLS/grants and authorized staging PostgreSQL/SMTP gates pass.


**PR #21 exact-head result:** c07a17f765fb947551af99ebf67c6c133af73334 now has CI 49204701470 SUCCESS and sitemap 49204701352 SUCCESS. The new strict-envelope/body-spoof/direct-origin/alternate-header tests pass. This remains offline application evidence only; production edge stripping, only-ingress enforcement and Supabase grant revocation remain unverified and blocked.


## Product identity — owner decision still open (issue #22)

The default-branch README/routes describe an agricultural development and Canada–Cuba participation platform, not an online food-ordering business. The field-to-family service is a future goal. A separate public Montréal “Cuba Food” fast-food listing has not been linked to this legal/project identity. Do not import its menu/prices/contact details or build commerce until the owner confirms identity and provides authoritative data. See https://github.com/takatakca/cubafoodca/issues/22. Current repository assumption: agricultural initiative (scope A); if a restaurant was intended, identify the correct repo/domain first.
