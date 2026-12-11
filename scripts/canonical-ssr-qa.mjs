import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { sitemapUrls } from "./smoke-public-site.mjs";

// Read server-rendered HTML from the local Nitro CI build, without following redirects.
const xml = await readFile(new URL("../public/sitemap.xml", import.meta.url), "utf8");
const urls = sitemapUrls(xml, "https://cubafood.ca");

async function check(path, expected) {
  const response = await fetch("http://127.0.0.1:18765" + path, {
    headers: { Accept: "text/html" },
    redirect: "error",
    signal: AbortSignal.timeout(10000),
  });
  assert.equal(response.status, expected ? 200 : 404, path);
  const html = await response.text();
  const links = [...html.matchAll(/<link\b[^>]*>/gi)]
    .map(([tag]) => tag)
    .filter((tag) => /\srel=["']canonical["']/i.test(tag));
  assert.equal(links.length, expected ? 1 : 0, "Canonical count at " + path);
  if (expected) {
    assert.equal((html.match(/<main(?:\s|>)/gi) ?? []).length, 1, "Main landmark count at " + path);
    assert.ok(!html.includes('data-media-fallback="notice"'), "Unpublished media slot at " + path);
    for (const [, raw] of html.matchAll(/<a\b[^>]*?\shref=["']([^"']*)["']/gi)) {
      assert.ok(raw && raw !== "#", "Empty link at " + path);
      const target = new URL(raw, expected);
      if (target.origin === "https://cubafood.ca") {
        target.search = "";
        target.hash = "";
        assert.ok(urls.includes(target.pathname === "/" ? target.href : target.href.replace(/\/$/, "")), "Unlisted link on " + path + " to " + target.pathname);
      }
    }
    const head = html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1];
    assert.ok(head?.includes(links[0]), "Canonical outside head at " + path);
    assert.equal(links[0].match(/\shref=["']([^"']+)["']/i)?.[1], expected, path);
  }
}

for (const url of urls) {
  const { pathname } = new URL(url);
  await check(pathname, url);
  await check(pathname + "?utm_source=canonical-test&lang=es", url);
}
await check("/cubafood-unknown-route");
await check("/journal/cubafood-unpublished-article");
console.log("SSR canonical, links and main landmark PASS: " + urls.length + " pages, query variants and both 404s");
