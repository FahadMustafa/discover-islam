/**
 * Which intro URLs belong to a draft, read straight off disk.
 *
 * `astro.config.ts` runs before the content layer exists, so the sitemap filter
 * cannot ask the collection. It reads the frontmatter instead. This is only a
 * safety net — a production build never generates a draft route in the first
 * place — but it keeps drafts out of the sitemap of any build that was made
 * with drafts turned on.
 */
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const INTRO_DIR = join('src', 'content', 'intro');

/**
 * `review.status` is the only `status:` key in the intro schema. YAML lets the
 * value be bare or quoted either way, so all three spellings must match.
 */
const DRAFT_STATUS = /^\s*status:\s*(?:draft|'draft'|"draft")\s*$/m;
const REVIEW_DATE = /^\s*date:\s*['"]?(\d{4}-\d{2}-\d{2})['"]?\s*$/m;
const UPDATED_DATE = /^updated:\s*['"]?(\d{4}-\d{2}-\d{2})['"]?\s*$/m;

function frontmatterOf(source: string): string {
  if (!source.startsWith('---')) return '';
  const end = source.indexOf('\n---', 3);
  return end === -1 ? '' : source.slice(3, end);
}

/** Whether a markdown file's frontmatter marks it a draft. */
export function isDraftFrontmatter(source: string): boolean {
  return DRAFT_STATUS.test(frontmatterOf(source));
}

/** Latest calendar date (`updated`, else `review.date`) from intro frontmatter. */
export function lastModFromFrontmatter(source: string): string | undefined {
  const fm = frontmatterOf(source);
  return UPDATED_DATE.exec(fm)?.[1] ?? REVIEW_DATE.exec(fm)?.[1];
}

/** Paths like `/en/intro/what-is-islam/` for every draft article on disk. */
export function draftIntroPaths(root: string): string[] {
  const dir = join(root, INTRO_DIR);
  if (!existsSync(dir)) return [];

  return readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .flatMap((langDir) =>
      readdirSync(join(dir, langDir.name))
        .filter((file) => file.endsWith('.md'))
        .filter((file) => isDraftFrontmatter(readFileSync(join(dir, langDir.name, file), 'utf8')))
        .map((file) => `/${langDir.name}/intro/${file.slice(0, -'.md'.length)}/`),
    );
}

/**
 * Map of pathname -> `YYYY-MM-DD` for intro articles and derived section pages
 * (`/`, `/{lang}/`, `/{lang}/quran/`, `/{lang}/sources/`). Driven by explicit
 * content dates so `<lastmod>` only moves when content actually changes.
 */
export function siteLastModPaths(root: string): Map<string, string> {
  const dates = new Map<string, string>();
  const dir = join(root, INTRO_DIR);
  if (!existsSync(dir)) return dates;

  const langNewest = new Map<string, string>();
  let siteNewest: string | undefined;

  for (const langDir of readdirSync(dir, { withFileTypes: true })) {
    if (!langDir.isDirectory()) continue;
    for (const file of readdirSync(join(dir, langDir.name))) {
      if (!file.endsWith('.md')) continue;
      const source = readFileSync(join(dir, langDir.name, file), 'utf8');
      if (isDraftFrontmatter(source)) continue;
      const date = lastModFromFrontmatter(source);
      if (date === undefined) continue;
      const slug = file.slice(0, -'.md'.length);
      dates.set(`/${langDir.name}/intro/${slug}/`, date);
      const prevLang = langNewest.get(langDir.name);
      if (prevLang === undefined || date > prevLang) langNewest.set(langDir.name, date);
      if (siteNewest === undefined || date > siteNewest) siteNewest = date;
    }
  }

  for (const [lang, date] of langNewest) {
    dates.set(`/${lang}/`, date);
    dates.set(`/${lang}/quran/`, date);
    dates.set(`/${lang}/sources/`, date);
  }
  if (siteNewest !== undefined) {
    dates.set('/', siteNewest);
  }
  return dates;
}
