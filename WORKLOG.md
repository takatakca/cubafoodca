- 2026-12-08 | Claude | fix/cubafood-finalisation-20261207 → PR #17 | blocked: Matt chooses host | Hosting decision file docs/DECISION_HEBERGEUR.md (options, 10 media, variable names) | after the choice: restore media, prove live; no merge of #18, no deploy, intake stays off

- 2026-12-08 | Claude | fix/cubafood-finalisation-20261207 → PR #17 | blocked: hosting/staging access, #14 | Live served from 209.145.49.63 with null SHA and 10 media 404; local TLS PostgreSQL proves 5/5 intake writes with new review grants (RLS defect found) | owner picks host, restores media, grants Coolify PG staging; details in AGENT_HANDOFF

- 2026-12-08 | ChatGPT/Taktak | PR #17 | candidate release preflight pushed | daaa688d checks built Nitro HTTP SHA before SSH/upload; main 028cdce1 historical deploy 38951431325 success, current public SHA null; no staging access evidence | verify candidate CI, inspect active hosting artifact and Passenger routing with authorization; no deploy.

- 2026-12-08 | ChatGPT/Taktak | PR #17 | blocked: staging/schema approval | a3ad2203 CI 3/3; public 48101519479 HTTP 200 SHA null; 831657ef adds transaction and SMTP adapter candidates | verify actual id mapping, grants, CI and eight regressions; no handler/scheduler activation.

- 2026-12-08 | ChatGPT/Taktak | PR #17 | blocked: staging/schema approval | 441e54b1 CI 3/3 success; ea183b65 worker candidate with SKIP LOCKED, lease token, bounded retry and terminal cleanup | verify CI; reconcile real registration keys, wire transaction/SMTP adapter and run authorized regressions; no activation.

- 2026-12-08 | ChatGPT/Taktak | PR #17 | blocked: staging/schema approval | ccd40d03 CI 3/3 success; f0c3c643 adds review-only SQL outbox schema | reconcile actual registration keys/grants/retention, wire transaction and worker, run real regressions; no migration or activation.

- 2026-12-08 | ChatGPT/Taktak | PR #17 | PR #17 — cleanup candidate pushed, durable retry blocked | 104de4a1 isolates close error; bc758dc3 documents transactional outbox and real regression gates; no actual tests yet | verify CI, implement reviewed outbox with authorized schema, execute staging PG/SMTP; no activation.

- 2026-12-08 | ChatGPT/Taktak | PR #17 | Chromium failure diagnosed; test repair pending CI | 39db513d CI 48038544222 job 147381654212 build and local SHA d8668ba4 passed; help Enter assertion timed out, later assertions skipped. Test now waits for actual click state transition after hydration, resets closed state, then tests independent keyboard Enter with text payload; candidate 3b4dace101fd00a6a21d7b7bf5ae1da6d517268b. Root cause hydration timing is hypothesis, not proven. | verify actual Chromium CI; do not waive assertions. PG/SMTP staging, consent, abuse, signup remain. CARE benchmark unchanged; no merge/deploy/activation/email; LIVE historical 1/13.

- 2026-12-08 | ChatGPT/Taktak | PR #17 | help browser QA wired, pending run | f3d77c22 CI 48034711054, sitemap 48034711145, lockfile 48034711037/48034701009 green; public 48034700983 failed. Added Chromium harness export 623b4b59, mobile 320x640 Enter/Tab/Escape/focus test 57bd2a11 and CI local Nitro integration a0b13eff. | verify new CI actual browser result; fix failures, then consent/abuse and signup; PG/SMTP staging access not established. No activation/merge/deploy/email; LIVE historical 1/13.

- 2026-12-08 | ChatGPT/Taktak | PR #17 | help disclosure implemented, CI pending | e8caced2 CI 48029307953, sitemap 48029307923, lockfile 48029307961/48029297430 success; public 48029297439 HTTP 200 release_sha=null. 897728db CI cancelled, successor compiles TLS probe. 2c5049b5 adds FR/EN/ES help disclosure using existing floating button, Escape/focus, ARIA and mobile safe-area; preserves configured WhatsApp and actual contact/participation links. | verify CI and browser keyboard/mobile; PG/SMTP isolated credentials and authorized mailbox still unestablished, no real service tests, consent/abuse/TAKATAK gates remain. CARE benchmark retained. No merge/deploy/email; LIVE historical 1/13.

