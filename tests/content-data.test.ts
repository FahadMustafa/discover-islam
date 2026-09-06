import { describe, expect, it } from 'vitest';

import { languagesWithSlug, localisedField, parseIntroId } from '../src/lib/content-data.ts';

describe('parseIntroId', () => {
  it('splits a well-formed id into language and slug', () => {
    expect(parseIntroId('en/what-is-islam')).toEqual({ lang: 'en', slug: 'what-is-islam' });
    expect(parseIntroId('ar/five-pillars')).toEqual({ lang: 'ar', slug: 'five-pillars' });
  });

  it('keeps further slashes in the slug', () => {
    expect(parseIntroId('zh/a/b')).toEqual({ lang: 'zh', slug: 'a/b' });
  });

  it('rejects an id with no language directory', () => {
    expect(() => parseIntroId('what-is-islam')).toThrow(/not shaped like/);
  });

  it('rejects an unknown language directory', () => {
    expect(() => parseIntroId('kl/what-is-islam')).toThrow(/not shaped like/);
  });

  it('rejects an empty slug', () => {
    expect(() => parseIntroId('en/')).toThrow(/not shaped like/);
  });
});

describe('languagesWithSlug', () => {
  it('returns the languages publishing that slug, in registry order', () => {
    const ids = ['id/the-quran', 'ar/the-quran', 'en/the-quran', 'fr/core-beliefs'];
    expect(languagesWithSlug(ids, 'the-quran')).toEqual(['en', 'ar', 'id']);
  });

  it('de-duplicates and ignores other slugs', () => {
    expect(languagesWithSlug(['en/a', 'en/a', 'en/b'], 'a')).toEqual(['en']);
  });

  it('returns nothing when no language publishes the slug', () => {
    expect(languagesWithSlug(['en/a'], 'b')).toEqual([]);
  });
});

describe('localisedField', () => {
  const source = {
    publisher: 'Noor International Center, Riyadh',
    notes: 'A library of Quran translations.',
    publisherByLang: { ar: 'مركز نور الدولي بالرياض' },
    notesByLang: { ar: 'مكتبة لترجمات معاني القرآن.' },
  };

  it('returns the target-language text when one exists', () => {
    expect(localisedField(source, 'publisher', 'ar')).toEqual({
      text: 'مركز نور الدولي بالرياض',
      lang: 'ar',
    });
    expect(localisedField(source, 'notes', 'ar')).toEqual({
      text: 'مكتبة لترجمات معاني القرآن.',
      lang: 'ar',
    });
  });

  it('falls back to English, reporting en as the language', () => {
    expect(localisedField(source, 'publisher', 'zh')).toEqual({
      text: 'Noor International Center, Riyadh',
      lang: 'en',
    });
  });

  it('reports en for an English page even without a per-language entry', () => {
    expect(localisedField(source, 'notes', 'en')).toEqual({
      text: 'A library of Quran translations.',
      lang: 'en',
    });
  });

  it('falls back when the per-language records are absent entirely', () => {
    const bare = { publisher: 'Quran Foundation', notes: 'A widely used reader.' };
    expect(localisedField(bare, 'publisher', 'fr')).toEqual({
      text: 'Quran Foundation',
      lang: 'en',
    });
  });

  it('ignores an empty per-language string rather than rendering a blank', () => {
    const blank = { publisher: 'Quran Foundation', notes: 'x', publisherByLang: { fr: '' } };
    expect(localisedField(blank, 'publisher', 'fr')).toEqual({
      text: 'Quran Foundation',
      lang: 'en',
    });
  });
});
