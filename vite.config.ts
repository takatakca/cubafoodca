import { defineConfig, loadEnv } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import { nitro } from "nitro/vite";
import viteReact from "@vitejs/plugin-react";
import tsConfigPaths from "vite-tsconfig-paths";
import tailwindcss from "@tailwindcss/vite";
import { chooseReleaseSha, inspectReleaseCheckout } from "./src/lib/release-sha-build";

const env = loadEnv(process.env["NODE_ENV"] || "production", process.cwd(), "VITE_CUBAFOOD_RELEASE_SHA");
const releaseSha = chooseReleaseSha(env["VITE_CUBAFOOD_RELEASE_SHA"], inspectReleaseCheckout(), process.env["SOURCE_COMMIT"]);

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
