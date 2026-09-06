import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { describe, expect, it } from 'vitest';

import { draftIntroPaths, isDraftFrontmatter } from '../src/lib/draft-urls.ts';

const frontmatter = (status: string) =>
  `---\ntitle: Test\nreview:\n  status: ${status}\n---\n\nBody.\n`;

describe('isDraftFrontmatter', () => {
  it('matches a bare status value', () => {
    expect(isDraftFrontmatter(frontmatter('draft'))).toBe(true);
  });

  it('matches a quoted status value, single or double', () => {
    expect(isDraftFrontmatter(frontmatter("'draft'"))).toBe(true);
    expect(isDraftFrontmatter(frontmatter('"draft"'))).toBe(true);
  });

  it('does not match a reviewed page', () => {
    expect(isDraftFrontmatter(frontmatter('reviewed'))).toBe(false);
    expect(isDraftFrontmatter(frontmatter('"reviewed"'))).toBe(false);
  });

  it('ignores the word draft in the body, outside the frontmatter', () => {
    expect(isDraftFrontmatter(`${frontmatter('reviewed')}\n  status: draft\n`)).toBe(false);
  });

  it('treats a file with no frontmatter as not a draft', () => {
    expect(isDraftFrontmatter('# Just a heading\n')).toBe(false);
  });
});

describe('draftIntroPaths', () => {
  it('returns the URL path of every draft article and nothing else', () => {
    const root = mkdtempSync(join(tmpdir(), 'discover-islam-'));
    for (const lang of ['en', 'ar']) {
      mkdirSync(join(root, 'src', 'content', 'intro', lang), { recursive: true });
    }
    writeFileSync(join(root, 'src/content/intro/en/what-is-islam.md'), frontmatter('reviewed'));
    writeFileSync(join(root, 'src/content/intro/ar/what-is-islam.md'), frontmatter("'draft'"));

    expect(draftIntroPaths(root)).toEqual(['/ar/intro/what-is-islam/']);
  });

  it('is empty when there is no content directory at all', () => {
    expect(draftIntroPaths(mkdtempSync(join(tmpdir(), 'discover-islam-')))).toEqual([]);
  });
});
