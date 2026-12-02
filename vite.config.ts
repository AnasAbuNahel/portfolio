import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

// Served from https://anasabunahel.github.io/portfolio/ on GitHub Pages
export default defineConfig({
  base: "/portfolio/",
  plugins: [react(), tailwindcss()],
  server: { port: 5178 },
  test: { environment: "jsdom", globals: true, setupFiles: "./src/test/setup.ts", css: false },
});
