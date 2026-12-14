# CUBAFOOD — Reduced-motion decorative video follow-up

**Date:** 2026-12-14, 06:03 America/Toronto  
**Repository:** `takatakca/cubafoodca`  
**Branch:** `fix/cubafood-reduced-motion-media-20261214`  
**Base:** PR #17 head `d80c534a30b82d0ad2ad3cf420b0a866db1ba16e`  
**Published main:** `028cdce1a4874e24e93baca764ba188f346e3435`

## Why this is a separate work item

PR #17 already adds safe media fallbacks, build-time published-media detection, lazy manual-player loading and offline media regression tests. PR #19/#20 cover release identity, public media integrity and release gates. This follow-up does not redo those scopes.

The remaining accessibility/performance defect is narrower: decorative background videos still receive `autoPlay` and `loop`, while the global reduced-motion CSS only disables CSS animations/transitions. A visitor who requests reduced motion can therefore still receive moving video backgrounds.

## Change made

- `SafeVideo` now waits until the browser preference is known before rendering the autoplay attribute.
- When `prefers-reduced-motion: reduce` is active, autoplay is withheld and any currently playing video is paused.
- When the preference changes back to no-preference, decorative autoplay may resume; playback rejection is handled without an unhandled promise.
- If `matchMedia` is unavailable, normal autoplay is enabled only after client hydration.
- Manual video players remain manually started and retain their existing `preload="none"` behavior.
- No media URL, original, manifest, consent, intake, database, mail, deployment, DNS or production configuration was changed.

## Regression coverage

- Pure helper covers: preference unknown, reduced-motion, no-preference, and non-autoplay cases.
- SSR output for a published decorative video must omit the autoplay attribute until the client preference is read.
- Existing media-fallback tests continue to cover missing media, poster integrity, manual preload and raw media element bypass.

## Commits

- `edf26cd1afdadaba5369acfff2190ac370e820af` — gate autoplay on motion preference.
- `c35dd8087e24a53f318331d4307c109202102c5e` — regression tests.

## Verification and release boundary

Exact-head verification passed: CUBAFOOD CI run 49272567695 SUCCESS (job 151594338182) and Sitemap Integrity run 49272567682 SUCCESS (job 151594337734), both on 665c5359b8f9f28c64bd9ae38ce630982a131d4b. Nitro build, media fallback suite, TypeScript, lint and simulated rollback/manual recovery all passed in CI. No local test execution is claimed. This is a draft-only branch stacked on PR #17. Do not merge or deploy without separate owner authorization and the existing CUBAFOOD release gates.

The current public domain could not be opened through the available read-only web tool in this pass; the connected browser context was unavailable. This is not evidence that the origin is down. Issue #22 remains open without a post-issue owner A/B decision. The first Google Docs read attempt returned HTTP 429; both canonical Drive journals were then appended using required revision IDs and re-read successfully. The read-back confirmed the reduced-motion note and exact-head CI/sitemap results.
