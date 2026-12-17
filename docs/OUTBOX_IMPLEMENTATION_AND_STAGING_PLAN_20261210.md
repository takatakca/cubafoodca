# Durable intake confirmation outbox — implementation and activation plan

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


**Updated:** 2026-12-10 (ChatGPT continuation)  
**Record:** `takatakca/cubafoodca`, documentation branch / draft PR #16  
**Application candidate reviewed:** PR #17, `cae83cd700c5d9d654e4745df16d53408f400929`  
**Status:** candidate implementation and disposable-database tests pass; NOT merged, deployed, staging-certified, or enabled in production.

## Evidence reviewed

- PR #17 currently remains a draft. Candidate CI [48669470469](https://github.com/takatakca/cubafoodca/actions/runs/48669470469), sitemap [48669470514](https://github.com/takatakca/cubafoodca/actions/runs/48669470514), and service-lock validation [48669470850](https://github.com/takatakca/cubafoodca/actions/runs/48669470850) completed successfully on the exact candidate head above.
- CI's disposable PostgreSQL test reports: five intake types, consent purposes, duplicate behavior, no-email case and role separation passed; both private-write failure cases rolled the registration transaction back; independent leases, bounded retry, stable receipt ID and recipient removal passed. The transport is simulated; the log explicitly says **no mail sent**.
- This is candidate-branch evidence only. PR #17 is not main and these checks do not establish any live DB, SMTP, worker schedule or deployed release.

## Current candidate implementation (do not duplicate)

1. `src/lib/intake.functions.ts` keeps the web intake endpoint closed unless `INTAKE_SERVER_ENABLED=true`, validates purpose-specific consent, and checks the trusted-edge proof before opening the DB service.
2. `src/lib/services.server.ts` validates one of the five intake schemas and performs the registration insert, both purpose-decision evidence writes, and confirmation-outbox insert in one PostgreSQL transaction. The web process uses a separate DB role and has no SMTP credentials.
3. `src/lib/confirmation-worker.server.ts` claims one eligible row with `FOR UPDATE SKIP LOCKED`, a UUID lease token and a five-minute lease. It increments attempts, applies exponential retry delay, stops after five attempts, clears recipients on acceptance/dead-letter, and fences updates by lease token.
4. `createServerServices()` provides separate worker-side PostgreSQL and Nodemailer services, TLS verification, and a stable RFC Message-ID derived from the outbox event UUID.
5. `docs/staging/confirmation-outbox.review.sql`, `intake-consent-evidence.review.sql`, and `app-role-grants.review.sql` are review-only SQL. They are not authorized migrations and are not applied to any remote database.

## Remaining engineering work before the outbox is production-ready

### A. Reconcile and version the database contract in authorized staging

- Obtain owner authorization for an isolated, nonproduction PostgreSQL/Supabase environment and a schema/role inventory. Run `inspect-intake-keys.review.sql` read-only first; capture table names, key types, constraints, extensions, existing policies and grants.
- Compare actual staging schema with all five Zod/table mappings and the insert/returning contract. Confirm the five registration primary-key types, uniqueness behavior for newsletter addresses, consent-event constraints, outbox indexes, and role ownership.
- Convert the reviewed SQL into ordered, versioned migrations only after reconciliation. Preserve private-schema isolation and least privilege: web role can insert the five intake rows, read only the key needed for `RETURNING`, append consent decisions and enqueue; worker role can claim/update only outbox columns and must not read registration or consent tables. No public SELECT or browser-side DB credentials.
- Check RLS as well as SQL grants. Verify public/anon/authenticated denial, service-role boundaries, app insert and key-return behavior, worker queue access, tenant/purpose isolation, rollback and repeatability. Review the legacy policies and explicitly plan any revocation only after replacement-path tests pass.
- Run positive and negative tests for all five form types, unknown/oversized fields, duplicate submissions, mismatched/denied consent, atomic rollback if either private write fails, transaction retry, concurrent claims, expired leases, capped attempts, dead letters and recipient deletion.

### B. Finish the worker lifecycle without coupling it to the request

- Keep SMTP completely out of the web request path. The request should return only after the registration, consent evidence and outbox intent commit atomically.
- Add a separately deployed/operated worker entry point and a bounded scheduler/poller only after staging approval. Use its own credentials and least-privilege role. Set a maximum batch size, concurrency limit, poll interval, timeouts, graceful shutdown and health/readiness checks. The web service must not start a background loop.
- Decide and document who owns monitoring, alerting, replay, queue retention and dead-letter review. Keep diagnostic metadata free of message body, credentials and unnecessary personal data.
- The current worker is **at-least-once**, not exactly-once: SMTP may accept a message and the DB acknowledgement may fail. A retry can therefore send again even with the same stable Message-ID; SMTP servers are not required to deduplicate on Message-ID. Before production, either use a transport with a documented idempotency key or define the duplicate/unknown-delivery reconciliation procedure and test it. Do not promise exactly-once delivery.
- Review the five-minute lease against actual timeout and worker runtime. Add a safe operational recovery for expired leases, repeated SMTP rejection, unknown provider outcome, and max-attempt dead letter. Ensure no sensitive recipient remains after terminal handling, while retaining only approved audit metadata.

