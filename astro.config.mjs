import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://gabrielsancho.dev',
  redirects: { '/portifolio': '/about/' },
  integrations: [
    sitemap({
      // O currículo não é indexado (noindex na página, PDFs fora do robots.txt).
      filter: (pagina) => !pagina.includes('/curriculo/'),
      i18n: { defaultLocale: 'pt', locales: { pt: 'pt-BR', en: 'en' } },
    }),
  ],
});
