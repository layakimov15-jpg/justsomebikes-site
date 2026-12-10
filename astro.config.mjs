import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// TODO: replace with the real domain once Lachezar confirms it.
export default defineConfig({
  site: 'https://justsomebikes.com',
  integrations: [sitemap()],
  trailingSlash: 'always',
});
