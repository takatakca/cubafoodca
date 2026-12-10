import { readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// Read-only diagnostic: which source build does a public CUBAFOOD origin serve?
// Compares the hashed client assets referenced by the public home page with a
// local `bun run build` (.output/public/assets). Vite content hashes are
// deterministic, so an identical CSS hash means identical source styles, and a
// chunk that differs only by embedded build variables reveals which VITE_*
// names were set when the public build ran. Values are never printed.

const ASSET_RE = /\/assets\/([A-Za-z0-9._-]+)-([A-Za-z0-9_-]{8})\.(js|css)/g;
const CHUNK_REF_RE = /-[A-Za-z0-9_-]{8}\.(js|css)/g;
const ENV_NAME_RE = /\b(VITE_[A-Z0-9_]+)\s*:/g;
const ENV_VALUE = "(?:`[^`]*`|\"[^\"]*\")";
const ENV_ENTRY_LEADING = new RegExp(`,\\s*VITE_[A-Z0-9_]+\\s*:\\s*${ENV_VALUE}`, "g");
const ENV_ENTRY_TRAILING = new RegExp(`\\bVITE_[A-Z0-9_]+\\s*:\\s*${ENV_VALUE}\\s*,?`, "g");

/** Remove inlined `VITE_NAME: value` entries so bundles compare without build variables. */
export function stripInlinedEnv(source) {
  return source.replace(ENV_ENTRY_LEADING, "").replace(ENV_ENTRY_TRAILING, "");
}

/** Unique `{ name, hash, ext, file }` references from an HTML document. */
export function assetReferences(html) {
  const seen = new Map();
  for (const match of html.matchAll(ASSET_RE)) {
    const [, name, hash, ext] = match;
    const file = `${name}-${hash}.${ext}`;
    seen.set(file, { name, hash, ext, file });
  }
  return [...seen.values()].sort((a, b) => a.file.localeCompare(b.file));
}

/** Replace hashed chunk names so bundles can be compared independent of hashes. */
export function normalizeChunkRefs(source) {
  return source.replace(CHUNK_REF_RE, "-HASH.$1");
}

/** Build-time VITE_* names inlined into a client bundle (names only). */
export function inlinedEnvNames(source) {
  return [...new Set([...source.matchAll(ENV_NAME_RE)].map((m) => m[1]))].sort();
}

/**
 * Classify each public asset against a local build directory listing.
 * - identical: same name and content hash.
 * - same-source: same logical chunk, content equal once chunk hashes are normalized.
 * - env-differs: same logical chunk, differs only in inlined VITE_* names.
 * - different / missing-locally: anything else.
 */
export function compareAssets(publicAssets, localFiles, readPublic, readLocal) {
  return publicAssets.map((asset) => {
    if (localFiles.includes(asset.file)) return { ...asset, status: "identical" };
    const candidates = localFiles.filter((f) => f.startsWith(`${asset.name}-`) && f.endsWith(`.${asset.ext}`)
      && f.length === asset.file.length);
    if (candidates.length === 0) return { ...asset, status: "missing-locally" };
    const remote = normalizeChunkRefs(readPublic(asset.file));
    for (const candidate of candidates) {
      const local = normalizeChunkRefs(readLocal(candidate));
      if (remote === local) return { ...asset, status: "same-source", local: candidate };
      if (stripInlinedEnv(remote) === stripInlinedEnv(local)) {
        return {
          ...asset,
          status: "env-differs",
          local: candidate,
          publicEnv: inlinedEnvNames(remote),
          localEnv: inlinedEnvNames(local),
        };
      }
    }
    return { ...asset, status: "different" };
  });
}

async function fetchText(url) {
  const response = await fetch(url, { redirect: "follow" });
  if (!response.ok) throw new Error(`${url} -> HTTP ${response.status}`);
  return response.text();
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [, , baseUrl = "https://cubafood.ca", outputDir = ".output/public/assets"] = process.argv;
  const base = baseUrl.replace(/\/+$/, "");
  const html = await fetchText(`${base}/`);
  const publicAssets = assetReferences(html);
  const localFiles = readdirSync(outputDir);
  const cache = new Map();
  for (const asset of publicAssets) cache.set(asset.file, await fetchText(`${base}/assets/${asset.file}`));
  const results = compareAssets(
    publicAssets,
    localFiles,
    (file) => cache.get(file),
    (file) => readFileSync(join(outputDir, file), "utf8"),
  );
  let matched = 0;
  for (const r of results) {
    if (r.status !== "different" && r.status !== "missing-locally") matched += 1;
    let line = `${r.status.padEnd(15)} ${r.file}`;
    if (r.local && r.local !== r.file) line += ` ~ ${r.local}`;
    if (r.status === "env-differs") {
      line += `\n                public VITE_* names: ${r.publicEnv.join(", ") || "(none)"}`;
      line += `\n                local  VITE_* names: ${r.localEnv.join(", ") || "(none)"}`;
    }
    console.log(line);
  }
  console.log(`\n${matched}/${results.length} public assets match the local build source.`);
  if (matched !== results.length) process.exitCode = 1;
}