- 2026-12-08 | ChatGPT/Taktak | PR #17 | PostgreSQL probe hardened, staging pending | 356f5f10 CI 48025793911, sitemap 48025793940, lockfile 48025793895/48025790051 green; public 48025790053 failed. 897728db8af29cd125b911ac9534bbae78bfd171 requires pg_stat_ssl ssl=true on actual backend session, not SELECT 1 alone. | verify new CI, obtain authorized isolated staging DATABASE_URL and SMTP settings/test mailbox; no real service test or merge/deploy/email. CARE benchmark retained. LIVE historical 1/13.

- 2026-12-08 | ChatGPT/Taktak | PR #17 | staging acceptance prepared; LIVE blocked | 83078765 CI 48022979958, sitemap 48022979710, lockfile 48022979801/48022966274 green; local Nitro SHA 2c67c35a2ef01eb419ad6119390eff20241e4da1; public 48022966321 HTTP 200 release_sha=null. Added docs/ISOLATED_SERVICE_ACCEPTANCE.md at 9a18a03547281d7a0302e9910a6edef85f30f159 with PG TLS/schema/rollback, SMTP acceptance vs receipt and FR/EN/ES gates. CARE benchmark retained, external figures not independently rechecked. | owner-approved isolated staging and authorized test mailbox required; no actual PG/SMTP tests, merge, deploy or email. LIVE historical 1/13.

- 2026-12-08 | ChatGPT/Taktak | PR #17 | local release identity PASS; LIVE blocked | a7a287a7 CI 48020883421 job 147321415083 step 6 passed exact SHA 22301ac28d3d072656b109859cef1c60bf96e9b2 (PR synthetic merge); sitemap 48020883418 and lockfile 48020883406/48020875596 green. Public 48020875996 job 147321358677 HTTP 200 release_sha=null. eb852c04 CI cancelled. Reviewed services: PG SELECT 1 only, SMTP verify/send acceptance not receipt; intake remains disabled, durable retry and abuse gates outstanding. | Matt must authorize release and provide isolated staging PG TLS/SMTP configuration via protected secrets; schema reconciliation, consent and trilingual signup remain. No merge/deploy/email.

- 2026-12-08 | ChatGPT/Taktak | PR #17 | CI integration proof added, pending validation | da2e8a53 CI 48018272183, sitemap 48018272184, lockfile 48018272257/48018261939 green; public proof 48018261912 failed. eb852c045aa3 adds local Nitro HTTP health exact SHA test with build-time injection. Existing deploy workflow already injects SHA; production root cause not established. | verify eb852c0 CI and diagnose if failing; no merge/deploy without Matt; PostgreSQL/SMTP staging, registration, competitor analysis remain; LIVE 1/13 historical.

- 2026-12-08 | ChatGPT/Taktak | fix/cubafood-finalisation-20261207 → PR #17 | blocked: LIVE release identity | Drive finalisation note read in full; b8c7ad366c70 CI 47997413922, sitemap 47997413948, lockfile 47997414073 and 47997411602 success; public proof 47997411598 job 147244041538 logs retrieved: HTTP 200, ok=true, service=cubafood-web, release_sha=null, jq false exit 1. Issue #14 closed Not planned per Drive, not legal approval. | inspect build-time VITE_CUBAFOOD_RELEASE_SHA and health route; verify isolated PostgreSQL schema and SMTP staging before intake; no merge/deploy without Matt, no completion email.

- 2026-12-08 | ChatGPT | fix/cubafood-finalisation-20261207 → PR #17 | blocked: production/service gates | Re-read project Drive deployment note and GitHub handoff/status/decisions/deployment/task queue; verified main remains 028cdce1 and PR #17 head fb15922b (18 files, 34 commits); same-SHA CI 47993688470, sitemap 47993688345 and service-lock 47993688324 SUCCESS, but Public LIVE proof 47993680076 FAILED at public-health; reviewed service/privacy code: privacy notice is only a footer disclosure with localStorage toggle, not wired to form consent; no registration modal/help bubble; service intake is disabled unless INTAKE_SERVER_ENABLED=true and requires PostgreSQL+SMTP secrets; Supabase client dependency/migrations remain; public domain could not be fetched read-only in this session | do not enable intake, migrate, deploy or merge; obtain exact public-health failure diagnostics, owner/legal-approved privacy/retention/consent and trusted-edge anti-abuse requirements, provision isolated Coolify PostgreSQL + SMTP secrets, build/verify modal/help UI and staging tests, confirm schema mapping/backfill and rollback before any data cutover

