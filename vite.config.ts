import { defineConfig, loadEnv } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import { nitro } from "nitro/vite";
import viteReact from "@vitejs/plugin-react";
import tsConfigPaths from "vite-tsconfig-paths";
import tailwindcss from "@tailwindcss/vite";
import { buildRelease } from "./scripts/build-release.mjs";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "VITE_CUBAFOOD_RELEASE_SHA");
  const release = buildRelease(env["VITE_CUBAFOOD_RELEASE_SHA"], process.env["SOURCE_COMMIT"]);
  return {
    define: {
      "import.meta.env.VITE_CUBAFOOD_RELEASE_SHA": JSON.stringify(release),
    },
    plugins: [
      tsConfigPaths(),
      tanstackStart(),
      nitro({ preset: "node-server" }),
      viteReact(),
      tailwindcss(),
    ],
  };
});
