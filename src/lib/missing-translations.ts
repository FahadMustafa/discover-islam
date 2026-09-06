/**
 * Translation completeness check, kept free of filesystem and Astro imports so
 * it can be unit tested directly.
 *
 * The rule: English is the source. Once a language has been *started* (it is in
 * `activeLangs`), it must carry every slug that English carries. Languages that
 * have not been started are not nagged about — a half-finished site should not
 * fail its own build.
 */

export interface IntroEntry {
  readonly lang: string;
  readonly slug: string;
}

/** The language every other language is measured against. */
const SOURCE_LANG = 'en';

/**
 * @returns `{lang}/{slug}` pairs that ought to exist and do not, sorted by
 * language then slug so the failure message is stable across runs.
 */
export function findMissingTranslations(
  entries: readonly IntroEntry[],
  activeLangs: readonly string[],
): string[] {
  const sourceSlugs = entries
    .filter((entry) => entry.lang === SOURCE_LANG)
    .map((entry) => entry.slug)
    .sort();

  const present = new Set(entries.map((entry) => `${entry.lang}/${entry.slug}`));

  const missing: string[] = [];
  for (const lang of [...activeLangs].sort()) {
    if (lang === SOURCE_LANG) continue;
    for (const slug of sourceSlugs) {
      const id = `${lang}/${slug}`;
      if (!present.has(id)) missing.push(id);
    }
  }
  return missing;
}

/** Human-readable failure text naming every missing pair. */
export function formatMissingTranslations(missing: readonly string[]): string {
  return [
    `Missing ${String(missing.length)} translated page(s) under src/content/intro/:`,
    ...missing.map((id) => `  - ${id}.md`),
    '',
    'Every language that has a directory under src/content/intro/ must carry every',
    'slug that exists in en/. Add the file, or remove the language directory if the',
    'translation has not been started.',
  ].join('\n');
}
