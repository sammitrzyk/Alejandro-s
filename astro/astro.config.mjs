import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";

const SITE = "https://alejandroslandscapes.com";

export default defineConfig({
  site: SITE,
  integrations: [
    react(),
    sitemap(),
  ],
  trailingSlash: "always",
  image: {
    remotePatterns: [],
  },
});
