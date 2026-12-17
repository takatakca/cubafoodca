# CUBAFOOD.CA — task queue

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
| P0 | BLOCKED — owner access to Coolify app `azuneijc8tgcpodlva3ps0vd` + merge of PR #19 | 2026-12-11: owner keeps the Contabo/Coolify origin (no DNS or hosting change). Live re-checked: `release_sha` null, 10/10 media 404. Needs: merge #19, `SOURCE_COMMIT` or build `VITE_CUBAFOOD_RELEASE_SHA`, 10 media on the Coolify build, redeploy, then 4 green public evidence jobs. See `AGENT_HANDOFF.md`. 2026-12-10: public site = `main` source built on Contabo without `VITE_CUBAFOOD_RELEASE_SHA` and without the 10 media; media intact on MochaHost and pinned in `deploy/cubafood-media.sha256`. See `LIVE_ORIGIN_EVIDENCE_20261210.md`. |
| P1 | DONE on branch `claude/sweet-brown-u1intp` (unmerged) | Deploy workflow no longer depends on public media: SSH fallback to active MochaHost release, SHA-256 verified; public build fingerprint script + tests in CI. |
| P2 | OWNER EVIDENCE | Add verified land area, institutional approvals, partner identities, operational reports or crop/aid figures only when documented. |

Do not equate UI checks with server-side abuse controls; #14 remains a gate until the approved migration is independently proven.

---

## Historical audit evidence from PR #16 (through 2026-12-14)

The preceding main instructions take precedence. The following is preserved historical evidence, not a replacement for current operational instructions; revalidate all gates before action.

## 2026-12-14 03:27 EST — cycle 3/3: remaining gates / handoff

| Gate | Verified result | Next dependency |
|---|---|---|
| Original media | 0 artifacts in each of runs 48657318062, 48657703659, 49018774221; manifest has 10 file hashes | Owner supplies authentic originals + provenance/rights; PR20 verifier must pass 10/10 |
| Google Drive | `DISABLED_BY_ADMIN`; `NOT_AVAILABLE`; `installed=false`; no action available | Admin must enable/allow Drive; no sync currently possible |
| Release path | main workflow push-to-main + manual; PR19 manual only | Operator inspects serving Coolify app, reconciles webhook and MochaHost workflow, proves rollback |
| Live SHA / public compliance | latest PR19 public proof #49018774221 = 1/4; SHA null, pages 56 findings, media 0/10 | Authorized correct release, then fresh 4/4 public campaign |
| Product scope | #22 OPEN, explicit A/B choice missing | Owner records decision; no commerce implementation before it |
| Intake / master API | #14 and #161 closed `not_planned`; underlying approvals/contracts remain unproven | Legal/privacy, trusted-edge, isolated staging PG/RLS, SMTP and master API contract acceptance |

No public campaign repeat without a material origin/build/media change. No merge, deployment, DNS, secret, reset, database, intake, payment, order or email.

## 2026-12-14 03:24 EST — cycle 2/3: candidate gates

| PR | Exact-head CI / sitemap | Interpretation |
|---|---|---|
| #16 `e224fb4` | #49243880288 / #49243880254 SUCCESS | Notes branch only |
| #17 `d80c534` | #48720287324 / #48720287438 SUCCESS; service-lock #48720287449 SUCCESS | Candidate; separate public proof failed |
| #18 `b80bf7f` | #48673113101 / #48673113166 SUCCESS | No LIVE proof |
| #19 `d8516d7` | #49018780518 / #49018780525 SUCCESS | Public proof #49018774221 FAILED 1/4 |
| #20 `b14c879` | #49201585729 / #49201585718 SUCCESS | Offline staged-media fixtures only |
| #21 `c07a17f` | #49204701470 / #49204701352 SUCCESS | Offline/synthetic intake tests only |
| #23 `0c31c65` | #49231965668 / #49231965729 SUCCESS | Offline source-attestation fixtures only |

All seven PRs remain OPEN/DRAFT/UNMERGED. PR19 public terminal evidence: apex+www SHA is null; 56 findings on 29 pages (28 duplicate main landmarks and 28 missing canonicals); media 0/10; client source fingerprint 7/7 is not server SHA. No public campaign repeat absent material change.

CUBAFOOD #22 remains OPEN without an explicit A/B product-scope choice. CUBAFOOD #14 and TAKATAK #161 are CLOSED / `not_planned`; closure is not approval or implementation. Keep intake and master integration disabled; no commerce work without the owner gate.

## 2026-12-14 03:21 EST — cycle 1/3: latest release baseline

| Gate | Current evidence | Queue state |
|---|---|---|
| Main source | `028cdce1a4874e24e93baca764ba188f346e3435` | Verified HEAD |
| Main CI | #38951431302 SUCCESS, 2026-10-16, exact SHA | Historical only |
| Sitemap | #38951431292 SUCCESS, 2026-10-16, exact SHA | Historical only |
| MochaHost | #38951431325 SUCCESS, 2026-10-16, exact SHA | Historical only |
| Browser QA | #38951538410 SUCCESS, 2026-10-16, exact SHA | Historical only |
| Current public health/SEO | Session DNS failed for apex and www; browser open inaccessible | UNVERIFIED; do not claim LIVE |

Do not treat the October production run as a current December release. Keep `main` untouched; documentation-only publication remains on PR #16 branch.

## 2026-12-14 03:06 EST — cycle 3: authentic media availability and Drive connector

**Result: media restoration and Drive synchronization remain blocked by missing inputs/access; no files or production assets were changed.**

- Direct GitHub artifact inventory returned **0 artifacts** for media inventory run `48657318062`, media hash run `48657703659`, and latest public proof run `49018774221`. No original media archive is downloadable from those Actions runs.
- The release candidate manifest `deploy/cubafood-media.sha256` on PR #19 specifies exactly 10 files: five `field-1..5-poster.jpg` images and five `field-1..5.mp4` videos, each pinned by SHA-256. This is the required integrity source, not a substitute for the files.
- PR #20 remains **OPEN / DRAFT / UNMERGED**, head `b14c87988671620ce0a30b8b3980b63df2512ce6`, based on PR #19 `d8516d7b012d010f2bcb69db6b86969c57186ed7`. Its `scripts/verify-staged-field-media.mjs` accepts a local controlled directory, rejects symlinks/non-regular or changing files, and checks each exact manifest SHA-256. Command after originals are delivered through an approved source: `node scripts/verify-staged-field-media.mjs <media-directory>`. Its green CI fixtures do not prove that any original has been recovered; no staged-media run is possible until the ten files exist.
- Google Drive: no callable Google Drive connector/tool is exposed to this session (`ALL_TOOLS` search returned no Drive action). Existing continuity evidence records the exact connector blocker as `DISABLED_BY_ADMIN`, `installation_policy=NOT_AVAILABLE`, `installed=false`; therefore no Drive documents were read back or synchronized. **No Drive sync is claimed.** No reconnect, installation request or workaround was attempted.
- Cycle 2 documentation publication: PR #16 branch commit `fe9d831c618cc6b8bec684a79bd3ca67f02c0c55`; exact-SHA CI [49240916463](https://github.com/takatakca/cubafoodca/actions/runs/49240916463) **SUCCESS** and sitemap [49240916515](https://github.com/takatakca/cubafoodca/actions/runs/49240916515) **SUCCESS**. These validate only the notes branch; no production deployment is implied.
- Google Drive note synchronization is the specific unavailable action; GitHub continuity notes are the available record and are being kept current on PR #16 only.

### Next executable action when owner inputs become available
Provide the ten authentic originals, together with source/provenance/publication rights, in an approved controlled staging directory. Run the PR #20 verifier above and require **10/10** exact SHA-256 matches. Then validate the same files in the actual build/served volume (correct MIME and public HTTP/SHA checks) only after the serving origin/build/rollback path has been verified. Until those owner inputs/access exist, avoid repeating the public campaign. No merge, deployment, DNS, host, secret, database, form, payment, purchase or email action.

## 2026-12-14 03:05 EST — cycle 2: product-scope and release-path gate verified

**Result: NO-GO for release or commerce; no owner decision or hosting change was inferred.**

