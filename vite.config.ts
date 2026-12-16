import { defineConfig, loadEnv } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import { nitro } from "nitro/vite";
import viteReact from "@vitejs/plugin-react";
import tsConfigPaths from "vite-tsconfig-paths";
import tailwindcss from "@tailwindcss/vite";
import { resolve } from "node:path";
import { chooseReleaseSha, inspectReleaseCheckout } from "./src/lib/release-sha-build";
import { scanPublishedMedia } from "./src/lib/published-media-scan";

const env = loadEnv(process.env["NODE_ENV"] || "production", process.cwd(), "VITE_CUBAFOOD_RELEASE_SHA");
const releaseSha = chooseReleaseSha(env["VITE_CUBAFOOD_RELEASE_SHA"], inspectReleaseCheckout(), process.env["SOURCE_COMMIT"]);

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
