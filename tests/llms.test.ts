import { describe, expect, it } from 'vitest';

import { buildLlmsTxt } from '../src/lib/llms.ts';
import { SITE_URL } from '../src/lib/seo.ts';

describe('buildLlmsTxt', () => {
  const txt = buildLlmsTxt({
    intro: [
      { lang: 'ar', slug: 'what-is-islam', title: 'ما الإسلام', description: 'وصف' },
      { lang: 'en', slug: 'what-is-islam', title: 'What is Islam', description: 'A summary.' },
    ],
    quranLanguages: [
      { code: 'ur', english: 'Urdu' },
      { code: 'bn', english: 'Bengali' },
    ],
  });

  it('starts with the H1 and a blockquote summary, per llmstxt.org', () => {
    expect(txt.startsWith('# Discover Islam\n\n> ')).toBe(true);
  });

  it('has a section per registry language with home, Quran and intro links', () => {
    expect(txt).toContain('## English (en)');
    expect(txt).toContain('## العربية (ar)');
    expect(txt).toContain(`- [Read the Quran](${SITE_URL}/en/quran/)`);
    expect(txt).toContain(`- [What is Islam](${SITE_URL}/en/intro/what-is-islam/): A summary.`);
    expect(txt).toContain(`- [ما الإسلام](${SITE_URL}/ar/intro/what-is-islam/): وصف`);
  });

  it('lists additional QuranEnc languages alphabetically without linking noindex pages', () => {
    const bn = txt.indexOf('Bengali');
    const ur = txt.indexOf('Urdu');
    expect(bn).toBeGreaterThan(0);
    expect(bn).toBeLessThan(ur);
    expect(txt).toContain(`${SITE_URL}/en/quran/#other-languages`);
    expect(txt).not.toContain(`${SITE_URL}/en/quran/ur/`);
  });
});
