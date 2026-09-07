# discover-islam.com

## Sources register

Every URL in this table was fetched over HTTP on 2026-09-06. Nothing here is written from memory, and anything that failed verification is marked rather than quietly dropped. Working language set: en, ar, es, fr, pt, de, ru, zh, hi, id.

The site itself shows a short reader-facing description of each source, taken from `notes` in `src/content/quran-sources/sources.yaml`. The verification detail below is the record of how each link was checked; it belongs here, not on a public page.

| Source                                                                  | Publisher                                                                                                                | URL                                             | License / reuse terms                                                                                                                                                                                                                                                                                                                                                                                  | Languages covered                                    | Government status                                      | Used for                                         | Verification notes                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------- | ------------------------------------------------------ | ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Encyclopedia of the Noble Quran (QuranEnc)                              | Noor International Center, Riyadh                                                                                        | https://quranenc.com/en/home                    | Explicit terms, published in the "Terms and Policies" panel on the home page. Republishing is allowed on seven conditions: no modification, addition or deletion; clear attribution to QuranEnc.com; state the version number; keep the transcript information in the document; report any issue back to the source; keep up with the latest version; no inappropriate advertising alongside the text. | all ten                                              | Not government. Noor International, a Riyadh nonprofit | Quran translation                                | Every per-language deep link returned HTTP 200 with a matching title. Alternates exist for most languages — `english_hilali_khan`, `spanish_garcia`, `russian_saadi`, `chinese_mokhtasar`, `indonesian_complex` among them — so the links used are a pick, not the full inventory. Translators: Saheeh International (en), At-Tafsir Al-Muyassar (ar), Montada (es, fr), Helmi Nasr (pt), Bubenheim (de), Abu Adel (ru), Ma Jian (zh), Azizul Haq Al-Omari (hi), Indonesian Ministry of Religious Affairs (id).                                                                                                                                                                                                     |
| IslamHouse                                                              | Islamic Propagation Office in Rabwah, a cooperative dawah office in Riyadh supervised by the Ministry of Islamic Affairs | https://islamhouse.com/en                       | No explicit terms found; linking only. The one policy document, https://d1.islamhouse.com/html/policy.htm, is a privacy policy about visitor data and says nothing about reuse. The site's own About Us link 404s.                                                                                                                                                                                     | all ten                                              | Ministry-supervised cooperative office                 | Intro content, plus Quran material as a fallback | All ten per-language landing pages returned HTTP 200 with no redirect away from the requested locale. Its Quran material is filed per item rather than at one stable per-language URL, which is why QuranEnc rather than IslamHouse is the Quran link target.                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| Electronic Mosaf Project (Ayat)                                         | Electronic Technology Centre, King Saud University                                                                       | https://quran.ksu.edu.sa/index.php              | No explicit terms found; linking only. The reader carries a credits line naming King Fahd Complex, Tanzil.net, mosshaf.com and Verse by Verse Quran as content sources, and a disclaimer that no translation is fully accurate, but no reuse page exists. Translations come from Tanzil.net, so Tanzil's terms govern the text.                                                                        | en, ar, es, fr, pt, de, ru, zh, id. No Hindi.        | Saudi government university                            | Quran translation and recitation audio           | Deep links verified against selector markup only: the translation choice lives in the URL fragment, which browsers never send to the server, so every link resolves server-side to the same HTTP 200 document. What was checked is that `index.php` returns 200 and that each `trans` key appears in that document's rendered translation selector. Hindi is genuinely absent rather than unconfirmed — no Hindi entry in the selector, and the interface language switcher omits it too. Translators behind the keys, from the selector labels: Sahih International (en), At-Tafsir Al-Muyassar (ar), Hamidullah (fr), Abdel Ghani Navio (es), Bubenheim and Elyas (de), El Hayek (pt), Kuliev (ru), Ma Jian (zh). |
| Quran.com                                                               | Quran Foundation                                                                                                         | https://quran.com/                              | https://quran.com/terms-and-conditions, an end-user software licence and terms of service. It governs use of the service and grants no redistribution right, so: linking only.                                                                                                                                                                                                                         | en, ar, es, fr, pt, ru, zh, id. No German, no Hindi. | Not government. US nonprofit                           | Quran translation                                | Each locale path was fetched individually. German and Hindi are absent: https://quran.com/de and https://quran.com/hi both return HTTP 404, and the site's own schema.org `inLanguage` list omits both.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| King Fahd Glorious Quran Printing Complex, translations of the meanings | KFGQPC, Madinah (Saudi Ministry of Islamic Affairs)                                                                      | https://qurancomplex.gov.sa/quran-translations/ | No explicit terms found; linking only. https://qurancomplex.gov.sa/privacypolicy/ is a privacy policy and is silent on republishing.                                                                                                                                                                                                                                                                   | Catalogue names all ten, but see the caveat below    | Saudi government (Ministry of Islamic Affairs)         | Quran translation, index page only               | The most authoritative publisher on the list and the weakest to link into. The translations index returned HTTP 200 and its rendered catalogue does list our languages by Arabic name, Hindi and Chinese included, but the catalogue entries carry no `href` in the served HTML: every language label was checked and none has an anchor, so the list is assembled in the browser. The WordPress REST category `quran-translation` (id 13) holds a single post, so it is not a per-language index either. No per-language link could be verified, so the source carries no `perLanguage` entries and appears on the site's Sources page only, until a URL pattern is confirmed by hand in a browser.                |

