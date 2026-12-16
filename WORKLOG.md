2026-12-16 | Codex | claude/media-fallback-on-main-20261215 → PR #33 | en revue | Inventaire limité aux dix fichiers réguliers et tests des liens cassés | Vérifier CI puis fournir les originaux et confirmer la version publique.
2026-12-16 | Claude | claude/media-fallback-on-main-20261215 → PR #33 | PR #33 draft, CI verify+sitemap success, mergeable clean, no textual conflict with open drafts #18/#21/#25-#29/#31 (git merge-tree); LIVE still NOT proven (09:26 UTC: release_sha null apex+www, 10/10 media 404, DNS 209.145.49.63, smoke PASS) | operator: Coolify redeploy of main with SOURCE_COMMIT + 10 real files, staging PG/SMTP, legal #14, documented OK before any merge; signed Claude 2026-12-16 04:35 EST
2026-12-13 | ChatGPT pour TAKATAK | taktak/cubafood-staged-media-gate-20261213 → stacked review | implemented: offline gate; blocked on authentic originals and Coolify, PR19 preserved | verify regular files/no symlinks/exact hashes, all ten errors, synthetic fixtures; no production access | exact-head CI, then operator supplies real originals and runs gate; Coolify rollback still blocked
2026-12-12 | ChatGPT pour TAKATAK (Chat) | claude/sweet-brown-u1intp → PR #19 | blocked: LIVE and Coolify/original-media/rollback despite operator authorization | Kept main/PR17 unchanged; aggregate public GET-only page failures in 3e036325 + fixture regression in 539a3add; CI 49018650142 and sitemap 49018650094 SUCCESS, public run 49018646897 1/4 with 56 issues across 29 pages, health null both hosts and media 0/10; added handoff cf515aca | Confirm exact Coolify origin app azuneijc8tgcpodlva3ps0vd, safe rollback and original 10 hash-matched media, then controlled PR19-only release and 4/4 newly successful LIVE tests; PR17 stays gated. No reset/mail/payment/secret.
2026-12-11 | ChatGPT (Chat, Cuba Food) | claude/sweet-brown-u1intp → PR #19 | blocked: Matt/Coolify access, rollback, original media, express merge/deploy approval | Created and read back docs/COOLIFY_CONTABO_RELEASE_GATE_20261211.review.md (ff9aaa32); same-head CI 48875105496 and Sitemap 48875105516 SUCCESS; public read-only 48875096085 16:02 HNE: public-source SUCCESS, health SHA null / main duplicate / media 0/10 FAIL; separate PR17 remains draft | Verify actual Coolify app azuneijc8tgcpodlva3ps0vd, release SHA build after authorized merge, real 10-media SHA256 and rollback; authorize PR19 alone, then require fresh public 4/4 SUCCESS. No merge, deploy, reset or email.
# Work log

2026-12-11 | Claude | claude/sweet-brown-u1intp → PR #19 | blocked: no Contabo/Coolify access in this session; merge to main needs owner | live re-checked 15:26 UTC (release_sha null, 10/10 media 404, still main 028cdce build); committed regenerated routeTree (1f11854) so rebuilds keep the exact SHA; full local suite green | owner: merge #19, enable SOURCE_COMMIT or build VITE_CUBAFOOD_RELEASE_SHA, add 10 media to Coolify app azuneijc8tgcpodlva3ps0vd, redeploy, rerun Public production evidence
2026-12-10 | ChatGPT/Taktak | PR #19 second pass | fixed over-escaped canonical test; ported fail-closed SOURCE_COMMIT/checkout release identity + static healthz env; Coolify app UUID azuneijc8tgcpodlva3ps0vd identified; awaiting same-head CI | no merge/deploy/DNS/DB/SMTP/payment
- 2026-12-10 | ChatGPT | claude/sweet-brown-u1intp → PR #19 | blocked: public media and release identity | 4b1db3c2 exact bytes + ten media checks, CI and sitemap passed, public run 48664941873 confirms ten 404s | verify approved origin, media and exact build SHA
- 2026-12-10 | Claude | claude/sweet-brown-u1intp | blocked: owner picks public origin | Proved cubafood.ca serves main source built without VITE_CUBAFOOD_RELEASE_SHA; 10 media intact on MochaHost (SHA-256 manifest); deploy media step no longer depends on public site; fingerprint script + tests | owner: set release SHA + media on Contabo, or restart MochaHost Node/TLS then DNS; see docs/LIVE_ORIGIN_EVIDENCE_20261210.md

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
