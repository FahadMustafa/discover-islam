# discover-islam.com

## Sources register

Every URL in this table was fetched over HTTP on 2026-09-06. Nothing here is written from memory, and anything that failed verification is marked rather than quietly dropped. Working language set: en, ar, es, fr, pt, de, ru, zh, hi, id.

| Source                                                                  | Publisher                                                                                                                | URL                                             | License / reuse terms                                                                                                                                                                                                                                                                                                                                                                                  | Languages covered                                    | Government status                                      | Used for                                         |
| ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------- | ------------------------------------------------------ | ------------------------------------------------ |
| Encyclopedia of the Noble Quran (QuranEnc)                              | Noor International Center, Riyadh                                                                                        | https://quranenc.com/en/home                    | Explicit terms, published in the "Terms and Policies" panel on the home page. Republishing is allowed on seven conditions: no modification, addition or deletion; clear attribution to QuranEnc.com; state the version number; keep the transcript information in the document; report any issue back to the source; keep up with the latest version; no inappropriate advertising alongside the text. | all ten                                              | Not government. Noor International, a Riyadh nonprofit | Quran translation                                |
| IslamHouse                                                              | Islamic Propagation Office in Rabwah, a cooperative dawah office in Riyadh supervised by the Ministry of Islamic Affairs | https://islamhouse.com/en                       | No explicit terms found; linking only. The one policy document, https://d1.islamhouse.com/html/policy.htm, is a privacy policy about visitor data and says nothing about reuse. The site's own About Us link 404s.                                                                                                                                                                                     | all ten                                              | Ministry-supervised cooperative office                 | Intro content, plus Quran material as a fallback |
| Electronic Mosaf Project (Ayat)                                         | Electronic Technology Centre, King Saud University                                                                       | https://quran.ksu.edu.sa/index.php              | No explicit terms found; linking only. The reader carries a credits line naming King Fahd Complex, Tanzil.net, mosshaf.com and Verse by Verse Quran as content sources, and a disclaimer that no translation is fully accurate, but no reuse page exists. Translations come from Tanzil.net, so Tanzil's terms govern the text.                                                                        | en, ar, es, fr, pt, de, ru, zh, id. No Hindi.        | Saudi government university                            | Quran translation and recitation audio           |
| Quran.com                                                               | Quran Foundation                                                                                                         | https://quran.com/                              | https://quran.com/terms-and-conditions, an end-user software licence and terms of service. It governs use of the service and grants no redistribution right, so: linking only.                                                                                                                                                                                                                         | en, ar, es, fr, pt, ru, zh, id. No German, no Hindi. | Not government. US nonprofit                           | Quran translation                                |
| King Fahd Glorious Quran Printing Complex, translations of the meanings | KFGQPC, Madinah (Saudi Ministry of Islamic Affairs)                                                                      | https://qurancomplex.gov.sa/quran-translations/ | No explicit terms found; linking only. https://qurancomplex.gov.sa/privacypolicy/ is a privacy policy and is silent on republishing.                                                                                                                                                                                                                                                                   | Catalogue names all ten, but see the caveat below    | Saudi government (Ministry of Islamic Affairs)         | Quran translation, index page only               |

Two things worth knowing before anyone builds against this. The KFGQPC catalogue lists our languages by Arabic name, Hindi and Chinese included, yet the served HTML gives those entries no href at all; the list is assembled in the browser, so only the index URL is linkable today. And the KSU reader keeps its translation choice in the URL fragment, which never reaches the server, so a fragment link cannot be verified by fetching. What was checked there is that index.php returns 200 and that each `trans` key appears in the translation selector inside that document.

The Ministry of Islamic Affairs site itself, https://www.moia.gov.sa/Pages/default.aspx, returned HTTP 200 but served an empty title and no English or other-language section that could be found in the markup. It carries no Quran translations or intro material we can link per language, so it is out of the register.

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
