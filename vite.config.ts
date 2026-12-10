import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import { nitro } from "nitro/vite";
import viteReact from "@vitejs/plugin-react";
import tsConfigPaths from "vite-tsconfig-paths";
import tailwindcss from "@tailwindcss/vite";
import { resolve } from "node:path";
import { scanPublishedMedia } from "./src/lib/published-media-scan";

export default defineConfig({
  define: {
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
