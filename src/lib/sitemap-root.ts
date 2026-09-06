/**
 * Puts the root language chooser into the generated sitemap.
 *
 * @astrojs/sitemap keys its i18n grouping on the path with the locale segment
 * removed, and `/` has no locale segment: it gets filed under the default
 * locale and grouped with `/en/`, so both nodes end up advertising two
 * different `hreflang="en"` URLs. The plugin also has no way to express
 * `x-default` at all.
 *
 * So `/` is excluded from the plugin (see the filter in astro.config.ts) and
 * added here instead, as a post-build rewrite of the emitted XML, together with
 * the `x-default` link that makes the home cluster's annotation reciprocal:
 * every `/{lang}/` node and the root node all point x-default at `/`, which is
 * exactly what the pages themselves say in HTML.
 */
import { readFileSync, writeFileSync } from 'node:fs';

import type { AstroIntegration } from 'astro';

import { LANGUAGES, LANG_CODES } from '../i18n/languages.ts';
import { type Alternate, SITE_URL, buildAlternates, pageUrl } from './seo.ts';

const ROOT_URL = `${SITE_URL}/`;

function linkTag({ hreflang, href }: Alternate): string {
  return `<xhtml:link rel="alternate" hreflang="${hreflang}" href="${href}"/>`;
}

const X_DEFAULT_TAG = linkTag({ hreflang: 'x-default', href: ROOT_URL });

/**
 * Append the x-default link to one `<url>` node, found by string search.
 *
 * Plain `indexOf` rather than a RegExp built from the URL: a URL is full of
 * regex metacharacters (`.`, `?`, `/`), and interpolating one into a pattern
 * is how a dot silently becomes "any character". Nothing here needs matching
 * power that string search lacks.
 */
function addXDefault(xml: string, home: string): string {
  const start = xml.indexOf(`<url><loc>${home}</loc>`);
  if (start === -1) return xml;
  const end = xml.indexOf('</url>', start);
  if (end === -1) return xml;
  return `${xml.slice(0, end)}${X_DEFAULT_TAG}${xml.slice(end)}`;
}

/**
 * Add the root `<url>` and the reciprocal `x-default` links. Pure string in,
 * string out, and idempotent so a re-run cannot duplicate anything.
 */
export function addRootToSitemap(xml: string): string {
  if (!xml.includes('</urlset>')) {
    throw new Error('Expected a sitemap urlset document to add the root chooser to.');
  }
  if (xml.includes(`<loc>${ROOT_URL}</loc>`)) return xml;

  let out = xml;
  for (const language of LANGUAGES) {
    out = addXDefault(out, pageUrl(language.code, ''));
  }

  const alternates = buildAlternates({ path: '', availableIn: LANG_CODES, xDefault: 'root' });
  const rootEntry = `<url><loc>${ROOT_URL}</loc>${alternates.map(linkTag).join('')}</url>`;
  return out.replace('</urlset>', `${rootEntry}</urlset>`);
}

/**
 * Runs after @astrojs/sitemap has written its files. Fails the build rather
 * than silently shipping a sitemap without the root in it.
 */
export function sitemapRoot(): AstroIntegration {
  return {
    name: 'discover-islam:sitemap-root',
    hooks: {
      'astro:build:done': ({ dir }) => {
        const file = new URL('sitemap-0.xml', dir);
        writeFileSync(file, addRootToSitemap(readFileSync(file, 'utf8')));
      },
    },
  };
}
