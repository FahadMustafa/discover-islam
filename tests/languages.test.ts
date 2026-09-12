import { describe, expect, it } from 'vitest';

import { LANGUAGES, getLanguage, isLangCode, toLangCode } from '../src/i18n/languages.ts';

describe('LANGUAGES registry', () => {
  it('lists the shipped languages, English first', () => {
    expect(LANGUAGES.map((l) => l.code)).toEqual([
      'en',
      'ar',
      'es',
      'fr',
      'pt',
      'de',
      'ru',
      'zh',
      'hi',
      'id',
      'ja',
      'ko',
    ]);
  });

  it('has unique codes', () => {
    const codes = LANGUAGES.map((l) => l.code);
    expect(new Set(codes).size).toBe(codes.length);
  });

  it('marks Arabic as the only right-to-left language', () => {
    expect(LANGUAGES.filter((l) => l.dir === 'rtl').map((l) => l.code)).toEqual(['ar']);
  });

  it('uses endonyms for display names', () => {
    expect(getLanguage('ar').name).toBe('العربية');
    expect(getLanguage('de').name).toBe('Deutsch');
    expect(getLanguage('zh').name).toBe('中文');
  });

  it('carries BCP 47 locales that differ from the code where needed', () => {
    expect(getLanguage('pt').locale).toBe('pt-BR');
    expect(getLanguage('zh').locale).toBe('zh-Hans');
    expect(getLanguage('en').locale).toBe('en');
  });

  it('assigns a font stack to every language', () => {
    const stacks = new Set([
      'latin',
      'arabic',
      'devanagari',
      'cjk',
      'cjk-ja',
      'cjk-ko',
      'cyrillic',
    ]);
    for (const language of LANGUAGES) {
      expect(stacks.has(language.fontStack)).toBe(true);
    }
    expect(getLanguage('ar').fontStack).toBe('arabic');
    expect(getLanguage('hi').fontStack).toBe('devanagari');
    expect(getLanguage('zh').fontStack).toBe('cjk');
    expect(getLanguage('ja').fontStack).toBe('cjk-ja');
    expect(getLanguage('ko').fontStack).toBe('cjk-ko');
    expect(getLanguage('ru').fontStack).toBe('cyrillic');
    expect(getLanguage('es').fontStack).toBe('latin');
  });
});

describe('getLanguage', () => {
  it('returns the registry entry for a known code', () => {
    expect(getLanguage('fr')).toMatchObject({ code: 'fr', name: 'Français', dir: 'ltr' });
  });

  it('throws on an unknown code', () => {
    expect(() => getLanguage('xx' as never)).toThrow(/xx/);
  });
});

describe('isLangCode', () => {
  it('accepts registered codes', () => {
    expect(isLangCode('en')).toBe(true);
    expect(isLangCode('id')).toBe(true);
  });

  it('rejects anything else', () => {
    expect(isLangCode('xx')).toBe(false);
    expect(isLangCode('')).toBe(false);
    expect(isLangCode(null)).toBe(false);
    expect(isLangCode(42)).toBe(false);
    expect(isLangCode({ code: 'en' })).toBe(false);
  });
});

describe('toLangCode', () => {
  it('returns the code when it is registered', () => {
    expect(toLangCode('ru')).toBe('ru');
  });

  it('throws on anything else, naming the offending value', () => {
    expect(() => toLangCode('xx')).toThrow(/xx/);
    expect(() => toLangCode(undefined)).toThrow();
  });
});
