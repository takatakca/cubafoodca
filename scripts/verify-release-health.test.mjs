import test from "node:test";
import assert from "node:assert/strict";
import { buildRelease } from "./build-release.mjs";
import { isExpectedReleaseHealth } from "./verify-release-health.mjs";

const sha = "0123456789abcdef0123456789abcdef01234567";
const valid = { ok: true, service: "cubafood-web", release_sha: sha };

test("accept exact release", () => assert.equal(isExpectedReleaseHealth(JSON.stringify(valid), sha), true));
test("reject stale public build", () => assert.equal(isExpectedReleaseHealth(valid, "abcdef0123456789abcdef0123456789abcdef01"), false));
test("reject former unversioned health response", () => assert.equal(isExpectedReleaseHealth({ ok: true, service: "cubafood-web" }, sha), false));
test("reject wrong service or failure", () => {
  assert.equal(isExpectedReleaseHealth({ ...valid, service: "other" }, sha), false);
  assert.equal(isExpectedReleaseHealth({ ...valid, ok: false }, sha), false);
});
test("reject invalid sha and malformed or absent payload", () => {
  assert.equal(isExpectedReleaseHealth(valid, "main"), false);
  assert.equal(isExpectedReleaseHealth("not-json", sha), false);
  assert.equal(isExpectedReleaseHealth(null, sha), false);
});

test("resolve either build provider and matching inputs", () => {
  assert.equal(buildRelease(sha, undefined), sha);
  assert.equal(buildRelease(undefined, sha), sha);
  assert.equal(buildRelease("", sha), sha);
  assert.equal(buildRelease(sha, sha), sha);
});
test("local builds remain unverified when no provider supplies a commit", () => {
  assert.equal(buildRelease(undefined, ""), null);
});
test("refuse malformed or conflicting build metadata before bundling", () => {
  for (const value of ["main", sha.slice(0, 8), "0".repeat(40), " " + sha, sha.toUpperCase(), sha + "\n"]) {
    assert.throws(() => buildRelease(value, sha), /full build commit/);
    assert.throws(() => buildRelease(sha, value), /full build commit/);
  }
  assert.throws(() => buildRelease(sha, "b".repeat(40)), /Conflicting/);
});
