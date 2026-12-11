import { defineConfig, loadEnv } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import { nitro } from "nitro/vite";
import viteReact from "@vitejs/plugin-react";
import tsConfigPaths from "vite-tsconfig-paths";
import tailwindcss from "@tailwindcss/vite";
import { execFileSync } from "node:child_process";
import { chooseReleaseSha } from "./src/lib/release-sha-build";

function gitHead(): string | null {
  try {
    const git = (...args: string[]) => execFileSync("git", args, {
      encoding: "utf8", stdio: ["ignore", "pipe", "ignore"],
    }).trim();
    // An enclosing repo or a locally modified source tree cannot identify this build.
    if (git("rev-parse", "--show-toplevel") !== process.cwd()) return null;
    if (git("status", "--porcelain", "--untracked-files=normal", "--", ".", ":!public/media/cubafood")) return null;
    return git("rev-parse", "HEAD");
  } catch {
    return null;
  }
}

const env = loadEnv(process.env["NODE_ENV"] || "production", process.cwd(), "VITE_CUBAFOOD_RELEASE_SHA");
const releaseSha = chooseReleaseSha(env["VITE_CUBAFOOD_RELEASE_SHA"], gitHead(), process.env["SOURCE_COMMIT"]);

export default defineConfig({
  define: {
    "import.meta.env.VITE_CUBAFOOD_RELEASE_SHA": JSON.stringify(releaseSha),
  },
  plugins: [
    tsConfigPaths(),
    tanstackStart(),
    nitro({ preset: "node-server" }),
    viteReact(),
    tailwindcss(),
  ],
});
