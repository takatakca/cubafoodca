import { createHash } from "node:crypto";
import {
  chmodSync, closeSync, constants, fstatSync, lstatSync, mkdirSync, mkdtempSync, openSync,
  readdirSync, readFileSync, renameSync, rmSync, writeFileSync,
} from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { mediaManifest } from "./verify-field-media.mjs";

const pinned = readFileSync(new URL("../deploy/cubafood-media.sha256", import.meta.url), "utf8");
const target = fileURLToPath(new URL("../public/media/cubafood", import.meta.url));

// Reject links even in the parents of a destination that has yet to be created.
function checkDirectories(path) {
  for (let dir = resolve(path); dir !== dirname(dir); dir = dirname(dir)) {
    const info = lstatSync(dir, { throwIfNoEntry: false });
    if (info && !info.isDirectory()) throw new Error("Expected real directories without links");
  }
}

export function verifyFieldMedia(dir, manifest = pinned) {
  checkDirectories(dir);
  const entries = mediaManifest(manifest);
  const names = new Set(readdirSync(dir));
  if (names.size !== entries.length || entries.some(({ name }) => !names.has(name))) {
    throw new Error("Missing or unexpected field media");
  }
  // The ten originals total 32,893,635 bytes. Keep a bounded snapshot so only
  // bytes that passed verification can be written, even if the source changes.
  let budget = 64 * 1024 * 1024;
  return entries.map(({ name, sha }) => {
    const path = join(dir, name);
    if (!lstatSync(path).isFile()) throw new Error("Expected regular file: " + name);
    const fd = openSync(path, constants.O_RDONLY | constants.O_NOFOLLOW | constants.O_NONBLOCK);
    try {
      const info = fstatSync(fd);
      if (!info.isFile() || info.nlink !== 1 || !info.size || info.size > budget) {
        throw new Error("Invalid field media file: " + name);
      }
      budget -= info.size;
      const bytes = readFileSync(fd);
      if (createHash("sha256").update(bytes).digest("hex") !== sha) {
        throw new Error("SHA-256 mismatch: " + name);
      }
      return { name, bytes };
    } finally {
      closeSync(fd);
    }
  });
}

export function prepareFieldMedia(source, destination = target, manifest = pinned) {
  const files = verifyFieldMedia(source, manifest);
  checkDirectories(destination);
  if (lstatSync(destination, { throwIfNoEntry: false }) && readdirSync(destination).length) {
    verifyFieldMedia(destination, manifest); // Reuse only a complete, identical set.
    return;
  }
  const parent = dirname(destination);
  mkdirSync(parent, { recursive: true });
  const stage = mkdtempSync(join(parent, ".field-media-"));
  try {
    for (const { name, bytes } of files) writeFileSync(join(stage, name), bytes, { flag: "wx" });
    verifyFieldMedia(stage, manifest);
    chmodSync(stage, 0o755);
    renameSync(stage, destination);
  } catch (error) {
    rmSync(stage, { recursive: true, force: true });
    throw error;
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [mode, dir] = process.argv.slice(2);
  if (process.argv.length !== 4 || !dir || !["--prepare", "--verify"].includes(mode)) {
    throw new Error("Usage: node scripts/prepare-field-media.mjs (--prepare | --verify) <directory>");
  }
  if (mode === "--prepare") prepareFieldMedia(dir);
  else verifyFieldMedia(dir);
  console.log("Field media verified: 10/10 names and SHA-256 digests");
}