# Work log

- 2026-10-16 | ChatGPT | main | code/docs pushed; CI/deploy pending | Confirmed e3f7660 same-SHA successful CI/sitemap/MochaHost and rerun Chrome QA; changed browser QA to reject stale SHA rather than mark skipped runs successful; refreshed handoff/status/queue | check new SHA CI/sitemap/deploy/browser QA and continue SEO/canonical checks; #14/#161 remain gated

- 2026-10-14 | ChatGPT | main | browser QA selector corrected, deploy pending | Normalized CDP project-link selection so the evaluated browser expression is valid JavaScript; browser QA remains isolated from production rollback and never submits real participant records | confirm CI, new deploy and browser workflow result; repair based on browser logs

- 2026-10-14 | ChatGPT | main | handoff updated, deploy pending for docs commit | Confirmed code SHA 398cb40f04a846aa096409e4b243667f3f8a2c8b: CI 38623971204, sitemap 38623971435, MochaHost 38623971248 green; updated docs with exact evidence; no staging or live synthetic contacts | next headless browser QA; #14 and TAKATAK #161 still blocked

- 2026-10-14 | ChatGPT | main | smoke route correction pushed; deploy pending | Production smoke exposed that /volunteer is an editorial Cuba/Canada orientation page, not a form; now checks actual 3 form routes and volunteer links separately, preserving the existing privacy gate #14 | verify CI and deployed SHA, ensure rollback/recovery not bypassed

- 2026-10-14 | ChatGPT | main | offline test correction; deploy pending | CI run 38622923936 identified that 5-page unit fixture violated 25-page production minimum; parameterized minimum while retaining 25-page production gate and using minPages=5 in fixtures | require new CI green, public read-only smoke and deployment on same SHA

- 2026-10-14 | ChatGPT | main | syntax correction published; deploy pending | Fixed double-escaped regular expressions in public smoke script and fixtures before production validation | require new same-SHA CI, sitemap and deploy proof; no unsafe synthetic form posts

- 2026-10-14 | ChatGPT | main | implemented, CI/deploy pending | Implemented read-only production smoke from actual sitemap: 29 public routes, robots, per-page SSR titles, 4 participation forms and unpublished article HTTP 404; added offline fixture regression tests; maintained handoff | verify latest same-SHA CI+MochaHost release, repair any failed HTTP smoke; next browser interactivity tests and #14/#161 gates

- 2026-10-14 | ChatGPT | main | UI correctness delivered; verify deploy | Unconfigured WhatsApp/Email buttons now navigate with truthful FR/EN/ES labels to real participation/contact routes; reject malformed WhatsApp phone settings; removed fake TAKATAK AUTH delay while master contract #161 is blocked | confirm latest SHA CI/live deployment, browser acceptance and #14 consent/anti-abuse remain

- 2026-10-14 | ChatGPT | main | fix pushed; recheck deploy | Diagnosed run 38613715778 SSH Broken pipe during redundant remote-media inspection, with successful pre-build project media acquisition; removed that redundant remote preflight, now validates all ten media files inside immutable Nitro artifact | verify new same-SHA Actions and active public /healthz, keep SSH/rollback checks; no claim that failed run deployed

- 2026-10-14 | ChatGPT | main | done: handoff authored | Added five continuity/maintenance docs and AGENTS recovery protocol; code SHA 0c6565b95a9b0cfd1a1fd21904f89a72ecf5396b embeds /healthz SHA and exact-match release verification; current deploy results must be checked on newly pushed docs commit | observe CI, sitemap and MochaHost deployment; continue independent browser tests; #14 and TAKATAK #161 require gate approvals

- 2026-10-14 | ChatGPT | main | integrated | Prevented duplicate in-flight form submissions, restricted newsletter duplicate handling to PostgreSQL unique violations, blocked secret Supabase browser keys and gated releases on current sitemap | verify Actions/deploy; legal consent and server-side anti-abuse still blocked by #14

- 2026-10-14 | ChatGPT | main ← PR #12 + PR #15 | integrated | Combined SSH-independent manual recovery and 29-route sitemap/trilingual error handling, preserved PR #13 and secure integration docs | verify Actions and publish through approved production method; #11 and #14 still open

