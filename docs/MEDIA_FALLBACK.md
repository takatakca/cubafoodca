# Media fallback — pages without the 10 field files

The 10 files under `/media/cubafood/` (5 mp4 + 5 posters) are not in Git history. A build without them must not show broken players or images.

- Build time: `vite.config.ts` scans `public/media/cubafood` (`src/lib/published-media-scan.ts`) and injects the list of non-empty files. `src/lib/media-availability.ts` answers `isMediaPublished(url)`.
- Rendering: every project video/poster goes through `SafeVideo` / `SafeImage` (`src/components/site/safe-media.tsx`). Unpublished or failing files render an honest notice (content) or an empty, non-broken block (decorative). Play buttons are never shown without footage. Lists (videos, watch, journal) only include published footage; the field mosaic is omitted when no poster exists.
- Operator switch: `VITE_CUBAFOOD_MEDIA_PUBLISHED=all` declares that the files are served outside the build. Only set it when they really are; nothing here creates or fakes a file.
- Tests: `tests/media-fallback.test.tsx` (bun test). Includes a guard that fails if a page uses a raw `<video>`/`<img>`.
- Verified locally (2026-12-10): build without media, all 29 sitemap pages return 200 with no `<video>` and no `/media/cubafood/` reference; build with dummy files renders the players (positive control).
- Not a fix for the live outage: DNS, hosting, deployment and the real files remain Matt's decisions.
