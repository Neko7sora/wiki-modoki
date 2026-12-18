import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "wiki-modoki",
    compatibilityDate: "2026-12-01",
    assets: { notFoundHandling: "404-page" },
  },
});
