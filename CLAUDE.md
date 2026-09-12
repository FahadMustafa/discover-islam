# Project Instructions for AI Agents

This file provides instructions and context for AI coding agents working on this project.

<!-- BEGIN BEADS INTEGRATION v:1 profile:minimal hash:ca08a54f -->
## Beads Issue Tracker

This project uses **bd (beads)** for issue tracking. Run `bd prime` to see full workflow context and commands.

### Quick Reference

```bash
bd ready              # Find available work
bd show <id>          # View issue details
bd update <id> --claim  # Claim work
bd close <id>         # Complete work
```

### Rules

- Use `bd` for ALL task tracking — do NOT use TodoWrite, TaskCreate, or markdown TODO lists
- Run `bd prime` for detailed command reference and session close protocol
- Use `bd remember` for persistent knowledge — do NOT use MEMORY.md files

## Session Completion

**When ending a work session**, you MUST complete ALL steps below. Work is NOT complete until `git push` succeeds.

**MANDATORY WORKFLOW:**

1. **File issues for remaining work** - Create issues for anything that needs follow-up
2. **Run quality gates** (if code changed) - Tests, linters, builds
3. **Update issue status** - Close finished work, update in-progress items
4. **PUSH TO REMOTE** - This is MANDATORY:
   ```bash
   git pull --rebase
   bd dolt push
   git push
   git status  # MUST show "up to date with origin"
   ```
5. **Clean up** - Clear stashes, prune remote branches
6. **Verify** - All changes committed AND pushed
7. **Hand off** - Provide context for next session

**CRITICAL RULES:**
- Work is NOT complete until `git push` succeeds
- NEVER stop before pushing - that leaves work stranded locally
- NEVER say "ready to push when you are" - YOU must push
- If push fails, resolve and retry until it succeeds
<!-- END BEADS INTEGRATION -->


## What this is

discover-islam.com: a static Astro site introducing Islam in twelve languages and
linking to trusted Quran translations. Live at https://discover-islam.com,
deployed from the private repo `FahadMustafa/discover-islam` to Cloudflare Pages
by `.github/workflows/deploy.yml` on every push to `main`. README.md is the only
documentation and holds the sources register, deployment and publishing flow.

## Build & Test

Node 22.12+ (`.nvmrc`), npm. In this shell: `source ~/.nvm/nvm.sh && nvm use 22`.

```bash
npm run check   # astro check + eslint + prettier + content completeness gate
npm test        # vitest, pure logic only
npm run build   # static build to dist/; drafts excluded
npm run dev     # drafts visible with a badge
```

All three must be green before a push; the workflow runs the same gate. Verify
visual changes with a real render (puppeteer-core against the cached Chrome at
`~/.cache/puppeteer/chrome/*/chrome-linux64/chrome`), not by reading CSS.

## Architecture

- `src/i18n/languages.ts` is the single source of truth: code, endonym, dir,
  locale, font stack, og:locale. Routes, sitemap, fonts, hreflang all derive
  from it. Adding a language = one entry + `src/i18n/ui/<code>.ts` + content.
- Content: `src/content/intro/{lang}/{slug}.md`, seven fixed slugs per language,
  zod-validated (`src/content.config.ts`). `scripts/check-content.ts` fails the
  gate if any language lacks a slug that `en` has. `review` is a discriminated
  union; `reviewed` needs `reviewer` and `date` or the build fails.
- Quran sources: `src/content/quran-sources/sources.yaml`, with `perLanguage`
  deep links and `publisherByLang`/`notesByLang` translations.
- SEO in `src/components/Seo.astro` + `src/lib/seo.ts`; sitemap root patched by
  `src/lib/sitemap-root.ts`. Home cluster x-default is `/`, all others `en`.
- Styling: `src/styles/tokens.css` (palette, scale) and `base.css` (everything,
  no scoped styles). Per-language font metrics are injected on `<html style>`
  by `Base.astro`; never move them to a `:root` rule. Logical CSS properties
  only, so RTL needs no overrides.
- Fonts: Literata (Latin/Cyrillic), Amiri (Arabic), Tiro Devanagari Hindi,
  system CJK with separate zh/ja/ko stacks (Han glyph forms differ by region).
  `public/fonts/amiri-salawat.<hash>.woff` (content-hashed, rename on change)
  holds only U+FDFA and sits
  first in every stack so ﷺ renders everywhere.
- Client JS: only the inline theme-toggle bootstrap in `Base.astro` and
  `src/pages/index.astro`. Keep it that way.

## Conventions

- Design direction is fixed in `.superpowers/discover-islam-plan.md` (git-
  ignored, local): manuscript layout, lapis + gold, one rosette ornament,
  girih hero art. Do not reintroduce cards-with-shadows, eyebrow labels or a
  display/body font pair.
- Every mention of the Prophet Muhammad by name carries the salutation: the
  language's phrase on first mention, ﷺ after; Arabic always ﷺ. Exceptions:
  the shahada wording, publishers' source titles, other people named Muhammad.
- Content voice: plain, warm, factual, no polemics, no ranking other faiths.
  Own-words summaries with exact source URLs in frontmatter; never cite from
  memory, verify every URL by fetching (IslamHouse needs a browser User-Agent
  and returns 200 with its home page for bad paths, so check the title too).
- Commits: Conventional Commits, author Fahad, no trailers, no emojis. Stage
  files explicitly; the beads hook stages `.beads/issues.jsonl` on its own.
- Artwork attribution: the Quran mark derives from Commons `Quran.svg`
  (Viiticus, CC BY-SA 4.0); keep the credit on the Sources page and README.

## Deploy notes

- Secrets on the repo: `CLOUDFLARE_ACCOUNT_ID`, `CLOUDFLARE_API_TOKEN`,
  `PUBLIC_CF_BEACON_TOKEN`. The beacon token must be a repo secret because the
  build runs in Actions; Pages env vars never reach it.
- `public/_headers` sets immutable caching on `/_astro/*` and `/fonts/*`.
- Lighthouse on the live domain scores lower on performance than locally
  (simulated slow network); CLS should stay 0. Local scores are 100.
