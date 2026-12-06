import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

import { DEFAULT_LANG, LANGUAGES, LANG_CODES } from './src/i18n/languages.ts';
import { draftIntroPaths } from './src/lib/draft-urls.ts';
import { SITE_URL } from './src/lib/seo.ts';
import { sitemapRoot } from './src/lib/sitemap-root.ts';

// Code -> BCP 47 locale, so @astrojs/sitemap can emit xhtml:link alternates
// for every URL. Derived from the registry, like everything else.
const sitemapLocales = Object.fromEntries(
  LANGUAGES.map((language) => [language.code, language.locale]),
);

// Paths @astrojs/sitemap must not generate: drafts, plus the root chooser. The
// chooser is put back by the sitemapRoot integration below, which can express
// the alternates the plugin gets wrong — see src/lib/sitemap-root.ts.
const excludedPaths = ['/', ...draftIntroPaths(import.meta.dirname)];
// The noindex /en/quran/{code}/ pages; see src/pages/[lang]/quran/[code].astro.
const noindexPath = /^\/en\/quran\/[^/]+\/$/;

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
      filter: (page) => {
        const { pathname } = new URL(page);
        return !excludedPaths.includes(pathname) && !noindexPath.test(pathname);
      },
    }),
    // Must come after sitemap(): it rewrites what that integration wrote.
    sitemapRoot(import.meta.dirname),
  ],
});
