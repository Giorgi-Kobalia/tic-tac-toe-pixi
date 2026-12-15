import { defineConfig } from "vite";

export default defineConfig({
  base: "./",
  server: {
    open: true,
    port: 3000,
  },
  build: {
    target: "es2020",
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      output: {
        manualChunks: {
          pixi: ["pixi.js"],
          spine: ["@pixi-spine/all-3.8"],
        },
      },
    },
  },
});
