import { file, glob } from 'astro/loaders';
import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';

import { type LangCode, isLangCode } from './i18n/languages.ts';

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
  date: z.coerce.date().optional(),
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
    languages: z.array(langCode).min(1),
    license: z.string().min(1),
    notes: z.string().optional(),
  }),
});

export const collections = { intro, quranSources };
