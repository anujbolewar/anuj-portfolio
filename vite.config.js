import { existsSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Project screenshots are optional. Any public/projects/<id>.webp found at
// build time replaces that project's placeholder frame.
const projectsDir = fileURLToPath(new URL("./public/projects", import.meta.url));
const projectImages = existsSync(projectsDir)
  ? readdirSync(projectsDir)
      .filter((file) => file.endsWith(".webp"))
      .map((file) => file.replace(/\.webp$/, ""))
  : [];

export default defineConfig({
  plugins: [react()],
  define: {
    __PROJECT_IMAGES__: JSON.stringify(projectImages),
  },
  server: {
    open: false,
    port: 5173,
  },
  build: {
    sourcemap: false,
    outDir: "dist",
    // three.js (the hero chip) is one lazily loaded chunk of about 540 kB,
    // 136 kB gzipped. It never blocks the first paint.
    chunkSizeWarningLimit: 600,
  },
});
