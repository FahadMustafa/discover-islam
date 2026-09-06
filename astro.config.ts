import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

import { DEFAULT_LANG, LANG_CODES } from './src/i18n/languages.ts';

// https://astro.build/config
export default defineConfig({
  site: 'https://discover-islam.com',
  output: 'static',
  trailingSlash: 'always',
  i18n: {
    defaultLocale: DEFAULT_LANG,
    // Derived from the registry so a new language needs one edit, not two.
    locales: [...LANG_CODES],
    routing: {
      // English is prefixed like everything else: /en/, never a bare /.
      prefixDefaultLocale: true,
      // `/` is our own language chooser page, so Astro must not redirect it.
      redirectToDefaultLocale: false,
    },
  },
  // Task 4 owns SEO. The integration is here so it is already wired up.
  integrations: [sitemap()],
});
