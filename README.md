# Discover Islam

**[discover-islam.com](https://discover-islam.com)** is a short, plain introduction to Islam for anyone curious about it, in twelve languages: English, العربية, Español, Français, Português, Deutsch, Русский, 中文, हिन्दी, Bahasa Indonesia, 日本語 and 한국어.

Seven pages answer the questions people ask first:

- [What is Islam?](https://discover-islam.com/en/intro/what-is-islam/) What the word means, what Muslims believe and who the world's Muslims are
- [God in Islam](https://discover-islam.com/en/intro/god-in-islam/) Who Muslims mean by Allah, and why oneness is the whole of the creed
- [The Prophet Muhammad ﷺ](https://discover-islam.com/en/intro/the-prophet-muhammad/) From an orphaned childhood in Mecca to the migration to Medina
- [The Quran](https://discover-islam.com/en/intro/the-quran/) How it was revealed, preserved and arranged
- [Core beliefs](https://discover-islam.com/en/intro/core-beliefs/) and [The five pillars](https://discover-islam.com/en/intro/five-pillars/) The six articles of faith and the five practices of Muslim life
- [Common questions](https://discover-islam.com/en/intro/common-questions/) Straight answers on Jesus, sharia, jihad, women and more

Each language also links straight to trusted translations of the Quran's meanings in that language, from the Encyclopedia of the Noble Quran (QuranEnc), Quran.com and the King Fahd Glorious Quran Printing Complex, plus an index of every other language QuranEnc covers. No ads, no sign-up, no cookies.

[**Start reading at discover-islam.com →**](https://discover-islam.com)

## Contributing

Found a mistake, a broken link or a clumsy translation? [Open an issue](https://github.com/FahadMustafa/discover-islam/issues/new/choose) with the page URL and a source, or send a pull request. Read [CONTRIBUTING](https://github.com/FahadMustafa/.github/blob/main/CONTRIBUTING.md) first; the content rules for this site are in [AGENTS.md](AGENTS.md) under Conventions, and the sources register below lists what may be linked or quoted.

## Licence

- Code: [MIT](LICENSE).
- The written content in `src/content/intro/` and the interface text in `src/i18n/ui/`: [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Credit discover-islam.com with a link.
- Third-party material keeps its own terms: the Quran mark derives from Commons `Quran.svg` (Viiticus, CC BY-SA 4.0), the Amiri subset font is under the SIL Open Font License, and translation names and links belong to the publishers listed in the sources register.

## Sources register

Initial URL checks ran on 2026-09-06. On 2026-09-08, we rechecked the IslamHouse homepages, verified Quran.com German and Hindi translations, and checked the KFGQPC catalogue and five PDF downloads. Working language set: en, ar, es, fr, pt, de, ru, zh, hi, id. Japanese and Korean added 2026-09-12: QuranEnc (`japanese_saeedsato`, `korean_hamid`), Quran.com translations 218 and 219 in the English interface, and KFGQPC PDFs (`japanese-1.pdf` 695 MB, `korean-1.pdf` 29 MB) all returned HTTP 200 with matching titles or sizes; KSU's selector has no Japanese or Korean.

The site itself shows a short reader-facing description of each source, taken from `notes` in `src/content/quran-sources/sources.yaml`. The verification detail below is the record of how each link was checked; it belongs here, not on a public page.

| Source                                                                  | Publisher                                                                                                                | URL                                             | License / reuse terms                                                                                                                                                                                                                                                                                                                                                                                  | Languages covered                                   | Government status                                      | Used for                                   | Verification notes                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------- | ------------------------------------------------------ | ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Encyclopedia of the Noble Quran (QuranEnc)                              | Noor International Center, Riyadh                                                                                        | https://quranenc.com/en/home                    | Explicit terms, published in the "Terms and Policies" panel on the home page. Republishing is allowed on seven conditions: no modification, addition or deletion; clear attribution to QuranEnc.com; state the version number; keep the transcript information in the document; report any issue back to the source; keep up with the latest version; no inappropriate advertising alongside the text. | all ten                                             | Not government. Noor International, a Riyadh nonprofit | Quran translation                          | Every per-language deep link returned HTTP 200 with a matching title. Alternates exist for most languages — `english_hilali_khan`, `spanish_garcia`, `russian_saadi`, `chinese_mokhtasar`, `indonesian_complex` among them — so the links used are a pick, not the full inventory. Translators: Saheeh International (en), At-Tafsir Al-Muyassar (ar), Montada (es, fr), Helmi Nasr (pt), Bubenheim (de), Abu Adel (ru), Ma Jian (zh), Azizul Haq Al-Omari (hi), Indonesian Ministry of Religious Affairs (id).                                                                                                                                                                                                     |
| IslamHouse                                                              | Islamic Propagation Office in Rabwah, a cooperative dawah office in Riyadh supervised by the Ministry of Islamic Affairs | https://islamhouse.com/en                       | No explicit terms found; linking only. The one policy document, https://d1.islamhouse.com/html/policy.htm, is a privacy policy about visitor data and says nothing about reuse. The site's own About Us link 404s.                                                                                                                                                                                     | all ten                                             | Ministry-supervised cooperative office                 | Intro content attribution only             | Rechecked all ten homepages on 2026-09-08 with a browser User-Agent: HTTP 200, but the titles identify generic language/library pages, not Quran editions. Removed their `perLanguage` entries so they no longer appear under Quran translations; the Sources page retains the attribution. This does not imply that the library has no Quran material.                                                                                                                                                                                                                                                                                                                                                             |
| Electronic Mosaf Project (Ayat)                                         | Electronic Technology Centre, King Saud University                                                                       | https://quran.ksu.edu.sa/index.php              | No explicit terms found; linking only. The reader carries a credits line naming King Fahd Complex, Tanzil.net, mosshaf.com and Verse by Verse Quran as content sources, and a disclaimer that no translation is fully accurate, but no reuse page exists. Translations come from Tanzil.net, so Tanzil's terms govern the text.                                                                        | en, ar, es, fr, pt, de, ru, zh, id. No Hindi.       | Saudi government university                            | Quran translation and recitation audio     | Deep links verified against selector markup only: the translation choice lives in the URL fragment, which browsers never send to the server, so every link resolves server-side to the same HTTP 200 document. What was checked is that `index.php` returns 200 and that each `trans` key appears in that document's rendered translation selector. Hindi is genuinely absent rather than unconfirmed — no Hindi entry in the selector, and the interface language switcher omits it too. Translators behind the keys, from the selector labels: Sahih International (en), At-Tafsir Al-Muyassar (ar), Hamidullah (fr), Abdel Ghani Navio (es), Bubenheim and Elyas (de), El Hayek (pt), Kuliev (ru), Ma Jian (zh). |
| Quran.com                                                               | Quran Foundation                                                                                                         | https://quran.com/                              | https://quran.com/terms-and-conditions, an end-user software licence and terms of service. It governs use of the service and grants no redistribution right, so: linking only.                                                                                                                                                                                                                         | all ten; German and Hindi use the English interface | Not government. US nonprofit                           | Quran translation                          | Interface locales and translation availability differ. On 2026-09-08, https://quran.com/1?translations=27 and https://quran.com/1?translations=122 redirected to `/al-fatihah` with the query intact and returned HTTP 200. Both pages contained all seven verses in the requested language. Embedded translation metadata identified resource 27 as German, "Frank Bubenheim and Nadeem", and resource 122 as Hindi, "Maulana Azizul Haque al-Umari". The other eight locale links retain their earlier checks.                                                                                                                                                                                                    |
| King Fahd Glorious Quran Printing Complex, translations of the meanings | KFGQPC, Madinah (Saudi Ministry of Islamic Affairs)                                                                      | https://qurancomplex.gov.sa/quran-translations/ | No explicit terms found; linking only. https://qurancomplex.gov.sa/privacypolicy/ is a privacy policy and is silent on republishing.                                                                                                                                                                                                                                                                   | Verified PDF links: es, de, zh, hi, id              | Saudi government (Ministry of Islamic Affairs)         | Quran PDF downloads and source attribution | The catalogue returned HTTP 200 on 2026-09-08 with the Quran-translations title. Language-labelled DFLIP entries embed PDF URLs in `window.option_df_*` script data, despite having no ordinary anchor links. Each file below passed HEAD and range checks. Only these five verified PDFs have `perLanguage` entries; each corresponding note warns in the reader's language that the link opens a large PDF download and gives its approximate size. Other languages still link to the catalogue from Sources.                                                                                                                                                                                                     |

KFGQPC PDF checks on 2026-09-08: every URL below returned HTTP 200 to HEAD and HTTP 206 to `Range: bytes=0-1023`, with `Content-Type: application/pdf`, a `%PDF-1.6` signature, and matching totals in `Content-Length` and `Content-Range`. Sizes in reader-facing notes use rounded decimal MB. These checks verify file type and size, not the accuracy of the translation.

| Language | PDF URL                                                                               |       Bytes | Approximate download |
| -------- | ------------------------------------------------------------------------------------- | ----------: | -------------------: |
| es       | https://qurancomplex.gov.sa/wp-content/uploads/isdarat/translations/spanish_nqt.pdf   |  58,630,278 |                59 MB |
| de       | https://qurancomplex.gov.sa/wp-content/uploads/isdarat/translations/german.pdf        | 444,453,501 |               444 MB |
| zh       | https://qurancomplex.gov.sa/wp-content/uploads/isdarat/translations/chinese-nqt-1.pdf |  14,676,312 |                15 MB |
| hi       | https://qurancomplex.gov.sa/wp-content/uploads/isdarat/translations/hindi-1.pdf       | 230,163,247 |               230 MB |
| id       | https://qurancomplex.gov.sa/wp-content/uploads/isdarat/translations/indonesian-1.pdf  | 584,354,142 |               584 MB |

The Ministry of Islamic Affairs site itself, https://www.moia.gov.sa/Pages/default.aspx, returned HTTP 200 but served an empty title and no English or other-language section that could be found in the markup. It carries no Quran translations or intro material we can link per language, so it is out of the register.

### QuranEnc language index

`src/content/quran-sources/quranenc-catalogue.yaml` lists every language QuranEnc publishes (83 languages, 161 translations on 2026-09-12) and feeds the "Other languages" index at the foot of each `/{lang}/quran/` page. It is generated, not hand-edited: run `npx tsx scripts/fetch-quranenc-catalogue.ts` to refresh it from the QuranEnc home page and commit the result. Language names in the reader's language come from ICU at build time; a few codes ICU lacks are named in `src/lib/quranenc.ts`. Each catalogue language the site does not cover also gets its own English page at `/en/quran/{code}/` (built by `src/pages/[lang]/quran/[code].astro`). Since 2026-11 these 71 template pages are `noindex` and left out of the sitemap: they lost every impression when Google's September 2026 spam update finished, and the intro pages dropped with them. If the intro pages recover, merge them into one richer page before indexing them again.

### Search and crawlers

Every page emits canonical, hreflang for the languages it is published in, Open Graph with `og:locale:alternate`, and JSON-LD (`Organization` on homes, `Article` + `BreadcrumbList` on intro pages, `CollectionPage` with an `ItemList` + `BreadcrumbList` on Quran pages). Quran page titles and descriptions name the language (`quranTitle`, `quranDescription` in `src/i18n/ui/`). `public/robots.txt` points at `/sitemap-index.xml`; `/llms.txt` is built from the registry and content collections by `src/pages/llms.txt.ts` for language models and answer engines. After a deploy, submit `https://discover-islam.com/sitemap-index.xml` in Google Search Console.

## Artwork

The Quran mark (`src/components/QuranMark.astro`) is derived from [Quran.svg](https://commons.wikimedia.org/wiki/File:Quran.svg) by Viiticus, CC BY-SA 4.0, recoloured to a single fill and simplified. The eight-point rosette and the hero's girih pattern are generated in code. Amiri, Literata and Tiro Devanagari Hindi are under the SIL Open Font License.

## Launch languages

Intro column is IslamHouse throughout, since it is the only source in the set with a confirmed landing page in all twelve languages. Quran column lists the verified deep link.

| Lang | Intro source               | Quran translation source                                                                                                |
| ---- | -------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| en   | https://islamhouse.com/en/ | https://quranenc.com/en/browse/english_saheeh (Saheeh International); also https://quran.com/en                         |
| ar   | https://islamhouse.com/ar/ | https://quranenc.com/en/browse/arabic_moyassar (At-Tafsir Al-Muyassar); also https://quran.com/ar                       |
| es   | https://islamhouse.com/es/ | https://quranenc.com/en/browse/spanish_montada_eu; also https://quran.com/es                                            |
| fr   | https://islamhouse.com/fr/ | https://quranenc.com/en/browse/french_montada; also https://quran.com/fr                                                |
| pt   | https://islamhouse.com/pt/ | https://quranenc.com/en/browse/portuguese_nasr (Helmi Nasr); also https://quran.com/pt                                  |
| de   | https://islamhouse.com/de/ | https://quranenc.com/en/browse/german_bubenheim (Bubenheim); also https://quran.com/1?translations=27                   |
| ru   | https://islamhouse.com/ru/ | https://quranenc.com/en/browse/russian_aboadel (Abu Adel); also https://quran.com/ru                                    |
| zh   | https://islamhouse.com/zh/ | https://quranenc.com/en/browse/chinese_makin (Ma Jian); also https://quran.com/zh                                       |
| hi   | https://islamhouse.com/hi/ | https://quranenc.com/en/browse/hindi_omari (Azizul Haq Al-Omari); also https://quran.com/1?translations=122             |
| id   | https://islamhouse.com/id/ | https://quranenc.com/en/browse/indonesian_affairs (Indonesian Ministry of Religious Affairs); also https://quran.com/id |
| ja   | https://islamhouse.com/ja/ | https://quranenc.com/en/browse/japanese_saeedsato (Saeed Sato); also https://quran.com/1?translations=218               |
| ko   | https://islamhouse.com/ko/ | https://quranenc.com/en/browse/korean_hamid (Hamid Choi); also https://quran.com/1?translations=219                     |

All twelve languages have QuranEnc and Quran.com reading links. Japanese and Korean Quran.com links open the translation in the English interface, like German and Hindi. Hindi now has two browser readers plus the KFGQPC PDF above as a download option; KSU still has no Hindi translation.

## Development

Requires Node 22.12 or newer (Astro 7). npm is the package manager.

```bash
npm install
npm run dev      # local server, shows draft pages with a badge
npm run build    # static build into dist/, drafts excluded
npm run preview  # serve the built site
npm run check    # astro check + eslint + prettier + content completeness
npm run format   # prettier --write
npm test         # vitest
```

Adding a language means editing `src/i18n/languages.ts` and adding the matching
`src/i18n/ui/<code>.ts`; everything else — routes, the chooser, Astro's i18n
config, fonts — derives from that registry.

Styling lives in `src/styles/tokens.css` (palette, type scale, rhythm) and
`src/styles/base.css` (everything else). Per-language font families and metrics
come from `src/layouts/Base.astro` as a `style` attribute on `<html>`, not a
`:root` rule — tokens.css declares the same properties as fallbacks, and an
element-level declaration is the only way to win regardless of where Astro puts
the bundled stylesheet link.

## Deployment

Cloudflare Pages project `discover-islam`, from the public GitHub repo
`FahadMustafa/discover-islam`. Live at [discover-islam.com](https://discover-islam.com)
(and `www`), with [discover-islam-c7z.pages.dev](https://discover-islam-c7z.pages.dev)
as the Pages origin.

`.github/workflows/ci.yml` is the deploy path. On every pull request and push
its `ci / verify` job runs the shared
[node-ci workflow](https://github.com/FahadMustafa/.github/blob/main/.github/workflows/node-ci.yml)
(`npm ci`, `npm run check`, `npm test`, `npm run build`) without secrets, so
pull requests from forks are safe. On a push to `main` the `deploy` job then
rebuilds with the beacon token and uploads `dist` with `wrangler pages deploy`.
The Pages project is not git-connected, so this workflow is the only thing that
ships — a green build that never reaches Cloudflare means the deploy step, not
Astro.

Three repository secrets feed it:

| Secret                   | Value                                                       |
| ------------------------ | ----------------------------------------------------------- |
| `CLOUDFLARE_ACCOUNT_ID`  | `dfca004c03bb747007e31787d76bea11`                          |
| `CLOUDFLARE_API_TOKEN`   | A **Cloudflare Pages: Edit** token, minted in the dashboard |
| `PUBLIC_CF_BEACON_TOKEN` | The Web Analytics site token (public; ships in the HTML)    |

The workflow also has a manual trigger in the Actions tab. `public/_headers`
gives hashed assets and fonts a year-long immutable cache at the edge.

CI installs Node from `.nvmrc`, so there is no second version to keep in step.

### Analytics

Cloudflare Web Analytics runs from a beacon rendered by `src/components/Analytics.astro`
when `PUBLIC_CF_BEACON_TOKEN` is set at build time. The build runs in GitHub
Actions, so the token lives as a repository secret; setting it on the Pages
project does nothing. A production build without it ships no beacon and warns;
a value that is not 32 hex characters fails the build, since a wrong token
collects nothing while looking healthy. See `src/lib/analytics.ts`.

### Custom domain

`discover-islam.com` and `www.discover-islam.com` are attached to the Pages
project as proxied CNAMEs to `discover-islam-c7z.pages.dev`; the zone is on
Cloudflare in the same account.

## Publishing a page

Every intro page carries a `review` block in its frontmatter. It has two legal
shapes and nothing in between:

```yaml
review:
  status: draft
```

```yaml
review:
  status: reviewed
  reviewer: Fahad Mustafa
  date: 2026-09-07
```

`reviewed` requires both a reviewer and a `YYYY-MM-DD` date; marking a page
reviewed without them fails the build rather than shipping a byline nobody
signed. Publishing is that flip and nothing else.

`astro dev` shows drafts with a badge. `astro build` drops them from the routes,
the sitemap and the hreflang sets, so a draft translation is never advertised as
existing. All seventy intro pages in the first ten languages were published on 2026-09-07; the fourteen Japanese and Korean pages added on 2026-09-12 are drafts awaiting review; set a page back
to `draft` to pull it from production while it is reworked.
