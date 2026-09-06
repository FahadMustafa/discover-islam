/**
 * The pure half of the content layer: everything that reasons about content
 * ids and content fields without asking Astro for anything.
 *
 * It lives apart from `content.ts` only because that file imports
 * `astro:content`, a virtual module that exists inside the Astro build and
 * nowhere else — importing it from Vitest fails at resolution. `content.ts`
 * re-exports what is here, so callers see one module.
 */
import { LANG_CODES, type LangCode, isLangCode } from '../i18n/languages.ts';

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
 * Which languages publish a given slug, in registry order, given the ids of
 * the pages that actually have a route in this build.
 */
export function languagesWithSlug(ids: readonly string[], slug: string): LangCode[] {
  const published = new Set(
    ids
      .map((id) => parseIntroId(id))
      .filter((parsed) => parsed.slug === slug)
      .map((parsed) => parsed.lang),
  );
  return LANG_CODES.filter((code) => published.has(code));
}

/** A string plus the language it is actually written in. */
export interface LocalisedText {
  readonly text: string;
  readonly lang: LangCode;
}

/** The fields of a Quran source that carry per-language translations. */
export type LocalisableField = 'publisher' | 'notes';

/**
 * The shape `localisedField` needs. Structural, so `entry.data` satisfies it
 * without the pure module having to know about collection entry types.
 */
export interface LocalisableSource {
  readonly publisher: string;
  readonly notes: string;
  readonly publisherByLang?: Partial<Record<LangCode, string>> | undefined;
  readonly notesByLang?: Partial<Record<LangCode, string>> | undefined;
}

const BY_LANG_KEY = { publisher: 'publisherByLang', notes: 'notesByLang' } as const;

/**
 * The publisher or notes of a source in the reader's language, falling back to
 * the English original.
 *
 * The returned `lang` is what the caller marks up with: an English fallback
 * dropped into an Arabic page is still English text and has to say so, or a
 * screen reader will read it in the wrong voice and the RTL layout will chop
 * it up.
 */
export function localisedField(
  source: LocalisableSource,
  field: LocalisableField,
  lang: LangCode,
): LocalisedText {
  const translated = source[BY_LANG_KEY[field]]?.[lang];
  if (translated !== undefined && translated !== '') return { text: translated, lang };
  return { text: source[field], lang: 'en' };
}
