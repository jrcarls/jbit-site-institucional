// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

import { site } from './src/config/site.ts';

// https://astro.build/config
export default defineConfig({
  // Domínio público: usado no sitemap, no canonical e nas URLs absolutas.
  site: site.url,
  integrations: [sitemap()],
});
