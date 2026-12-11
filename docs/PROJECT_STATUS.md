## Continuation status — 2026-12-10

**Documentary branch checks are green; production is NOT finalized / LIVE-verified.**

- Documentation branch pre-pack HEAD `92e5716545eada5f9ba57ea38c340eb8756b1b55`: CI [48663023374](https://github.com/takatakca/cubafoodca/actions/runs/48663023374) SUCCESS (job 149568700532, all steps) and sitemap [48663024567](https://github.com/takatakca/cubafoodca/actions/runs/48663024567) SUCCESS (job 149568705841).
- New owner/legal + staging acceptance pack created: `docs/OWNER_PRIVACY_STAGING_ACCEPTANCE_20261210.md`, commit `7386520ce12b612f3d00d1a57f0f37a89da9fd52`. Draft legal copy has unresolved placeholders; not approved or publishable. Test matrices are plans, not executed staging evidence.
- PR #17 head `b84b8f49243044ffdb23b61fa42ff0056064ca84` remains draft. Code has purpose-separated consent, fail-closed trusted-edge proof and disabled-by-default intake. Durable outbox worker is not yet wired into the active handler, which currently sends immediate SMTP. No real staging PostgreSQL/RLS or SMTP mailbox evidence exists.
- Public release proof [48654513279](https://github.com/takatakca/cubafoodca/actions/runs/48654513279) remains a failure: HTTP 200, `release_sha:null`. No exact public release SHA.
- Owner must choose Contabo vs MochaHost public origin and authorize any maintenance/cutover. Legal/controller/retention/vendor decisions, trusted-edge configuration, isolated staging DB, SMTP test mailbox and CUBAFOOD-specific TAKATAK contract remain unresolved.
- No Drive connector available; no Drive update. No SQL applied, no DNS/hosting change, no merge/deploy, no production form submission, no email/payment.

# CUBAFOOD.CA — project status

## Current verification snapshot — 2026-12-10

**Status: NOT finalized; public LIVE release SHA is not verified.**

- Published `main` is `028cdce1a4874e24e93baca764ba188f346e3435`. Its same-SHA CI `38951431302`, sitemap `38951431292`, MochaHost deploy `38951431325` and Browser QA `38951538410` succeeded on 2026-10-16 only; no more recent main deployment evidence is available.
- PR #17 candidate `b84b8f49243044ffdb23b61fa42ff0056064ca84`: CI `48654527224`, sitemap `48654527355`, service-lock `48654527283` green; public proof `48654513279` failed exact-SHA because `https://cubafood.ca/healthz` returned HTTP 200 with `release_sha:null`.
- PR #19 candidate `4cd1b4e0f1306a82b10301e07aa86daf5145d16e`: exact-head CI `48658381552` and sitemap `48658381568` green. Its deploy-workflow media fallback and fingerprint checks are on an unmerged draft only.
- Public apex/www DNS is `209.145.49.63` (Contabo); configured MochaHost deployment is `209.42.24.124`. The public build fingerprint matches main source `028cdce1` but lacked `VITE_CUBAFOOD_RELEASE_SHA`; public source build did not include the ten project media assets. Public health cannot currently identify the running build. Owner must choose/authorize the public host and cutover; do not mutate DNS or services without that decision.
- Ten authentic field media files are intact on MochaHost active and five historical releases. Read-only inventory [48657318062](https://github.com/takatakca/cubafoodca/actions/runs/48657318062) and SCP/hash run [48657703659](https://github.com/takatakca/cubafoodca/actions/runs/48657703659) verified 10/10. They remain missing on the public Contabo origin, not lost.
- Issue #14 and TAKATAK #161 are closed / Not planned, not approvals. Privacy/legal/consent/retention/transfers, trusted-edge anti-abuse, staging DB/RLS/grants and SMTP/mailbox tests remain external gates. The master API still has no authorized `cubafood` contract; sign-in/sync remain unavailable.
- PR #17 intake remains disabled unless `INTAKE_SERVER_ENABLED=true`; no real staging database or mail transport proof exists. No production submission, DB change, DNS change, merge or deploy was made.
- Direct public crawl and Google Drive access could not be completed in this session. No Drive connector is available; direct DNS resolution for public browser/container checks failed. No fresh production robots/sitemap/canonical or PageSpeed result is claimed.

**Decision required:** owner must choose Contabo (inject exact build SHA and restore the ten media there) or MochaHost (restore Node/Passenger+TLS and authorize DNS cutover). Then run deployment and require public `/healthz.release_sha` to equal the deployed SHA. Complete legal/staging/SMTP gates independently before any intake enablement. PR #19 evidence was recorded in comment [7602561077](https://github.com/takatakca/cubafoodca/pull/19#issuecomment-7602561077).

**Snapshot:** 2026-12-10 (current audit). Repository: `takatakca/cubafoodca`; published branch: `main`.

## Current release audit — 2026-12-10 (America/Toronto)

- Published main: 028cdce1a4874e24e93baca764ba188f346e3435, committed 2026-10-16. The latest verified main deployment remains the historical 2026-10-16 record (CI 38951431302, sitemap 38951431292, deploy 38951431325, Browser QA 38951538410); this does not certify the current live domain.
- Draft PR #17 head b84b8f49243044ffdb23b61fa42ff0056064ca84 has CI 48654527224, sitemap 48654527355 and service-lock validation 48654527283 green. Its public-health proof 48654513279 fails because /healthz returns HTTP 200 with release_sha=null. PR #16 and PR #18 also remain drafts; PR #18's CI/sitemap evidence dates to 2026-12-08 and is not a production release.
- Read-only origin audit: public apex/www DNS 209.145.49.63; configured deployment origin 209.42.24.124; direct HTTPS to the configured origin failed TLS/HTTP 000. Host-to-domain routing and the currently serving process remain unresolved. Do not change DNS or deploy to either origin without an explicit, tested host decision.
- The production homepage, robots.txt, sitemap.xml, representative routes and media could not be independently fetched by the browser tool. No fresh production SEO/canonical or Lighthouse/PageSpeed score is claimed. Candidate sitemap CI verifies 29 routes; this is not a production crawl.
- The PR #17 candidate keeps server intake gated by INTAKE_SERVER_ENABLED and trusted-edge proof. Consent events are written in a transaction. The current handler uses immediate SMTP; the candidate outbox/worker is not wired into the handler. No approved PostgreSQL staging/schema/RLS/grant validation or real SMTP/mailbox test is evidenced. Keep intake disabled and all SQL under docs/staging review-only.
- Issue #14 is CLOSED / Not planned (2026-11-29), last updated 2026-12-10; closure is not owner/legal approval. Privacy controller/contact, purpose, retention, transfer, abuse and staged migration requirements remain unresolved. TAKATAK master issue #161 is CLOSED (2026-11-29), but the master API contract remains restricted to 1lv; no CUBAFOOD-specific contract is evidenced.
- Ten original field media files (five MP4s and five posters, 32,893,635 bytes) are absent from recovered Git history and documented as unavailable/404. PR #17's media fallback prevents broken empty players in its candidate build but does not restore authentic assets.
- Competitor review: CARE Canada's She Produces Too is a direct sector comparator in Perico/Jovellanos, Matanzas (2022–2027); project snapshot, targets, partners and related field stories provide a strong evidence model. Global Affairs Canada's profile labels it Operational and lists CAD 4.6M maximum contribution while the achieved-results field is N/A. AVISOREX is a commercial agricultural equipment/supply comparator with product categories, rental, spare parts, repair, maintenance and training. Cuba Paisa is a Montréal restaurant, not a direct sector competitor; its listing is only a cross-industry conversion benchmark for menu/order/phone/hours. CUBAFOOD's PR #17 improves trilingual participation/help paths and separates expected from verified outcomes; no CARE metrics or affiliation are copied.
- No Google Drive connector is available in this session; no Drive access was attempted or retried. GitHub remains the record.
- No DNS edits, production writes/migrations, secret access, SMTP testing/sending, account changes, real participant submissions, merges or deployments were performed.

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

- [#14](https://github.com/takatakca/cubafoodca/issues/14) is closed / Not planned, but legal/privacy/consent, trusted-edge anti-abuse, RLS/GRANT migration and staging requirements remain unresolved.
- [TAKATAK master #161](https://github.com/takatakca/takatak-v1/issues/161) is closed, but its master API remains scoped to 1lv; there is no authorized CUBAFOOD identity/entitlement/service-event contract.
- Browser/mobile/a11y and full end-to-end form tests still need verified staging coverage; Search Console account verification is external.

**Update 2026-10-14:** Last previously verified live SHA `69ea96f85ea8f55a0c84620d9bf9911509b605ae` ([CI](https://github.com/takatakca/cubafoodca/actions/runs/38614407296), [sitemap](https://github.com/takatakca/cubafoodca/actions/runs/38614407242), [deploy](https://github.com/takatakca/cubafoodca/actions/runs/38614407289)). A new read-only public smoke is being added to the release workflow; the new commit requires its own verification.

**New production baseline (2026-10-14):** `398cb40f04a846aa096409e4b243667f3f8a2c8b` passed [CI](https://github.com/takatakca/cubafoodca/actions/runs/38623971204), [sitemap](https://github.com/takatakca/cubafoodca/actions/runs/38623971435) and [MochaHost deployment](https://github.com/takatakca/cubafoodca/actions/runs/38623971248), including read-only public route acceptance. Storage-denied language switching protection is live. Any subsequent docs/code commit requires independent verification.

**Not 100% complete.** See `TASK_QUEUE.md` and `AGENT_HANDOFF.md`.

**Verification update — 2026-10-16:** `e3f766012d1184b7945539001d750acebe741ccb` has same-SHA successful CI [38625132202](https://github.com/takatakca/cubafoodca/actions/runs/38625132202), sitemap [38625132229](https://github.com/takatakca/cubafoodca/actions/runs/38625132229), MochaHost deploy [38625132193](https://github.com/takatakca/cubafoodca/actions/runs/38625132193), and headless Browser QA rerun [38625309171](https://github.com/takatakca/cubafoodca/actions/runs/38625309171). This update is a historical baseline, not proof of any subsequent commit.

## Recovery audit — 2026-12-05

- Current `main`: `028cdce1a4874e24e93baca764ba188f346e3435`; same-SHA CI `38951431302`, sitemap `38951431292`, MochaHost deployment `38951431325`, and Browser QA `38951538410` succeeded on 2026-10-16.
- **Important status correction:** GitHub issue #14 was closed as **Not planned** on 2026-11-29. Older status text above calling it open is historical/stale. Closure does not demonstrate implementation or owner/legal approval.
- The issue body and current migrations still describe public anonymous INSERT access with `WITH CHECK (true)` and no public SELECT. This is read protection, not effective spam/abuse prevention. No approved trusted-edge anti-abuse controls, trilingual consent/privacy wording, or staging security evidence were found in the reviewed project record.
- Do not call intake production-grade or privacy-compliant until owner/legal approval, authorized staged server-edge/RLS changes, and negative/positive security tests are evidenced. No production DB changes or synthetic submissions were made.
- Fresh direct public HTTP checks were unavailable due this session's outbound DNS/network failure. Historical Actions success is not a fresh live browser check.

— Taktak, 2026-12-05


## Verification update — 2026-12-10 (outbox candidate / public proof)

PR #17 candidate head `cae83cd700c5d9d654e4745df16d53408f400929` has successful exact-head CI [48669470469](https://github.com/takatakca/cubafoodca/actions/runs/48669470469), sitemap [48669470514](https://github.com/takatakca/cubafoodca/actions/runs/48669470514), and service-lock [48669470850](https://github.com/takatakca/cubafoodca/actions/runs/48669470850). Candidate code now atomically records the intake row, both consent-purpose events and confirmation-outbox row; a separate leased worker is covered by disposable PostgreSQL tests. Tests passed with a simulated transport and **no email delivery**. The worker is not scheduled, its SQL remains review-only, and staging DB/RLS/role reconciliation, authorized SMTP acceptance and legal approval remain outstanding. The outbox implementation is not merged or deployed.

The latest public proof [48669462024](https://github.com/takatakca/cubafoodca/actions/runs/48669462024) re-read published main `028cdce1a4874e24e93baca764ba188f346e3435`: public `/healthz` returned HTTP 200, `ok:true`, `service:cubafood-web`, but `release_sha:null` (exact-SHA gate fails). Public read-only smoke passed the route/form reads and intended 404 but failed canonical validation on 28 routes. The failed jobs were rerun (attempt 2) and still failed: public `release_sha:null` and canonical URL checks failed on 28 routes. No new origin/build change has occurred. **Production remains NOT 100% LIVE-verified.** See `docs/OUTBOX_IMPLEMENTATION_AND_STAGING_PLAN_20261210.md` for the staged activation checklist and at-least-once delivery caveat.



## Additional release-path blocker — 2026-12-10

Draft PR #18 [CI 48673113101](https://github.com/takatakca/cubafoodca/actions/runs/48673113101) and [sitemap 48673113166](https://github.com/takatakca/cubafoodca/actions/runs/48673113166) pass with a candidate build-time SHA source fallback, but this is local-only verification. Its handoff cites Coolify vps2/main; the repo main-push deployment workflow targets MochaHost; previously verified public DNS points to Contabo. The authoritative Cuba Food build resource, deployment trigger, actual origin and rollback path must be confirmed by the owner/hosting admin before a production release. PR #18 remains draft/unmerged. No routing or hosting changes were made.

## 2026-12-10 20:03 EST / 2026-12-11 01:03 UTC — latest candidate and public evidence refresh

- Re-read all five continuity documents on this documentation branch before acting. Documentation HEAD before this update: `4ce8200d1a74284f3c03efd4ea323d9a14da15a1`. Published `main` remains `028cdce1a4874e24e93baca764ba188f346e3435`.
- PR #17 advanced to draft head `c843cc9bb87d60b178b9891cef11582f968b1fe4`. Exact-head CI [48686135554](https://github.com/takatakca/cubafoodca/actions/runs/48686135554), sitemap [48686135540](https://github.com/takatakca/cubafoodca/actions/runs/48686135540), and service-lock [48686135531](https://github.com/takatakca/cubafoodca/actions/runs/48686135531) are SUCCESS. Candidate includes exact build SHA fallback, SSR canonical generation, media manifest checks, and a manual-only MochaHost deployment workflow. These are candidate CI results, not live deployment.
- Fresh PR #17 public proof [48686129841](https://github.com/takatakca/cubafoodca/actions/runs/48686129841) remains FAILURE. Its public-source job succeeds: all 7 public client assets match exactly or after normalization against a fresh build of main; server release identity is explicitly not assessed by this fingerprint. Public health: apex and www both HTTP 200 but `release_sha:null`, expected main `028cdce1...`. Public pages: 29 pages and 3 forms GET successfully and unknown journal route returns 404, but 28 pages have missing/incorrect canonical and missing/incorrect main landmark. Public media: all 10 pinned assets return HTTP 404/incorrect media; 0/10 verified.
- PR #19 remains a separate draft at `da584fb1e4672b8945255271f022bf5ce3395460`; exact-head CI [48683374838](https://github.com/takatakca/cubafoodca/actions/runs/48683374838) and sitemap [48683374784](https://github.com/takatakca/cubafoodca/actions/runs/48683374784) SUCCESS. Its public evidence [48683366793](https://github.com/takatakca/cubafoodca/actions/runs/48683366793) failed: health SHA null, canonical links absent on current public site, media 0/10. Its deploy workflow is now `workflow_dispatch` only, so merge will not automatically deploy to MochaHost.
- PR #19's owner-only handoff identifies the public origin as Coolify project `CUBAFOOD`, app `azuneijc8tgcpodlva3ps0vd`, server `209.145.49.63`, repo/branch `takatakca/cubafoodca`/`main`; prior public evidence says the ten originals are on MochaHost and 404 on the public origin. Required owner actions: open the Coolify app, confirm a rollback target, enable build source commit availability if required, make all ten manifest-verified media available to the Coolify build/served volume, and explicitly authorize merge/deploy of PR #19 only. PR #17 remains separate. This is a documented owner instruction/request, not proof that Matt has completed or authorized those actions.
- Targeted Gmail searches for recent Cuba Food/Coolify/MochaHost/Contabo/PR #19 authorization and staging approvals returned no matching threads. No owner approval was found. Google Drive plugin is confirmed `DISABLED_BY_ADMIN` / `NOT_AVAILABLE`; Drive notes cannot be re-read or updated in this session.
- No merge, deploy, Coolify/host/DNS change, remote media write, production DB/RLS, SMTP send, intake POST, worker schedule, payment or completion email. Current project status: NOT 100% LIVE-verified. Next owner step is to inspect Coolify app `azuneijc8tgcpodlva3ps0vd`, confirm rollback, provide/enable source SHA and ten media, and explicitly authorize PR #19 merge/deploy. After that: rerun public proof and require exact /healthz SHA, 29 canonicals/main landmarks, 10/10 media hashes and public source fingerprint.
