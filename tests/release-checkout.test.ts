import { test } from "bun:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { chooseReleaseSha, inspectReleaseCheckout, UNVERIFIED_CHECKOUT } from "../src/lib/release-sha-build.ts";

const provider = "1".repeat(40);
function withDirectory(run: (dir: string) => void) {
  const dir = mkdtempSync(join(tmpdir(), "cubafood-release-"));
  try { run(dir); } finally { rmSync(dir, { recursive: true, force: true }); }
}
function initRepo(dir: string) {
  const git = (...args: string[]) => execFileSync("git", args, { cwd: dir, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
  git("init", "-q");
  git("config", "user.name", "Offline fixture");
  git("config", "user.email", "fixture@example.invalid");
  git("config", "commit.gpgsign", "false");
  writeFileSync(join(dir, "source.txt"), "original\n");
  git("add", "source.txt");
  git("commit", "-qm", "fixture");
  return git("rev-parse", "HEAD");
}

test("clean checkout identifies actual HEAD and rejects a different provider SHA", () => withDirectory(dir => {
  const head = initRepo(dir);
  assert.equal(inspectReleaseCheckout(dir), head);
  assert.equal(chooseReleaseSha(undefined, inspectReleaseCheckout(dir)), head);
  assert.equal(chooseReleaseSha(head, inspectReleaseCheckout(dir), head), head);
  assert.throws(() => chooseReleaseSha(provider, inspectReleaseCheckout(dir)), /Conflicting/);
}));

test("modified tracked source cannot acquire an explicit or SOURCE_COMMIT label", () => withDirectory(dir => {
  const head = initRepo(dir);
  writeFileSync(join(dir, "source.txt"), "changed\n");
  const state = inspectReleaseCheckout(dir);
  assert.equal(state, UNVERIFIED_CHECKOUT);
  assert.equal(chooseReleaseSha(undefined, state), null);
  assert.throws(() => chooseReleaseSha(head, state), /unverified Git checkout/);
  assert.throws(() => chooseReleaseSha(undefined, state, head), /unverified Git checkout/);
}));

test("untracked code is unverified, while independent field media are excluded", () => withDirectory(dir => {
  const head = initRepo(dir);
  mkdirSync(join(dir, "public/media/cubafood"), { recursive: true });
  writeFileSync(join(dir, "public/media/cubafood/field-1.mp4"), "synthetic media fixture");
  assert.equal(inspectReleaseCheckout(dir), head);
  writeFileSync(join(dir, "untracked.ts"), "// untracked\n");
  assert.equal(inspectReleaseCheckout(dir), UNVERIFIED_CHECKOUT);
  assert.throws(() => chooseReleaseSha(head, inspectReleaseCheckout(dir)), /unverified Git checkout/);
}));

test("standalone archive without Git metadata still accepts a valid provider SHA", () => withDirectory(dir => {
  assert.equal(inspectReleaseCheckout(dir), null);
  assert.equal(chooseReleaseSha(provider, inspectReleaseCheckout(dir)), provider);
  assert.equal(chooseReleaseSha(undefined, inspectReleaseCheckout(dir)), null);
}));

test("broken local Git metadata and enclosing repositories do not masquerade as archives", () => withDirectory(dir => {
  writeFileSync(join(dir, ".git"), "gitdir: missing\n");
  assert.equal(inspectReleaseCheckout(dir), UNVERIFIED_CHECKOUT);
  assert.throws(() => chooseReleaseSha(provider, inspectReleaseCheckout(dir)), /unverified Git checkout/);
  rmSync(join(dir, ".git"));
  initRepo(dir);
  const nested = join(dir, "nested");
  mkdirSync(nested);
  assert.equal(inspectReleaseCheckout(nested), UNVERIFIED_CHECKOUT);
  assert.throws(() => chooseReleaseSha(provider, inspectReleaseCheckout(nested)), /unverified Git checkout/);
}));
