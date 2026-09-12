import { describe, expect, it } from 'vitest';

import { buildLanguageIndex, localLanguageName, translatorFromTitle } from '../src/lib/quranenc.ts';

describe('translatorFromTitle', () => {
  it('keeps the part after the dash', () => {
    expect(translatorFromTitle('Bengali Translation - Rowwad Translation Center')).toBe(
      'Rowwad Translation Center',
    );
  });
  it('returns a dashless title whole', () => {
    expect(translatorFromTitle('Al-Yaseer in At-Tafseer')).toBe('Al-Yaseer in At-Tafseer');
  });
  it('names the tafsir summaries by the work', () => {
    expect(
      translatorFromTitle('Thai Translation of Al-Mukhtasar in Interpreting the Noble Qur’an'),
    ).toBe('Al-Mukhtasar');
    expect(translatorFromTitle('Uzbek Translation of At-Tafsir Al-Muyassar')).toBe(
      'At-Tafsir Al-Muyassar',
    );
  });
  it('survives a second dash inside the name', () => {
    expect(translatorFromTitle('X Translation - Abu Bakr - revised')).toBe('Abu Bakr - revised');
  });
});

describe('localLanguageName', () => {
  it('names a language in the page language', () => {
    expect(localLanguageName('ur', 'en')).toBe('Urdu');
    expect(localLanguageName('ur', 'ar')).toBe('الأوردية');
  });
  it('falls back to the override for codes ICU lacks', () => {
    expect(localLanguageName('ilp', 'fr')).toBe('Iranun');
  });
});

describe('buildLanguageIndex', () => {
  const catalogue = [
    {
      id: 'en',
      endonym: 'English',
      english: 'English',
      dir: 'ltr' as const,
      translations: [{ key: 'english_saheeh', title: 'English - Saheeh' }],
    },
    {
      id: 'ur',
      endonym: 'اردو',
      english: 'Urdu',
      dir: 'rtl' as const,
      translations: [{ key: 'urdu_junagarhi', title: 'Urdu Translation - Muhammad Junagarhi' }],
    },
    {
      id: 'aa',
      endonym: 'Qafár af',
      english: 'Afar',
      dir: 'ltr' as const,
      translations: [{ key: 'afar_hamza', title: 'Afar - Hamza' }],
    },
    {
      id: 'ha',
      endonym: 'Hausa',
      english: 'Hausa',
      dir: 'ltr' as const,
      translations: [{ key: 'hausa_gummi', title: 'Hausa - Gummi' }],
    },
  ];

  it('drops covered languages and sorts by the local name', () => {
    const index = buildLanguageIndex(catalogue, 'en', new Set(['en']));
    expect(index.map((e) => e.id)).toEqual(['aa', 'ha', 'ur']);
  });
  it('omits the local name when it only repeats the endonym', () => {
    const index = buildLanguageIndex(catalogue, 'en', new Set());
    expect(index.find((e) => e.id === 'ha')?.localName).toBeUndefined();
    expect(index.find((e) => e.id === 'ur')?.localName).toBe('Urdu');
  });
  it('builds browse urls', () => {
    const index = buildLanguageIndex(catalogue, 'en', new Set());
    expect(index.find((e) => e.id === 'ur')?.translations[0]?.url).toBe(
      'https://quranenc.com/en/browse/urdu_junagarhi',
    );
  });
});
