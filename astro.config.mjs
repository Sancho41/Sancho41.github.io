import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://gabrielsancho.dev',
  redirects: { '/portifolio': '/about/' },
  integrations: [sitemap()],
});
