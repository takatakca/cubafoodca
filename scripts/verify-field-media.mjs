import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const names = Array.from({ length: 5 }, (_, i) => [
  `field-${i + 1}-poster.jpg`, `field-${i + 1}.mp4`,
]).flat();

export function mediaManifest(text) {
  const remaining = new Set(names);
  const entries = [];
  for (const line of text.replace(/\n$/, "").split("\n")) {
    const match = /^([a-f0-9]{64})  (field-[1-5](?:-poster\.jpg|\.mp4))$/.exec(line);
    if (!match || !remaining.delete(match[2])) throw new Error("Invalid or duplicate field media entry");
    entries.push({ name: match[2], sha: match[1] });
  }
  if (remaining.size) throw new Error("Incomplete field media manifest");
  return entries;
}

export async function checkMedia({ name, sha }, get = fetch) {
  const url = "https://cubafood.ca/media/cubafood/" + name;
  const res = await get(url, { method: "GET", redirect: "error", signal: AbortSignal.timeout(90000) });
  const type = res.headers.get("content-type")?.split(";")[0].trim().toLowerCase();
  const expected = name.endsWith(".mp4") ? "video/mp4" : "image/jpeg";
  if (res.status !== 200 || res.redirected || (res.url && res.url !== url) || type !== expected || !res.body) {
    await res.body?.cancel();
    throw new Error(`HTTP ${res.status} or incorrect media type/URL`);
  }
  const hash = createHash("sha256");
  for await (const chunk of res.body) hash.update(chunk);
  if (hash.digest("hex") !== sha) throw new Error("SHA-256 mismatch");
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const entries = mediaManifest(readFileSync(new URL("../deploy/cubafood-media.sha256", import.meta.url), "utf8"));
  if (process.argv[2] === "--public") {
    let verified = 0;
    for (const entry of entries) {
      try {
        await checkMedia(entry);
        console.log(entry.name, "HTTP 200, MIME and SHA-256 verified");
        verified++;
      } catch (error) {
        console.error(entry.name, error.message);
      }
    }
    console.log("Public field media verified:", verified + "/" + entries.length);
    if (verified !== entries.length) process.exitCode = 1;
  } else if (process.argv[2] === "--manifest") {
    console.log("Complete field media manifest:", entries.length, "unique names");
  } else {
    throw new Error("Specify --public or --manifest");
  }
}
