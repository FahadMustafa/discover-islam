import { describe, expect, it } from 'vitest';

import { SITE_URL } from '../src/lib/seo.ts';
import { addRootToSitemap } from '../src/lib/sitemap-root.ts';

const URLSET =
  '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">' +
  `<url><loc>${SITE_URL}/en/</loc><xhtml:link rel="alternate" hreflang="en" href="${SITE_URL}/en/"/></url>` +
  `<url><loc>${SITE_URL}/en/quran/</loc></url>` +
  `<url><loc>${SITE_URL}/ar/</loc><xhtml:link rel="alternate" hreflang="ar" href="${SITE_URL}/ar/"/></url>` +
  '</urlset>';

describe('addRootToSitemap', () => {
  it('adds the root chooser as its own url with the full home-cluster alternates', () => {
    const xml = addRootToSitemap(URLSET);
    const root = /<url><loc>https:\/\/discover-islam\.com\/<\/loc>(.*?)<\/url>/.exec(xml);
    expect(root).not.toBeNull();
    expect(root?.[1]).toContain(`hreflang="en" href="${SITE_URL}/en/"`);
    expect(root?.[1]).toContain(`hreflang="zh-Hans" href="${SITE_URL}/zh/"`);
    expect(root?.[1]).toContain(`hreflang="x-default" href="${SITE_URL}/"`);
  });

  it('makes the annotation reciprocal: every language home gains the same x-default', () => {
    const xml = addRootToSitemap(URLSET);
    const homes = [...xml.matchAll(/<url><loc>(.*?)<\/loc>(.*?)<\/url>/g)];
    const enHome = homes.find(([, loc]) => loc === `${SITE_URL}/en/`);
    const arHome = homes.find(([, loc]) => loc === `${SITE_URL}/ar/`);
    expect(enHome?.[2]).toContain(`hreflang="x-default" href="${SITE_URL}/"`);
    expect(arHome?.[2]).toContain(`hreflang="x-default" href="${SITE_URL}/"`);
  });

  it('leaves pages outside the home cluster alone', () => {
    const quran = /<url><loc>https:\/\/discover-islam\.com\/en\/quran\/<\/loc>(.*?)<\/url>/.exec(
      addRootToSitemap(URLSET),
    );
    expect(quran?.[1]).toBe('');
  });

  it('is idempotent, so a re-run never duplicates the root entry', () => {
    const once = addRootToSitemap(URLSET);
    expect(addRootToSitemap(once)).toBe(once);
  });

  it('fails loudly on a document that is not a urlset', () => {
    expect(() => addRootToSitemap('<sitemapindex/>')).toThrow(/urlset/);
  });
});
