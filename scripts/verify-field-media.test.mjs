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
