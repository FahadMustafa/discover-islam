/**
 * Fails the build when any shipped language is missing a page that exists in
 * English.
 *
 * Reads the filesystem directly rather than going through `astro:content`, so
 * it runs standalone under `tsx` as part of `npm run check`. Every language in
 * the registry is required — starting a language is not opt-in.
 */
import { readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import { LANG_CODES, isLangCode } from '../src/i18n/languages.ts';
import {
  type IntroEntry,
  findMissingTranslations,
  formatMissingTranslations,
  getSourceSlugs,
} from '../src/lib/missing-translations.ts';

const INTRO_DIR = fileURLToPath(new URL('../src/content/intro/', import.meta.url));

function fail(message: string): never {
  console.error(message);
  process.exit(1);
}

function readIntroTree(): IntroEntry[] {
  const entries: IntroEntry[] = [];

  for (const dir of readdirSync(INTRO_DIR, { withFileTypes: true })) {
    if (!dir.isDirectory()) {
      fail(
        `src/content/intro/${dir.name} is not a directory. Intro pages live at ` +
          'src/content/intro/{lang}/{slug}.md, never at the top level.',
      );
    }
    if (!isLangCode(dir.name)) {
      fail(
        `src/content/intro/${dir.name}/ is not a language code in src/i18n/languages.ts. ` +
          `Known codes: ${LANG_CODES.join(', ')}.`,
      );
    }
    for (const file of readdirSync(`${INTRO_DIR}${dir.name}`, { withFileTypes: true })) {
      if (file.isDirectory()) {
        // The check compares flat {lang}/{slug} pairs; a nested directory would
        // silently escape it, so reject the shape rather than half-support it.
        fail(
          `src/content/intro/${dir.name}/${file.name}/ is a nested directory. ` +
            'Intro pages must be flat: src/content/intro/{lang}/{slug}.md.',
        );
      }
      if (!file.name.endsWith('.md')) {
        fail(
          `src/content/intro/${dir.name}/${file.name} is not a .md file. ` +
            'Only Markdown pages belong under src/content/intro/.',
        );
      }
      entries.push({ lang: dir.name, slug: file.name.slice(0, -'.md'.length) });
    }
  }

  return entries;
}

const entries = readIntroTree();

if (getSourceSlugs(entries).length === 0) {
  fail(
    'No English pages found under src/content/intro/en/. English is the source ' +
      'every translation is measured against, so an empty en/ makes this check ' +
      'meaningless — it would pass no matter what the other languages contain.',
  );
}

const missing = findMissingTranslations(entries, LANG_CODES);
if (missing.length > 0) fail(formatMissingTranslations(missing));

console.log(
  `check-content: ${String(entries.length)} page(s) across ${String(LANG_CODES.length)} language(s), no gaps.`,
);
