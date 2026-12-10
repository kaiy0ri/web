import { defineConfig } from "astro/config";
import { SITE_URL } from "./src/site.ts";

export default defineConfig({
  site: SITE_URL,
  // Emit CSS as files (not inline) so the strict Content-Security-Policy in public/_headers holds.
  build: { inlineStylesheets: "never" },
  // Syntax highlighting emits inline style="" attributes, which the strict CSP blocks.
  markdown: { syntaxHighlight: false },
});
