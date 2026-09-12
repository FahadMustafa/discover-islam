import type { APIRoute } from 'astro';

import { LANG_CODES } from '../i18n/languages.ts';
import { getQuranEncCatalogue, getRoutableIntroPages, parseIntroId } from '../lib/content.ts';
import { buildLlmsTxt } from '../lib/llms.ts';

export const GET: APIRoute = async () => {
  const covered = new Set<string>(LANG_CODES);
  const [pages, catalogue] = await Promise.all([getRoutableIntroPages(), getQuranEncCatalogue()]);
  const body = buildLlmsTxt({
    intro: pages.map((page) => ({
      ...parseIntroId(page.id),
      title: page.data.title,
      description: page.data.description,
    })),
    quranLanguages: catalogue
      .filter((entry) => !covered.has(entry.id))
      .map((entry) => ({ code: entry.id, english: entry.data.english })),
  });
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
