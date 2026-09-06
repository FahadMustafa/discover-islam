/**
 * The single source of truth for which languages the site ships in.
 *
 * Everything else — Astro's i18n config, route generation, the language
 * chooser, the font loading in Base.astro and the content completeness check —
 * derives from this array. Adding a language here is the only edit needed to
 * make it a first-class citizen; the UI string files will then fail to compile
 * until a matching file exists.
 */

/** Text direction of a language's script. */
export type Direction = 'ltr' | 'rtl';

/**
 * Which webfont family a language needs. `cjk` deliberately has no bundled
 * font: shipping a usable Chinese webfont costs megabytes, so it uses the
 * reader's system fonts.
 */
export type FontStack = 'latin' | 'arabic' | 'devanagari' | 'cjk' | 'cyrillic';

export interface Language {
  /** URL segment and content directory name. */
  readonly code: string;
  /** Endonym — the language's name in itself, never in English. */
  readonly name: string;
  readonly dir: Direction;
  /** BCP 47 tag for `<html lang>`, hreflang and Intl formatting. */
  readonly locale: string;
  readonly fontStack: FontStack;
}

export const LANGUAGES = [
  { code: 'en', name: 'English', dir: 'ltr', locale: 'en', fontStack: 'latin' },
  { code: 'ar', name: 'العربية', dir: 'rtl', locale: 'ar', fontStack: 'arabic' },
  { code: 'es', name: 'Español', dir: 'ltr', locale: 'es', fontStack: 'latin' },
  { code: 'fr', name: 'Français', dir: 'ltr', locale: 'fr', fontStack: 'latin' },
  { code: 'pt', name: 'Português', dir: 'ltr', locale: 'pt-BR', fontStack: 'latin' },
  { code: 'de', name: 'Deutsch', dir: 'ltr', locale: 'de', fontStack: 'latin' },
  { code: 'ru', name: 'Русский', dir: 'ltr', locale: 'ru', fontStack: 'cyrillic' },
  { code: 'zh', name: '中文', dir: 'ltr', locale: 'zh-Hans', fontStack: 'cjk' },
  { code: 'hi', name: 'हिन्दी', dir: 'ltr', locale: 'hi', fontStack: 'devanagari' },
  { code: 'id', name: 'Bahasa Indonesia', dir: 'ltr', locale: 'id', fontStack: 'latin' },
] as const satisfies readonly Language[];

/** Union of the ten shipped language codes, e.g. `'en' | 'ar' | …`. */
export type LangCode = (typeof LANGUAGES)[number]['code'];

/** The default language. Still prefixed in URLs — `/en/`, never a bare `/`. */
export const DEFAULT_LANG = 'en' satisfies LangCode;

export const LANG_CODES: readonly LangCode[] = LANGUAGES.map((language) => language.code);

/** Narrow arbitrary input (a route param, a YAML value) to a known code. */
export function isLangCode(value: unknown): value is LangCode {
  return typeof value === 'string' && (LANG_CODES as readonly string[]).includes(value);
}

/**
 * Look up a language. Throws rather than returning undefined: an unknown code
 * here always means a bug or bad data, and a loud failure at build time beats a
 * page rendered with a missing `dir`.
 */
export function getLanguage(code: LangCode): Language {
  const language = LANGUAGES.find((entry) => entry.code === code);
  if (language === undefined) {
    throw new Error(`Unknown language code "${code}". Known codes: ${LANG_CODES.join(', ')}.`);
  }
  return language;
}

/**
 * Parse an untrusted value (an Astro route param, a YAML field) into a
 * `LangCode`. Use this instead of casting: `getStaticPaths` only guarantees the
 * param at build time, and a cast would hide a typo until a page renders wrong.
 */
export function toLangCode(value: unknown): LangCode {
  if (!isLangCode(value)) {
    throw new Error(
      `"${String(value)}" is not a supported language code. Known codes: ${LANG_CODES.join(', ')}.`,
    );
  }
  return value;
}
