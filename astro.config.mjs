// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Set by the GitHub Pages workflow; a project site lives under /<repo>/.
  site: process.env.ASTRO_SITE,
  base: process.env.ASTRO_BASE || '/',
  // Keep the whitespace between inline elements (Astro 7 defaults to 'jsx', which drops it).
  compressHTML: true,
  vite: {
    plugins: [tailwindcss()],
    // Vite 8 minifies CSS for modern browsers only and can drop vendor prefixes; keep them for these.
    build: { cssTarget: ['chrome111', 'edge111', 'firefox114', 'safari16.4', 'ios16.4'] },
  },
});
