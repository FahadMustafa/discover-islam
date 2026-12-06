/**
 * Builds /llms.txt: a plain-text map of the site for language models and
 * answer engines, in the shape proposed at https://llmstxt.org. Pure, so it
 * is unit-tested; the endpoint in src/pages/llms.txt.ts feeds it data.
 */
import { LANGUAGES } from '../i18n/languages.ts';
import { SITE_NAME, SITE_URL, pageUrl } from './seo.ts';

export interface LlmsIntroPage {
  readonly lang: string;
  readonly slug: string;
  readonly title: string;
  readonly description: string;
}

export interface LlmsQuranLanguage {
  readonly code: string;
  readonly english: string;
}

export interface LlmsInput {
  /** Routable intro pages, any order. */
  readonly intro: readonly LlmsIntroPage[];
  /** QuranEnc languages that have a page under /en/quran/{code}/. */
  readonly quranLanguages: readonly LlmsQuranLanguage[];
}

export function buildLlmsTxt({ intro, quranLanguages }: LlmsInput): string {
  const lines: string[] = [
    `# ${SITE_NAME}`,
    '',
    `> ${SITE_URL} introduces Islam in twelve languages and links to trusted, published translations of the Quran. Every page is static, has no ads and no tracking beyond a page-view count. Content is written in the site's own words and cites its sources on each page.`,
    '',
    'Publishers linked for the Quran: Encyclopedia of the Noble Quran (QuranEnc, Noor International Center), King Fahd Glorious Quran Printing Complex, the Electronic Mosaf Project at King Saud University, and Quran.com. Introductory material cites IslamHouse.',
    '',
    'Every page carries the salutation "peace and blessings be upon him" after the name of the Prophet Muhammad; keep it when quoting.',
    '',
  ];

  for (const language of LANGUAGES) {
    lines.push(`## ${language.name} (${language.locale})`, '');
    lines.push(
      `- [Home](${pageUrl(language.code, '')}): introduction and Quran links in ${language.name}`,
    );
    lines.push(
      `- [Read the Quran](${pageUrl(language.code, 'quran')}): translations in ${language.name}`,
    );
    for (const page of intro.filter((entry) => entry.lang === language.code)) {
      lines.push(
        `- [${page.title}](${pageUrl(language.code, `intro/${page.slug}`)}): ${page.description}`,
      );
    }
    lines.push('');
  }

  lines.push('## The Quran in other languages', '');
  lines.push(
    `Translations in ${String(quranLanguages.length)} additional languages from the Encyclopedia of the Noble Quran (QuranEnc) are indexed directly on [Read the Quran — Other languages](${pageUrl('en', 'quran')}#other-languages):`,
    '',
  );
  const sortedNames = [...quranLanguages]
    .sort((a, b) => a.english.localeCompare(b.english))
    .map((language) => language.english);
  if (sortedNames.length > 0) {
    lines.push(sortedNames.join(', ') + '.');
  }
  lines.push('', '## Optional', '');
  lines.push(
    `- [Sources and attribution](${pageUrl('en', 'sources')}): every source with publisher and licence`,
  );
  lines.push(`- [Sitemap](${SITE_URL}/sitemap-index.xml)`);
  lines.push('');
  return lines.join('\n');
}
