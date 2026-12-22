import { readFileSync } from "node:fs";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import type { Plugin } from "vite";
import { defineConfig } from "vitest/config";

const SITE = "https://anasabunahel.github.io/portfolio/";

/** The Content-Security-Policy meta is for the built site; the dev server injects inline scripts it would block. */
function stripCspInDev(): Plugin {
  return {
    name: "strip-csp-in-dev",
    apply: "serve",
    transformIndexHtml: (html) => html.replace(/\s*<meta http-equiv="Content-Security-Policy"[^>]*>/, ""),
  };
}

/** Fills the page's title, description and structured data from profile.json. */
function profileMeta(): Plugin {
  const esc = (s: string): string => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  return {
    name: "profile-meta",
    transformIndexHtml: {
      order: "pre",
      handler: (html) => {
        const p = JSON.parse(readFileSync(new URL("./src/profile.json", import.meta.url), "utf8"));
        const person = {
          "@context": "https://schema.org", "@type": "Person", name: p.name.en, alternateName: p.name.ar, jobTitle: p.title.en,
          email: `mailto:${p.contact.email}`, url: SITE, sameAs: [p.contact.github, p.contact.linkedin], ...(p.photo ? { image: SITE + p.photo } : {}),
        };
        const fill: Record<string, string> = {
          TITLE: esc(`${p.name.en} | ${p.title.en}`), DESCRIPTION: esc(p.intro.en), REV: String(Number(p.rev) || 0),
          JSONLD: JSON.stringify(person).replace(/</g, "\\u003c"),
        };
        return html.replace(/%(TITLE|DESCRIPTION|REV|JSONLD)%/g, (_, k: string) => fill[k]);
      },
    },
  };
}

// Served from https://anasabunahel.github.io/portfolio/ on GitHub Pages
export default defineConfig({
  base: "/portfolio/",
  plugins: [react(), tailwindcss(), profileMeta(), stripCspInDev()],
  server: { port: 5178 },
  build: { rollupOptions: { input: { main: "index.html", edit: "edit/index.html" } } },
  test: { include: ["src/**/*.test.{ts,tsx}"], environment: "jsdom", globals: true, setupFiles: "./src/test/setup.ts", css: false },
});
