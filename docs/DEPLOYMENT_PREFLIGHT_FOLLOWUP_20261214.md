# CUBAFOOD — Manual deployment SHA preflight

**Date:** 2026-12-14 (America/Toronto)
**Repository:** takatakca/cubafoodca
**Branch:** fix/cubafood-manual-deploy-preflight-20261214
**Base:** PR #19 head d8516d7b012d010f2bcb69db6b86969c57186ed7

## Reconciliation finding

PR #18 added a local Nitro /healthz SHA preflight, but its workflow still triggers on push main. PR #19 changes the secondary MochaHost workflow to workflow_dispatch only, but did not carry over that local preflight. The public origin is still unverified and no deployment is authorized.

The deployment workflow also has one deliberate pre-build remote read: when the ten pinned field-media files are not available from the public site, it may copy them **remote-to-local only** from the active MochaHost release over SCP. That read-only media retrieval happens before the Nitro build. It is not a deployment mutation and must remain read-only.

## Change

- Preserve PR #19's manual-only MochaHost trigger; do not reintroduce push main.
- After the Nitro build, start the built server on localhost and require /healthz.release_sha === $RELEASE_SHA before any remote deployment mutation.
- Keep the pre-build MochaHost media fallback remote-to-local only; reject an SSH shell or remote application-root mutation in that step.
- Require the local SHA preflight before SSH verification, remote folder preparation, release upload and activation.
- Kill the local server and remove its temporary logs/health response on exit.
- Add CI regression tests for manual-only trigger, exact SHA build inputs, local-only preflight URL, read-only pre-build media retrieval and ordering before remote mutations.

This carries forward PR #18's safety concept without its automatic main-branch deployment trigger. PR #18 remains open and is not closed or merged by this change.

## Verification history

The initial reconciliation head `8b21cd550ebb629bbaafba3e66b3851992512302` passed:
- CUBAFOOD CI `49283524225` — SUCCESS.
- Sitemap Integrity `49283524158` — SUCCESS.

A successor hardening pass corrected the overly broad phrase "before any SSH", documented the existing read-only pre-build media SCP, and strengthened the regression test so all **remote deployment mutations** remain after the local SHA preflight. The latest branch head after this documentation update must pass fresh exact-head CI/sitemap before it can replace the earlier evidence.

No local test run or deployment run is claimed. The preflight is part of the manual deployment workflow but will only execute if a human explicitly dispatches that workflow; this PR does not dispatch it.

## Release boundary

No production, DNS, Coolify, MochaHost activation, media originals, DB, SMTP, secrets, purchases, payments, email, reset, logout, merge or deployment changes were made by this hardening pass. Production release remains blocked by the public release_sha:null, 56 page findings, 0/10 media and owner/operator gates documented in PR #19.
