# CUBAFOOD.CA — current deployment instructions

**Domain:** https://cubafood.ca · **Repo:** `takatakca/cubafoodca` · **Branch:** `main` · **Runtime:** Node.js/Passenger (Nitro) on MochaHost cPanel.

## Public routing needs confirmation (2026-12-10)

The procedure below describes the configured MochaHost workflow. The public site currently answers from a different address. The infrastructure inventory also mentions Coolify. Confirm the active application, source, branch, trigger, rollback and selected origin with the operator before pushing to main. The draft intake changes require separate approvals and staging.

On the candidate branch, the source builder can provide the complete lowercase commit via `SOURCE_COMMIT` during compilation. GitHub uses `VITE_CUBAFOOD_RELEASE_SHA`. The two inputs must agree with each other and with any clean checkout. Without either input, only a clean repository at the project root can supply its own commit. A source archive without build metadata remains unverified. Changing the environment at startup cannot relabel the bundle.

Check the ten originals against the pinned manifest before building and again inside the output. A source builder must receive the files before media discovery. The commands below assume the approved originals have already been staged in the working directory.

```bash
set -eu
node scripts/verify-field-media.mjs --manifest
manifest="$PWD/deploy/cubafood-media.sha256"
(cd public/media/cubafood && sha256sum --check --strict "$manifest")
bun install --frozen-lockfile
bun run build
(cd .output/public/media/cubafood && sha256sum --check --strict "$manifest")
```

Require the expected release at both public health endpoints, all ten original files with matching MIME type and checksum, and the complete public page check. A rollback can switch only the exact active attempt to the predecessor recorded during extraction. If either link differs or the previous marker is missing, inspect the active state before proceeding. A successful rollback still requires the previous SHA on the public endpoint.

## Automated production path

GitHub push to `main` triggers `CUBAFOOD CI`, `CUBAFOOD Sitemap Integrity` and `Deploy CUBAFOOD to MochaHost`. The GitHub runner installs pinned dependencies, seeds real public media, builds Nitro, runs TS and lint, transfers a release archive using host-verified SSH, activates an immutable directory and restarts Passenger. **Never perform a heavy build on MochaHost.**

Required protected production settings are named in `.github/workflows/deploy-mochahost.yml`. Never commit a private SSH key, host fingerprints, Supabase secrets, privileged TAKATAK credentials or customer data. Only a public/publishable Supabase key may be supplied as a Vite variable.

## Verifying the exact live build

- GitHub injects the nonsecret `VITE_CUBAFOOD_RELEASE_SHA` from the triggered commit during build, including the manual recovery archive.
- `/healthz` returns `{"ok":true,"service":"cubafood-web","release_sha":"<40 hex SHA>"}` with no-store headers. A local/unversioned build may return null.
- Deployment first checks the active server release's embedded SHA using SSH, then requests the **public** `/healthz` and passes its response to `node scripts/verify-release-health.mjs RESPONSE_FILE EXPECTED_SHA`.
- A merely successful HTTP 200 or wrong/stale SHA **fails** the new check and enters the existing automatic rollback path. The workflow also checks 29 critical public routes and project media.
- Same-SHA green CI, sitemap and deployment runs constitute technical production evidence. Browser/mobile manual review is separate.

## Recover or roll back

The normal workflow atomically updates `current` and preserves `previous`, triggering Passenger via `tmp/restart.txt`. Failed post-activation checks invoke automated rollback. If GitHub-hosted SSH fails, follow `docs/MOCHAHOST_MANUAL_RECOVERY.md` for a checksum-verified cPanel operator-assisted release — it never claims to deploy by itself. Do not modify live data while fixing release routing.

After each deployment verify `/healthz`, `/`, `/journal/site-documentation-matanzas`, `/robots.txt`, `/sitemap.xml`, `/media/cubafood/field-1-poster.jpg` and staging-only participation flows.

**Verified baseline prior to SHA change:** [run 38610125772](https://github.com/takatakca/cubafoodca/actions/runs/38610125772) on `300997823d3fcd169543fee52244036f792f93f6`. Newer commits must be checked again.
