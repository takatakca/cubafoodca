import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import {
  existsSync, linkSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, realpathSync,
  rmSync, statSync, symlinkSync, writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { prepareFieldMedia, verifyFieldMedia } from "./prepare-field-media.mjs";

function fixture(t) {
  const root = mkdtempSync(join(realpathSync(tmpdir()), "cf-field-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const src = join(root, "originals");
  const dest = join(root, "public", "media", "cubafood");
  mkdirSync(src);
  const names = Array.from({ length: 5 }, (_, i) => [
    "field-" + (i + 1) + "-poster.jpg", "field-" + (i + 1) + ".mp4",
  ]).flat();
  const manifest = names.map((name) => {
    const data = Buffer.from("fixture:" + name);
    writeFileSync(join(src, name), data);
    return createHash("sha256").update(data).digest("hex") + "  " + name;
  }).join("\n");
  return { root, src, dest, manifest, last: join(src, names.at(-1)), run: () => prepareFieldMedia(src, dest, manifest) };
}

test("prepare once, reuse a verified directory and detect post-build corruption", (t) => {
  const { src, dest, manifest, run } = fixture(t);
  run();
  const inode = statSync(dest).ino;
  run();
  assert.equal(statSync(dest).ino, inode);
  assert.equal(verifyFieldMedia(dest, manifest).length, 10);
  for (const name of readdirSync(src)) {
    assert.deepEqual(readFileSync(join(dest, name)), readFileSync(join(src, name)));
  }
  writeFileSync(join(dest, "field-5.mp4"), "changed");
  assert.throws(() => verifyFieldMedia(dest, manifest), /SHA-256/);
  assert.throws(run, /SHA-256/);
  assert.equal(readFileSync(join(dest, "field-5.mp4"), "utf8"), "changed");
});

test("reject unexpected, corrupt or missing originals before publishing anything", (t) => {
  const { src, dest, last, run } = fixture(t);
  const extra = join(src, "field-backup.mp4");
  writeFileSync(extra, "extra");
  assert.throws(run, /unexpected/);
  rmSync(extra);
  writeFileSync(last, "wrong");
  assert.throws(run, /SHA-256/);
  rmSync(last);
  assert.throws(run, /Missing/);
  assert.equal(existsSync(dest), false);
});

test("never replace a partial destination", (t) => {
  const { dest, run } = fixture(t);
  mkdirSync(dest, { recursive: true });
  const file = join(dest, "field-1.mp4");
  writeFileSync(file, "keep");
  assert.throws(run, /Missing/);
  assert.deepEqual(readdirSync(dest), ["field-1.mp4"]);
  assert.equal(readFileSync(file, "utf8"), "keep");
});

test("reject symlinks, hard links, directories and linked destination parents", (t) => {
  const { root, dest, last, run } = fixture(t);
  symlinkSync(root, join(root, "public"), "dir");
  assert.throws(run, /without links/);
  rmSync(join(root, "public"));
  const outside = join(root, "outside");
  writeFileSync(outside, readFileSync(last));
  rmSync(last);
  symlinkSync(outside, last);
  assert.throws(run, /regular file/);
  rmSync(last);
  linkSync(outside, last);
  assert.throws(run, /Invalid/);
  rmSync(last);
  mkdirSync(last);
  assert.throws(run, /regular file/);
  assert.equal(existsSync(dest), false);
});
