/**
 * Pure helpers for the QuranEnc language index: no `astro:content` import, so
 * they run under vitest.
 */
import { type LangCode, getLanguage } from '../i18n/languages.ts';

export interface CatalogueTranslation {
  readonly key: string;
  readonly title: string;
}

export interface CatalogueLanguage {
  readonly id: string;
  readonly endonym: string;
  readonly english: string;
  readonly dir: 'ltr' | 'rtl';
  readonly translations: readonly CatalogueTranslation[];
}

export interface IndexTranslation {
  readonly url: string;
  /** Translator or centre, taken from QuranEnc's English title. */
  readonly by: string;
}

export interface IndexEntry {
  readonly id: string;
  readonly endonym: string;
  readonly dir: 'ltr' | 'rtl';
  /** The language's name in the page's language, or undefined when it would only repeat the endonym. */
  readonly localName: string | undefined;
  readonly translations: readonly IndexTranslation[];
}

/** Codes ICU does not know; names are English and used as-is on every page. */
const NAME_OVERRIDES: Record<string, string> = {
  ilp: 'Iranun',
  mdh: 'Maguindanaon',
  dag: 'Dagbani',
};

export function browseUrl(key: string): string {
  return `https://quranenc.com/en/browse/${key}`;
}

/**
 * "Bengali Translation - Rowwad Translation Center" → "Rowwad Translation Center".
 * QuranEnc's "X Translation of Al-Mukhtasar in Interpreting the Noble Quran"
 * and "... of At-Tafsir Al-Muyassar" are translated tafsir summaries, named
 * by the work rather than a translator. Anything else comes back whole.
 */
export function translatorFromTitle(title: string): string {
  if (/Al-Mukhtasar/i.test(title)) return 'Al-Mukhtasar';
  if (/Al-Muyassar/i.test(title)) return 'At-Tafsir Al-Muyassar';
  const parts = title.split(/\s+[-–]\s+/);
  return (parts.length > 1 ? parts.slice(1).join(' - ') : title).trim();
}

/** The language's name in `lang`, via ICU. Undefined when ICU has no name. */
export function localLanguageName(code: string, lang: LangCode): string | undefined {
  const override = NAME_OVERRIDES[code];
  if (override !== undefined) return override;
  try {
    const names = new Intl.DisplayNames([getLanguage(lang).locale], {
      type: 'language',
      fallback: 'none',
    });
    return names.of(code) ?? undefined;
  } catch {
    return undefined;
  }
}

function fold(text: string): string {
  return text.normalize('NFD').replace(/\p{M}/gu, '').toLocaleLowerCase();
}

/**
 * The index for one page: languages this site already covers are dropped
 * (they are in the curated list above), the rest sorted by their name in the
 * page's language so the reader can scan it, with the endonym as the label.
 */
export function buildLanguageIndex(
  catalogue: readonly CatalogueLanguage[],
  lang: LangCode,
  covered: ReadonlySet<string>,
): IndexEntry[] {
  const collator = new Intl.Collator(getLanguage(lang).locale, { sensitivity: 'base' });
  return catalogue
    .filter((language) => !covered.has(language.id))
    .map((language) => {
      const localName = localLanguageName(language.id, lang);
      return {
        id: language.id,
        endonym: language.endonym,
        dir: language.dir,
        localName:
          localName === undefined || fold(localName) === fold(language.endonym)
            ? undefined
            : localName,
        translations: language.translations.map((t) => ({
          url: browseUrl(t.key),
          by: translatorFromTitle(t.title),
        })),
      };
    })
    .sort((a, b) => collator.compare(a.localName ?? a.endonym, b.localName ?? b.endonym));
}
