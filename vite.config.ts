import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import { nitro } from "nitro/vite";
import viteReact from "@vitejs/plugin-react";
import tsConfigPaths from "vite-tsconfig-paths";
import tailwindcss from "@tailwindcss/vite";
import { execFileSync } from "node:child_process";
import { resolve } from "node:path";
import { scanPublishedMedia } from "./src/lib/published-media-scan";
import { chooseReleaseSha } from "./src/lib/release-sha-build";

function gitHead(): string | null {
  try {
    return execFileSync("git", ["rev-parse", "HEAD"], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
  } catch {
    return null;
  }
}

const releaseSha = chooseReleaseSha(process.env["VITE_CUBAFOOD_RELEASE_SHA"], gitHead());

export default defineConfig({
  define: {
    "import.meta.env.VITE_CUBAFOOD_RELEASE_SHA": JSON.stringify(releaseSha),
    __CUBAFOOD_PUBLISHED_MEDIA__: JSON.stringify(
      scanPublishedMedia(resolve(process.cwd(), "public/media/cubafood"), process.env),
    ),
  },
  plugins: [
    tsConfigPaths(),
    tanstackStart(),
    nitro({ preset: "node-server" }),
    viteReact(),
    tailwindcss(),
  ],
});
