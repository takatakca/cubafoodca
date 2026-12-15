import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import test from "node:test";
import { mediaManifest, checkMedia } from "./verify-field-media.mjs";

const text = readFileSync(new URL("../deploy/cubafood-media.sha256", import.meta.url), "utf8");
test("require exactly one video and one poster for each of the five clips", () => {
  assert.equal(mediaManifest(text).length, 10);
  assert.throws(() => mediaManifest(text.replace("field-2.mp4", "field-1.mp4")), /duplicate/);
  assert.throws(() => mediaManifest(text.slice(text.indexOf("\n") + 1)), /Incomplete/);
  assert.throws(() => mediaManifest(text.replace("field-1.mp4", "../field-1.mp4")), /Invalid/);
});
test("check public media via GET, exact MIME, status, content hash and no redirect", async () => {
  const sha = createHash("sha256").update("real").digest("hex");
  const probe = (type, body = "real", status = 200, name = "field-2.mp4") =>
    checkMedia({ name, sha }, async (url, init) => {
      assert.equal(url, "https://cubafood.ca/media/cubafood/" + name);
      assert.equal(init.method, "GET");
      assert.equal(init.redirect, "error");
      return new Response(body, { status, headers: { "Content-Type": type } });
    });
  await probe("video/mp4");
  await probe("image/jpeg", "real", 200, "field-1-poster.jpg");
  await assert.rejects(probe("text/html"), /type/);
  await assert.rejects(probe("video/mp4", "changed"), /SHA-256/);
  for (const status of [206, 302, 404]) await assert.rejects(probe("video/mp4", "real", status), /HTTP/);
});


import { mkdtempSync, mkdirSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { verifyStagedMedia } from "./verify-staged-field-media.mjs";

function stagedFixture(t) {
  const root = mkdtempSync(join(tmpdir(), "cubafood-stage-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const dir = join(root, "media");
  mkdirSync(dir);
  const names = mediaManifest(text).map((entry) => entry.name);
  const manifest = names.map((name) => {
    const body = Buffer.from("fixture only: " + name);
    writeFileSync(join(dir, name), body);
    return createHash("sha256").update(body).digest("hex") + "  " + name;
  }).join("\n") + "\n";
  return { root, dir, manifest, names };
}

test("staged verifier hashes all ten regular files against the provided manifest", (t) => {
  const { dir, manifest } = stagedFixture(t);
  const result = verifyStagedMedia(dir, manifest);
  assert.equal(result.length, 10);
  assert.ok(result.every((item) => item.ok && item.bytes > 0));
});

test("staged verifier aggregates missing, changed, directory and symlink failures", (t) => {
  const { dir, manifest, names } = stagedFixture(t);
  rmSync(join(dir, names[0]));
  writeFileSync(join(dir, names[1]), "wrong bytes");
  rmSync(join(dir, names[2]));
  mkdirSync(join(dir, names[2]));
  rmSync(join(dir, names[3]));
  symlinkSync(join(dir, names[4]), join(dir, names[3]));
  const result = verifyStagedMedia(dir, manifest);
  assert.equal(result.filter((item) => item.ok).length, 6);
  assert.match(result[0].error, /Missing file/);
  assert.match(result[1].error, /SHA-256/);
  assert.match(result[2].error, /regular file/);
  assert.match(result[3].error, /regular file/);
});

test("staged verifier rejects a symlinked directory and invalid manifest", (t) => {
  const { root, dir, manifest } = stagedFixture(t);
  const link = join(root, "link");
  symlinkSync(dir, link, "dir");
  assert.throws(() => verifyStagedMedia(link, manifest), /real media directory/);
  assert.throws(() => verifyStagedMedia(dir, manifest.replace("field-1.mp4", "../field-1.mp4")), /Invalid/);
});

test("CLI fails closed for absent original files and reports every mismatch", (t) => {
  const { dir } = stagedFixture(t);
  const cli = fileURLToPath(new URL("./verify-staged-field-media.mjs", import.meta.url));
  const run = spawnSync(process.execPath, [cli, dir], { encoding: "utf8" });
  assert.equal(run.status, 1);
  assert.match(run.stdout, /Staged field media verified: 0\/10/);
  assert.equal((run.stderr.match(/SHA-256 mismatch/g) ?? []).length, 10);
  const missing = spawnSync(process.execPath, [cli], { encoding: "utf8" });
  assert.equal(missing.status, 1);
  assert.match(missing.stderr, /Usage:/);
});
