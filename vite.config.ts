import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import { nitro } from "nitro/vite";
import viteReact from "@vitejs/plugin-react";
import tsConfigPaths from "vite-tsconfig-paths";
import tailwindcss from "@tailwindcss/vite";
import { execFileSync } from "node:child_process";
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
  },
  plugins: [
    tsConfigPaths(),
    tanstackStart(),
    nitro({ preset: "node-server" }),
    viteReact(),
    tailwindcss(),
  ],
});
