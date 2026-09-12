import { type CollectionEntry, getCollection } from 'astro:content';

import type { LangCode } from '../i18n/languages.ts';
import { languagesWithSlug, parseIntroId } from './content-data.ts';

export {
  type LocalisableField,
  type LocalisableSource,
  type LocalisedText,
  languagesWithSlug,
  localisedField,
  parseIntroId,
} from './content-data.ts';

export type IntroPage = CollectionEntry<'intro'>;
export type QuranSource = CollectionEntry<'quranSources'>;

/**
 * Drafts are useful while writing and unacceptable in public. `astro dev` shows
 * them with a badge; `astro build` drops them from the route table entirely.
 */
export const SHOW_DRAFTS = !import.meta.env.PROD;

export function isDraft(entry: IntroPage): boolean {
  return entry.data.review.status === 'draft';
}

/**
 * Every intro page that should have a route in the current build, sorted by
 * `order` then title.
 */
export async function getRoutableIntroPages(): Promise<IntroPage[]> {
  const entries = await getCollection('intro', (entry) => SHOW_DRAFTS || !isDraft(entry));
  return entries.sort(
    (a, b) => a.data.order - b.data.order || a.data.title.localeCompare(b.data.title),
  );
}

/** Routable intro pages for one language. */
export async function getIntroPagesFor(lang: LangCode): Promise<IntroPage[]> {
  const pages = await getRoutableIntroPages();
  return pages.filter((page) => parseIntroId(page.id).lang === lang);
}

/**
 * Languages in which a given intro slug has a routable page, in registry order.
 *
 * This is what hreflang must be built from: in production an unreviewed
 * translation has no route, so advertising it as an alternate would point
 * crawlers at a 404.
 */
export async function getLanguagesWithSlug(slug: string): Promise<LangCode[]> {
  const pages = await getRoutableIntroPages();
  return languagesWithSlug(
    pages.map((page) => page.id),
    slug,
  );
}

/** Every Quran source, name-sorted. Used by the attribution page. */
export async function getAllQuranSources(): Promise<QuranSource[]> {
  const sources = await getCollection('quranSources');
  return [...sources].sort((a, b) => a.data.name.localeCompare(b.data.name));
}

/**
 * Quran sources with a verified deep link for this language, paired with that
 * link. Driven by `perLanguage`, not by declared `languages`: a source whose
 * per-language URLs were never confirmed stays off the reader's page rather
 * than sending them to a landing page that may not have their language.
 */
export async function getQuranSourcesFor(
  lang: LangCode,
): Promise<{ source: QuranSource; url: string }[]> {
  const sources = await getAllQuranSources();
  return sources.flatMap((source) => {
    const url = source.data.perLanguage?.[lang];
    return url === undefined ? [] : [{ source, url }];
  });
}

/** The source id whose catalogue covers far more languages than this site. */
const CATALOGUE_SOURCE_ID = 'quran-encyclopedia-noor';

/**
 * Where to send a reader whose language we do not cover: the QuranEnc home
 * page in the reader's language when one exists, otherwise its English home.
 */
export async function getQuranCatalogueUrl(lang: LangCode): Promise<string> {
  const sources = await getAllQuranSources();
  const source = sources.find((entry) => entry.id === CATALOGUE_SOURCE_ID);
  if (source === undefined) throw new Error(`Quran source ${CATALOGUE_SOURCE_ID} is missing`);
  return source.data.catalogueByLang?.[lang] ?? source.data.url;
}
