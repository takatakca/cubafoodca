# CUBAFOOD.CA — project status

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
