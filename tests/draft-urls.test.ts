import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { describe, expect, it } from 'vitest';

import {
  draftIntroPaths,
  isDraftFrontmatter,
  lastModFromFrontmatter,
  siteLastModPaths,
} from '../src/lib/draft-urls.ts';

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

describe('siteLastModPaths', () => {
  it('prefers updated over review.date and derives section dates from reviewed pages only', () => {
    const root = mkdtempSync(join(tmpdir(), 'discover-islam-'));
    for (const lang of ['en', 'ar']) {
      mkdirSync(join(root, 'src', 'content', 'intro', lang), { recursive: true });
    }
    const enDoc =
      "---\ntitle: A\nreview:\n  status: reviewed\n  reviewer: F\n  date: '2026-09-07'\nupdated: '2026-12-06'\n---\n";
    const arDoc =
      "---\ntitle: B\nreview:\n  status: reviewed\n  reviewer: F\n  date: '2026-10-25'\n---\n";
    writeFileSync(join(root, 'src/content/intro/en/what-is-islam.md'), enDoc);
    writeFileSync(join(root, 'src/content/intro/ar/what-is-islam.md'), arDoc);

    expect(lastModFromFrontmatter(enDoc)).toBe('2026-12-06');
    expect(lastModFromFrontmatter(arDoc)).toBe('2026-10-25');

    const map = siteLastModPaths(root);
    expect(map.get('/en/intro/what-is-islam/')).toBe('2026-12-06');
    expect(map.get('/ar/intro/what-is-islam/')).toBe('2026-10-25');
    expect(map.get('/en/')).toBe('2026-12-06');
    expect(map.get('/ar/quran/')).toBe('2026-10-25');
    expect(map.get('/')).toBe('2026-12-06');
  });
});
