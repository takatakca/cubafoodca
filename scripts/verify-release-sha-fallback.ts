import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import config from "../vite.config";

const expected = execFileSync("git", ["rev-parse", "HEAD"], { encoding: "utf8" }).trim();
assert.match(expected, /^[a-f0-9]{40}$/);

const userConfig = config as unknown as { define?: Record<string, string> };
const raw = userConfig.define?.["import.meta.env.VITE_CUBAFOOD_RELEASE_SHA"];
assert.equal(typeof raw, "string", "release SHA define is missing");
assert.equal(JSON.parse(raw!), expected, "vite config must embed the exact checkout SHA when env is absent");
console.log("Release SHA fallback PASS:", expected);
