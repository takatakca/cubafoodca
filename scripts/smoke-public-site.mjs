import { readFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import assert from "node:assert/strict";

const FORM_ROUTES = ["/cuba", "/canada", "/farmers"];
const VOLUNTEER_INFO_ROUTE = "/volunteer";
const UNPUBLISHED = "/journal/cubafood-nonexistent-article-smoke-check";

/** This sitemap is generated from verified published routes during CI. */
export function sitemapUrls(xml, origin) {
  assert.match(xml, /<urlset\b/i, "Sitemap is not an XML urlset");
  const found = [...xml.matchAll(/<loc>([^<]+)<\/loc>/gi)].map((match) => match[1].replaceAll("&amp;", "&"));
  assert.ok(found.length > 0, "Sitemap has no public URLs");
  assert.equal(new Set(found).size, found.length, "Sitemap has duplicate URLs");
  for (const raw of found) {
    const url = new URL(raw);
    assert.equal(url.origin, origin, "Sitemap must not point to a foreign host");
    assert.equal(url.search, "", "Sitemap URL must not contain query values");
    assert.equal(url.hash, "", "Sitemap URL must not contain fragments");
  }
  return found;
}

function attributeValue(tag, name) {
  const match = tag.match(new RegExp(`\\s${name}=(["'])(.*?)\\1`, "i"));
  return match?.[2];
}

export function canonicalHref(html, origin) {
  const canonicalTags = [...html.matchAll(/<link\b[^>]*>/gi)]
    .map(([tag]) => tag)
    .filter((tag) => (attributeValue(tag, "rel") ?? "").split(/\s+/).some((value) => value.toLowerCase() === "canonical"));
  assert.equal(canonicalTags.length, 1, "Expected exactly one canonical link");
  const raw = attributeValue(canonicalTags[0], "href");
  assert.ok(raw, "Canonical link is missing href");
  const url = new URL(raw, origin);
  assert.equal(url.origin, origin, "Canonical must stay on CUBAFOOD.CA");
  assert.equal(url.search, "", "Canonical must not contain query parameters");
  assert.equal(url.hash, "", "Canonical must not contain fragments");
  return url.toString();
}

export async function checkPublishedSite({
  baseUrl,
  expectedSitemapXml,
  fetchImpl = fetch,
  formRoutes = FORM_ROUTES,
  unpublishedPath = UNPUBLISHED,
  minPages = 25,
}) {
  const origin = new URL(baseUrl).origin;
  assert.equal(origin, "https://cubafood.ca", "Production audit must target CUBAFOOD.CA only");

  const request = async (path) => {
    const address = new URL(path, origin);
    const res = await fetchImpl(address.toString(), {
      method: "GET",
      redirect: "follow",
      signal: AbortSignal.timeout(35000),
      headers: { Accept: "text/html,application/xml,text/plain;q=0.9" },
    });
    if (res.url) {
      assert.equal(new URL(res.url).origin, origin, "Unexpected cross-origin redirect");
    }
    return res;
  };

  const robots = await request("/robots.txt");
  assert.equal(robots.status, 200, "Public robots.txt failed");
  assert.match(await robots.text(), /Sitemap:\s*https:\/\/cubafood\.ca\/sitemap\.xml/i);

  const response = await request("/sitemap.xml");
  assert.equal(response.status, 200, "Public sitemap.xml failed");
  const expectedUrls = sitemapUrls(expectedSitemapXml, origin);
  const servedUrls = sitemapUrls(await response.text(), origin);
  assert.deepEqual(servedUrls, expectedUrls, "Public sitemap differs from this release");
  assert.ok(servedUrls.length >= minPages, "Unexpectedly small sitemap");

  const formSet = new Set(formRoutes);
  const visitedPaths = [];
  const failures = [];
  const canonicalFailures = [];
  const landmarkFailures = [];
  const linkFailures = [];
  const routes = new Set(servedUrls.map(url => new URL(url).pathname.replace(/\/$/, '') || '/'));
  let internalLinks = 0;
  // Audit *all* pages even when one fails: a single bad landmark must not hide
  // unrelated canonical, form or content errors. Never issue POST/INSERT.
  // Keep concurrency at three for the shared origin.
  for (let i = 0; i < servedUrls.length; i += 3) {
    const group = servedUrls.slice(i, i + 3);
    const results = await Promise.all(group.map(async (url) => {
      const path = new URL(url).pathname;
      const problems = [];
      try {
        const res = await request(path);
        assert.equal(res.status, 200, `Public page ${path} returned ${res.status}`);
        assert.match(res.headers.get("content-type") ?? "", /text\/html/i, `Expected HTML at ${path}`);
        const html = await res.text();
        assert.match(html, /<html\b/i, `Missing document shell at ${path}`);
        assert.match(html, /<title\b/i, `Missing page title at ${path}`);

        const mainCount = (html.match(/<main\b/gi) ?? []).length;
        if (mainCount !== 1) { landmarkFailures.push(path); problems.push(`Expected exactly one main landmark at ${path} (found ${mainCount})`); }
        try {
          const head = html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1] ?? "";
          assert.equal(canonicalHref(head, origin), url, `Canonical mismatch at ${path}`);
          assert.equal(canonicalHref(html, origin), url, `Canonical mismatch at ${path}`);
        } catch (error) {
          canonicalFailures.push(path);
          problems.push(`Canonical at ${path}: ${error instanceof Error ? error.message : String(error)}`);
        }
      // Resolve internal links locally. Never follow user-supplied destinations.
      for (const [tag] of html.matchAll(/<a\b[^>]*>/gi)) {
        const href = attributeValue(tag, "href");
        if (href === undefined) continue;
        if (!href.trim() || href.trim() === "#" || !URL.canParse(href, url)) {
          { linkFailures.push(path); problems.push(`Invalid or unlisted link at ${path}`); }
          continue;
        }
        const target = new URL(href, url);
        if (target.origin !== origin) continue;
        internalLinks++;
        if (!routes.has(target.pathname.replace(/\/$/, "") || "/")) { linkFailures.push(path); problems.push(`Invalid or unlisted link at ${path}`); }
      }
        if (formSet.has(path)) {
          assert.match(html, /<form(?:\s|>)/i, `Missing SSR form at ${path}`);
          assert.match(html, /\brequired(?:=|\s|>)/i, `No required field at ${path}`);
        }
        if (path === VOLUNTEER_INFO_ROUTE) {
          assert.ok(html.includes("/cuba") && html.includes("/canada"), "Volunteer orientation must link to Cuba and Canada");
        }
      } catch (error) {
        problems.push(error instanceof Error ? error.message : String(error));
      }
      return { path, problems };
    }));
    for (const result of results) {
      visitedPaths.push(result.path);
      failures.push(...result.problems);
    }
  }
  for (const path of formSet) {
    if (!visitedPaths.includes(path)) failures.push(`Form route absent from sitemap: ${path}`);
  }
  const unpublished = await request(unpublishedPath);
  if (unpublished.status !== 404) failures.push("Unknown journal entry must return actual HTTP 404");
  if (failures.length) {
    // Nonzero exit status preserved. Summarize without suppressing the failures.
    const summaries = [];
    if (canonicalFailures.length) summaries.push(`Missing or incorrect canonical on ${canonicalFailures.length} pages: ${canonicalFailures.sort().join(", ")}`);
    if (landmarkFailures.length) summaries.push(`Expected one main landmark on ${landmarkFailures.length} pages: ${landmarkFailures.sort().join(", ")}`);
    if (linkFailures.length) summaries.push(`${linkFailures.length} invalid or unlisted links on ${[...new Set(linkFailures)].sort().join(", ")}`);
    throw new Error(`Page compliance failures: ${failures.length} findings across ${visitedPaths.length} pages. ${failures.join("; ")}. ${summaries.join(". ")}`);
  }
  return { verifiedPages: visitedPaths.length, internalLinks, forms: [...formSet], unpublishedStatus: unpublished.status };
}

async function main() {
  const baseUrl = process.argv[2];
  if (baseUrl !== "https://cubafood.ca") {
    console.error("Usage: node scripts/smoke-public-site.mjs https://cubafood.ca");
    process.exitCode = 2;
    return;
  }
  const expectedSitemapXml = await readFile(new URL("../public/sitemap.xml", import.meta.url), "utf8");
  const result = await checkPublishedSite({ baseUrl, expectedSitemapXml });
  console.log(`CUBAFOOD smoke PASS: ${result.verifiedPages} published pages, ${result.internalLinks} internal links, ${result.forms.length} public forms (read-only), unknown article HTTP ${result.unpublishedStatus}`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((error) => {
    console.error("CUBAFOOD public smoke check FAILED:", error.message);
    process.exitCode = 1;
  });
}
