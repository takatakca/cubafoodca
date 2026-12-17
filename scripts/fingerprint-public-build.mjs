import { readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// Compare the client assets referenced by the home page with a local build.
// Names alone do not prove byte equality. Normalized matches are diagnostic
// only: identifying the server release still requires an exact /healthz SHA.
// Never log bundle content or the values of build variables.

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
 * - identical: same name and exactly the same bytes.
 * - same-source: same logical chunk, content equal once chunk hashes are normalized.
 * - env-differs: same logical chunk, differs only in inlined VITE_* names.
 * - different / missing-locally: anything else.
 */
export function compareAssets(publicAssets, localFiles, readPublic, readLocal) {
  if (!publicAssets.length) throw new Error("No hashed JS or CSS assets found in the public page.");
  const decoder = new TextDecoder("utf-8", { fatal: true, ignoreBOM: true });
  return publicAssets.map((asset) => {
    if (localFiles.includes(asset.file)) {
      // Never normalize away a changed payload served under the same hashed name.
      const bytes = Buffer.from(readPublic(asset.file));
      const equal = bytes.length > 0 && bytes.equals(Buffer.from(readLocal(asset.file)));
      return { ...asset, status: equal ? "identical" : "different" };
    }
    const candidates = localFiles.filter((f) => f.startsWith(`${asset.name}-`) && f.endsWith(`.${asset.ext}`)
      && f.length === asset.file.length);
    if (candidates.length === 0) return { ...asset, status: "missing-locally" };
    const bytes = Buffer.from(readPublic(asset.file));
    if (!bytes.length) return { ...asset, status: "different" };
    const remote = normalizeChunkRefs(decoder.decode(bytes));
    for (const candidate of candidates) {
      const local = normalizeChunkRefs(decoder.decode(Buffer.from(readLocal(candidate))));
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

const TYPES = {
  html: ["text/html"],
  js: ["text/javascript", "application/javascript", "text/ecmascript", "application/ecmascript"],
  css: ["text/css"],
};

export async function fetchBytes(url, kind, fetchImpl = fetch) {
  const response = await fetchImpl(url, { redirect: "error", signal: AbortSignal.timeout(30000) });
  if (response.redirected || (response.url && response.url !== new URL(url).href)) {
    throw new Error(`Unexpected redirect for ${kind}`);
  }
  if (response.status !== 200) throw new Error(`Expected HTTP 200 for ${kind}, got ${response.status}`);
  const mime = (response.headers.get("content-type") ?? "").split(";")[0].trim().toLowerCase();
  if (!TYPES[kind].includes(mime)) throw new Error(`Unexpected Content-Type for ${kind}`);
  const bytes = Buffer.from(await response.arrayBuffer());
  if (!bytes.length) throw new Error(`Empty response for ${kind}`);
  return bytes;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [, , baseUrl = "https://cubafood.ca", outputDir = ".output/public/assets"] = process.argv;
  const base = baseUrl.replace(/\/+$/, "");
  const html = (await fetchBytes(`${base}/`, "html")).toString("utf8");
  const publicAssets = assetReferences(html);
  const localFiles = readdirSync(outputDir);
  const cache = new Map();
  for (const asset of publicAssets) cache.set(asset.file, await fetchBytes(`${base}/assets/${asset.file}`, asset.ext));
  const results = compareAssets(
    publicAssets,
    localFiles,
    (file) => cache.get(file),
    (file) => readFileSync(join(outputDir, file)),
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
  console.log(`\n${matched}/${results.length} client assets match exactly or after normalization. Server release not assessed.`);
  if (matched !== results.length) process.exitCode = 1;
}
