import { test, expect, beforeEach } from "bun:test";
import { mkdtempSync, rmSync, symlinkSync, writeFileSync, mkdirSync, readFileSync, readdirSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import type { ReactNode } from "react";
import { I18nProvider } from "../src/i18n";
import { isMediaPublished, setPublishedMedia, parsePublishedMedia } from "../src/lib/media-availability";
import { attemptVideoPlayback } from "../src/lib/video-playback";
import { scanPublishedMedia } from "../src/lib/published-media-scan";
import { FIELD_MEDIA, VIDEOS } from "../src/content/media";
import { SafeImage, SafeVideo, shouldAutoplayVideo } from "../src/components/site/safe-media";
import { BackgroundVideo, BeforeAfter, VideoPlayer } from "../src/components/site/media";
import { EditorialHero, MediaStage } from "../src/components/site/editorial";
import { FieldMosaic } from "../src/components/site/field-mosaic";

const render = (node: ReactNode) => renderToStaticMarkup(<I18nProvider>{node}</I18nProvider>);
const ALL_TEN = Object.values(FIELD_MEDIA).flatMap((clip) => [clip.src, clip.poster]);

beforeEach(() => setPublishedMedia([]));

test("manual video playback catches rejected play promises", async () => {
  expect(await attemptVideoPlayback({ play: () => Promise.resolve() })).toBe(true);
  expect(await attemptVideoPlayback({ play: () => Promise.reject(new Error("NotAllowedError")) })).toBe(false);
  expect(await attemptVideoPlayback(null)).toBe(false);
});

test("the 10 field files are all referenced by the site content", () => {
  expect(ALL_TEN).toHaveLength(10);
  expect(new Set(ALL_TEN).size).toBe(10);
});

test("with none of the 10 files published, none counts as available", () => {
  for (const path of ALL_TEN) expect(isMediaPublished(path)).toBe(false);
  expect(VIDEOS.filter((v) => v.src && isMediaPublished(v.src))).toHaveLength(0);
});

test("published set, explicit 'all', non-managed URLs and empty values", () => {
  setPublishedMedia([FIELD_MEDIA.clip1.src]);
  expect(isMediaPublished(FIELD_MEDIA.clip1.src)).toBe(true);
  expect(isMediaPublished(FIELD_MEDIA.clip2.src)).toBe(false);
  expect(isMediaPublished("/images/other.jpg")).toBe(true);
  expect(isMediaPublished(undefined)).toBe(false);
  expect(isMediaPublished("")).toBe(false);
  setPublishedMedia("all");
  expect(isMediaPublished(FIELD_MEDIA.clip5.poster)).toBe(true);
  expect(parsePublishedMedia(undefined)).toEqual(new Set());
});

test("build scan finds only non-empty files and honours the explicit 'all' switch", () => {
  const root = mkdtempSync(join(tmpdir(), "cf-media-"));
  const dir = join(root, "media", "cubafood");
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "field-1.mp4"), "x");
  writeFileSync(join(dir, "field-2.mp4"), "");
  expect(scanPublishedMedia(dir)).toEqual(["/media/cubafood/field-1.mp4"]);
  expect(scanPublishedMedia(join(root, "missing"))).toEqual([]);
  expect(scanPublishedMedia(join(root, "missing"), { VITE_CUBAFOOD_MEDIA_PUBLISHED: "all" })).toBe("all");
});

test("SafeVideo renders no <video> and no missing URL when the file is not published", () => {
  const html = render(<SafeVideo src={FIELD_MEDIA.clip1.src} poster={FIELD_MEDIA.clip1.poster} controls />);
  expect(html).not.toContain("<video");
  expect(html).not.toContain("/media/cubafood/");
  expect(html).toContain('data-media-fallback="notice"');
});

test("decorative background media renders nothing visible and no request", () => {
  const html = render(<BackgroundVideo src={FIELD_MEDIA.clip2.src} poster={FIELD_MEDIA.clip2.poster} label="x" />);
  expect(html).not.toContain("<video");
  expect(html).not.toContain("/media/cubafood/");
  expect(html).toContain('data-media-fallback="blank"');
});

