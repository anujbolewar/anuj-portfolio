import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    open: false,
    port: 5173,
  },
  build: {
    sourcemap: false,
    outDir: "dist",
    chunkSizeWarningLimit: 600,
  },
});
