import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const root = dirname(fileURLToPath(import.meta.url));
const projectRoot = resolve(root, "../..");

export default defineConfig({
  root,
  plugins: [react()],
  resolve: {
    alias: {
      "@": resolve(projectRoot, "src"),
    },
  },
  server: {
    host: "127.0.0.1",
    port: 18766,
    strictPort: true,
    fs: {
      allow: [projectRoot],
    },
  },
});
