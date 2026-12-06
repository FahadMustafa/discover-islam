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
 * alternates for every cluster: homes point x-default at `/`, and other
 * pages at their English version when published, just like their HTML.
 */
import { readFileSync, writeFileSync } from 'node:fs';

import type { AstroIntegration } from 'astro';

import { LANGUAGES, LANG_CODES, type LangCode } from '../i18n/languages.ts';
import { siteLastModPaths } from './draft-urls.ts';
import { type Alternate, SITE_URL, buildAlternates, pageUrl } from './seo.ts';

const ROOT_URL = `${SITE_URL}/`;

function linkTag({ hreflang, href }: Alternate): string {
  return `<xhtml:link rel="alternate" hreflang="${hreflang}" href="${href}"/>`;
}

/**
 * Add the root chooser, rebuild every page's alternates with the same helper
 * as Seo.astro, and optionally inject `<lastmod>` from content dates. Cluster
 * membership comes from the emitted URLs, so unpublished translations cannot
 * acquire a sitemap alternate or x-default. Other sitemap metadata is
 * preserved and repeated runs are idempotent.
 */
export function addRootToSitemap(xml: string, lastmods?: ReadonlyMap<string, string>): string {
  if (!xml.includes('</urlset>')) {
    throw new Error('Expected a sitemap urlset document to add the root chooser to.');
  }

  const pages = new Map<string, string>();
  const clusters = new Map<string, LangCode[]>();
  for (const [, href] of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    if (href === undefined) continue;
    const language = LANGUAGES.find(({ code }) => href.startsWith(pageUrl(code, '')));
    if (language === undefined) continue;
    const path = href.slice(pageUrl(language.code, '').length);
    pages.set(href, path);
    const cluster = clusters.get(path) ?? [];
    cluster.push(language.code);
    clusters.set(path, cluster);
  }

  const withRoot = xml.includes(`<loc>${ROOT_URL}</loc>`)
    ? xml
    : xml.replace('</urlset>', `<url><loc>${ROOT_URL}</loc></url></urlset>`);

  return withRoot.replace(
    /<url><loc>([^<]+)<\/loc>([\s\S]*?)<\/url>/g,
    (node, href: string, rest: string) => {
      const path = href === ROOT_URL ? '' : pages.get(href);
      if (path === undefined) return node;
      const alternates = buildAlternates({
        path,
        availableIn: path === '' ? LANG_CODES : (clusters.get(path) ?? []),
        xDefault: path === '' ? 'root' : 'en',
      });
      const metadata = rest.replace(/<xhtml:link\b[^>]*\/>/g, '');
      const pathname = new URL(href).pathname;
      const lastmodDate = lastmods?.get(pathname);
      const lastmod =
        !metadata.includes('<lastmod>') && lastmodDate !== undefined
          ? `<lastmod>${lastmodDate}</lastmod>`
          : '';
      return `<url><loc>${href}</loc>${lastmod}${metadata}${alternates.map(linkTag).join('')}</url>`;
    },
  );
}

/**
 * Runs after @astrojs/sitemap has written its files. Fails the build rather
 * than silently shipping a sitemap without the root in it.
 */
export function sitemapRoot(root?: string): AstroIntegration {
  return {
    name: 'discover-islam:sitemap-root',
    hooks: {
      'astro:build:done': ({ dir }) => {
        const file = new URL('sitemap-0.xml', dir);
        const lastmods = root === undefined ? undefined : siteLastModPaths(root);
        writeFileSync(file, addRootToSitemap(readFileSync(file, 'utf8'), lastmods));
      },
    },
  };
}
