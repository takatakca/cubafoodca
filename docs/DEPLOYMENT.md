# CUBAFOOD.CA — current deployment instructions

**Domain:** https://cubafood.ca · **Repo:** `takatakca/cubafoodca` · **Branch:** `main` · **Candidate release procedure (PR #30, stacked on #19; not deployed).**

## Production origin and release gate

The last documented public origin is Coolify/Contabo; current operator evidence is required before publication. MochaHost cPanel/Passenger is a secondary recovery path, not an authorized cutover target. Historical `main` still has a push-triggered MochaHost workflow; this candidate removes that trigger. Do not merge or dispatch until the authorized operator has verified the actual application, repo/ref, build SHA, unique deployment trigger, rollback image, media volume and the separate release approval. Do not change DNS or hosting. See issue #22 for the product-scope gate and PR #19 for public evidence.

## Manual MochaHost candidate path (only after explicit authorization)

This candidate's `Deploy CUBAFOOD to MochaHost` workflow uses `workflow_dispatch` only, not `push`. A runner installs pinned dependencies, obtains and verifies authentic public or active-release media against `deploy/cubafood-media.sha256`, builds Nitro, starts the built server locally and checks `/healthz` against the exact release SHA before any remote deployment mutation, runs TS and lint, validates the final media artifact, then transfers a release archive using host-verified SSH, activates an immutable directory and restarts Passenger. **Never perform a heavy build on MochaHost.** Do not dispatch this secondary path solely to obtain public evidence.

Required protected production settings are named in `.github/workflows/deploy-mochahost.yml`. Never commit a private SSH key, host fingerprints, Supabase secrets, privileged TAKATAK credentials or customer data. Only a public/publishable Supabase key may be supplied as a Vite variable.

## Verifying the exact live build

- GitHub injects the nonsecret `VITE_CUBAFOOD_RELEASE_SHA` from the triggered commit during build, including the manual recovery archive.
- `/healthz` returns `{"ok":true,"service":"cubafood-web","release_sha":"<40 hex SHA>"}` with no-store headers. A local/unversioned build may return null.
- Deployment first checks the active server release's embedded SHA using SSH, then requests the **public** `/healthz` and passes its response to `node scripts/verify-release-health.mjs RESPONSE_FILE EXPECTED_SHA`.
- A merely successful HTTP 200 or wrong/stale SHA **fails** the new check and enters the existing automatic rollback path. The workflow also checks 29 critical public routes and project media.
- Require the exact SHA on both apex and www, a fresh public evidence run with all four jobs successful (29 routes, one main landmark and correct canonical per page, 10/10 authentic media with HTTP/MIME/SHA-256, and public-source fingerprint), and same-SHA CI/sitemap. A successful historical deployment or offline CI is not proof of current production. Browser/mobile and staging intake/security reviews are separate.

## Recover or roll back

The normal workflow atomically updates `current` and preserves `previous`, triggering Passenger via `tmp/restart.txt`. Failed post-activation checks invoke rollback only when the intended release actually became `current`; pre-activation failures must not disturb the active release. Verify the rollback image and active origin with an authorized operator before publication. If GitHub-hosted SSH fails, follow `docs/MOCHAHOST_MANUAL_RECOVERY.md` for a checksum-verified cPanel operator-assisted release — it never claims to deploy by itself. Do not modify live data while fixing release routing.

After each deployment verify `/healthz`, `/`, `/journal/site-documentation-matanzas`, `/robots.txt`, `/sitemap.xml`, `/media/cubafood/field-1-poster.jpg` and staging-only participation flows. Never submit synthetic participant records to production. The staging PostgreSQL/SMTP, trusted-edge/RLS, FR/EN/ES consent and TAKATAK integration gates remain separate.

**Verified baseline prior to SHA change:** [run 38610125772](https://github.com/takatakca/cubafoodca/actions/runs/38610125772) on `300997823d3fcd169543fee52244036f792f93f6`. Newer commits must be checked again.
