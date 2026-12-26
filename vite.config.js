import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Static single-page portfolio. No backend, no environment variables required.
export default defineConfig({
  plugins: [react()],
  build: {
    target: "es2020",
    modulePreload: { polyfill: false },
    outDir: "dist",
    sourcemap: false,
    // The whole app is one small page; a single bundle keeps requests minimal.
    chunkSizeWarningLimit: 600,
  },
});
