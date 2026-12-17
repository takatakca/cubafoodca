import { lstatSync } from "node:fs";
import { join } from "node:path";
import { FIELD_MEDIA } from "../content/media";

/**
 * Build-time scan of public/media/cubafood. Returns "all" only when the operator explicitly set
 * VITE_CUBAFOOD_MEDIA_PUBLISHED=all (media supplied outside the build); otherwise the non-empty
 * files that are really present.
 */
export function scanPublishedMedia(
  dir: string,
  env: Record<string, string | undefined> = {},
): string[] | "all" {
  if (env["VITE_CUBAFOOD_MEDIA_PUBLISHED"] === "all") return "all";
  if (!lstatSync(dir, { throwIfNoEntry: false })?.isDirectory()) return [];
  return Object.values(FIELD_MEDIA)
    .flatMap(({ src, poster }) => [src, poster])
    .filter((url) => {
      const entry = lstatSync(join(dir, url.slice(url.lastIndexOf("/") + 1)), { throwIfNoEntry: false });
      return entry?.isFile() && entry.size > 0;
    })
    .sort();
}
