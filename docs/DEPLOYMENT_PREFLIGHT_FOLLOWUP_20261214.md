# CUBAFOOD — Manual deployment SHA preflight

**Date:** 2026-12-14 (America/Toronto)
**Repository:** takatakca/cubafoodca
**Branch:** fix/cubafood-manual-deploy-preflight-20261214
**Base:** PR #19 head d8516d7b012d010f2bcb69db6b86969c57186ed7

## Reconciliation finding

PR #18 added a local Nitro /healthz SHA preflight before SSH/activation, but its workflow still triggers on push main. PR #19 changes the secondary MochaHost workflow to workflow_dispatch only, but did not carry over that local preflight. The public origin is still unverified and no deployment is authorized.

## Change

- Preserve PR #19's manual-only MochaHost trigger; do not reintroduce push main.
- After the Nitro build and before TypeScript/SSH/activation, start the built server on localhost and require /healthz.release_sha === $RELEASE_SHA.
- Kill the local server and remove its temporary logs/health response on exit.
- Add CI regression tests for manual-only trigger, exact SHA build inputs, local-only preflight URL, and ordering before SSH/activation.

This carries forward PR #18's safety concept without its automatic main-branch deployment trigger. PR #18 remains open and is not closed or merged by this change.

## Verification

Exact-head verification on code/docs head `57edffcbd0b52b55a6f2477de1ef4a057c72aa9f` passed:
- [CUBAFOOD CI 49283357931](https://github.com/takatakca/cubafoodca/actions/runs/49283357931) SUCCESS, verify job `151631589507`.
- [Sitemap Integrity 49283357914](https://github.com/takatakca/cubafoodca/actions/runs/49283357914) SUCCESS, sitemap job `151631589020`.

All CI steps passed, including the new manual-only/local-SHA-preflight regression test, production build, built-Nitro release identity, SSR canonical QA, media/public-smoke offline tests, TypeScript, lint and manual recovery checks. No local test run or deployment run is claimed. The preflight is part of the manual deployment workflow but will only execute if a human explicitly dispatches that workflow; this PR does not dispatch it.

## Release boundary

No production, DNS, Coolify, MochaHost, SSH, media originals, DB, SMTP, secrets, purchases, payments, email, reset, logout, merge or deployment changes. Production release remains blocked by the public release_sha:null, 56 page findings, 0/10 media and owner/operator gates documented in PR #19.
