import { existsSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { MANAGED_MEDIA_PREFIX } from "./media-availability";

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
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((name) => statSync(join(dir, name)).isFile() && statSync(join(dir, name)).size > 0)
    .map((name) => `${MANAGED_MEDIA_PREFIX}${name}`)
    .sort();
}
