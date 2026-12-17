/**
 * Which project media files are actually published with this build.
 *
 * The 10 field files live under /media/cubafood/. They are not part of the Git history, so a build
 * can ship without them. Pages must then show an honest notice instead of broken players or images.
 * Nothing here invents a file: a path counts as published only if it was found on disk at build time
 * (see scanPublishedMedia) or the operator explicitly set VITE_CUBAFOOD_MEDIA_PUBLISHED=all.
 */
export const MANAGED_MEDIA_PREFIX = "/media/cubafood/";

export type PublishedMedia = ReadonlySet<string> | "all";

let published: PublishedMedia = new Set();

/** Replace the published set (build bootstrap and tests). */
export function setPublishedMedia(value: Iterable<string> | "all"): void {
  published = value === "all" ? "all" : new Set(value);
}

export function parsePublishedMedia(raw: unknown): PublishedMedia {
  if (raw === "all") return "all";
  if (Array.isArray(raw)) return new Set(raw.filter((v): v is string => typeof v === "string"));
  return new Set();
}

export function isManagedMedia(src: string | null | undefined): src is string {
  return typeof src === "string" && src.startsWith(MANAGED_MEDIA_PREFIX);
}

/** True when the URL is not a managed project file, or the file is known to be published. */
export function isMediaPublished(src: string | null | undefined): boolean {
  if (!src) return false;
  if (!isManagedMedia(src)) return true;
  return published === "all" || published.has(src);
}

declare const __CUBAFOOD_PUBLISHED_MEDIA__: unknown;
if (typeof __CUBAFOOD_PUBLISHED_MEDIA__ !== "undefined") {
  published = parsePublishedMedia(__CUBAFOOD_PUBLISHED_MEDIA__);
}
