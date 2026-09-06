import { file, glob } from 'astro/loaders';
import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';

import { LANG_CODES, type LangCode, isLangCode } from './i18n/languages.ts';

/** A language code validated against the registry, typed as `LangCode`. */
const langCode = z.custom<LangCode>(isLangCode, {
  message: 'must be one of the language codes in src/i18n/languages.ts',
});

/**
 * Editorial review state. Draft pages are visible in `astro dev` with a badge
 * and dropped from the production build, so nothing unreviewed ships.
 */
const review = z.object({
  status: z.enum(['draft', 'reviewed']),
  reviewer: z.string().optional(),
  /** Free-form date string, e.g. '2026-09-06'. Not parsed; only displayed. */
  date: z.string().optional(),
});

/**
 * Introductory articles, one directory per language:
 * `src/content/intro/{lang}/{slug}.md` — which makes the entry id `{lang}/{slug}`.
 */
const intro = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/intro' }),
  schema: z.object({
    title: z.string().min(1),
    // Kept under the length Google will render in a result snippet.
    description: z.string().min(1).max(160),
    /** Sort order within a language's index. */
    order: z.number().int(),
    /** At least one citation. Claims about a faith need somewhere to check them. */
    sources: z.array(z.object({ title: z.string().min(1), url: z.url() })).min(1),
    review,
  }),
});

/** Quran translations and recitations we link out to, from a single YAML list. */
const quranSources = defineCollection({
  loader: file('./src/content/quran-sources/sources.yaml'),
  schema: z.object({
    name: z.string().min(1),
    url: z.url(),
    publisher: z.string().min(1),
    /**
     * Declared coverage: the languages this source offers something in. Drives
     * the attribution list on the Sources page, not the per-language Quran page.
     */
    languages: z.array(langCode).min(1),
    license: z.string().min(1),
    /** Short prose only. Per-language URLs belong in `perLanguage`. */
    notes: z.string().min(1),
    /**
     * Verified deep links, keyed by language. A source only appears on
     * /{lang}/quran/ if it has an entry here, so a source whose per-language
     * URLs were never confirmed simply omits it and stays on the Sources page.
     */
    perLanguage: z.partialRecord(z.enum(LANG_CODES), z.url()).optional(),
  }),
});

export const collections = { intro, quranSources };
