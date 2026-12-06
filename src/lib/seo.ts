/**
 * Pure SEO helpers: URL building, hreflang alternates, Open Graph locales and
 * the JSON-LD graphs. Nothing here touches Astro, the filesystem or the content
 * collections, so it is all unit-testable and safe to import from
 * `astro.config.ts`.
 */
import { LANGUAGES, type LangCode, getLanguage } from '../i18n/languages.ts';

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

/**
 * Open Graph locale for a language, straight off the registry. Declared there
 * rather than derived, so adding a language forces the author to pick one.
 */
export function ogLocale(lang: LangCode): string {
  return getLanguage(lang).ogLocale;
}

/**
 * Where `x-default` points for this cluster.
 *
 * - `root`: the language chooser at `/`. Only the home cluster has one, and it
 *   is a better answer for an unmatched reader than any single language.
 * - `en`: the English page. Everything else, which has no root equivalent.
 */
export type XDefault = 'root' | 'en';

export interface AlternatesInput {
  /** Path below the language prefix. `''` is the language home. */
  readonly path: string;
  /** Languages this exact page is published in, in any order. */
  readonly availableIn: readonly LangCode[];
  readonly xDefault: XDefault;
}

/**
 * `<link rel="alternate">` set for one page, in registry order, ending in
 * `x-default`.
 *
 * Only languages the page genuinely exists in belong here: pointing hreflang at
 * a 404 (or at a draft that production never built) is worse than omitting it.
 * With `xDefault: 'en'` and no English version there is nothing honest to point
 * at, so no `x-default` is emitted; the root chooser always exists, so
 * `xDefault: 'root'` always emits one.
 */
export function buildAlternates({ path, availableIn, xDefault }: AlternatesInput): Alternate[] {
  const published = new Set(availableIn);
  const alternates: Alternate[] = LANGUAGES.filter((language) => published.has(language.code)).map(
    (language) => ({ hreflang: language.locale, href: pageUrl(language.code, path) }),
  );

  if (xDefault === 'root') {
    alternates.push({ hreflang: 'x-default', href: `${SITE_URL}/` });
  } else if (published.has('en')) {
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
    logo: `${SITE_URL}/og-image.png`,
  };
}

export interface WebSiteSchemaInput {
  readonly name: string;
  readonly description: string;
  readonly inLanguage: string;
  readonly url: string;
}

/** Emitted on the root chooser and each language home alongside Organization. */
export function webSiteSchema({ name, description, inLanguage, url }: WebSiteSchemaInput): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name,
    description,
    inLanguage,
    url,
    publisher: { '@id': ORGANIZATION_ID },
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
  /** ISO calendar date from editorial review, when published. */
  readonly datePublished?: string | undefined;
  readonly dateModified?: string | undefined;
  /** Human reviewer name from editorial review, when published. */
  readonly editor?: string | undefined;
}

export function articleSchema({
  headline,
  description,
  inLanguage,
  url,
  partOfUrl,
  partOfName,
  datePublished,
  dateModified,
  editor,
}: ArticleSchemaInput): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline,
    description,
    inLanguage,
    url,
    image: `${SITE_URL}/og-image.png`,
    mainEntityOfPage: url,
    ...(datePublished !== undefined ? { datePublished } : {}),
    ...(dateModified !== undefined ? { dateModified } : {}),
    author: {
      '@type': 'Organization',
      '@id': ORGANIZATION_ID,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
    },
    ...(editor !== undefined ? { editor: { '@type': 'Person', name: editor } } : {}),
    isPartOf: { '@type': 'WebSite', name: partOfName, url: partOfUrl, inLanguage },
    publisher: {
      '@type': 'Organization',
      '@id': ORGANIZATION_ID,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
    },
  };
}

export interface FaqItem {
  readonly question: string;
  readonly answer: string;
}

/** Strip inline markdown syntax so JSON-LD answers contain clean plain text. */
function stripInlineMarkdown(text: string): string {
  return text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/(\*\*|__)(.*?)\1/g, '$2')
    .replace(/(^|[\s([{"'«„（])([*_])([^*\s_](?:.*?[^*\s_])?)\2/g, '$1$3')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Extract Q&A pairs from a markdown body whose `##` sections are questions
 * (`common-questions.md`). Sections without answer prose are skipped.
 */
export function extractFaqFromMarkdown(body: string): FaqItem[] {
  const items: FaqItem[] = [];
  const sections = body.split(/^##\s+/m).slice(1);
  for (const section of sections) {
    const newline = section.indexOf('\n');
    if (newline === -1) continue;
    const question = stripInlineMarkdown(section.slice(0, newline));
    const answer = stripInlineMarkdown(section.slice(newline + 1));
    if (question !== '' && answer !== '') {
      items.push({ question, answer });
    }
  }
  return items;
}

/** `FAQPage` JSON-LD for Q&A pages so search and answer engines can parse each pair. */
export function faqPageSchema(items: readonly FaqItem[], inLanguage: string): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage,
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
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

export interface ListedItem {
  readonly name: string;
  readonly url: string;
}

export interface CollectionPageInput {
  readonly name: string;
  readonly description: string;
  readonly inLanguage: string;
  readonly url: string;
  /** The outbound links the page exists to offer, in page order. */
  readonly items: readonly ListedItem[];
}

/**
 * A page whose point is a list of links elsewhere: the Quran translations page
 * and the per-language QuranEnc pages. `ItemList` names each target so a
 * crawler can tell "Quran in Swahili" is about translations, not a blog post.
 */
export function collectionPageSchema({
  name,
  description,
  inLanguage,
  url,
  items,
}: CollectionPageInput): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name,
    description,
    inLanguage,
    url,
    publisher: { '@id': ORGANIZATION_ID },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: items.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        url: item.url,
      })),
    },
  };
}

/** Open Graph locales of every other language, for `og:locale:alternate`. */
export function ogLocaleAlternates(lang: LangCode, availableIn: readonly LangCode[]): string[] {
  const published = new Set(availableIn);
  return LANGUAGES.filter((language) => language.code !== lang && published.has(language.code)).map(
    (language) => language.ogLocale,
  );
}
