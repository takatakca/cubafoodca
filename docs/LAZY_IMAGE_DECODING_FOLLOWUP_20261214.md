# CUBAFOOD — Lazy image decoding follow-up

**Date:** 2026-12-14, 06:16 America/Toronto  
**Repository:** `takatakca/cubafoodca`  
**Branch:** `perf/cubafood-lazy-image-decoding-20261214`  
**Base:** PR #25 head `15ad1e974776682025a372b5089abc46a1e212b1`

## Scope

A narrow follow-up to the existing safe-media work. PR #17/PR #25 already cover media availability fallbacks, manual video preload and reduced-motion autoplay. This follow-up only improves decoding hints for non-critical lazy images.

## Change

- In `SafeImage`, if a caller sets `loading="lazy"` and does not provide a decoding hint, render `decoding="async"`.
- Preserve an explicit decoding hint exactly as provided.
- Do not add an implicit async hint to eager images.
- No asset bytes, image dimensions, responsive variants, posters, URLs or original field media were changed.

## Regression coverage

- Lazy image defaults to `decoding="async"`.
- Explicit `decoding="sync"` remains unchanged.
- Eager image does not acquire an implicit async decoding hint.

## Commits

- `9a8d7528dc1475725235138f71d8b8269ab71a01` — SafeImage behavior.
- `4786bcbc31500bde9244497fc81a5529d4e08add` — tests.

## Verification / release boundary

Exact-head verification on code head `432bb5beced424dc5dda8cf04e1acc746a783c5e` passed: CUBAFOOD CI run 49273800939 SUCCESS (verify job 151598579891) and Sitemap Integrity run 49273800982 SUCCESS (sitemap job 151598580587). Build, media tests, TypeScript, lint, simulated rollback and manual recovery passed. No local test execution is claimed. This work must remain in a draft follow-up stacked on PR #25. No merge, deployment, media replacement, production, DNS, database, SMTP, email, purchase, payment or reset.
