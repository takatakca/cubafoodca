import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const workflow = readFileSync(new URL("../.github/workflows/deploy-mochahost.yml", import.meta.url), "utf8");
const trigger = workflow.match(/^on:\n([\s\S]*?)^permissions:/m)?.[1] ?? "";
const preflight = workflow.match(/      - name: Verify built release identity before remote deployment mutation\n([\s\S]*?)(?=\n      - name:|\n      # Build|$)/)?.[0] ?? "";
const mediaSeed = workflow.match(/      - name: Seed CUBAFOOD media before Nitro build\n([\s\S]*?)(?=\n      - name:|\n      # Build|$)/)?.[0] ?? "";
const rollback = workflow.match(/      - name: Roll back failed activation\\n([\\s\\S]*?)(?=\\n      - name: Verify rollback health|$)/)?.[0] ?? "";\n
test("MochaHost production workflow remains manual-only", () => {
  assert.match(trigger, /^\s+workflow_dispatch:\s*$/m);
  assert.doesNotMatch(trigger, /^\s+push:/m);
});

test("the immutable release SHA is injected at build time", () => {
  assert.match(workflow, /RELEASE_SHA:\s*\$\{\{\s*github\.sha\s*\}\}/);
  assert.match(workflow, /VITE_CUBAFOOD_RELEASE_SHA:\s*\$\{\{\s*github\.sha\s*\}\}/);
});

test("preflight runs after build and before every remote deployment mutation", () => {
  const buildIndex = workflow.indexOf("- name: Build Node.js Nitro release");
  const preflightIndex = workflow.indexOf("- name: Verify built release identity before remote deployment mutation");
  const verifySshIndex = workflow.indexOf("- name: Verify SSH access");
  const prepareIndex = workflow.indexOf("- name: Prepare remote deployment folders");
  const uploadIndex = workflow.indexOf("- name: Upload release archive");
  const activationIndex = workflow.indexOf("- name: Atomically activate release and restart Passenger");

  assert.ok(buildIndex >= 0 && preflightIndex > buildIndex);
  assert.ok(verifySshIndex > preflightIndex);
  assert.ok(prepareIndex > preflightIndex);
  assert.ok(uploadIndex > prepareIndex);
  assert.ok(activationIndex > uploadIndex);

  assert.ok(preflight.length > 0, "Missing local release preflight step");
  assert.match(preflight, /PORT=18765 HOST=127\.0\.0\.1 node \.output\/server\/index\.mjs/);
  assert.match(preflight, /http:\/\/127\.0\.0\.1:18765\/healthz/);
  assert.match(preflight, /node scripts\/verify-release-health\.mjs \/tmp\/cubafood-release-health\.json "\$RELEASE_SHA"/);
  assert.match(preflight, /trap 'kill .*EXIT/);
  assert.doesNotMatch(preflight, /^\s*(?:ssh|scp)\s/m);
});

test("the only remote access before preflight is read-only media retrieval", () => {
  const mediaSeedIndex = workflow.indexOf("- name: Seed CUBAFOOD media before Nitro build");
  const preflightIndex = workflow.indexOf("- name: Verify built release identity before remote deployment mutation");

  assert.ok(mediaSeedIndex >= 0 && mediaSeedIndex < preflightIndex);
  assert.ok(mediaSeed.length > 0, "Missing media seed step");
  assert.match(mediaSeed, /\bscp -4 -q -P "\$CUBAFOOD_PORT"/);
  assert.match(
    mediaSeed,
    /"\$CUBAFOOD_USER@\$CUBAFOOD_HOST:\$CUBAFOOD_APP_ROOT\/current\/public\/media\/cubafood\/field-\*"/,
  );
  assert.match(mediaSeed, /\n\s+public\/media\/cubafood\/;/);
  assert.doesNotMatch(mediaSeed, /\bssh\s+-4\b/);
  assert.doesNotMatch(mediaSeed, /\b(?:mkdir|rm|mv|ln|touch)\b[^\n]*\$CUBAFOOD_APP_ROOT/);
});


test("rollback does not rewind a release that never activated", () => {
  assert.ok(rollback.length > 0, "Missing rollback step");
  assert.match(rollback, /TARGET_RELEASE="\$APP_ROOT\/releases\/\$RELEASE_ID"/);
  assert.match(rollback, /CURRENT_RELEASE="\$\(readlink -f "\$APP_ROOT\/current" \|\| true\)"/);
  assert.match(rollback, /if \[ "\$CURRENT_RELEASE" != "\$TARGET_RELEASE" \]; then/);
  assert.match(rollback, /Failed deployment never became current; leaving the active release unchanged\./);
  assert.match(rollback, /APP_ROOT='\$CUBAFOOD_APP_ROOT' RELEASE_ID='\$RELEASE_ID' bash -s/);

  const guardIndex = rollback.indexOf('if [ "$CURRENT_RELEASE" != "$TARGET_RELEASE" ]; then');
  const rollbackSwitchIndex = rollback.indexOf('ln -s "$PREVIOUS_RELEASE" "$APP_ROOT/current.new"');
  assert.ok(guardIndex >= 0 && rollbackSwitchIndex > guardIndex);
});
