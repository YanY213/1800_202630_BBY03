// vite.config.js
// Tells Vite's bundler (Rollup) that each of these HTML files is a page of its own.
import { defineConfig } from "vite";
import { resolve } from "path";

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        index: resolve(__dirname, "index.html"),
        loginSignup: resolve(__dirname, "loginSignup.html"),
        home: resolve(__dirname, "pages/home.html"),
        create: resolve(__dirname, "pages/create.html"),
        settings: resolve(__dirname, "pages/settings.html"),
        openCapsule: resolve(__dirname, "pages/open-capsule.html"),
      },
    },
  },
});