### C. Prove SMTP in staging, with no production contacts

- Obtain protected staging-only SMTP settings and a named, explicitly authorized test mailbox. First run PostgreSQL TLS verification and SMTP connection/TLS/auth verification with sending disabled.
- Then run one controlled staging message for each language, followed by rejection, transient failure, retry, duplicate, worker restart, lease expiry, and “SMTP accepted / DB acknowledgement lost” scenarios. Confirm stable event/Message-ID, retry bounds, recipient removal, queue state, and audit evidence. Do not send during local CI; do not use participant records or production recipients.
- Keep `INTAKE_SERVER_ENABLED` false until legal/privacy approval, staged schema/RLS tests, trusted-edge configuration and SMTP acceptance all have written evidence. Keep the worker unscheduled until the SMTP and operations checks pass.

### D. Separate production authorization

Only after sections A–C pass: obtain explicit owner/legal sign-off for the controller, purposes, retention/deletion, transfers, privacy notice and consent copy; obtain a distinct production migration/merge/deployment/intake-enablement authorization; prepare backup and rollback; then observe real queue health and exact deployed SHA. No DNS/hosting change is implied by this plan.

## Current public-release gate (independent of outbox)

- Published `main` was re-read as `028cdce1a4874e24e93baca764ba188f346e3435`.
- Fresh public proof [48669462024](https://github.com/takatakca/cubafoodca/actions/runs/48669462024), run against PR #17 candidate `cae83cd...` but comparing public health to published main, failed both read-only jobs. Its health log observed HTTP 200, `ok:true`, service `cubafood-web`, but `release_sha:null` instead of main SHA `028cdce1...`. The public-pages log found the 29-page/3-form reads and unpublished-article 404 correct, but canonical URL validation failed on 28 pages. Failed jobs were queued for a fresh rerun; record their final outcome in the handoff before promotion.
- Prior origin inventory remains unresolved: public apex/www resolved to Contabo `209.145.49.63`; configured MochaHost target is `209.42.24.124`; ten authentic field assets are on MochaHost but absent from the public origin. Owner must choose/authorize the public host and asset restoration plan. Do not change DNS, hosting or deploy.

## Non-actions and recordkeeping

No production DB or RLS change, remote SQL, SMTP delivery, real form submission, worker schedule, merge, deploy, DNS/hosting mutation, purchase, payment or completion email was performed. This document is a plan/evidence record, not operational authorization.


## Additional release-source conflict discovered — PR #18 (2026-12-10)

- Draft PR #18 now has candidate head `b80bf7f3b2dc5eaff42046cb35c43bdc407da8b6`; exact-head CI [48673113101](https://github.com/takatakca/cubafoodca/actions/runs/48673113101) and sitemap [48673113166](https://github.com/takatakca/cubafoodca/actions/runs/48673113166) are SUCCESS. Its build-release tests (8 pass) and local Nitro HTTP probe verify a full build SHA supplied as `SOURCE_COMMIT`; the CI test served fixture SHA `ae9bc9d01a6fcf726e23d52522340df85895ac59`. This is local verification of candidate code, not a production release.
- PR #18's latest handoff cites a central deployment register (dated 2026-11-04) naming Coolify vps2 and branch `main`. Separately, repository `.github/workflows/deploy-mochahost.yml` still triggers on pushes to `main` and targets MochaHost. Previous origin evidence identifies public DNS at Contabo `209.145.49.63`, while configured MochaHost target is `209.42.24.124`. These sources do not establish which single system is authoritative; they indicate at least three deployment references and potentially competing main-branch triggers.
- Before any merge/deploy, owner and hosting administrator must inspect the actual Cuba Food resource and settle repository, branch, build provider, webhook/trigger, destination host, live origin and rollback route. Resolve/serialize duplicate deployment triggers only under explicit owner authorization. No DNS, Coolify, MochaHost, Contabo or GitHub production workflow setting was changed. PR #18 remains draft/unmerged and no owner approval is evidenced in its current review/comments.


## Latest status refresh — public release remains blocked (2026-12-10)

PR #17 has advanced to `c843cc9bb87d60b178b9891cef11582f968b1fe4`; exact-head CI [48686135554](https://github.com/takatakca/cubafoodca/actions/runs/48686135554), sitemap [48686135540](https://github.com/takatakca/cubafoodca/actions/runs/48686135540), and service-lock [48686135531](https://github.com/takatakca/cubafoodca/actions/runs/48686135531) pass. Its public proof [48686129841](https://github.com/takatakca/cubafoodca/actions/runs/48686129841) still fails: source fingerprint 7/7 matches main, but /healthz has release_sha:null on apex and www; 28 pages fail canonical and main-landmark checks; all 10 public field media assets return 404 (0/10).
 
PR #19 remains separate draft `da584fb1e4672b8945255271f022bf5ce3395460`, CI [48683374838](https://github.com/takatakca/cubafoodca/actions/runs/48683374838) and sitemap [48683374784](https://github.com/takatakca/cubafoodca/actions/runs/48683374784) pass; its public proof [48683366793](https://github.com/takatakca/cubafoodca/actions/runs/48683366793) failed the same public SHA/canonical/media gates. The PR #19 handoff documents the owner-only Coolify app `azuneijc8tgcpodlva3ps0vd` at `209.145.49.63`, rollback check, build-time source SHA and restoration of the ten hash-pinned assets, then explicit PR #19-only merge/deploy approval. No owner completion/approval was found in targeted Gmail searches. Drive remains disabled by admin. No remote changes performed.
 
Outbox/staging gates remain as described above; no production enablement or completion email.


## 2026-12-11 — independent public-release status update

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


## 2026-12-11 — release and activation gate recheck

The public-release blocker is unchanged: PR #19 remains draft at `d86a5720b9efde52adee1745265a4f48ce55ad52`; exact-head CI [48813991017](https://github.com/takatakca/cubafoodca/actions/runs/48813991017) and sitemap [48813991460](https://github.com/takatakca/cubafoodca/actions/runs/48813991460) pass, but latest public proof [48813976556](https://github.com/takatakca/cubafoodca/actions/runs/48813976556) fails the health release-SHA check, canonical check and all ten media checks (0/10). The source fingerprint passing only establishes the client bundle match, not the server's deployed SHA.

No activation is authorized: PR #17 remains a separate draft; no PR review submissions or recent Gmail owner-approval threads were found; Drive remains unavailable due to `DISABLED_BY_ADMIN` / `NOT_AVAILABLE`. Continue to keep `INTAKE_SERVER_ENABLED=false`. Do not run migrations, SMTP, real intake, or worker schedules until the owner/legal/staging gates enumerated in this plan have explicit approvals and recorded evidence.

Before any public release, the owner/operator must inspect Coolify app `azuneijc8tgcpodlva3ps0vd` on `209.145.49.63`, verify repository/branch/current SHA/webhook/build source and rollback, restore ten manifest media assets, reconcile push/manual MochaHost workflow behavior with Coolify, and explicitly authorize PR #19 only. Require all four public production evidence jobs green after deployment.


## 2026-12-11 12:46 EST — rechecked public release / activation remains blocked

Public proof [48813976556](https://github.com/takatakca/cubafoodca/actions/runs/48813976556), attempt 3, reran only the failed jobs and completed failure at 17:46:37 UTC. Health endpoint: HTTP 200, `ok:true`, `service:cubafood-web`, but `release_sha:null`; canonical smoke: expected exactly one, found zero; public media: all ten pinned field posters/videos returned HTTP 404 or incorrect MIME, 0/10. Source fingerprint passes for the client bundle only. This retry was read-only; no deployment or origin setting changed.

PR #17 remains draft and its separate activation gates remain unresolved. There are no recorded reviews on PR #17–#19 and no matching recent Gmail approval thread. Keep `INTAKE_SERVER_ENABLED=false`. Drive remains disabled by administrator and was not updated.

Do not retry public proof again until the owner/operator changes the deployed origin/build/media state. Before any release: verify Coolify app `azuneijc8tgcpodlva3ps0vd` / `209.145.49.63` repo, branch, current SHA, build source, webhook and tested rollback; restore ten manifest media files; reconcile Coolify and MochaHost triggers; explicitly authorize PR #19 only; then require all four public evidence jobs green.


## 2026-12-11 13:02 EST — latest recheck

PR #17 remains unapproved and independently blocked; no recent authorization thread was found. Keep INTAKE_SERVER_ENABLED=false. Do not run production DB/RLS, SMTP, real intake, or worker scheduling. Public release remains blocked by the failed attempt 3 evidence (run 48813976556): HTTP 200 /healthz with release_sha null, zero canonical links, and 0/10 valid media URLs. The docs branch prior head f2f6c13 passed its CI/Sitemap checks. Google Drive is still disabled by administrator and was not updated.

Owner/operator must first inspect Coolify app azuneijc8tgcpodlva3ps0vd at 209.145.49.63, verify repository/main/deployed SHA/webhook/build source/tested rollback, restore all ten media manifest objects and reconcile the Coolify/MochaHost deployment triggers; then explicitly authorize PR #19 only. Following the authorized release, all four public proof jobs must pass before LIVE certification.
