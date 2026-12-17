import test from "node:test";
import assert from "node:assert/strict";
import { canonicalHref, checkPublishedSite, sitemapUrls } from "./smoke-public-site.mjs";

const home = "https://cubafood.ca";
const paths = ["/", "/cuba", "/canada", "/farmers", "/volunteer"];
const xml = (items) =>
  '<?xml version="1.0"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
  items.map((item) => `<url><loc>${home}${item}</loc></url>`).join("") + "</urlset>";
const fixtureXml = xml(paths);
const page = (pathname = "/") => '<!doctype html><html lang="fr"><head><title>CUBAFOOD.CA</title><link rel="canonical" href="' + home + pathname + '"></head><body><main><form><input required></form><a href="/cuba">Cuba</a><a href="/canada">Canada</a></main></body></html>';
const fakeFetch = (overrides = {}) => async (url) => {
  const pathname = new URL(url).pathname;
  if (pathname in overrides) return overrides[pathname];
  if (pathname === "/robots.txt") return new Response("User-agent: *\nSitemap: https://cubafood.ca/sitemap.xml", { status: 200 });
  if (pathname === "/sitemap.xml") return new Response(fixtureXml, { status: 200 });
  if (pathname.startsWith("/journal/")) return new Response("Missing", { status: 404 });
  return new Response(page(pathname), { status: 200, headers: { "content-type": "text/html; charset=utf-8" } });
};

const opts = { baseUrl: home, expectedSitemapXml: fixtureXml, minPages: 5 };
test("audits published routes/forms without ever sending POST", async () => {
  const result = await checkPublishedSite({ ...opts, fetchImpl: fakeFetch() });
  assert.equal(result.verifiedPages, 5);
  assert.equal(result.internalLinks, 10);
  assert.equal(result.unpublishedStatus, 404);
  assert.equal(result.forms.length, 3);
});
test("reject duplicate and foreign sitemap URLs", () => {
  assert.throws(() => sitemapUrls(xml(["/", "/"]), home), /duplicate/i);
  assert.throws(() => sitemapUrls('<urlset><url><loc>https://outside.example/</loc></url></urlset>', home), /foreign/i);
});
test("detects a stale published sitemap", async () => {
  await assert.rejects(checkPublishedSite({
    ...opts,
    fetchImpl: fakeFetch({ "/sitemap.xml": new Response(xml(["/"]), { status: 200 }) }),
  }), /differs/i);
});
test("detects soft 404 for unpublished content", async () => {
  await assert.rejects(checkPublishedSite({
    ...opts,
    fetchImpl: fakeFetch({ "/journal/cubafood-nonexistent-article-smoke-check": new Response(page("/journal/cubafood-nonexistent-article-smoke-check"), { status: 200 }) }),
  }), /404/i);
});
test("rejects duplicate main landmarks", async () => {
  await assert.rejects(checkPublishedSite({
    ...opts,
    fetchImpl: fakeFetch({
      "/cuba": new Response(
        page("/cuba").replace("<main>", "<main><main>").replace("</main></body>", "</main></main></body>"),
        { status: 200, headers: { "content-type": "text/html" } },
      ),
    }),
  }), /exactly one main landmark/i);
});
test("detects a missing required registration field", async () => {
  await assert.rejects(checkPublishedSite({
    ...opts,
    fetchImpl: fakeFetch({ "/cuba": new Response(page("/cuba").replace(" required", ""), { status: 200, headers: { "content-type": "text/html" } }) }),
  }), /required/i);
});
test("rejects accidental nonproduction target", async () => {
  await assert.rejects(checkPublishedSite({
    ...opts, baseUrl: "http://localhost:3000", fetchImpl: fakeFetch(),
  }), /CUBAFOOD\.CA/i);
});


test("canonical helper accepts relative or absolute exact-site URLs", () => {
  assert.equal(canonicalHref('<link rel="canonical" href="/cuba">', home), home + "/cuba");
  assert.equal(canonicalHref('<link href="https://cubafood.ca/cuba" rel="canonical">', home), home + "/cuba");
});