The Ministry of Islamic Affairs site itself, https://www.moia.gov.sa/Pages/default.aspx, returned HTTP 200 but served an empty title and no English or other-language section that could be found in the markup. It carries no Quran translations or intro material we can link per language, so it is out of the register.

## Artwork

The Quran mark (`src/components/QuranMark.astro`) is derived from [Quran.svg](https://commons.wikimedia.org/wiki/File:Quran.svg) by Viiticus, CC BY-SA 4.0, recoloured to a single fill and simplified. The eight-point rosette and the hero's girih pattern are generated in code. Amiri, Literata and Tiro Devanagari Hindi are under the SIL Open Font License.

## Launch languages

Intro column is IslamHouse throughout, since it is the only source in the set with a confirmed landing page in all ten languages. Quran column lists the verified deep link.

| Lang | Intro source               | Quran translation source                                                                                                                               |
| ---- | -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| en   | https://islamhouse.com/en/ | https://quranenc.com/en/browse/english_saheeh (Saheeh International); also https://quran.com/en                                                        |
| ar   | https://islamhouse.com/ar/ | https://quranenc.com/en/browse/arabic_moyassar (At-Tafsir Al-Muyassar); also https://quran.com/ar                                                      |
| es   | https://islamhouse.com/es/ | https://quranenc.com/en/browse/spanish_montada_eu; also https://quran.com/es                                                                           |
| fr   | https://islamhouse.com/fr/ | https://quranenc.com/en/browse/french_montada; also https://quran.com/fr                                                                               |
| pt   | https://islamhouse.com/pt/ | https://quranenc.com/en/browse/portuguese_nasr (Helmi Nasr); also https://quran.com/pt                                                                 |
| de   | https://islamhouse.com/de/ | https://quranenc.com/en/browse/german_bubenheim (Bubenheim). Quran.com has no German locale; /de is a 404.                                             |
| ru   | https://islamhouse.com/ru/ | https://quranenc.com/en/browse/russian_aboadel (Abu Adel); also https://quran.com/ru                                                                   |
| zh   | https://islamhouse.com/zh/ | https://quranenc.com/en/browse/chinese_makin (Ma Jian); also https://quran.com/zh                                                                      |
| hi   | https://islamhouse.com/hi/ | https://quranenc.com/en/browse/hindi_omari (Azizul Haq Al-Omari). Sole verified option: Quran.com 404s on /hi and KSU has no Hindi translation at all. |
| id   | https://islamhouse.com/id/ | https://quranenc.com/en/browse/indonesian_affairs (Indonesian Ministry of Religious Affairs); also https://quran.com/id                                |

No language in the working set is left without a source in either column. Hindi is the fragile one, resting on a single verified Quran link with no fallback, so if QuranEnc's Hindi page ever moves, that language breaks first. German is the runner-up with two options instead of three.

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

Cloudflare Pages project `discover-islam`, from the private GitHub repo
`FahadMustafa/discover-islam`. Live at [discover-islam.com](https://discover-islam.com)
(and `www`), with [discover-islam-c7z.pages.dev](https://discover-islam-c7z.pages.dev)
as the Pages origin.

`.github/workflows/deploy.yml` is the deploy path: every push to `main` runs
`npm ci`, `npm run check`, `npm test`, `npm run build`, then uploads `dist` with
`wrangler pages deploy`. The Pages project is not git-connected, so this
workflow is the only thing that ships — a green build that never reaches
Cloudflare means the deploy step, not Astro.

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
existing. All seventy intro pages were published on 2026-09-07; set a page back
to `draft` to pull it from production while it is reworked.
