import { type CollectionEntry, getCollection } from 'astro:content';

import { type LangCode, isLangCode } from '../i18n/languages.ts';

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

/** Split an `intro` entry id — always `{lang}/{slug}` — into its two halves. */
export function parseIntroId(id: string): { lang: LangCode; slug: string } {
  const slash = id.indexOf('/');
  const lang = slash === -1 ? '' : id.slice(0, slash);
  const slug = slash === -1 ? id : id.slice(slash + 1);
  if (!isLangCode(lang) || slug === '') {
    throw new Error(
      `Content id "${id}" is not shaped like {lang}/{slug}. ` +
        'Every file under src/content/intro/ must live in a language directory.',
    );
  }
  return { lang, slug };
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

/** Quran sources that offer something in the given language. */
export async function getQuranSourcesFor(lang: LangCode): Promise<QuranSource[]> {
  const sources = await getCollection('quranSources');
  return sources
    .filter((source) => source.data.languages.includes(lang))
    .sort((a, b) => a.data.name.localeCompare(b.data.name));
}
