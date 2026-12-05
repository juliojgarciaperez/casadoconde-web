// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://casadocondedental.es",
  trailingSlash: "always",
  build: {
    format: "directory",
  },
  compressHTML: true,
  vite: {
    plugins: [tailwindcss()],
  },
});
