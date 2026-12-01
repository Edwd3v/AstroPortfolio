import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://edwd3v.github.io",
  base: "/AstroPortfolio",
  vite: {
    plugins: [tailwindcss()],
  },
});
