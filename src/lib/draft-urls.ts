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

function frontmatterOf(source: string): string {
  if (!source.startsWith('---')) return '';
  const end = source.indexOf('\n---', 3);
  return end === -1 ? '' : source.slice(3, end);
}

/** Whether a markdown file's frontmatter marks it a draft. */
export function isDraftFrontmatter(source: string): boolean {
  return DRAFT_STATUS.test(frontmatterOf(source));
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
