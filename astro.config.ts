import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

import { DEFAULT_LANG, LANGUAGES, LANG_CODES } from './src/i18n/languages.ts';
import { draftIntroPaths } from './src/lib/draft-urls.ts';
import { SITE_URL } from './src/lib/seo.ts';

// Code -> BCP 47 locale, so @astrojs/sitemap can emit xhtml:link alternates
// for every URL. Derived from the registry, like everything else.
const sitemapLocales = Object.fromEntries(
  LANGUAGES.map((language) => [language.code, language.locale]),
);

// Paths that must never appear in the sitemap: drafts, plus the root language
// chooser. `/` has no language segment, so @astrojs/sitemap files it under the
// default locale and every language home ends up advertising two different
// `hreflang="en"` URLs. The chooser still carries its own canonical and
// hreflang set in HTML, and it is the site root, so nothing is lost by leaving
// it out of the sitemap.
const excludedPaths = ['/', ...draftIntroPaths(import.meta.dirname)];

// https://astro.build/config
export default defineConfig({
  site: SITE_URL,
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
  integrations: [
    sitemap({
      i18n: { defaultLocale: DEFAULT_LANG, locales: sitemapLocales },
      filter: (page) => !excludedPaths.includes(new URL(page).pathname),
    }),
  ],
});
