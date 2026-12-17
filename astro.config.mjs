// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Production domain. Change it here if the site moves to another domain.
const SITE_URL = 'https://baznastanahlaut.or.id';

export default defineConfig({
  site: SITE_URL,
  // `file` + `never` gives clean URLs without a trailing slash, e.g. /program/beasiswa.
  // Cloudflare Pages serves `program/beasiswa.html` at `/program/beasiswa`.
  trailingSlash: 'never',
  build: {
    format: 'file',
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/admin'),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
