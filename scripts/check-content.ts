/**
 * Fails the build when a language that has been started is missing a page that
 * exists in English.
 *
 * Reads the filesystem directly rather than going through `astro:content`, so
 * it runs standalone under `tsx` as part of `npm run check`. A language counts
 * as "started" when it has a directory under src/content/intro/.
 */
import { readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import { isLangCode } from '../src/i18n/languages.ts';
import {
  type IntroEntry,
  findMissingTranslations,
  formatMissingTranslations,
} from '../src/lib/missing-translations.ts';

const INTRO_DIR = fileURLToPath(new URL('../src/content/intro/', import.meta.url));

function readIntroTree(): { entries: IntroEntry[]; activeLangs: string[] } {
  const entries: IntroEntry[] = [];
  const activeLangs: string[] = [];

  for (const dir of readdirSync(INTRO_DIR, { withFileTypes: true })) {
    if (!dir.isDirectory()) continue;
    if (!isLangCode(dir.name)) {
      throw new Error(
        `src/content/intro/${dir.name}/ is not a language code in src/i18n/languages.ts.`,
      );
    }
    activeLangs.push(dir.name);
    for (const file of readdirSync(`${INTRO_DIR}${dir.name}`, { withFileTypes: true })) {
      if (!file.isFile() || !file.name.endsWith('.md')) continue;
      entries.push({ lang: dir.name, slug: file.name.slice(0, -'.md'.length) });
    }
  }

  return { entries, activeLangs };
}

const { entries, activeLangs } = readIntroTree();
const missing = findMissingTranslations(entries, activeLangs);

if (missing.length > 0) {
  console.error(formatMissingTranslations(missing));
  process.exit(1);
}

console.log(
  `check-content: ${String(entries.length)} page(s) across ${String(activeLangs.length)} language(s), no gaps.`,
);