test("canonical helper rejects missing, duplicate and foreign canonicals", () => {
  assert.throws(() => canonicalHref("<head></head>", home), /exactly one canonical/i);
  assert.throws(() => canonicalHref('<link rel="canonical" href="/"><link rel="canonical" href="/">', home), /exactly one canonical/i);
  assert.throws(() => canonicalHref('<link rel="canonical" href="https://outside.example/cuba">', home), /CUBAFOOD\.CA/i);
});

test("recognizes a canonical token in a multi-value rel attribute", () => {
  assert.equal(canonicalHref('<link rel="alternate CANONICAL" href="/land">', home), home + "/land");
});
test("audit the other pages and 404 before reporting missing or mismatched canonicals", async () => {
  const seen = [];
  const request = fakeFetch({
    "/canada": new Response(page("/"), { headers: { "content-type": "text/html" } }),
    "/farmers": new Response(page("/farmers").replace('rel="canonical"', 'rel="alternate"'), { headers: { "content-type": "text/html" } }),
  });
  await assert.rejects(checkPublishedSite({ ...opts, fetchImpl: (url, init) => {
    assert.equal(init.method, "GET");
    seen.push(new URL(url).pathname);
    return request(url);
  } }), /2 pages: \/canada, \/farmers/);
  assert.ok(seen.includes("/journal/cubafood-nonexistent-article-smoke-check"));
});

test("rejects a canonical outside the head, duplicate main and broken internal links together", async () => {
  const broken = page("/cuba").replace("</head><body>", "").replace("<head>", "<head></head><body>")
    .replace("</main>", '</main><main><a href="/gone">Gone</a><a href="#">Missing</a></main>');
  await assert.rejects(checkPublishedSite({ ...opts, fetchImpl: fakeFetch({
    "/cuba": new Response(broken, { headers: { "content-type": "text/html" } }),
  }) }), /canonical on 1 pages: \/cuba.*main landmark on 1 pages: \/cuba.*2 invalid or unlisted links on \/cuba/);
});
test("resolve links relative to each route and ignore query strings and fragments", async () => {
  const html = page("/cuba").replace('href="/canada"', 'href="canada/?utm_source=qa#section"');
  const result = await checkPublishedSite({ ...opts, fetchImpl: fakeFetch({
    "/cuba": new Response(html, { headers: { "content-type": "text/html" } }),
  }) });
  assert.equal(result.internalLinks, 10);
});

test("aggregates all route canonical/main failures without stopping at first page", async () => {
  const defect = (path) => new Response(
    page(path).replace("<main>", "<main><main>").replace(
      '<link rel="canonical" href="' + home + path + '">', "",
    ),
    { status: 200, headers: { "content-type": "text/html" } },
  );
  const requests = [];
  const read = fakeFetch({ "/cuba": defect("/cuba"), "/canada": defect("/canada") });
  await assert.rejects(
    checkPublishedSite({
      ...opts,
      fetchImpl: (url, init) => {
        assert.equal(init.method, "GET");
        requests.push(new URL(url).pathname);
        return read(url, init);
      },
    }),
    (error) => {
      assert.match(error.message, /Page compliance failures: 4 findings across 5 pages/i);
      assert.match(error.message, /Expected exactly one main landmark at \/cuba/i);
      assert.match(error.message, /Canonical at \/cuba: Expected exactly one canonical link/i);
      assert.match(error.message, /Expected exactly one main landmark at \/canada/i);
      assert.match(error.message, /Canonical at \/canada: Expected exactly one canonical link/i);
      return true;
    },
  );
  assert.ok(requests.includes("/farmers"), "Must audit later pages despite previous failures");
  assert.ok(requests.includes("/volunteer"), "Must finish page audit");
  assert.ok(requests.includes("/journal/cubafood-nonexistent-article-smoke-check"), "Must still verify 404");
});
