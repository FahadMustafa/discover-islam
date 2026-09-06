import { describe, expect, it } from 'vitest';

import { LANG_CODES } from '../src/i18n/languages.ts';
import { SITE_URL, buildAlternates, ogLocale, pageUrl } from '../src/lib/seo.ts';

describe('buildAlternates', () => {
  it('lists only the languages an article is published in, plus x-default on English', () => {
    expect(buildAlternates({ path: 'intro/what-is-islam', availableIn: ['en', 'ar'] })).toEqual([
      { hreflang: 'en', href: `${SITE_URL}/en/intro/what-is-islam/` },
      { hreflang: 'ar', href: `${SITE_URL}/ar/intro/what-is-islam/` },
      { hreflang: 'x-default', href: `${SITE_URL}/en/intro/what-is-islam/` },
    ]);
  });

  it('covers all ten languages on a page that exists everywhere, in registry order', () => {
    const alternates = buildAlternates({ path: '', availableIn: LANG_CODES });
    expect(alternates.map((alternate) => alternate.hreflang)).toEqual([
      'en',
      'ar',
      'es',
      'fr',
      'pt-BR',
      'de',
      'ru',
      'zh-Hans',
      'hi',
      'id',
      'x-default',
    ]);
    expect(alternates[0]?.href).toBe(`${SITE_URL}/en/`);
    expect(alternates.at(-1)?.href).toBe(`${SITE_URL}/en/`);
  });

  it('omits x-default when the page has no English version', () => {
    const alternates = buildAlternates({ path: 'intro/zakat', availableIn: ['ar', 'id'] });
    expect(alternates.map((alternate) => alternate.hreflang)).toEqual(['ar', 'id']);
  });

  it('normalises paths so every href ends in exactly one trailing slash', () => {
    const bare = buildAlternates({ path: 'intro/what-is-islam', availableIn: ['en'] });
    const slashed = buildAlternates({ path: '/intro/what-is-islam/', availableIn: ['en'] });
    expect(slashed).toEqual(bare);
    expect(buildAlternates({ path: '/', availableIn: ['en'] })[0]?.href).toBe(`${SITE_URL}/en/`);
  });

  it('ignores languages that are not in the registry order it walks', () => {
    expect(buildAlternates({ path: '', availableIn: [] })).toEqual([]);
  });
});

describe('pageUrl', () => {
  it('builds an absolute, trailing-slashed URL under the language prefix', () => {
    expect(pageUrl('ar', 'quran')).toBe(`${SITE_URL}/ar/quran/`);
    expect(pageUrl('en', '')).toBe(`${SITE_URL}/en/`);
  });
});

describe('ogLocale', () => {
  it('leaves a bare language tag alone', () => {
    expect(ogLocale('en')).toBe('en');
    expect(ogLocale('ar')).toBe('ar');
  });

  it('converts a region subtag to Open Graph underscore form', () => {
    expect(ogLocale('pt-BR')).toBe('pt_BR');
    expect(ogLocale('en-gb')).toBe('en_GB');
  });

  it('maps the Simplified Chinese script tag to the locale Open Graph knows', () => {
    expect(ogLocale('zh-Hans')).toBe('zh_CN');
  });

  it('drops a script subtag it has no mapping for rather than emitting a bad locale', () => {
    expect(ogLocale('sr-Cyrl')).toBe('sr');
  });
});
