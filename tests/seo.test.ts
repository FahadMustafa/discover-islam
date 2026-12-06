import { describe, expect, it } from 'vitest';

import { LANGUAGES, LANG_CODES } from '../src/i18n/languages.ts';
import { useTranslations } from '../src/i18n/ui/index.ts';
import {
  SITE_URL,
  articleSchema,
  buildAlternates,
  collectionPageSchema,
  extractFaqFromMarkdown,
  faqPageSchema,
  ogLocale,
  ogLocaleAlternates,
  pageUrl,
  webSiteSchema,
} from '../src/lib/seo.ts';

describe('buildAlternates', () => {
  it('lists only the languages an article is published in, plus x-default on English', () => {
    expect(
      buildAlternates({
        path: 'intro/what-is-islam',
        availableIn: ['en', 'ar'],
        xDefault: 'en',
      }),
    ).toEqual([
      { hreflang: 'en', href: `${SITE_URL}/en/intro/what-is-islam/` },
      { hreflang: 'ar', href: `${SITE_URL}/ar/intro/what-is-islam/` },
      { hreflang: 'x-default', href: `${SITE_URL}/en/intro/what-is-islam/` },
    ]);
  });

  it('covers every language on a page that exists everywhere, in registry order', () => {
    const alternates = buildAlternates({ path: '', availableIn: LANG_CODES, xDefault: 'en' });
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
      'ja',
      'ko',
      'x-default',
    ]);
    expect(alternates[0]?.href).toBe(`${SITE_URL}/en/`);
    expect(alternates.at(-1)?.href).toBe(`${SITE_URL}/en/`);
  });

  it('omits x-default when the page has no English version', () => {
    const alternates = buildAlternates({
      path: 'intro/zakat',
      availableIn: ['ar', 'id'],
      xDefault: 'en',
    });
    expect(alternates.map((alternate) => alternate.hreflang)).toEqual(['ar', 'id']);
  });

  it('normalises paths so every href ends in exactly one trailing slash', () => {
    const bare = buildAlternates({
      path: 'intro/what-is-islam',
      availableIn: ['en'],
      xDefault: 'en',
    });
    const slashed = buildAlternates({
      path: '/intro/what-is-islam/',
      availableIn: ['en'],
      xDefault: 'en',
    });
    expect(slashed).toEqual(bare);
    expect(buildAlternates({ path: '/', availableIn: ['en'], xDefault: 'en' })[0]?.href).toBe(
      `${SITE_URL}/en/`,
    );
  });

  it('ignores languages that are not in the registry order it walks', () => {
    expect(buildAlternates({ path: '', availableIn: [], xDefault: 'en' })).toEqual([]);
  });

  it('points x-default at the root chooser for the home cluster', () => {
    const alternates = buildAlternates({ path: '', availableIn: LANG_CODES, xDefault: 'root' });
    expect(alternates).toHaveLength(LANGUAGES.length + 1);
    expect(alternates.at(-1)).toEqual({ hreflang: 'x-default', href: `${SITE_URL}/` });
    expect(alternates[0]).toEqual({ hreflang: 'en', href: `${SITE_URL}/en/` });
  });

  it('emits the root x-default even for a cluster with no English member', () => {
    expect(buildAlternates({ path: '', availableIn: ['ar'], xDefault: 'root' })).toEqual([
      { hreflang: 'ar', href: `${SITE_URL}/ar/` },
      { hreflang: 'x-default', href: `${SITE_URL}/` },
    ]);
  });
});

describe('pageUrl', () => {
  it('builds an absolute, trailing-slashed URL under the language prefix', () => {
    expect(pageUrl('ar', 'quran')).toBe(`${SITE_URL}/ar/quran/`);
    expect(pageUrl('en', '')).toBe(`${SITE_URL}/en/`);
  });
});

describe('ogLocale', () => {
  it('is a full xx_YY locale for every language in the registry', () => {
    for (const language of LANGUAGES) {
      expect(ogLocale(language.code)).toMatch(/^[a-z]{2}_[A-Z]{2}$/);
    }
  });

  it('reads the value straight off the registry entry', () => {
    expect(ogLocale('en')).toBe('en_US');
    expect(ogLocale('ar')).toBe('ar_AR');
    expect(ogLocale('pt')).toBe('pt_BR');
    expect(ogLocale('zh')).toBe('zh_CN');
    expect(ogLocale('hi')).toBe('hi_IN');
  });
});

