import { describe, expect, it } from 'vitest';

import { buildAlternates, SITE_URL } from '../src/lib/seo.ts';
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

  it('adds English x-default to every non-home cluster, matching HTML alternates', () => {
    const input = URLSET.replace(
      '</urlset>',
      `<url><loc>${SITE_URL}/ar/quran/</loc></url></urlset>`,
    );
    const xml = addRootToSitemap(input);
    const expected = buildAlternates({ path: 'quran/', availableIn: ['en', 'ar'], xDefault: 'en' });
    for (const lang of ['en', 'ar']) {
      const node = xml.split(`<loc>${SITE_URL}/${lang}/quran/</loc>`)[1]?.split('</url>')[0];
      for (const { hreflang, href } of expected) {
        expect(node).toContain(`hreflang="${hreflang}" href="${href}"`);
      }
    }
  });

  it('does not invent an English alternate for a cluster without an English page', () => {
    const input = URLSET.replace(
      '</urlset>',
      `<url><loc>${SITE_URL}/ar/intro/faith/</loc></url></urlset>`,
    );
    const node = addRootToSitemap(input)
      .split(`<loc>${SITE_URL}/ar/intro/faith/</loc>`)[1]
      ?.split('</url>')[0];
    expect(node).toContain(`hreflang="ar" href="${SITE_URL}/ar/intro/faith/"`);
    expect(node).not.toContain('x-default');
    expect(node).not.toContain('hreflang="en"');
  });

  it('repairs alternates even when the root chooser already exists, preserving other metadata', () => {
    const input = URLSET.replace(
      '</urlset>',
      `<url><loc>${SITE_URL}/</loc></url></urlset>`,
    ).replace(
      `<loc>${SITE_URL}/en/quran/</loc>`,
      `<loc>${SITE_URL}/en/quran/</loc><lastmod>2026-09-08</lastmod>`,
    );
    const output = addRootToSitemap(input);
    expect(output).toContain(`hreflang="x-default" href="${SITE_URL}/en/quran/"`);
    expect(output).toContain('<lastmod>2026-09-08</lastmod>');
    expect(addRootToSitemap(output)).toBe(output);
  });

  it('is idempotent, so a re-run never duplicates the root entry', () => {
    const once = addRootToSitemap(URLSET);
    expect(addRootToSitemap(once)).toBe(once);
  });

  it('injects lastmod when supplied and stays idempotent', () => {
    const dates = new Map([
      ['/', '2026-12-06'],
      ['/en/', '2026-12-06'],
      ['/en/quran/', '2026-10-25'],
    ]);
    const once = addRootToSitemap(URLSET, dates);
    expect(once).toContain(`<loc>${SITE_URL}/</loc><lastmod>2026-12-06</lastmod>`);
    expect(once).toContain(`<loc>${SITE_URL}/en/quran/</loc><lastmod>2026-10-25</lastmod>`);
    expect(addRootToSitemap(once, dates)).toBe(once);
  });

  it('fails loudly on a document that is not a urlset', () => {
    expect(() => addRootToSitemap('<sitemapindex/>')).toThrow(/urlset/);
  });
});
