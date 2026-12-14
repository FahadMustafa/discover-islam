/**
 * English UI strings — the source of truth for every other language.
 *
 * Add a key here first. The other language files are typed `satisfies typeof en`,
 * so they stop compiling until they carry the new key too. Values are plain
 * `string` (no `as const`) precisely so translations are free to differ.
 */
export const en = {
  siteTitle: 'Discover Islam',
  siteTagline: 'An introduction to Islam, in your language.',
  homeTitle: 'Introduction to Islam and the Quran',
  chooserDescription:
    'Discover Islam in twelve languages: plain introductions to Islamic beliefs, the five pillars, and trusted translations of the Quran.',
  homeDescription:
    'A plain introduction to Islam in English: read trusted translations of the Quran, explore the six articles of faith, the five pillars, and common questions.',
  ogImageAlt: 'discover-islam.com in gold on a lapis blue background',

  chooseLanguage: 'Choose your language',
  languageChooserNote: 'The site is published in these languages.',

  navHome: 'Home',
  navQuran: 'The Quran',
  navSources: 'Sources',

  introHeading: 'Introduction',
  introEmpty: 'No pages have been published in this language yet.',

  quranHeading: 'Read the Quran',
  quranIntro: 'Translations and recitations available in this language.',
  quranEmpty: 'No translations have been listed for this language yet.',
  quranTitle: 'The Quran in English',
  quranDescription:
    'Read the Quran in English: translations of its meanings from Noor International, Quran.com and other trusted publishers, with Arabic recitation.',

  sourcesHeading: 'Sources and attribution',
  sourcesIntro: 'Everything this site draws on, with its publisher and terms of use.',

  labelPublisher: 'Publisher',
  labelLanguages: 'Languages',
  labelReviewedBy: 'Reviewed by',

  draftBadge: 'Draft, not yet reviewed',
  backToIndex: 'Back to the introduction',
  articleNavLabel: 'Article navigation',
  prevArticle: 'Previous',
  nextArticle: 'Next',

  notFound: 'This page does not exist. Pick a language and start from there.',
  skipToContent: 'Skip to content',
  languageLabel: 'Language',
  themeToggle: 'Switch between light and dark',
  darkTheme: 'Dark theme',
  readMore: 'Read more',
  showLicense: 'Licence terms',
  quranMoreLanguages:
    'The Quran Encyclopedia publishes translations in many more languages than this site covers.',
  quranMoreLanguagesLink: 'See the list',
  quranIndexHeading: 'Other languages',
  quranIndexIntro:
    'The Quran Encyclopedia publishes translations in these languages too. Each link opens the translation on quranenc.com.',
  quranCta: 'Choose a translation',
  quranGuideHeading: 'Choosing a translation',
  quranGuideBody1:
    'A translation renders the meanings of the Quran rather than replacing the Arabic text itself. Each publisher above names its translator and lets you read alongside the original Arabic, often with audio recitation.',
  quranGuideBody2:
    'If you are reading the Quran for the first time, comparing two translations helps clarify phrasing that is concise in Arabic. The chapters are arranged roughly from longest to shortest rather than in chronological order.',
  quranGuideLink: 'Read how the Quran is arranged',
  sourcesIntroHeading: 'Cited on the introduction pages',
  artworkHeading: 'Artwork',
  artworkQuranNote:
    'Quran mark by Viiticus, from Wikimedia Commons, restyled as a single-colour drawing.',
  otherSites: 'Our other sites',
  khairAtharTitle: 'Khair Athar',
};
