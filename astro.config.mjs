import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

const site = "https://edwd3v.github.io";
const base = "/AstroPortfolio";
const nonIndexablePaths = new Set([
  base,
  `${base}/`,
  `${base}/index.html`,
]);

export default defineConfig({
  site,
  base,
  integrations: [
    sitemap({
      filter: (page) => !nonIndexablePaths.has(new URL(page).pathname),
      i18n: {
        defaultLocale: "es",
        locales: {
          es: "es-CO",
          en: "en-US",
        },
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