describe('collectionPageSchema', () => {
  it('lists every item in order with a 1-indexed position', () => {
    const graph = collectionPageSchema({
      name: 'The Quran in Swahili',
      description: 'd',
      inLanguage: 'en',
      url: `${SITE_URL}/en/quran/sw/`,
      items: [
        { name: 'A', url: 'https://quranenc.com/en/browse/a' },
        { name: 'B', url: 'https://quranenc.com/en/browse/b' },
      ],
    });
    expect(graph['@type']).toBe('CollectionPage');
    expect(graph.mainEntity).toEqual({
      '@type': 'ItemList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'A', url: 'https://quranenc.com/en/browse/a' },
        { '@type': 'ListItem', position: 2, name: 'B', url: 'https://quranenc.com/en/browse/b' },
      ],
    });
  });
});

describe('ogLocaleAlternates', () => {
  it('excludes the page language and unpublished languages, in registry order', () => {
    expect(ogLocaleAlternates('ar', ['ar', 'en', 'zh'])).toEqual(['en_US', 'zh_CN']);
    expect(ogLocaleAlternates('en', ['en'])).toEqual([]);
  });
});

describe('articleSchema and webSiteSchema', () => {
  it('includes dates, author, editor, and image on Article when provided', () => {
    const graph = articleSchema({
      headline: 'The Five Pillars of Islam',
      description: 'Summary',
      inLanguage: 'en',
      url: `${SITE_URL}/en/intro/five-pillars/`,
      partOfUrl: `${SITE_URL}/en/`,
      partOfName: 'Discover Islam',
      datePublished: '2026-09-07',
      dateModified: '2026-12-06',
      editor: 'Fahad Mustafa',
    });
    expect(graph.datePublished).toBe('2026-09-07');
    expect(graph.dateModified).toBe('2026-12-06');
    expect(graph.image).toBe(`${SITE_URL}/og-image.png`);
    expect(graph.editor).toEqual({ '@type': 'Person', name: 'Fahad Mustafa' });
    expect(graph.author).toMatchObject({ '@type': 'Organization', name: 'Discover Islam' });
  });

  it('builds a WebSite node referencing the shared Organization id', () => {
    const graph = webSiteSchema({
      name: 'Discover Islam',
      description: 'Summary',
      inLanguage: 'en',
      url: `${SITE_URL}/en/`,
    });
    expect(graph['@type']).toBe('WebSite');
    expect(graph.publisher).toEqual({ '@id': `${SITE_URL}/#organization` });
  });
});

describe('FAQ extraction and schema', () => {
  it('extracts plain-text Q&A pairs from markdown headings and strips links/emphasis', () => {
    const md = [
      'Intro line before headings.',
      '',
      '## Is _Allah_ a different god?',
      '',
      'No. See [God in Islam](/en/intro/god-in-islam/) and **tawhid**.',
      '',
      '## How do I learn more?',
      '',
      'Read the [Quran](/en/quran/).',
    ].join('\n');
    const items = extractFaqFromMarkdown(md);
    expect(items).toEqual([
      { question: 'Is Allah a different god?', answer: 'No. See God in Islam and tawhid.' },
      { question: 'How do I learn more?', answer: 'Read the Quran.' },
    ]);
    const schema = faqPageSchema(items, 'en');
    expect(schema['@type']).toBe('FAQPage');
    expect(schema.mainEntity).toHaveLength(2);
  });
});

describe('UI meta description lengths', () => {
  it('keeps homeDescription, chooserDescription, and quranDescription within 160 characters', () => {
    for (const code of LANG_CODES) {
      const t = useTranslations(code);
      expect(t.homeDescription.length, `${code}.homeDescription`).toBeLessThanOrEqual(160);
      expect(t.chooserDescription.length, `${code}.chooserDescription`).toBeLessThanOrEqual(160);
      expect(t.quranDescription.length, `${code}.quranDescription`).toBeLessThanOrEqual(160);
    }
  });
});
