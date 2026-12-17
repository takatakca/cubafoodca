#!/usr/bin/env bash
# Build only. No download, remote connection, activation or database changes.
set -euo pipefail
cd "$(dirname "$0")/.."
: "${CUBAFOOD_MEDIA_DIR:?Provide the dedicated directory containing the ten originals}"
node --input-type=module <<'JS'
import { buildRelease } from "./scripts/build-release.mjs";
if (!buildRelease(process.env.VITE_CUBAFOOD_RELEASE_SHA, process.env.SOURCE_COMMIT)) {
  throw new Error("A field release requires the exact source commit at build time");
}
JS
node scripts/prepare-field-media.mjs --prepare "$CUBAFOOD_MEDIA_DIR"
bun run build
node scripts/prepare-field-media.mjs --verify .output/public/media/cubafood
