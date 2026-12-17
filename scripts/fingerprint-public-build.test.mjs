import test from "node:test";
import assert from "node:assert/strict";
import {
  assetReferences,
  compareAssets,
  fetchBytes,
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
    "styles-AAAAAAAA.css": "body{color:navy}",
    "map-BBBBBBBB.js": `import"./index-CCCCCCCC.js";map()`,
    "index-CCCCCCCC.js": "{TSS:`/`,VITE_SUPABASE_URL:`u`}.VITE_PROJECT_EMAIL;app()",
    "x-EEEEEEEE.js": "one()",
  };
  const localFiles = {
    "styles-AAAAAAAA.css": "body{color:navy}",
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

test("reject a page without hashed assets instead of passing 0/0", () => {
  assert.throws(() => compareAssets(assetReferences("<html>Sorry</html>"), [], null, null), /No hashed/);
});

test("same name requires identical nonempty bytes even when text normalization would hide a change", () => {
  const assets = assetReferences("/assets/index-AAAAAAAA.js");
  const status = (remote, local) =>
    compareAssets(assets, [assets[0].file], () => remote, () => local)[0].status;
  assert.equal(status(Buffer.from("app()"), Buffer.from("app()")), "identical");
  assert.equal(status(Buffer.from([0xff]), Buffer.from([0xfe])), "different");
  assert.equal(status("", ""), "different");
  assert.equal(status("<html>Fallback</html>", "app()"), "different");
  assert.equal(status('import "./app-AAAAAAAA.js"', 'import "./app-BBBBBBBB.js"'), "different");
  assert.equal(status('{VITE_TEST:"abc"}', '{VITE_TEST:"xyz"}'), "different");
});

test("check media type parameters, HTTP status and empty responses before comparing bytes", async () => {
  const read = (kind, mime, status = 200, body = "abc") =>
    fetchBytes("https://cubafood.ca/", kind, async () =>
      new Response(body, { status, headers: { "Content-Type": mime } }));
  for (const [kind, mime] of [
    ["html", "text/html"], ["css", "TEXT/CSS; charset=utf-8"],
    ["js", "text/javascript; charset=UTF-8"], ["js", "application/javascript"],
  ]) {
    assert.deepEqual(await read(kind, mime), Buffer.from("abc"));
  }
  await assert.rejects(read("html", "application/json"), /Content-Type/);
  await assert.rejects(read("js", "text/html"), /Content-Type/);
  await assert.rejects(read("css", "text/cssx"), /Content-Type/);
  await assert.rejects(read("css", "text/css", 206), /HTTP 200/);
  await assert.rejects(read("js", "text/javascript", 200, ""), /Empty/);
});

test("refuse redirects, including a request redirected to a different origin", async () => {
  await assert.rejects(fetchBytes("https://cubafood.ca/", "html", async (_url, init) => {
    assert.equal(init.redirect, "error");
    return { redirected: true, url: "https://elsewhere.invalid/", status: 200 };
  }), /redirect/);
  await assert.rejects(fetchBytes("https://cubafood.ca/", "html", async () =>
    new Response(null, { status: 302, headers: { location: "/alternative" } })), /HTTP 200/);
});
