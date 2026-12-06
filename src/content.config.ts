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
 *
 * A union rather than one object with optional fields: `reviewed` is a claim
 * that a named person checked this page on a given day, and a claim nobody
 * signed is worth nothing. Marking a page reviewed without both now fails the
 * build instead of shipping an unattributable byline.
 */
const review = z.discriminatedUnion('status', [
  z.object({ status: z.literal('draft') }),
  z.object({
    status: z.literal('reviewed'),
    reviewer: z.string().min(1),
    /** ISO calendar date, e.g. '2026-09-06'. */
    date: z.iso.date('must be a valid calendar date in YYYY-MM-DD form'),
  }),
]);

/**
 * Introductory articles, one directory per language:
 * `src/content/intro/{lang}/{slug}.md` — which makes the entry id `{lang}/{slug}`.
 */
const intro = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/intro' }),
  schema: z.object({
    title: z.string().min(1),
    /** Optional fuller title for `<title>` and `og:title`, keeping h1 and cards short. */
    seoTitle: z.string().min(1).optional(),
    // Kept under the length Google will render in a result snippet.
    description: z.string().min(1).max(160),
    /** Sort order within a language's index. */
    order: z.number().int(),
    /** At least one citation. Claims about a faith need somewhere to check them. */
    sources: z.array(z.object({ title: z.string().min(1), url: z.url() })).min(1),
    review,
    /** Optional ISO calendar date when the page was revised after initial review. */
    updated: z.iso.date('must be a valid calendar date in YYYY-MM-DD form').optional(),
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
     * `publisher` and `notes` translated for the reader, keyed by language.
     * A page in a language with no entry here falls back to the English text,
     * marked up as English rather than silently passed off as translated.
     */
    publisherByLang: z.partialRecord(z.enum(LANG_CODES), z.string().min(1)).optional(),
    notesByLang: z.partialRecord(z.enum(LANG_CODES), z.string().min(1)).optional(),
    /**
     * Verified deep links, keyed by language. A source only appears on
     * /{lang}/quran/ if it has an entry here, so a source whose per-language
     * URLs were never confirmed simply omits it and stays on the Sources page.
     */
    perLanguage: z.partialRecord(z.enum(LANG_CODES), z.url()).optional(),
  }),
});

/**
 * Every language QuranEnc publishes, scraped into YAML by
 * `scripts/fetch-quranenc-catalogue.ts`. Drives the language index on the
 * Quran page. Entry ids are QuranEnc's own ISO-ish codes, not `LangCode`.
 */
const quranEncCatalogue = defineCollection({
  loader: file('./src/content/quran-sources/quranenc-catalogue.yaml'),
  schema: z.object({
    endonym: z.string().min(1),
    english: z.string().min(1),
    dir: z.enum(['ltr', 'rtl']),
    translations: z
      .array(z.object({ key: z.string().regex(/^[a-z_]+$/), title: z.string().min(1) }))
      .min(1),
  }),
});

export const collections = { intro, quranSources, quranEncCatalogue };