- 2026-10-10 | ChatGPT | codex/seo-route-index-and-localized-errors → PR #15 | merged | 29 route-verified sitemap URLs and trilingual recovery pages, published article 404 fixes | verify production after deploy

- 2026-10-10 | ChatGPT | codex/mochahost-manual-release-recovery → PR #12 | merged | cPanel release archive and SHA-256-validated activation/rollback workflow | run manual recovery if SSH remains unavailable

- 2026-10-10 | ChatGPT | codex/validate-cubafood-participation-steps → PR #13 | tested | Fixed required-field bypass and Enter-key early submission, name trimming and step-heading focus in CubaFood interest form; CI run 38072923699 passed | owner review/merge, browser acceptance checks; backend anonymous intake gate remains #14

- 2026-10-10 | ChatGPT | codex/editorial-pages-phase2 → PR #10 | done | Built all previously empty editorial routes plus /watch, published existing Matanzas article, polished FR/ES/EN copy and 24+ km accuracy, expanded production route smoke tests; CI run 38041905055 passed build, typecheck and lint | merge after review and verify MochaHost deploy

- 2026-10-10 | codex | codex/fix-media-source-after-github-migration → PR #8 | done | Production media migration now prefers /media/cubafood/ and keeps the legacy asset path as fallback; PR #8 passed CI and production deployment verified health, critical routes and media | completed

- 2026-10-10 | codex | codex/seed-media-before-nitro-build → pending PR | active | Seed the existing CUBAFOOD production media into public/media before the Nitro build so Nitro's production asset manifest serves the migrated files | validate CI, open PR, merge if green, re-run production deployment

- 2026-10-10 | codex | codex/simplify-media-migration-shell → pending PR | active | Simplify the media migration shell block to avoid GitHub Actions YAML/heredoc parsing failures | validate CI, open PR, merge if green, re-run production deployment

- 2026-10-10 | codex | codex/fix-deploy-workflow-yaml → pending PR | active | Fix GitHub Actions YAML parsing after media heredoc lines were emitted without the required workflow indentation | validate CI, open PR, merge if green, re-run production deployment

- 2026-10-10 | codex | codex/fix-media-migration → pending PR | active | Correct legacy media migration mapping after deployment reached activation but the first draft assumed one asset directory for all files | validate CI, open PR, merge if green, re-run deployment

- 2026-10-10 | codex | codex/mochahost-ssh-ipv4 → pending PR | active | Force IPv4 for MochaHost SSH/SCP after production deployment retries failed with Broken pipe before any remote change | validate CI, open PR, merge if green, re-run deployment

- 2026-10-10 | codex | codex/github-direct-takatak-ecosystem → PR #1 | done | Removed Lovable coupling, restored direct GitHub/TanStack/Nitro deployment, documented TAKATAK boundary and passed typecheck/build/lint | completed

- 2026-10-09 | Lovable | managed branch → no PR | done | 16 CUBAFOOD visual proposals delivered as 4 inspected boards; no app code changes | review PDF; application unchanged; PR lookup unavailable (gh missing); Git handled by platform

Newest first, one line per piece of work. Rule: `AGENTS.md` › Work log rule.
Format: `YYYY-MM-DD | agent | branch → PR | status | what | next step`

- 2026-10-08 | claude (owner setup) | default branch | done | Added the work log rule, this log and the stop reminder | every agent follows AGENTS.md › Work log rule


## Competitive benchmark — CARE Canada, She Produces Too (2026-12-08)

Closest mission/geography comparator, not a proven commercial rival: agricultural food security in Matanzas (Perico and Jovellanos), local institutions, farmer training and women's leadership. Canadian project profile lists operational status, maximum contribution CAD 4.6m and 6,400 intended direct beneficiaries; achieved results are N/A. Sources: https://w05.international.gc.ca/projectbrowser-banqueprojets/project-projet/details/p009805001 and https://care-international.org/our-work/where-we-work/cuba . Cuba Food differentiators: trilingual editorial and participation routes, authentic field documentation. Recommended: dated evidence dashboard, verified partner roles, measurable milestones with baseline and target separated from achieved results, transparent participation/privacy and funding disclosures. Do not claim equivalent funding, approvals or impact; no content copying.
