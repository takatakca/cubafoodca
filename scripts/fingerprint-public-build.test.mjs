import test from "node:test";
import assert from "node:assert/strict";
import {
  assetReferences,
  compareAssets,
  inlinedEnvNames,
  normalizeChunkRefs,
  stripInlinedEnv,
} from "./fingerprint-public-build.mjs";

const html = `<link rel="stylesheet" href="/assets/styles-Dx4x0U2C.css"/>
<script src="/assets/index-cUHOwH2v.js"></script><link href="/assets/index-cUHOwH2v.js"/>
<link rel="modulepreload" href="/assets/agroecology-DxkKo-zl.js"/>`;

test("extract unique hashed asset references, including hashes with dashes", () => {
  assert.deepEqual(assetReferences(html).map((a) => a.file), [
    "agroecology-DxkKo-zl.js",
    "index-cUHOwH2v.js",
    "styles-Dx4x0U2C.css",
  ]);
});

test("normalize chunk hashes so bundles compare by content", () => {
  assert.equal(normalizeChunkRefs(`import"./land--ndW8_LF.js";import"./a-DxkKo-zl.js"`),
    `import"./land-HASH.js";import"./a-HASH.js"`);
});

test("report VITE names only and strip their values", () => {
  const bundle = "{BASE_URL:`/`,TSS:`/_serverFn/`,VITE_SUPABASE_URL:`https://x.supabase.co`,VITE_SUPABASE_PUBLISHABLE_KEY:`sb_publishable_x`}.VITE_PROJECT_EMAIL";
  assert.deepEqual(inlinedEnvNames(bundle), ["VITE_SUPABASE_PUBLISHABLE_KEY", "VITE_SUPABASE_URL"]);
  assert.equal(stripInlinedEnv(bundle), "{BASE_URL:`/`,TSS:`/_serverFn/`}.VITE_PROJECT_EMAIL");
  assert.equal(stripInlinedEnv('{VITE_A:"1",B:2}'), "{B:2}");
});

test("classify identical, same-source, env-differs and different assets", () => {
  const publicAssets = assetReferences(`/assets/styles-AAAAAAAA.css /assets/map-BBBBBBBB.js /assets/index-CCCCCCCC.js /assets/new-DDDDDDDD.js /assets/x-EEEEEEEE.js`);
  const publicFiles = {
    "map-BBBBBBBB.js": `import"./index-CCCCCCCC.js";map()`,
    "index-CCCCCCCC.js": "{TSS:`/`,VITE_SUPABASE_URL:`u`}.VITE_PROJECT_EMAIL;app()",
    "x-EEEEEEEE.js": "one()",
  };
  const localFiles = {
    "styles-AAAAAAAA.css": "",
    "map-ZZZZZZZZ.js": `import"./index-YYYYYYYY.js";map()`,
    "index-YYYYYYYY.js": "{TSS:`/`}.VITE_PROJECT_EMAIL;app()",
    "x-WWWWWWWW.js": "two()",
  };
  const results = compareAssets(publicAssets, Object.keys(localFiles), (f) => publicFiles[f], (f) => localFiles[f]);
  const status = Object.fromEntries(results.map((r) => [r.name, r.status]));
  assert.deepEqual(status, {
    index: "env-differs",
    map: "same-source",
    new: "missing-locally",
    styles: "identical",
    x: "different",
  });
  const index = results.find((r) => r.name === "index");
  assert.deepEqual(index.publicEnv, ["VITE_SUPABASE_URL"]);
  assert.deepEqual(index.localEnv, []);
});
