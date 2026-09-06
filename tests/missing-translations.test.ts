import { describe, expect, it } from 'vitest';

import {
  findMissingTranslations,
  formatMissingTranslations,
  type IntroEntry,
} from '../src/lib/missing-translations.ts';

const entries = (...ids: string[]): IntroEntry[] =>
  ids.map((id) => {
    const [lang, slug] = id.split('/');
    return { lang: lang ?? '', slug: slug ?? '' };
  });

describe('findMissingTranslations', () => {
  it('returns nothing when every active language covers every English slug', () => {
    expect(findMissingTranslations(entries('en/a', 'en/b', 'ar/a', 'ar/b'), ['en', 'ar'])).toEqual(
      [],
    );
  });

  it('reports the slugs an active language is missing', () => {
    expect(findMissingTranslations(entries('en/a', 'en/b', 'ar/a'), ['en', 'ar'])).toEqual([
      'ar/b',
    ]);
  });

  it('reports a language that has been started but has no pages at all', () => {
    expect(findMissingTranslations(entries('en/a'), ['en', 'ar'])).toEqual(['ar/a']);
  });

  it('ignores languages that have not been started', () => {
    // 'fr' is a registry language but is not in the active list, so it is not required.
    expect(findMissingTranslations(entries('en/a', 'en/b'), ['en'])).toEqual([]);
  });

  it('never reports English against itself', () => {
    expect(findMissingTranslations(entries('en/a', 'ar/a', 'ar/extra'), ['en', 'ar'])).toEqual([]);
  });

  it('sorts results by language then slug for a stable message', () => {
    expect(
      findMissingTranslations(entries('en/b', 'en/a', 'fr/a', 'ar/b'), ['en', 'ar', 'fr']),
    ).toEqual(['ar/a', 'fr/b']);
  });

  it('returns nothing when there is no English content to compare against', () => {
    expect(findMissingTranslations(entries('ar/a'), ['en', 'ar'])).toEqual([]);
  });
});

describe('formatMissingTranslations', () => {
  it('names every missing pair in the failure message', () => {
    const message = formatMissingTranslations(['ar/what-is-islam', 'fr/what-is-islam']);
    expect(message).toContain('ar/what-is-islam');
    expect(message).toContain('fr/what-is-islam');
  });
});
