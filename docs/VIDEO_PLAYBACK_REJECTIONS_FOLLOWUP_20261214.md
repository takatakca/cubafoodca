# CUBAFOOD — Manual video playback rejection handling

**Date:** 2026-12-14, 06:23 America/Toronto  
**Repository:** `takatakca/cubafoodca`  
**Branch:** `fix/cubafood-video-playback-rejections-20261214`  
**Base:** PR #27 head `bb00a4bbb7b8fddaa74e4d48450ac1132578bbaa`

## Finding

The manual player in `src/components/site/media.tsx` and the editorial `MediaStage` in `src/components/site/editorial.tsx` invoked `HTMLMediaElement.play()` with `void` but did not handle its Promise rejection. A browser policy rejection or playback startup failure could become an unhandled rejection and leave the play UI reporting an incorrect active state.

## Change

- Add `attemptVideoPlayback`, which returns `true` only when `play()` resolves and safely returns `false` when no element is available or the promise rejects.
- Route both manual players through the helper.
- Keep manual start, native controls and existing preload behavior; no autoplay was introduced.
- Expose a localized EN/ES/FR `role=status` message when startup is rejected, while preserving native controls for retry.
- In `MediaStage`, disable the play button while startup is pending and synchronize state from play/pause events.

## Regression coverage

- Resolved play promise -> true.
- Rejected `NotAllowedError` promise -> false, without an unhandled rejection.
- Missing video element -> false.
- Existing media fallback, published-file and manual preload tests remain in the CI media suite.

## Commits

- `655092c898269bba18483b127444e2822e023ee2` — helper.
- `4492521063bfd919190660c88fbf566b69adfc41` — VideoPlayer.
- `2218d90440b157d38c57b637fb9e19255eacdb8f` — MediaStage.
- `bd67ee5cc85b3c1a5a9a154b05718e877f725cdf` — regression tests.

## Verification / release boundary

Exact-head verification on code/docs head `10b75d48ad60e52e6548e7e762b77e81743090ca` passed: [CUBAFOOD CI 49275601963](https://github.com/takatakca/cubafoodca/actions/runs/49275601963) SUCCESS (verify job 151604831308) and [Sitemap Integrity 49275601972](https://github.com/takatakca/cubafoodca/actions/runs/49275601972) SUCCESS (sitemap job 151604831678). Production build, built-Nitro health/canonical SSR QA, media fallback/loading tests, TypeScript, lint, simulated rollback and manual recovery checks passed. No local test run is claimed. The subsequent documentation refresh requires CI and sitemap to be checked again on the final branch head. No media original/poster/URL/manifest, production, DNS, Coolify/MochaHost, database, SMTP, form, secret, email, purchase, payment, reset, merge or deployment was changed.

The separate product identity gate [issue #22](https://github.com/takatakca/cubafoodca/issues/22) remains OPEN without a new A/B owner decision. The public apex/www `/healthz`, `/robots.txt` and `/sitemap.xml` endpoints were not accessible through the available Web tool in this pass; this does not establish that the origin is down. Keep PR #28 draft-only and stacked on PR #27.