test("decorative autoplay waits until reduced-motion preference is known", () => {
  expect(shouldAutoplayVideo(true, false, false)).toBe(false);
  expect(shouldAutoplayVideo(true, true, true)).toBe(false);
  expect(shouldAutoplayVideo(true, true, false)).toBe(true);
  expect(shouldAutoplayVideo(false, true, false)).toBe(false);
});

test("SSR omits decorative autoplay until the browser preference is checked", () => {
  setPublishedMedia([FIELD_MEDIA.clip2.src, FIELD_MEDIA.clip2.poster]);
  const html = render(<BackgroundVideo src={FIELD_MEDIA.clip2.src} poster={FIELD_MEDIA.clip2.poster} label="Decorative field footage" />);
  expect(html).toContain("<video");
  expect(html).not.toContain("autoplay");
});

test("editorial hero playback helper converts a rejected play request into a retryable failure", async () => {
  expect(await attemptVideoPlayback({ play: () => Promise.reject(new Error("NotAllowedError")) })).toBe(false);
});

test("editorial hero footage stays paused until the visitor starts it", () => {
  setPublishedMedia(ALL_TEN);
  const html = render(
    <EditorialHero
      title="Hero"
      media={{ video: FIELD_MEDIA.clip1.src, poster: FIELD_MEDIA.clip1.poster }}
    />,
  );
  expect(html).toContain("<video");
  expect(html).not.toContain("autoplay");
  expect(html).toContain('preload="none"');
  expect(html).toContain('aria-pressed="false"');
  expect(html).toContain('aria-busy="false"');
  expect(html).not.toContain("Playback did not start");
  expect(html).toContain("Lire la vidéo d’arrière-plan");
});

test("editorial hero omits its play control when the field video is unpublished", () => {
  const html = render(
    <EditorialHero
      title="Hero"
      media={{ video: FIELD_MEDIA.clip1.src, poster: FIELD_MEDIA.clip1.poster }}
    />,
  );
  expect(html).not.toContain("<video");
  expect(html).not.toContain("Lire la vidéo d’arrière-plan");
  expect(html).toContain('data-media-fallback="blank"');
});

test("published video renders; an unpublished poster is dropped instead of 404ing", () => {
  setPublishedMedia([FIELD_MEDIA.clip1.src]);
  const html = render(<SafeVideo src={FIELD_MEDIA.clip1.src} poster={FIELD_MEDIA.clip1.poster} />);
  expect(html).toContain("<video");
  expect(html).toContain(FIELD_MEDIA.clip1.src);
  expect(html).not.toContain("poster=");
  setPublishedMedia([FIELD_MEDIA.clip1.src, FIELD_MEDIA.clip1.poster]);
  expect(render(<SafeVideo src={FIELD_MEDIA.clip1.src} poster={FIELD_MEDIA.clip1.poster} />)).toContain("poster=");
});

test("SafeImage: notice with alt, blank when decorative, real <img> when published", () => {
  const withAlt = render(<SafeImage src={FIELD_MEDIA.clip3.poster} alt="Field frame" />);
  expect(withAlt).not.toContain("<img");
  expect(withAlt).toContain('data-media-fallback="notice"');
  const decorative = render(<SafeImage src={FIELD_MEDIA.clip3.poster} alt="" />);
  expect(decorative).not.toContain("<img");
  expect(decorative).toContain('data-media-fallback="blank"');
  setPublishedMedia([FIELD_MEDIA.clip3.poster]);
  expect(render(<SafeImage src={FIELD_MEDIA.clip3.poster} alt="Field frame" />)).toContain("<img");
});

