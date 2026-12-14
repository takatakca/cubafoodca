import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const workflow = readFileSync(new URL("../.github/workflows/deploy-mochahost.yml", import.meta.url), "utf8");
const trigger = workflow.match(/^on:\n([\s\S]*?)^permissions:/m)?.[1] ?? "";
const preflight = workflow.match(/      - name: Verify built release identity before any SSH or activation\n([\s\S]*?)(?=\n      - name:|\n      # Build|$)/)?.[0] ?? "";

test("MochaHost production workflow remains manual-only", () => {
  assert.match(trigger, /^\s+workflow_dispatch:\s*$/m);
  assert.doesNotMatch(trigger, /^\s+push:/m);
});

test("the immutable release SHA is injected at build time", () => {
  assert.match(workflow, /RELEASE_SHA:\s*\$\{\{\s*github\.sha\s*\}\}/);
  assert.match(workflow, /VITE_CUBAFOOD_RELEASE_SHA:\s*\$\{\{\s*github\.sha\s*\}\}/);
});

test("local Nitro SHA preflight runs after build and before any SSH or activation", () => {
  const buildIndex = workflow.indexOf("- name: Build Node.js Nitro release");
  const preflightIndex = workflow.indexOf("- name: Verify built release identity before any SSH or activation");
  const sshIndex = workflow.indexOf("- name: Verify SSH access");
  const activationIndex = workflow.indexOf("- name: Atomically activate release and restart Passenger");
  assert.ok(buildIndex >= 0 && preflightIndex > buildIndex && sshIndex > preflightIndex && activationIndex > sshIndex);
  assert.ok(preflight.length > 0, "Missing local release preflight step");
  assert.match(preflight, /PORT=18765 HOST=127\.0\.0\.1 node \.output\/server\/index\.mjs/);
  assert.match(preflight, /http:\/\/127\.0\.0\.1:18765\/healthz/);
  assert.match(preflight, /node scripts\/verify-release-health\.mjs \/tmp\/cubafood-release-health\.json "\$RELEASE_SHA"/);
  assert.match(preflight, /trap 'kill .*EXIT/);
  assert.doesNotMatch(preflight, /^\s*(?:ssh|scp)\s/m);
});
