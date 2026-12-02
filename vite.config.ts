import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import type { Plugin } from "vite";
import { defineConfig } from "vitest/config";

/** The Content-Security-Policy meta is for the built site; the dev server injects inline scripts it would block. */
function stripCspInDev(): Plugin {
  return {
    name: "strip-csp-in-dev",
    apply: "serve",
    transformIndexHtml: (html) => html.replace(/\s*<meta http-equiv="Content-Security-Policy"[^>]*>/, ""),
  };
}

// Served from https://anasabunahel.github.io/portfolio/ on GitHub Pages
export default defineConfig({
  base: "/portfolio/",
  plugins: [react(), tailwindcss(), stripCspInDev()],
  server: { port: 5178 },
  test: { environment: "jsdom", globals: true, setupFiles: "./src/test/setup.ts", css: false },
});
