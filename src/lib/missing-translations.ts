/**
 * Translation completeness check, kept free of filesystem and Astro imports so
 * it can be unit tested directly.
 *
 * The rule: English is the source, and every language the site ships must carry
 * every slug English carries. A language nobody has started yet is a gap in the
 * site, not an exemption from the check — the site claims every registry language on its
 * front page, so it owes the reader ten.
 */

export interface IntroEntry {
  readonly lang: string;
  readonly slug: string;
}

/** The language every other language is measured against. */
const SOURCE_LANG = 'en';

/** The English slugs every other language must match, sorted and de-duplicated. */
export function getSourceSlugs(entries: readonly IntroEntry[]): string[] {
  const slugs = new Set(
    entries.filter((entry) => entry.lang === SOURCE_LANG).map((entry) => entry.slug),
  );
  return [...slugs].sort();
}

/**
 * @param requiredLangs every language the site ships — pass `LANG_CODES`.
 * @returns `{lang}/{slug}` pairs that ought to exist and do not, sorted by
 * language then slug so the failure message is stable across runs.
 */
export function findMissingTranslations(
  entries: readonly IntroEntry[],
  requiredLangs: readonly string[],
): string[] {
  const sourceSlugs = getSourceSlugs(entries);
  const present = new Set(entries.map((entry) => `${entry.lang}/${entry.slug}`));

  const missing: string[] = [];
  for (const lang of [...requiredLangs].sort()) {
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
    'Every language in src/i18n/languages.ts must carry every slug that exists in',
    'en/. Add the missing file, as a draft if the translation is not ready yet.',
  ].join('\n');
}
