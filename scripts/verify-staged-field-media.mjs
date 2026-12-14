import { createHash } from "node:crypto";
import { constants, closeSync, fstatSync, lstatSync, openSync, readFileSync, readSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { mediaManifest } from "./verify-field-media.mjs";

function verifyFile(path, expected) {
  const before = lstatSync(path);
  if (!before.isFile() || before.isSymbolicLink()) throw new Error("Not a regular file (symlinks forbidden)");
  const fd = openSync(path, constants.O_RDONLY | (constants.O_NOFOLLOW ?? 0) | (constants.O_NONBLOCK ?? 0));
  try {
    const start = fstatSync(fd);
    if (!start.isFile() || start.dev !== before.dev || start.ino !== before.ino) {
      throw new Error("File changed before verification");
    }
    const hash = createHash("sha256");
    const buf = Buffer.alloc(64 * 1024);
    let size = 0;
    for (let n; (n = readSync(fd, buf, 0, buf.length, null)) > 0;) {
      hash.update(buf.subarray(0, n));
      size += n;
    }
    const end = fstatSync(fd);
    const after = lstatSync(path);
    if (!after.isFile() || after.isSymbolicLink() || after.dev !== start.dev ||
        after.ino !== start.ino || end.size !== size || start.size !== size ||
        start.mtimeMs !== end.mtimeMs || start.ctimeMs !== end.ctimeMs ||
        end.mtimeMs !== after.mtimeMs || end.ctimeMs !== after.ctimeMs) {
      throw new Error("File changed during verification");
    }
    if (hash.digest("hex") !== expected) throw new Error("SHA-256 mismatch");
    return size;
  } finally {
    closeSync(fd);
  }
}

export function verifyStagedMedia(directory, manifestText) {
  const entries = mediaManifest(manifestText);
  const root = resolve(directory);
  const stat = lstatSync(root);
  if (!stat.isDirectory() || stat.isSymbolicLink()) {
    throw new Error("Expected a real media directory (not a symlink)");
  }
  return entries.map(({ name, sha }) => {
    try {
      return { name, ok: true, bytes: verifyFile(join(root, name), sha) };
    } catch (error) {
      return { name, ok: false, error: error.code === "ENOENT" ? "Missing file" : error.message };
    }
  });
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    if (process.argv.length !== 3 || process.argv[2].startsWith("-")) {
      throw new Error("Usage: node scripts/verify-staged-field-media.mjs <media-directory>");
    }
    const manifest = readFileSync(new URL("../deploy/cubafood-media.sha256", import.meta.url), "utf8");
    const results = verifyStagedMedia(process.argv[2], manifest);
    let passed = 0;
    for (const item of results) {
      if (item.ok) {
        console.log(item.name, "SHA-256 verified", item.bytes, "bytes");
        passed++;
      } else {
        console.error(item.name, item.error);
      }
    }
    console.log("Staged field media verified:", passed + "/" + results.length);
    if (passed !== results.length) process.exitCode = 1;
  } catch (error) {
    console.error("Staged media verification failed:", error.message);
    process.exitCode = 1;
  }
}
