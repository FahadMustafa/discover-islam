import { describe, expect, it } from 'vitest';

import { firstSentence } from '../src/lib/text.ts';

describe('firstSentence', () => {
  it('cuts at the first full stop followed by a space', () => {
    expect(firstSentence('One thing. Then another. And more.')).toBe('One thing.');
  });

  it('keeps a single sentence whole, trailing stop included', () => {
    expect(firstSentence('Just the one sentence.')).toBe('Just the one sentence.');
  });

  it('returns the text unchanged when it has no sentence-ending punctuation', () => {
    expect(firstSentence('  no stop here  ')).toBe('no stop here');
  });

  it('does not split on a full stop inside a URL or version number', () => {
    expect(firstSentence('See quran.com for the reader. Not elsewhere.')).toBe(
      'See quran.com for the reader.',
    );
  });

  it('handles a question mark', () => {
    expect(firstSentence('Is it verified? Yes.')).toBe('Is it verified?');
  });
});
