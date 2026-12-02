import { defineConfig } from "astro/config";
import { unified } from "@astrojs/markdown-remark";

// https://astro.build/config
export default defineConfig({
  site: "https://www.tynetime.com",
  integrations: [],
  compressHTML: true,
  markdown: {
    processor: unified()
  },
  build: {
    assets: "_assets"
  }
});
