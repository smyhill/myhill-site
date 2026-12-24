import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://simon.myhill.net',
  output: 'static',
  integrations: [sitemap()],
  trailingSlash: 'always',
});
