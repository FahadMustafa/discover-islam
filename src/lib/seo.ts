/**
 * Pure SEO helpers: URL building, hreflang alternates, Open Graph locales and
 * the JSON-LD graphs. Nothing here touches Astro, the filesystem or the content
 * collections, so it is all unit-testable and safe to import from
 * `astro.config.ts`.
 */
import { LANGUAGES, type LangCode } from '../i18n/languages.ts';

/** Canonical origin. Also feeds `site` in `astro.config.ts`. */
export const SITE_URL = 'https://discover-islam.com';

/** The organisation's name, untranslated: it is a proper noun. */
export const SITE_NAME = 'Discover Islam';

/** Stable node id so `Article.publisher` can point at one Organization. */
const ORGANIZATION_ID = `${SITE_URL}/#organization`;

export interface Alternate {
  /** BCP 47 tag, or the literal `x-default`. */
  readonly hreflang: string;
  readonly href: string;
}

/** JSON-LD is free-form by design; we only promise it serialises. */
export type JsonLd = Record<string, unknown>;

/**
 * Strip stray slashes and re-add exactly one trailing slash, because
 * `trailingSlash: 'always'` means `/en/quran` and `/en/quran/` are not the same
 * URL to a crawler. Callers pass whatever they have — a route param, a
 * pathname, an empty string for a language home — and get one canonical shape.
 */
function normalisePath(path: string): string {
  const trimmed = path.replace(/^\/+/, '').replace(/\/+$/, '');
  return trimmed === '' ? '' : `${trimmed}/`;
}

/** Absolute URL of a page: `https://…/{lang}/{path}/`. */
export function pageUrl(lang: LangCode, path: string): string {
  return `${SITE_URL}/${lang}/${normalisePath(path)}`;
}

/** Open Graph wants `xx_YY`, and only knows a handful of script-tagged locales. */
const OG_LOCALE_OVERRIDES: Readonly<Record<string, string>> = {
  'zh-Hans': 'zh_CN',
  'zh-Hant': 'zh_TW',
};

/**
 * Convert a BCP 47 tag to the Open Graph locale form. A region subtag becomes
 * `pt_BR`; a script subtag has no Open Graph equivalent, so it is either mapped
 * explicitly or dropped down to the bare language rather than emitted as
 * something no consumer will parse.
 */
export function ogLocale(locale: string): string {
  const override = OG_LOCALE_OVERRIDES[locale];
  if (override !== undefined) return override;

  const [language = locale, region] = locale.split('-');
  if (region !== undefined && /^([A-Za-z]{2}|\d{3})$/.test(region)) {
    return `${language}_${region.toUpperCase()}`;
  }
  return language;
}

export interface AlternatesInput {
  /** Path below the language prefix. `''` is the language home. */
  readonly path: string;
  /** Languages this exact page is published in, in any order. */
  readonly availableIn: readonly LangCode[];
}

/**
 * `<link rel="alternate">` set for one page, in registry order, with
 * `x-default` pointing at the English version.
 *
 * Only languages the page genuinely exists in belong here: pointing hreflang at
 * a 404 (or at a draft that production never built) is worse than omitting it.
 * A page with no English version gets no `x-default` — there is nothing honest
 * to point it at.
 */
export function buildAlternates({ path, availableIn }: AlternatesInput): Alternate[] {
  const published = new Set(availableIn);
  const alternates: Alternate[] = LANGUAGES.filter((language) => published.has(language.code)).map(
    (language) => ({ hreflang: language.locale, href: pageUrl(language.code, path) }),
  );

  if (published.has('en')) {
    alternates.push({ hreflang: 'x-default', href: pageUrl('en', path) });
  }
  return alternates;
}

/** The publisher behind every page. Emitted in full on the language homes. */
export function organizationSchema(): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORGANIZATION_ID,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
  };
}

export interface ArticleSchemaInput {
  readonly headline: string;
  readonly description: string;
  /** BCP 47 tag of the article itself, from the registry. */
  readonly inLanguage: string;
  readonly url: string;
  /** URL of the language home the article belongs to. */
  readonly partOfUrl: string;
  readonly partOfName: string;
}

export function articleSchema({
  headline,
  description,
  inLanguage,
  url,
  partOfUrl,
  partOfName,
}: ArticleSchemaInput): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline,
    description,
    inLanguage,
    url,
    mainEntityOfPage: url,
    isPartOf: { '@type': 'WebSite', name: partOfName, url: partOfUrl, inLanguage },
    publisher: {
      '@type': 'Organization',
      '@id': ORGANIZATION_ID,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
    },
  };
}

export interface Crumb {
  readonly name: string;
  readonly url: string;
}

/** Home → Introduction → Article, as schema.org wants it: 1-indexed. */
export function breadcrumbSchema(crumbs: readonly Crumb[]): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: crumb.url,
    })),
  };
}
