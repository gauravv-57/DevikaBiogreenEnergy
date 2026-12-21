// @ts-check
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import { SITE_URL } from './src/config/domain.mjs';
import { createSitemapIntegration } from './src/config/sitemap-integration.mjs';

// https://astro.build/config
export default defineConfig({
  site: SITE_URL,
  output: 'static',
  trailingSlash: 'always',
  compressHTML: true,
  integrations: [
    tailwind({ applyBaseStyles: false }),
    // Cross-platform sitemap generator (avoids @astrojs/sitemap@3.0.4 + sitemap absolute-path crash on Windows & Linux)
    createSitemapIntegration({
      siteUrl: SITE_URL,
      excludePaths: ['/404'],
    }),
  ],
  build: {
    inlineStylesheets: 'auto',
  },
  vite: {
    build: {
      sourcemap: false,
    },
  },
});