test("players show no play button when the footage is unavailable", () => {
  const stage = render(<MediaStage src={FIELD_MEDIA.clip1.src} poster={FIELD_MEDIA.clip1.poster} title="Clip" />);
  expect(stage).not.toContain("<video");
  expect(stage).not.toContain("Play:");
  const player = render(<VideoPlayer src={FIELD_MEDIA.clip1.src} poster={FIELD_MEDIA.clip1.poster} title="Clip" />);
  expect(player).not.toContain("<video");
  expect(player).not.toContain("Play:");
});

test("FieldMosaic is omitted when no poster is published, and shows tiles when they are", () => {
  expect(render(<FieldMosaic />)).toBe("");
  setPublishedMedia(Object.values(FIELD_MEDIA).map((clip) => clip.poster));
  expect(render(<FieldMosaic />)).toContain("<img");
});

test("no page renders a raw <video> or <img> that bypasses the safe components", () => {
  const allowed = new Set(["src/components/site/safe-media.tsx", "src/components/site/media.tsx"]);
  const offenders: string[] = [];
  const walk = (dir: string) => {
    for (const name of readdirSync(dir)) {
      const full = join(dir, name);
      if (statSync(full).isDirectory()) {
        if (!full.includes("components/ui")) walk(full);
      } else if (full.endsWith(".tsx") && !allowed.has(full)) {
        if (/<(video|img)[\s>]/.test(readFileSync(full, "utf8"))) offenders.push(full);
      }
    }
  };
  walk("src");
  expect(offenders).toEqual([]);
});

test("the build publishes only managed regular files, never broken or redirected links", () => {
  const root = mkdtempSync(join(tmpdir(), "cf-scan-"));
  try {
    const dir = join(root, "clips");
    mkdirSync(dir);
    writeFileSync(join(dir, "field-1.mp4"), "fixture");
    writeFileSync(join(dir, "unlisted.mp4"), "fixture");
    symlinkSync("field-1.mp4", join(dir, "field-2.mp4"));
    symlinkSync("missing", join(dir, "field-3.mp4"));
    symlinkSync(dir, join(root, "alias"), "dir");
    expect(scanPublishedMedia(dir)).toEqual([FIELD_MEDIA.clip1.src]);
    expect(scanPublishedMedia(join(root, "alias"))).toEqual([]);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test("manual video players defer network loading until interaction", () => {
  setPublishedMedia([FIELD_MEDIA.clip1.src, FIELD_MEDIA.clip1.poster]);
  const html = render(<VideoPlayer src={FIELD_MEDIA.clip1.src} poster={FIELD_MEDIA.clip1.poster} title="Clip" />);
  expect(html).toContain('preload="none"');
  expect(html).toContain('poster="/media/cubafood/field-1-poster.jpg"');
});

test("SafeImage defaults lazy images to async decoding without overriding explicit or eager hints", () => {
  setPublishedMedia([FIELD_MEDIA.clip4.poster]);
  const lazy = render(<SafeImage src={FIELD_MEDIA.clip4.poster} alt="Field frame" loading="lazy" />);
  expect(lazy).toContain('loading="lazy"');
  expect(lazy).toContain('decoding="async"');

  const explicit = render(<SafeImage src={FIELD_MEDIA.clip4.poster} alt="Field frame" loading="lazy" decoding="sync" />);
  expect(explicit).toContain('decoding="sync"');

  const eager = render(<SafeImage src={FIELD_MEDIA.clip4.poster} alt="Hero frame" loading="eager" />);
  expect(eager).not.toContain('decoding="async"');
});

test("BeforeAfter routes managed images through SafeImage", () => {
  const missing = render(<BeforeAfter title="Compare" before={FIELD_MEDIA.clip1.poster} />);
  expect(missing).not.toContain("<img");
  expect(missing).toContain('data-media-fallback="notice"');
  setPublishedMedia([FIELD_MEDIA.clip1.poster]);
  const published = render(<BeforeAfter title="Compare" before={FIELD_MEDIA.clip1.poster} />);
  expect(published).toContain("<img");
  expect(published).toContain('loading="lazy"');
  expect(published).toContain('decoding="async"');
});
