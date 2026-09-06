import { describe, expect, it } from 'vitest';

import { LANG_CODES } from '../src/i18n/languages.ts';
import {
  type IntroEntry,
  findMissingTranslations,
  formatMissingTranslations,
  getSourceSlugs,
} from '../src/lib/missing-translations.ts';

const entries = (...ids: string[]): IntroEntry[] =>
  ids.map((id) => {
    const [lang, slug] = id.split('/');
    return { lang: lang ?? '', slug: slug ?? '' };
  });

describe('findMissingTranslations', () => {
  it('returns nothing when every required language covers every English slug', () => {
    expect(findMissingTranslations(entries('en/a', 'en/b', 'ar/a', 'ar/b'), ['en', 'ar'])).toEqual(
      [],
    );
  });

  it('reports the slugs a required language is missing', () => {
    expect(findMissingTranslations(entries('en/a', 'en/b', 'ar/a'), ['en', 'ar'])).toEqual([
      'ar/b',
    ]);
  });

  it('reports a language that has no pages at all', () => {
    expect(findMissingTranslations(entries('en/a'), ['en', 'ar'])).toEqual(['ar/a']);
  });

  it('requires every language it is given, whether or not it has been started', () => {
    // The whole point of the change: an untouched language is a gap, not a pass.
    expect(findMissingTranslations(entries('en/a', 'ar/a'), ['en', 'ar', 'fr', 'de'])).toEqual([
      'de/a',
      'fr/a',
    ]);
  });

  it('requires all ten shipped languages when given the registry', () => {
    const missing = findMissingTranslations(entries('en/what-is-islam'), LANG_CODES);
    expect(missing).toHaveLength(LANG_CODES.length - 1);
    expect(missing).toContain('ar/what-is-islam');
    expect(missing).toContain('id/what-is-islam');
    expect(missing).not.toContain('en/what-is-islam');
  });

  it('never reports English against itself, and ignores extra slugs in a translation', () => {
    expect(findMissingTranslations(entries('en/a', 'ar/a', 'ar/extra'), ['en', 'ar'])).toEqual([]);
  });

  it('sorts results by language then slug for a stable message', () => {
    expect(
      findMissingTranslations(entries('en/b', 'en/a', 'fr/a', 'ar/b'), ['en', 'ar', 'fr']),
    ).toEqual(['ar/a', 'fr/b']);
  });

  it('returns nothing when there is no English content to compare against', () => {
    // Not a pass: the caller must reject this separately via getSourceSlugs.
    expect(findMissingTranslations(entries('ar/a'), ['en', 'ar'])).toEqual([]);
  });
});

describe('getSourceSlugs', () => {
  it('lists the English slugs, sorted and de-duplicated', () => {
    expect(getSourceSlugs(entries('en/b', 'en/a', 'ar/z'))).toEqual(['a', 'b']);
  });

  it('is empty when English has no pages, so the caller can fail loudly', () => {
    expect(getSourceSlugs(entries('ar/a'))).toEqual([]);
  });
});

describe('formatMissingTranslations', () => {
  it('names every missing pair in the failure message', () => {
    const message = formatMissingTranslations(['ar/what-is-islam', 'fr/what-is-islam']);
    expect(message).toContain('ar/what-is-islam');
    expect(message).toContain('fr/what-is-islam');
  });

  it('does not suggest deleting a language directory as a way out', () => {
    const message = formatMissingTranslations(['fr/what-is-islam']);
    expect(message).not.toMatch(/remove the language directory/i);
  });
});