- [Issue #22](https://github.com/takatakca/cubafoodca/issues/22) remains **OPEN** and the latest recorded owner gate is still unresolved: no explicit A/B identity decision is present in the latest comments. The repository's current content is an agricultural Canada–Cuba initiative in Matanzas; that supports the historical A interpretation but does not authorize deciding for the owner. Keep restaurant menu/cart/checkout/payment/delivery out of this repository unless B is explicitly confirmed and a distinct legal business, canonical domain/repository and approved menu source are supplied.
- Direct workflow comparison confirms the deployment conflict: `.github/workflows/deploy-mochahost.yml` on `main` has `push: branches: [main]` plus `workflow_dispatch`; the same file at PR #19 branch `claude/sweet-brown-u1intp` is `workflow_dispatch` only and says MochaHost is secondary pending owner cutover. Do not merge #19, change triggers, or alter runbooks until an operator verifies the app actually serving apex/www, its repo/ref, build SHA source, webhook/autodeploy, media volume, active release and rollback.
- `main` remains `028cdce1a4874e24e93baca764ba188f346e3435`. Same-SHA main CI/Sitemap/MochaHost/Browser QA runs `38951431302`/`38951431292`/`38951431325`/`38951538410` are all **2026-10-16 historical successes**, not current release proof.
- Cycle 1 documentation publication: PR #16 branch commit `0748a5b6c40b41c13cfc65ebcfc9e29986bc9da1`; exact-SHA CI [49240742863](https://github.com/takatakca/cubafoodca/actions/runs/49240742863) **SUCCESS** (build, offline release contract, smoke tests, i18n storage tests, browser-QA syntax, TypeScript, lint and manual recovery tests all completed successfully); exact-SHA sitemap [49240743208](https://github.com/takatakca/cubafoodca/actions/runs/49240743208) **SUCCESS**. These are documentation-branch checks only; they do not deploy.
- Public evidence remains the terminal attempt 14 documented above (1/4). No new public probe was triggered: no origin/build/media source change has been verified, so a further repeated public check would not be a meaningful new test.

### Precise owner/operator gate
Read-only inspect the actual Coolify resource historically associated with CUBAFOOD (`azuneijc8tgcpodlva3ps0vd`, host reference `209.145.49.63`) and prove whether it serves apex/www. Record its repository, branch, deployed SHA/image, build context and SHA exposure, webhook, media volume, active/previous releases and tested rollback. Reconcile it with the main MochaHost push trigger and PR #19 manual-only workflow. No control-plane access for that operation is available here. The ten authentic media originals and publication rights/provenance must then be supplied through an approved controlled path; only after 10/10 manifest verification can the public campaign be repeated. Intake/privacy/edge/staging/SMTP/TAKATAK gates remain independent.

## 2026-12-14 02:30 EST — fresh public LIVE proof attempt 14 (terminal, 1/4)

**Status: NOT LIVE-certified / NO-GO.** No production release, merge, DNS, host, data, intake, secret, payment, or email action was taken.

- Source run: [Public production evidence 49018774221](https://github.com/takatakca/cubafoodca/actions/runs/49018774221), latest **attempt 14**, completed 2026-12-14 07:30:55 UTC (02:30:55 EST). Workflow head is candidate PR #19 SHA `d8516d7b012d010f2bcb69db6b86969c57186ed7`; the expected published `main` remains `028cdce1a4874e24e93baca764ba188f346e3435`.
- `public-health` **FAIL** (job 151470348471): apex and www `/healthz` both return `release_sha:null`; expected exact main SHA `028cdce1a4874e24e93baca764ba188f346e3435`.
- `public-pages` **FAIL** (job 151470345316): 56 findings on 29 pages — 28 pages have two `<main>` landmarks and 28 pages have no expected canonical link.
- `public-media` **FAIL** (job 151470396308): all 10 field media URLs fail HTTP/MIME checks; **0/10** verified.
- `public-source` **SUCCESS** (job 151470349432): 7/7 client assets match the current main build. This does **not** identify the active server release or prove that server SHA is current.
- Overall public evidence: **1/4 jobs green**. This is a newer terminal attempt than the previous attempt 11 recorded below; findings are unchanged. Do not rerun the public campaign until the serving origin/build SHA and authentic media inputs have materially changed.
- Candidate-only checks remain distinct: PR #19 SHA `d8516d7...` has CI [49018780518](https://github.com/takatakca/cubafoodca/actions/runs/49018780518) and sitemap [49018780525](https://github.com/takatakca/cubafoodca/actions/runs/49018780525) green. These do not deploy or certify the public origin. PR #16 documentation CI/Sitemap at prior head `4e4c1b66...` passed [49232603445](https://github.com/takatakca/cubafoodca/actions/runs/49232603445) / [49232603603](https://github.com/takatakca/cubafoodca/actions/runs/49232603603); this note update requires its own fresh PR checks.

### Independent next step, not executable from this session
Operator must first identify the application actually serving apex/www (Coolify candidate vs MochaHost runbook), verify repository/branch/build source/webhook/active release and rollback, and provide the 10 authentic media files to a controlled staging location for PR #20's SHA-256 verifier. Until then, no merge, trigger change, or deployment. PR #17/#21 consent, legal, trusted-edge, real staging database/RLS, SMTP and TAKATAK contract gates remain separate; keep intake disabled.

## 2026-12-14 ~02:06 EST — follow-up checkpoint: PR #23 verified; runbook conflict identified

**Overall: NOT 100% finalized / NOT LIVE-certified.** No production changes.

### Fresh exact-head validations
- PR #16 documentation head `353cdb1fa3fb0dc0192ef7104dbf4423e9336caa`, OPEN/DRAFT/UNMERGED, base `main` `028cdce1a4874e24e93baca764ba188f346e3435`: CI [49231970781](https://github.com/takatakca/cubafoodca/actions/runs/49231970781) **SUCCESS**; Sitemap [49231970901](https://github.com/takatakca/cubafoodca/actions/runs/49231970901) **SUCCESS**. The five continuity files have been read back from this head.
- PR #19 head `d8516d7b012d010f2bcb69db6b86969c57186ed7`, OPEN/DRAFT/UNMERGED: CI [49018780518](https://github.com/takatakca/cubafoodca/actions/runs/49018780518) and Sitemap [49018780525](https://github.com/takatakca/cubafoodca/actions/runs/49018780525) SUCCESS.
- PR #20 head `b14c87988671620ce0a30b8b3980b63df2512ce6`, stacked on #19: CI [49201585729](https://github.com/takatakca/cubafoodca/actions/runs/49201585729) and Sitemap [49201585718](https://github.com/takatakca/cubafoodca/actions/runs/49201585718) SUCCESS; offline staged-media verifier only, no actual original media fetched or restored.
- PR #21 head `c07a17f765fb947551af99ebf67c6c133af73334`, stacked on #17: CI [49204701470](https://github.com/takatakca/cubafoodca/actions/runs/49204701470) and Sitemap [49204701352](https://github.com/takatakca/cubafoodca/actions/runs/49204701352) SUCCESS; strict intake request boundary tests and disposable PostgreSQL/simulated SMTP only, no real edge/DB/mail proof.
- PR #23 head `0c31c65e54638ddac0b365a75ad1cf326f0fc3c3`, stacked on #19: CI [49231965668](https://github.com/takatakca/cubafoodca/actions/runs/49231965668) and Sitemap [49231965729](https://github.com/takatakca/cubafoodca/actions/runs/49231965729) SUCCESS. It detects clean checkout vs true no-Git archive vs dirty/nested/broken Git metadata; refuses provider SHA/SOURCE_COMMIT when a checkout is present but cannot be attested. Five offline fixtures pass. This is not cryptographic archive attestation or evidence of an active deployed release.
- PRs #16–#21 and #23 remain OPEN/DRAFT/UNMERGED. No submitted review approvals.

### Latest public proof remains failed
PR #19 public evidence [49018774221](https://github.com/takatakca/cubafoodca/actions/runs/49018774221), attempt 11:
- health: apex and www HTTP 200 but `release_sha:null`, expected main `028cdce1a4874e24e93baca764ba188f346e3435`;
- pages: 56 issues across 29 pages (28 duplicate `<main>`, 28 missing canonical);
- media: 0/10 authentic media pass HTTP/MIME/URL;
- source: fresh 7/7 client assets compatible with main, server identity not assessed.
Overall **1/4**. Do not rerun before origin/build/media changes. Browser/network access from this runtime is unavailable; the Actions runner GET logs are the current public evidence.

### Deployment documentation conflict — unresolved, do not auto-correct
Read authoritative `docs/DEPLOYMENT.md` and `docs/DECISIONS.md` from current main:
- they designate MochaHost cPanel / Node Passenger as production runtime and describe push-to-main as the automatic MochaHost deployment trigger;
- PR #19's workflow version removes that push trigger (manual-only);
- public-origin evidence and health/media probes identify Contabo/Coolify at `209.145.49.63`, app UUID `azuneijc8tgcpodlva3ps0vd`, but the actual Coolify resource/webhook/current SHA/volume/rollback have not been inspected.
This is a material runbook and release-path conflict. Do not edit `DEPLOYMENT.md` / `DECISIONS.md`, merge #19 or change a trigger until the operator verifies the actual serving resource, Coolify webhook, MochaHost status and rollback target, then selects one canonical deployment path.

### Owner/operator blockers and precise actions
1. Read-only inspect Coolify project CUBAFOOD, app `azuneijc8tgcpodlva3ps0vd`, host historically identified `209.145.49.63`: verify that the resource actually serves apex/www, repository/branch/main, deployed commit/image, build pack/context/commands, webhook/autodeploy, served media volume, active/previous release and usable rollback.
2. Fix server release identity at build time. Coolify `SOURCE_COMMIT` is Runtime-only by default; if used for Vite, set **Advanced → Build → Source commit availability → Available during build** and rebuild. Alternative: inject `VITE_CUBAFOOD_RELEASE_SHA` as a build-time value identical to the complete commit being built. PR #23 makes modified/unverified checkout cases fail closed.
3. Obtain ten authentic field media files from an approved source. Historical Actions runs `48657318062`, `48657703659`, and latest proof `49018774221` have no attached artifacts. Stage originals in a controlled location and run PR #20 `node scripts/verify-staged-field-media.mjs <directory>`; require 10/10 manifest SHA-256, then verify the built/served volume and public HTTP/MIME.
4. Reconcile main's push-to-MochaHost trigger, PR #19 manual-only workflow and the unknown Coolify trigger; prove rollback before any merge likely to autodeploy.
5. After the approved release, run a fresh 4/4 public campaign: exact health SHA on apex+www, 29 pages with exactly one canonical + one main, 10/10 media HTTP 200/MIME/SHA-256, fresh client fingerprint.

### Separate PR #17/#21 intake gates
Real edge must be proven as sole ingress, stripping client-supplied proof header, injecting its own, blocking direct origin and enforcing anti-abuse/rate limits. Legal/privacy/consent FR/EN/ES, retention/transfers, isolated staging PostgreSQL schema/RLS/grants/migrations, SMTP mailbox receipt, worker operations and TAKATAK #161 contract remain independent gates. Keep `INTAKE_SERVER_ENABLED=false`.

### Drive and no-communications record
Google Drive is `DISABLED_BY_ADMIN`, `installation_policy=NOT_AVAILABLE`, `installed=false`; Library root and semantic searches return no CUBAFOOD Drive files. No Drive read-back or sync is claimed. Gmail targeted search returns no relevant authorization threads. No email sent.
No merge, approval, deployment, Coolify/host/DNS/media/DB/RLS/SMTP mutation, payment, personal-data sharing or reset. Status **NOT COMPLETE / NOT LIVE-certified**.
## 2026-12-14 01:59 EST — fresh continuation audit (PRs #16–#21, latest public attempt 11)

**Project status: NOT 100% finalized / NOT LIVE-certified.** Main is unchanged and the latest public production proof remains 1/4 green. No merge, deployment or production mutation was made.

### Current published main and release evidence
- `main` = `028cdce1a4874e24e93baca764ba188f346e3435`, unchanged. GitHub branch metadata: `protected=false`, no required status checks. Same-SHA main CI [38951431302](https://github.com/takatakca/cubafoodca/actions/runs/38951431302), Sitemap [38951431292](https://github.com/takatakca/cubafoodca/actions/runs/38951431292), and MochaHost deployment [38951431325](https://github.com/takatakca/cubafoodca/actions/runs/38951431325) are historical 2026-10-16 runs, not a current deployment. No later same-SHA main deployment run was found in Actions.
- Main's `.github/workflows/deploy-mochahost.yml` still triggers on push to `main` plus manual dispatch. PR #19's candidate version changes that secondary workflow to manual-only. Actual Coolify auto-deploy/webhook behavior is unverified.
- Direct public opens of `https://cubafood.ca/healthz`, `https://www.cubafood.ca/healthz`, and `/sitemap.xml` remain inaccessible from this web runtime; local container DNS also could not resolve the hostnames. These are tool/runtime access limitations, not proof that the website is offline. Use the fresh GitHub runner GET evidence below.

### PRs and exact-head CI
- PR #16 documentation: OPEN / DRAFT / UNMERGED at `7511e02aee598ae42272a9b4fc4eb95196811c6c`, based on main. Its exact-head CI [48894772509](https://github.com/takatakca/cubafoodca/actions/runs/48894772509) and Sitemap [48894772515](https://github.com/takatakca/cubafoodca/actions/runs/48894772515) SUCCESS.
- PR #17 application/intake: OPEN / DRAFT / UNMERGED at `d80c534a30b82d0ad2ad3cf420b0a866db1ba16e`, based on main. Its exact-head CI [48720287324](https://github.com/takatakca/cubafoodca/actions/runs/48720287324), Sitemap [48720287438](https://github.com/takatakca/cubafoodca/actions/runs/48720287438), and service-lock [48720287449](https://github.com/takatakca/cubafoodca/actions/runs/48720287449) SUCCESS. Keep `INTAKE_SERVER_ENABLED=false`.
- PR #18 isolated release SHA: OPEN / DRAFT / UNMERGED at `b80bf7f3b2dc5eaff42046cb35c43bdc407da8b6`; exact-head CI [48673113101](https://github.com/takatakca/cubafoodca/actions/runs/48673113101) and Sitemap [48673113166](https://github.com/takatakca/cubafoodca/actions/runs/48673113166) SUCCESS; no exact-head public proof.
- PR #19 public hotfix: OPEN / DRAFT / UNMERGED at `d8516d7b012d010f2bcb69db6b86969c57186ed7`, based on main. Exact-head CI [49018780518](https://github.com/takatakca/cubafoodca/actions/runs/49018780518) and Sitemap [49018780525](https://github.com/takatakca/cubafoodca/actions/runs/49018780525) SUCCESS.
- PR #20 staged-media integrity: OPEN / DRAFT / UNMERGED at `b14c87988671620ce0a30b8b3980b63df2512ce6`, stacked on PR #19 head `d8516d7b012d010f2bcb69db6b86969c57186ed7`. Exact-head CI [49201585729](https://github.com/takatakca/cubafoodca/actions/runs/49201585729) and Sitemap [49201585718](https://github.com/takatakca/cubafoodca/actions/runs/49201585718) SUCCESS. Adds an offline local file checker for the pinned ten-media manifest; it rejects missing/altered/symlink/non-regular files and uses synthetic fixtures. It does not download/copy/restore originals, upload assets, or deploy. Run it only against an owner-approved, controlled staging/build/served directory after authentic originals are supplied.
- PR #21 intake request-gate follow-up: OPEN / DRAFT / UNMERGED at `c07a17f765fb947551af99ebf67c6c133af73334`, stacked on PR #17 head `d80c534a30b82d0ad2ad3cf420b0a866db1ba16e`. Exact-head CI [49204701470](https://github.com/takatakca/cubafoodca/actions/runs/49204701470) and Sitemap [49204701352](https://github.com/takatakca/cubafoodca/actions/runs/49204701352) SUCCESS. It tests activation/consent/row/trusted-header validation before lazy service creation, rejects body proof/header smuggling and alternate client headers; tests are offline with synthetic requests/fake services, plus the disposable PostgreSQL regression step. No real edge, database, SMTP or production traffic was exercised.
- Review submissions on PRs #19, #20 and #21 are empty. Neither stacked PR is merged; do not treat stacked test success as release or production evidence.

### Latest public LIVE proof — PR #19 run 49018774221, attempt 11
Latest attempt completed 2026-12-14 02:49:49 UTC (2026-12-13 21:49:49 EST). Exact jobs:
- `public-health` **FAIL**: both `cubafood.ca` and `www.cubafood.ca` return HTTP 200 but `release_sha:null`; expected main `028cdce1a4874e24e93baca764ba188f346e3435`.
- `public-pages` **FAIL**: aggregate result **56 findings across 29 pages** — 28 pages have two `<main>` landmarks and 28 are missing the expected canonical link. The candidate code's offline SSR gate passes, but it is not published.
- `public-media` **FAIL**: all 10 `field-1..5.mp4` / `field-1..5-poster.jpg` URLs fail HTTP/MIME/URL checks; **0/10**.
- `public-source` **SUCCESS, freshly run in this attempt**: 7/7 client assets match `main` exactly or after normalization; the log explicitly says the server release is not assessed.
Thus the live proof remains **1/4**, with three failures. No rerun is justified until origin/build/media state changes.

### Media source and artifacts
- Read-only metadata lookup returned **no GitHub Actions artifacts** for historical media inventory run `48657318062`, media hash run `48657703659`, or latest public proof `49018774221`. GitHub therefore has no downloadable original-media archive from those runs.
- The ten-file source of truth is `deploy/cubafood-media.sha256`; the public URLs remain 0/10. Historic notes report copies on MochaHost, but this pass did not re-enter that server or retrieve them. Matt/operator must identify and approve the actual original-media source and transfer path. PR #20's offline verifier can then check exact bytes in the controlled target directory.

### Coolify source-SHA build requirement — current official documentation
Coolify documentation currently confirms `SOURCE_COMMIT` identifies the deployed Git commit but is excluded from the build by default. If CUBAFOOD relies on it for the Vite-embedded `/healthz.release_sha`, the operator must inspect the actual app and set **Advanced → Build → Source commit availability → Available during build**, then create a new build. Alternative: explicitly provide `VITE_CUBAFOOD_RELEASE_SHA` as a build-time value equal to the full commit being built. Do not use a guessed or runtime-only SHA.
Sources: https://coolify.io/docs/applications/configuration/advanced and https://coolify.io/docs/applications/configuration/environment-variables.

### Exact owner/operator blockers and next actions
1. Inspect, read-only, Coolify project **CUBAFOOD**, app UUID `azuneijc8tgcpodlva3ps0vd`, historically identified host `209.145.49.63`: confirm this is the resource actually serving apex/www; repo `takatakca/cubafoodca`, branch `main`, deployed commit/image, build pack/base directory/build command, build-time SHA source, webhook/auto-deploy, actual media volume/path, active/previous release and an available rollback target. Do not expose secrets.
2. Obtain the ten **authentic** originals from an approved source; do not substitute or fabricate. Put them into the actual build path `public/media/cubafood/` or the verified served volume. Run PR #20's `node scripts/verify-staged-field-media.mjs <directory>`; require 10/10 exact manifest hashes, then verify the same bytes and MIME in the built/served output.
3. Reconcile the deployment route: current main still push-triggers MochaHost; PR #19 makes that workflow manual-only; Coolify webhook remains unknown. Select one release route and document rollback before any merge likely to trigger auto-deploy.
4. Apply the standing Matt/TAKATAK operational mandate only to the verified application and release path. The PR #19 description records the delegated operational mandate, but this session still cannot inspect the Coolify control plane or independently prove the live rollback; no deployment or merge was performed.
5. After the authorized release, run a fresh public evidence campaign: both apex and www health exact SHA; all 29 routes with exactly one canonical and one `main`; all 10 media HTTP 200, expected MIME and SHA-256; fresh client-source fingerprint. Require all 4 jobs green before LIVE certification.

### PR #17 / #21 independent intake gates
- PR #21's offline request gate tests do not prove the real edge strips client-supplied proof headers, blocks direct-origin traffic, or enforces rate/bot policy. Operator must verify proxy is sole ingress, strips inbound proof values, injects its own secret proof and enforces policy.
- Legal/controller/privacy notice and consent approvals FR/EN/ES, retention/deletion/transfers, real isolated staging PostgreSQL schema/RLS/grants/migrations, SMTP test-mailbox receipt, worker scheduling/monitoring and TAKATAK #161 contract remain unverified external gates. Keep `INTAKE_SERVER_ENABLED=false`.

### Drive and communications
- Google Drive connector: `DISABLED_BY_ADMIN`, `installation_policy=NOT_AVAILABLE`, `installed=false`. Library root listing returns zero files; no prior CUBAFOOD Drive notes can be read back or updated through this session. **No Drive sync/read-back is claimed.**
- Targeted Gmail search since 2026-12-11 for CUBAFOOD/cubafood.ca/Coolify/Contabo/PR #19–#21 returned zero threads. No review approvals are recorded.
- No merge, review approval, deployment, Coolify/Contabo/MochaHost mutation, DNS change, media transfer, secrets access, database/RLS/migration, SMTP/form/worker action, purchase/payment, personal-data sharing or email was performed. Status remains **NOT COMPLETE / NOT LIVE-certified**.
## 2026-12-11 18:02 EST — continuation re-audit (fresh main, PR and public proof)

**Overall result: NOT 100% finalized / NOT LIVE-certified.** No production deployment was authorized or performed.

### Current Git state and CI
- Published `main` remains `028cdce1a4874e24e93baca764ba188f346e3435`, unchanged; GitHub branch metadata still reports `protected=false`, no required status checks. The only same-SHA MochaHost deployment on main remains historical run [38951431325](https://github.com/takatakca/cubafoodca/actions/runs/38951431325) from 2026-10-16; it is not today's production evidence.
- PR #16 documentation branch is OPEN / DRAFT / UNMERGED at `59006fb6dec10d6b2d339ad51654c628da27b8c0`. Its exact-head CI [48847827540](https://github.com/takatakca/cubafoodca/actions/runs/48847827540) and Sitemap [48847827431](https://github.com/takatakca/cubafoodca/actions/runs/48847827431) both SUCCESS.
- PR #17 remains OPEN / DRAFT / UNMERGED at `d80c534a30b82d0ad2ad3cf420b0a866db1ba16e`; CI [48720287324](https://github.com/takatakca/cubafoodca/actions/runs/48720287324), Sitemap [48720287438](https://github.com/takatakca/cubafoodca/actions/runs/48720287438), and service-lock [48720287449](https://github.com/takatakca/cubafoodca/actions/runs/48720287449) are SUCCESS on that head. Legal/privacy, trusted-edge, isolated staging PostgreSQL/RLS/migrations, SMTP and worker acceptance, and TAKATAK #161 contract remain separate blockers. Keep `INTAKE_SERVER_ENABLED=false`.
- PR #18 remains OPEN / DRAFT / UNMERGED at `b80bf7f3b2dc5eaff42046cb35c43bdc407da8b6`; CI [48673113101](https://github.com/takatakca/cubafoodca/actions/runs/48673113101) and Sitemap [48673113166](https://github.com/takatakca/cubafoodca/actions/runs/48673113166) are SUCCESS; no exact-head public proof is recorded.
- PR #19 is the current public hotfix candidate, OPEN / DRAFT / UNMERGED at `05c5e74ebc330c6157d6f1e2be93d76725e01eb3`. Compared with prior head `d86a5720b9efde52adee1745265a4f48ce55ad52`, it is 8 commits ahead / 0 behind: six implementation/test commits address the single-main-landmark and canonical checks, plus the Coolify release-gate document and worklog update. Exact-head CI [48875278711](https://github.com/takatakca/cubafoodca/actions/runs/48875278711) and Sitemap [48875278841](https://github.com/takatakca/cubafoodca/actions/runs/48875278841) are SUCCESS. Its local/CI test reports SSR canonical/main passing for 29 pages, query variants and both 404s; that is candidate evidence only, not deployed production acceptance.

### Freshest public production evidence (read-only)
The current Actions listing contains no public proof newer than [48875268920](https://github.com/takatakca/cubafoodca/actions/runs/48875268920), run on PR #19 head `05c5e74ebc330c6157d6f1e2be93d76725e01eb3` at 2026-12-11 21:03:45–21:04:10 UTC (16:03:45–16:04:10 EST). All four jobs ran:
- `public-health`: **FAIL** — `https://cubafood.ca/healthz` HTTP 200, but `release_sha:null`; expected current main `028cdce1a4874e24e93baca764ba188f346e3435`.
- `public-pages`: **FAIL** — stopped at `Expected exactly one main landmark at /agriculture` (public HTML still has two `<main>` landmarks there). As the script stops at this first assertion, this run did not complete the later per-page canonical assertions.
- `public-media`: **FAIL** — all ten `field-1..5.mp4` / `field-1..5-poster.jpg` URLs returned 404 or incorrect media type/URL; 0/10 verified against `deploy/cubafood-media.sha256`.
- `public-source`: **SUCCESS** — 7/7 client assets match the `main` build exactly or after normalization; the log explicitly says **server release not assessed**.
The prior PR #17 public proof attempt 4 [48720282886](https://github.com/takatakca/cubafoodca/actions/runs/48720282886), at 16:01 EST, independently confirmed apex and www health SHA null, page canonical/landmark failures, and media 0/10. Browser/web direct opens of the homepage and `/healthz` remain inaccessible from this environment; do not equate that tool limitation with an outage.

### Coolify: precise source-SHA build requirement
Read-only comparison still shows main's MochaHost workflow triggers on push to main plus manual dispatch; PR #19 changes that secondary workflow to manual-only. Coolify's actual webhook/auto-deploy, deployed image/SHA, build context and real rollback remain unverified in its console.

Current official Coolify documentation confirms:
- `SOURCE_COMMIT` is a predefined variable containing the deployed Git commit, but the default **Source commit availability** is **Runtime only (preserves cache)**, so it is excluded from the build.
- If relying on `SOURCE_COMMIT` for CUBAFOOD's embedded `/healthz.release_sha`, the operator must inspect the actual app and set **Advanced → Build → Source commit availability → Available during build**, then run a new build/deployment. Do not assume it is already enabled.
- Alternative: set build-time `VITE_CUBAFOOD_RELEASE_SHA` to the exact full commit SHA actually built. If multiple sources exist, they must agree; a missing, malformed or mismatched SHA must fail closed.
Official references: https://coolify.io/docs/applications/configuration/advanced and https://coolify.io/docs/applications/configuration/environment-variables.

### Exact owner/operator blockers and next actions
1. Matt/authorized hosting operator: inspect Coolify project **CUBAFOOD**, app UUID `azuneijc8tgcpodlva3ps0vd`, host `209.145.49.63`. Confirm exact public app/resource, repository `takatakca/cubafoodca`, branch `main`, deployed commit/image, build pack/base directory/commands, `SOURCE_COMMIT` build-time setting or exact explicit SHA variable, auto-deploy webhook, volumes serving `/media/cubafood/`, active/previous release and a tested *available* rollback target. Read settings only first; do not reveal/copy secrets.
2. Confirm the ten authentic source files from an owner-approved source and restore them into `public/media/cubafood/` before build or a verified served volume. Require exact manifest SHA-256 and correct HTTP MIME; do not create placeholders or assume the historic MochaHost copy will automatically appear on Contabo.
3. Decide/reconcile one release trigger across Coolify and GitHub. Main currently push-triggers MochaHost; PR #19 makes it manual-only; Coolify's push hook is unknown. Record the selected path and rollback.
4. Obtain Matt's separate explicit approval for **merge PR #19 only** and for **deploying the resulting exact main SHA to the verified Coolify app**. These are separate authorizations. Do not merge/deploy PR #17 with it and do not cut DNS over to MochaHost.
5. After the approved release, rerun a fresh four-job public proof. Require apex and www `/healthz` exact SHA, all 29 pages/forms/404 with one canonical and exactly one `main` landmark per valid page, 10/10 media HTTP 200 + expected MIME + SHA-256, and fresh source fingerprint. Any failure means no LIVE certification.

### Drive, owner approvals and safety
- Google Drive connector now reports `DISABLED_BY_ADMIN`, `installation_policy=NOT_AVAILABLE`, `installed=false`. Library search for the two named CUBAFOOD Drive notes returned no accessible files. A prior GitHub comment records that an earlier session wrote/read those Drive notes, but this session cannot independently read them back or update them. **No Drive sync/read-back is claimed for this pass.**
- PR #17–#19 review submissions are empty. Targeted Gmail search for current-day CUBAFOOD/cubafood.ca/Coolify/PR #19/this candidate SHA returned zero threads. No owner authorization found in the accessible records.
- No merge, approval, deployment, Coolify/Contabo/MochaHost mutation, DNS change, source-media transfer, database/RLS/migration, SMTP/form/worker action, purchase/payment, personal-data sharing or email was performed. Status remains **NOT COMPLETE / NOT LIVE-certified**.
## 2026-12-11 13:27 EST — continuation re-check (read-only production proof)

**Status: NOT 100% finalized / NOT LIVE-certified. Do not mark complete.**

- Published `main` remains `028cdce1a4874e24e93baca764ba188f346e3435`. The GitHub branch endpoint reports `protected=false`, protection disabled, and no required status-check contexts. The same-SHA main CI [38951431302](https://github.com/takatakca/cubafoodca/actions/runs/38951431302), Sitemap [38951431292](https://github.com/takatakca/cubafoodca/actions/runs/38951431292), and MochaHost deployment [38951431325](https://github.com/takatakca/cubafoodca/actions/runs/38951431325) are historical successes from 2026-10-16, not a current deployment.
- PR #16 remains OPEN / DRAFT / UNMERGED at `a53af82bd743e336c9ca9765240775134383fd56`; its exact-head CI [48843141109](https://github.com/takatakca/cubafoodca/actions/runs/48843141109) and Sitemap [48843140822](https://github.com/takatakca/cubafoodca/actions/runs/48843140822) both SUCCESS.
- PR #17 remains OPEN / DRAFT / UNMERGED at `d80c534a30b82d0ad2ad3cf420b0a866db1ba16e`; exact-head CI [48720287324](https://github.com/takatakca/cubafoodca/actions/runs/48720287324), Sitemap [48720287438](https://github.com/takatakca/cubafoodca/actions/runs/48720287438), and service-lock [48720287449](https://github.com/takatakca/cubafoodca/actions/runs/48720287449) SUCCESS. Its independent legal/privacy/trusted-edge/staging-PostgreSQL-RLS/migrations/SMTP-worker/TAKATAK contract gates remain open. Keep `INTAKE_SERVER_ENABLED=false`.
- PR #18 remains OPEN / DRAFT / UNMERGED at `b80bf7f3b2dc5eaff42046cb35c43bdc407da8b6`; exact-head CI [48673113101](https://github.com/takatakca/cubafoodca/actions/runs/48673113101) and Sitemap [48673113166](https://github.com/takatakca/cubafoodca/actions/runs/48673113166) SUCCESS. No exact-head public LIVE proof is recorded.
- PR #19 remains OPEN / DRAFT / UNMERGED at `d86a5720b9efde52adee1745265a4f48ce55ad52`; exact-head CI [48813991017](https://github.com/takatakca/cubafoodca/actions/runs/48813991017) and Sitemap [48813991460](https://github.com/takatakca/cubafoodca/actions/runs/48813991460) SUCCESS.

### Latest public LIVE evidence — unchanged failure
The latest Actions run list contains no later public proof than [48813976556](https://github.com/takatakca/cubafoodca/actions/runs/48813976556), attempt 3, last updated 2026-12-11 17:46:37 UTC (12:46:37 EST). Logs were read for each job:
- `public-source`: SUCCESS. It compares public client-bundle fingerprints only; it does not prove server release identity.
- `public-health`: FAILURE. GET `https://cubafood.ca/healthz` returned HTTP 200, `ok:true`, `service:cubafood-web`, but `release_sha:null`; expected current published main `028cdce1a4874e24e93baca764ba188f346e3435`.
- `public-pages`: FAILURE. The public smoke script reports “Expected exactly one canonical link”; current result has no canonical link for the checked page.
- `public-media`: FAILURE. All ten `field-{1..5}-poster.jpg` and `field-{1..5}.mp4` objects fail as HTTP 404 or incorrect media type; verified 0/10 against `deploy/cubafood-media.sha256`.
Direct web opens of `https://cubafood.ca/` and `/healthz` were inaccessible to this browser tool. That is a tool-access limitation, not proof that the origin is down.

### Deployment-path conflict and exact owner/operator blocker
Read-only workflow-file comparison confirms that `main`'s MochaHost workflow is push-to-main plus `workflow_dispatch`, while PR #19 changes that secondary path to `workflow_dispatch` only. The actual Coolify webhook/auto-deploy configuration, active deployed SHA, build context and tested rollback are not accessible through the current GitHub connection. No current same-SHA main deployment appears in the Actions listing.

**Owner/operator next action (must happen before PR #19 merge/deploy):**
1. Open Coolify project **CUBAFOOD**, app UUID `azuneijc8tgcpodlva3ps0vd`, server `209.145.49.63`; verify the configured repository `takatakca/cubafoodca`, branch `main`, active deployed SHA, build context/source-commit availability, webhook/auto-deploy mode and a tested rollback target.
2. Ensure the build receives the verified deployed SHA (for example `SOURCE_COMMIT` or `VITE_CUBAFOOD_RELEASE_SHA`, with mismatch rejection); do not invent or manually guess a release SHA.
3. Restore all ten authentic files listed in `deploy/cubafood-media.sha256` to `public/media/cubafood/` before build or to the verified served volume; check HTTP status, MIME type and SHA-256 for each.
4. Reconcile one intentional deployment route across the actual Coolify trigger, main's push-triggered MochaHost workflow and PR #19's manual-only candidate. Record the chosen route and rollback.
5. Explicitly authorize **PR #19 only** for merge and intended deployment. Keep PR #17 separate.
6. After the authorized release, require every public proof job green: exact `/healthz.release_sha`, canonical/main-landmark checks across the expected routes, 10/10 media MIME+SHA-256 and client source fingerprint. Only then certify LIVE.

### Authorizations, staging and records
- Review submissions on PR #17, #18 and #19 are empty. A targeted Gmail search for recent CUBAFOOD/cubafood.ca/Coolify/PR #19 authorization threads returned zero threads. No owner release approval surfaced.
- Google Drive plugin status remains `DISABLED_BY_ADMIN`, installation policy `NOT_AVAILABLE`, `installed=false`. Drive notes were **not** read or updated; no Drive sync is claimed.
- No merge, review approval, deployment, Coolify/Contabo/MochaHost mutation, DNS change, remote media write, database/RLS/migration action, SMTP/form/worker operation, purchase/payment, personal-data sharing or email was performed.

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


## 2026-12-11 09:28 EST / approximately 14:28 UTC — fresh PR, exact-head CI and public proof recheck

- Re-read the five continuity files at documentation HEAD `e95c5a1a653c62b8ab04b95d6bb53d7cbd57175e` before this update. Published `main` is unchanged at `028cdce1a4874e24e93baca764ba188f346e3435`.
- Documentation PR #16 was still OPEN/DRAFT and unmerged. Exact-head CI [48687163389](https://github.com/takatakca/cubafoodca/actions/runs/48687163389) is now **SUCCESS** on `e95c5a1a653c62b8ab04b95d6bb53d7cbd57175e`; exact-head sitemap [48687163412](https://github.com/takatakca/cubafoodca/actions/runs/48687163412) is **SUCCESS**. This subsequent documentation commit must receive its own exact-head checks.
- PR #17 is OPEN/DRAFT/UNMERGED at current head `d80c534a30b82d0ad2ad3cf420b0a866db1ba16e`, base main unchanged. Exact-head CI [48720287324](https://github.com/takatakca/cubafoodca/actions/runs/48720287324), sitemap [48720287438](https://github.com/takatakca/cubafoodca/actions/runs/48720287438), PR service-lock [48720287449](https://github.com/takatakca/cubafoodca/actions/runs/48720287449), and push service-lock [48720282875](https://github.com/takatakca/cubafoodca/actions/runs/48720282875) are **SUCCESS**. Its freshest public LIVE proof [48720282886](https://github.com/takatakca/cubafoodca/actions/runs/48720282886), measured 2026-12-11 11:00:47–11:00:50 UTC (06:00 EST), is **FAILURE (1/4 jobs)**: public-source succeeds; apex and www `/healthz` are HTTP 200 but `release_sha:null` instead of current main; 29 pages + 3 forms and expected unknown-journal 404 are GET-checked (1,258 internal links), but **28/29** pages fail canonical and main-landmark checks; all ten `field-{1..5}-poster.jpg` / `field-{1..5}.mp4` assets are HTTP 404/incorrect media, **0/10** verified.
- PR #18 remains OPEN/DRAFT/UNMERGED at `b80bf7f3b2dc5eaff42046cb35c43bdc407da8b6`. Its exact-head CI [48673113101](https://github.com/takatakca/cubafoodca/actions/runs/48673113101) and sitemap [48673113166](https://github.com/takatakca/cubafoodca/actions/runs/48673113166) remain **SUCCESS**; its tested SHA injection is local/candidate evidence only. No push/public-LIVE proof run was returned for this exact head, so no production claim is made for PR #18.
- PR #19 remains OPEN/DRAFT/UNMERGED at `da584fb1e4672b8945255271f022bf5ce3395460`. Exact-head CI [48683374838](https://github.com/takatakca/cubafoodca/actions/runs/48683374838) and sitemap [48683374784](https://github.com/takatakca/cubafoodca/actions/runs/48683374784) remain **SUCCESS**. Its later public proof [48683366793](https://github.com/takatakca/cubafoodca/actions/runs/48683366793), measured 2026-12-11 about 14:09 UTC (09:09 EST), is **FAILURE (1/4 jobs)**: public-source succeeds; `/healthz` returns HTTP 200 with `release_sha:null` rather than current main; public page smoke fails because the canonical link is absent (expected exactly one, found zero); all ten pinned field-media assets fail HTTP/media-type validation, **0/10**.
- No submitted review exists on PRs #17, #18 or #19. Latest targeted Gmail search for CUBAFOOD/cubafood.ca/Coolify/current public-origin evidence returned no threads; no explicit owner approval was found. Google Drive discovery again reports `DISABLED_BY_ADMIN`, `NOT_AVAILABLE`, `installed:false`; no Drive connector action is available, so Drive notes were not read or updated.
- An independent direct `curl` probe from this runtime could not resolve `cubafood.ca` or `www.cubafood.ca` (outbound DNS unavailable). Do not represent this environment's failed DNS lookup as a site failure; the dated GitHub Actions runner evidence above is the current public HTTP evidence.
- Exact owner/hosting action remains: inspect Coolify project `CUBAFOOD`, app `azuneijc8tgcpodlva3ps0vd`, server `209.145.49.63`; confirm repo/branch/active SHA and a tested rollback target; make build-time source SHA available; restore all ten originals matching `deploy/cubafood-media.sha256` into the build/served volume; resolve the conflict with the MochaHost runbook and PR #18's Coolify-vps2 handoff; then explicitly authorize **PR #19 only** for merge/deploy. Do not change DNS or deploy before that authorization. After an authorized release, require all four PR #19 public evidence jobs to pass, including exact `/healthz` SHA, all 29 canonical/main-landmark checks and 10/10 media hashes.
- This does **not** close the separate PR #17 legal/consent/trusted-edge, staging PostgreSQL/RLS/least-privilege roles, versioned migration, SMTP test-mailbox acceptance, worker entrypoint/scheduler, privacy/controller/retention/processor/transfer, or TAKATAK #161 contract gates. Keep `INTAKE_SERVER_ENABLED=false`; no remote SQL, SMTP, intake POST, worker schedule, merge, deployment, DNS/hosting change, purchase/payment or email occurred. Status remains **NOT 100% LIVE-verified**.


## 2026-12-11 11:48 EST / 16:48 UTC — latest PR #19 proof rerun and deployment-trigger reconciliation

- Re-read the five continuity files on documentation HEAD `f485666aba4fc3ad541a73b65f21df54e747f41c` before this refresh. Published `main` remains `028cdce1a4874e24e93baca764ba188f346e3435`; PR #16 remains OPEN/DRAFT/UNMERGED.
- PR #16 documentation HEAD `f485666aba4fc3ad541a73b65f21df54e747f41c`: exact-head CI [48803346151](https://github.com/takatakca/cubafoodca/actions/runs/48803346151) and sitemap [48803346479](https://github.com/takatakca/cubafoodca/actions/runs/48803346479) both **SUCCESS**.
- PR #17 remains OPEN/DRAFT/UNMERGED at `d80c534a30b82d0ad2ad3cf420b0a866db1ba16e`; exact-head CI [48720287324](https://github.com/takatakca/cubafoodca/actions/runs/48720287324), sitemap [48720287438](https://github.com/takatakca/cubafoodca/actions/runs/48720287438), and service-lock [48720287449](https://github.com/takatakca/cubafoodca/actions/runs/48720287449) are **SUCCESS**. Latest public run [48720282886](https://github.com/takatakca/cubafoodca/actions/runs/48720282886), attempt 3, again failed at approximately 09:55 EST: both hosts HTTP 200 with `release_sha:null`; 28/29 pages fail canonical/main-landmark requirements; public media 0/10.
- PR #18 remains OPEN/DRAFT/UNMERGED at `b80bf7f3b2dc5eaff42046cb35c43bdc407da8b6`; exact-head CI [48673113101](https://github.com/takatakca/cubafoodca/actions/runs/48673113101) and sitemap [48673113166](https://github.com/takatakca/cubafoodca/actions/runs/48673113166) remain **SUCCESS**. No exact-head public LIVE proof is present in the current Actions evidence; candidate SHA injection tests remain non-production evidence.
- PR #19 has advanced since the last documentation entry and is now OPEN/DRAFT/UNMERGED at `d86a5720b9efde52adee1745265a4f48ce55ad52`, base main unchanged. Exact-head CI [48813991017](https://github.com/takatakca/cubafoodca/actions/runs/48813991017) and sitemap [48813991460](https://github.com/takatakca/cubafoodca/actions/runs/48813991460) are **SUCCESS**. The latest candidate also records regeneration of `src/routeTree.gen.ts` to avoid dirty-tree/rebuild issues; PR #19's latest handoff reports two successive local builds clean, local `/healthz` exact-SHA and 29 SSR canonicals. These are local candidate checks only.
- Fresh read-only public proof [48813976556](https://github.com/takatakca/cubafoodca/actions/runs/48813976556), attempt 2, completed **FAILURE** at 2026-12-11 16:48:48 UTC / 11:48 EST (3 failed jobs, public-source success): `cubafood.ca/healthz` returned HTTP 200 but `release_sha:null`, expected `028cdce1a4874e24e93baca764ba188f346e3435`; public-pages failed because it expected exactly one canonical link but found zero; all ten pinned field media objects returned HTTP 404/incorrect media type, **0/10**. Public-source fingerprint succeeded but is not server release identity.
- Deployment workflow reconciliation read directly from GitHub: on current `main`, `.github/workflows/deploy-mochahost.yml` is active and configured for both `push: branches: [main]` and `workflow_dispatch`. On PR #19 head `d86a5720...`, that workflow is changed to `workflow_dispatch` only, explicitly described as a secondary MochaHost path held until an owner cutover decision. Therefore merging PR #19 changes the MochaHost workflow trigger; it does not itself prove a Coolify deployment or establish the Coolify webhook. Owner/hosting admin must verify the actual Coolify auto-deploy trigger and ensure there is one intentional release path before merging.
- The current GitHub connection can inspect public workflow definitions and proof logs, but exposes no Coolify/Contabo control plane. Latest PR #19 handoff comment explicitly states that no Coolify/Contabo access or merge authorization was available to that operator. No submitted review exists on PRs #17, #18 or #19. Targeted Gmail search for CUBAFOOD/Coolify/current origin/PR #19 within the last two days returned no authorization or staging-approval thread.
- Google Drive remains `DISABLED_BY_ADMIN`, `NOT_AVAILABLE`, `installed:false`; no Drive access/action is available. Drive notes were not read or updated; do not claim sync.
- **Exact owner/operator action**: in the actual Coolify/Contabo control plane, open project `CUBAFOOD`, app `azuneijc8tgcpodlva3ps0vd` on `209.145.49.63`; confirm repo `takatakca/cubafoodca`, branch `main`, deployed commit and webhook/auto-deploy mode; record and test the rollback target; choose the build-time SHA mechanism (e.g. `SOURCE_COMMIT` or `VITE_CUBAFOOD_RELEASE_SHA` with exact-SHA fail-closed validation); make all ten files from `deploy/cubafood-media.sha256` available under `public/media/cubafood/` before build or verified served volume; reconcile the push-triggered MochaHost workflow on current main with PR #19's manual-only candidate and the Coolify webhook; then give explicit authorization for **PR #19 only** and the intended deployment operation. Do not merge, deploy, or alter DNS before this.
- After owner-authorized release, run the Coolify release and require fresh public evidence: exact `/healthz.release_sha` equality with the deployed SHA, all 29 canonical/main-landmark checks, 10/10 correct media MIME + SHA-256, and source fingerprint. Do not treat local build checks or CI green as LIVE proof.
- Independent PR #17 gates remain distinct: signed legal/controller/privacy/retention/processor/transfer approval, trusted-edge anti-abuse approval, authorized staging PostgreSQL schema/RLS/least-privilege reconciliation and versioned migrations, SMTP test mailbox acceptance, worker entrypoint/scheduler and operations ownership, and TAKATAK #161 contract. Keep `INTAKE_SERVER_ENABLED=false` until these gates and separate production authorization pass.
- No merge, deploy, Coolify/Contabo/MochaHost change, DNS, remote media write, production DB/RLS, SMTP send, real intake POST, worker schedule, purchase/payment or email was performed. Status remains **NOT 100% LIVE-verified**.


## 2026-12-11 11:52 EST / 16:52 UTC — continuation recheck (no production changes)

- Current refs re-read: `main` remains `028cdce1a4874e24e93baca764ba188f346e3435`. PR #16 remains OPEN/DRAFT at docs head `c28032442f4de926b21d34a19e98bc760070c526`; its exact-head CI [48829511530](https://github.com/takatakca/cubafoodca/actions/runs/48829511530) and sitemap [48829511411](https://github.com/takatakca/cubafoodca/actions/runs/48829511411) completed SUCCESS.
- PR #17 remains OPEN/DRAFT at `d80c534a30b82d0ad2ad3cf420b0a866db1ba16e`; CI [48720287324](https://github.com/takatakca/cubafoodca/actions/runs/48720287324), sitemap [48720287438](https://github.com/takatakca/cubafoodca/actions/runs/48720287438), service-lock [48720287449](https://github.com/takatakca/cubafoodca/actions/runs/48720287449) SUCCESS. Public proof [48720282886](https://github.com/takatakca/cubafoodca/actions/runs/48720282886), attempt 3, remains FAILURE: public source fingerprint succeeds, but /healthz release SHA is null, 28/29 routes fail canonical/main-landmark tests, and media is 0/10.
- PR #18 remains OPEN/DRAFT at `b80bf7f3b2dc5eaff42046cb35c43bdc407da8b6`; CI [48673113101](https://github.com/takatakca/cubafoodca/actions/runs/48673113101) and sitemap [48673113166](https://github.com/takatakca/cubafoodca/actions/runs/48673113166) SUCCESS. No exact-head public proof run was found; no live claim is made.
- PR #19 remains OPEN/DRAFT at latest head `d86a5720b9efde52adee1745265a4f48ce55ad52`; exact-head CI [48813991017](https://github.com/takatakca/cubafoodca/actions/runs/48813991017) and sitemap [48813991460](https://github.com/takatakca/cubafoodca/actions/runs/48813991460) SUCCESS. Its latest read-only public evidence run [48813976556](https://github.com/takatakca/cubafoodca/actions/runs/48813976556), retry attempt 2 completed 2026-12-11 16:48:48 UTC / 11:48 EST, remains FAILURE: /healthz HTTP 200 but `release_sha:null` (expected main `028cdce1...`); page smoke expects exactly one canonical but found zero; all ten pinned media objects return HTTP 404/incorrect media type, 0/10; source fingerprint passes but identifies client assets only. No public production deployment is evidenced.
- Deployment config rechecked: current `main` has `.github/workflows/deploy-mochahost.yml` active on push to `main` and manual dispatch. PR #19 changes it to manual dispatch only. Coolify actual webhook/auto-deploy config cannot be inspected from available GitHub tools. This trigger conflict must be explicitly resolved by owner/hosting admin before merge so there is one known release path and rollback.
- No submitted reviews on PR #17, #18 or #19. Targeted Gmail search for CUBAFOOD/Coolify/origin/PR19 within two days returned no threads indicating owner authorization or staging approval. Google Drive plugin status remains `DISABLED_BY_ADMIN`, `NOT_AVAILABLE`, `installed:false`; no Drive read/write was possible and no Drive sync is claimed.
- Exact owner/operator next action: access Coolify project `CUBAFOOD`, app `azuneijc8tgcpodlva3ps0vd`, server `209.145.49.63`; confirm repository/branch, active deployed SHA, actual webhook trigger and tested rollback target; select and verify build-time source SHA mechanism; restore the ten SHA-pinned assets from `deploy/cubafood-media.sha256` into the build/served volume; reconcile MochaHost push-trigger versus PR #19's manual-only workflow and Coolify deploy trigger; then explicitly authorize **PR #19 only** for merge and the intended deployment. Do not merge/deploy/change DNS before that authorization. After authorized release, require all four public evidence jobs success, including exact /healthz SHA, all route canonicals/main landmarks, 10/10 MIME + SHA256 media and public-source fingerprint.
- Separate PR #17 blockers remain: legal/controller/privacy/purpose/retention/processor/transfer approvals; trusted-edge anti-abuse acceptance; authorized staging PostgreSQL schema/RLS/least-privilege reconciliation and versioned migrations; SMTP acceptance using a named staging test mailbox; worker entrypoint/scheduler/operations owner; and TAKATAK #161 contract. Keep `INTAKE_SERVER_ENABLED=false` until approved. No production DB/RLS, SMTP send, intake POST, worker schedule or production code deployment occurred.
- No merge, hosting/DNS mutation, remote media write, purchase/payment, personal-data sharing or email occurred. Status remains **NOT 100% LIVE-verified**.


## Current owner-gated queue — 2026-12-11 follow-up recheck

| Priority | Status | Exact next action / acceptance |
|---|---|---|
| P0 | BLOCKED — owner / Coolify operator | In project `CUBAFOOD`, app `azuneijc8tgcpodlva3ps0vd`, server `209.145.49.63`, verify repository/branch, active deployed SHA, actual webhook/auto-deploy setting, build context and tested rollback target. GitHub cannot inspect this control plane. |
| P0 | BLOCKED — selected build identity | Make the deployed commit SHA available at build time via a verified `SOURCE_COMMIT`, exact `VITE_CUBAFOOD_RELEASE_SHA` or verified Git context; reject mismatches. Require public `/healthz.release_sha` to equal the deployed SHA. |
| P0 | BLOCKED — authentic media restoration | Restore all ten assets from `deploy/cubafood-media.sha256` to `public/media/cubafood/` before build or the verified served volume; require correct MIME and SHA-256 for 10/10. |
| P0 | BLOCKED — deployment trigger decision | Main currently triggers MochaHost on push to main plus manual dispatch; PR #19 changes that workflow to manual-only. Owner must inspect the actual Coolify webhook, choose one release path, and verify rollback before merge. No trigger or branch-protection change made. |
| P0 | OWNER AUTHORIZATION REQUIRED — PR #19 only | Explicitly authorize PR #19 merge and intended deployment after steps above. Keep PR #17 out of the release. Then rerun all four public proof jobs and require 4/4 green before LIVE certification. |
| P0 | BLOCKED — PR #17 legal/security/staging | Signed privacy/controller/purpose/retention/processor/transfer approval; trusted-edge anti-abuse acceptance; isolated staging PostgreSQL schema/RLS/least-privilege and versioned migration evidence; authorized SMTP mailbox acceptance; worker operations/scheduler; TAKATAK #161 app-specific integration contract. Keep `INTAKE_SERVER_ENABLED=false`. |
| P1 | OBSERVED — GitHub branch policy | Main API currently reports `protected=false`, protection disabled and no required status checks. Owner/admin should decide the intended branch-protection policy; no policy was changed in this pass. |
| P1 | BLOCKED — Google Drive | Plugin remains `DISABLED_BY_ADMIN` / `NOT_AVAILABLE` / not installed; wait for admin enablement before attempting Drive note mirroring. GitHub remains the updated record; no Drive sync is claimed. |

Latest evidence: PR #19 public run [48813976556](https://github.com/takatakca/cubafoodca/actions/runs/48813976556) attempt 2 fails SHA/canonical/media (0/10); PR #19 exact-head CI [48813991017](https://github.com/takatakca/cubafoodca/actions/runs/48813991017) and sitemap [48813991460](https://github.com/takatakca/cubafoodca/actions/runs/48813991460) pass. PR #16 old documentation head [2914212](https://github.com/takatakca/cubafoodca/commit/2914212d3ed19b69ce62ada11bed58fb59f8537d) had green checks [48831587676](https://github.com/takatakca/cubafoodca/actions/runs/48831587676) and [48831587637](https://github.com/takatakca/cubafoodca/actions/runs/48831587637); any new documentation commit requires its own checks. PR reviews #17–#19 and targeted recent Gmail approval search show no approval evidence.


## Current verified blocker — 2026-12-11 12:46 EST

| Priority | Status | Exact next action / acceptance |
|---|---|---|
| P0 | FAILED — latest public production proof attempt 3 | [Run 48813976556](https://github.com/takatakca/cubafoodca/actions/runs/48813976556): `/healthz` returns HTTP 200 but `release_sha:null`; canonical expected one but observed zero; ten public field assets HTTP 404/wrong MIME, 0/10. Source fingerprint passes only client bundle. Do not claim LIVE. |
| P0 | BLOCKED — Coolify owner/operator | Inspect project CUBAFOOD / app `azuneijc8tgcpodlva3ps0vd` / server `209.145.49.63`; verify repo/branch/current SHA/build source/webhook/rollback. No access to this control plane in current GitHub connector. |
| P0 | BLOCKED — media + exact SHA | Supply build-time SHA and restore ten `deploy/cubafood-media.sha256` assets into build/served path; require exact health SHA and 10/10 correct media MIME+SHA256. |
| P0 | BLOCKED — one deployment path + authorization | Resolve main's push+manual MochaHost workflow against PR #19 manual-only and actual Coolify webhook; verify rollback, then explicitly authorize PR #19 only. No merge or deploy before this. |
| P0 | BLOCKED — separate PR #17 activation | Legal/privacy/controller/retention/transfer, trusted-edge, isolated staging PostgreSQL/RLS/roles/migrations, SMTP test mailbox, worker scheduler/operations and TAKATAK #161 contract; keep intake disabled. |
| P1 | OBSERVED — main branch rules | GitHub API reports unprotected branch and no required status checks. Owner/admin to decide branch protection; no changes made. |
| P1 | UNAVAILABLE — Google Drive | `DISABLED_BY_ADMIN`, `NOT_AVAILABLE`, not installed. No Drive sync was possible. |

Docs branch PR #16 current head before this note `8343a2f6a1d171411c2f70583d5c2996e7ae4c33` had exact-head CI [48836050447](https://github.com/takatakca/cubafoodca/actions/runs/48836050447) and sitemap [48836050565](https://github.com/takatakca/cubafoodca/actions/runs/48836050565) SUCCESS; next docs commit must receive its own checks.


## 2026-12-11 13:02 EST — latest verified state

| Priority | Status | Exact next action / acceptance |
|---|---|---|
| P0 | FAILED — current public proof unchanged | Latest [public proof #48813976556, attempt 3](https://github.com/takatakca/cubafoodca/actions/runs/48813976556): source fingerprint passes client bundle only; /healthz HTTP 200 but release_sha null; canonical expected one but found zero; all ten pinned poster/video media fail HTTP/MIME (0/10). Do not repeat this test without a production change. |
| P0 | BLOCKED — owner/operator Coolify access | Inspect CUBAFOOD app azuneijc8tgcpodlva3ps0vd at 209.145.49.63; verify repo/branch/live SHA/build context/webhook/rollback. GitHub cannot inspect the Coolify control plane. |
| P0 | BLOCKED — exact SHA + asset restoration | Inject exact deployed commit SHA at build time and restore all ten manifest assets into build/served path; validate exact public health identity and 10/10 media MIME+SHA256. |
| P0 | BLOCKED — single deployment path + authorization | Reconcile main push+manual MochaHost workflow with PR19 manual-only candidate and actual Coolify trigger; record rollback and explicitly authorize PR19 only before merge/deploy. |
| P0 | BLOCKED — independent PR #17 activation | Legal/privacy, trusted-edge, isolated staging PostgreSQL/RLS/migrations, SMTP mailbox acceptance, worker scheduler/ops, TAKATAK #161 contract. Keep INTAKE_SERVER_ENABLED=false. |
| P1 | OBSERVED — main branch protection | GitHub API reports protected=false and no required contexts; owner/admin to decide whether to enforce branch protection. No setting changed. |
| P1 | UNAVAILABLE — Drive | Google Drive connector DISABLED_BY_ADMIN / NOT_AVAILABLE / not installed; no sync is claimed. |

Docs PR #16 head before this checkpoint f2f6c132f9256dd1d65d80b3c766226ad5d9dcb8 passed CI [48840212613](https://github.com/takatakca/cubafoodca/actions/runs/48840212613) and Sitemap [48840213109](https://github.com/takatakca/cubafoodca/actions/runs/48840213109); the new documentation commit requires its own exact-head runs.
