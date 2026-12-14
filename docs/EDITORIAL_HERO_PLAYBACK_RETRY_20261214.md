# CUBAFOOD — Editorial hero video playback feedback

**Date:** 2026-12-14 (America/Toronto)  
**Repository:** `takatakca/cubafoodca`  
**Branch:** `fix/cubafood-hero-video-retry-feedback-20261214`  
**Base:** PR #26 head `edb9ae039af86750b419a95dc3de9bca1d9b8dfc`

## Independent finding

PR #26 already made the editorial hero video manual-only and caught a rejected `play()` promise. However, the rejection only reset the pressed state; the visitor received no accessible explanation, the button remained available during startup, and no pending state was exposed to assistive technology.

## Change

- Reuse the same `attemptVideoPlayback` helper implementation introduced independently in PR #28; it converts resolved/rejected play promises to a boolean and contains synchronous throws as well.
- Add a pending state to the hero toggle; disable the button and expose `aria-busy` while starting.
- Synchronize pending/playing/failure state from the video play, pause and error events.
- Add localized EN/ES/FR `role=status` feedback when a manual start is rejected; the play control remains available for retry.
- Keep poster, manual-only playback, `preload="none"`, reduced-motion behavior, media publication gate and native fallback unchanged. No autoplay added.

## Regression coverage

- Rejected `NotAllowedError` play promise returns `false` for the hero retry path.
- SSR still renders the manual-only hero with `aria-pressed=false`, `aria-busy=false`, no autoplay, and no premature failure message.
- Existing unpublished-media fallback coverage remains.

## Exact-head verification

Code/docs head `236ba3dbc36d851077cce7a01c81b6e63c0f697f` passed:
- [CUBAFOOD CI 49280861903](https://github.com/takatakca/cubafoodca/actions/runs/49280861903) SUCCESS, verify job `151623024552`.
- [Sitemap Integrity 49280861949](https://github.com/takatakca/cubafoodca/actions/runs/49280861949) SUCCESS, sitemap job `151623024419`.

All CI steps passed: production build, built-Nitro release identity, simulated confirmation and disposable PostgreSQL checks without SMTP, field mapping without submission, offline health/fingerprint/media/public-smoke checks, language-storage tests, consent/abuse-gate tests, media fallback/loading, browser smoke syntax, TypeScript, lint, simulated rollback and manual recovery. No local test run is claimed. This is candidate validation, not public playback or deployment proof.

## Release boundary and blockers

- Product identity decision A/B remains open in issue #22. No restaurant ordering/menu/checkout scope is inferred.
- Public origin / browser playback proof, Coolify source/build/rollback/volume evidence, authentic media rights/provenance, and separate merge/deployment authorization remain outstanding.
- No media originals/posters/URLs/manifests, production, DNS, database, SMTP, forms, secrets, purchase, payment, email, reset, logout, merge or deployment were changed.
