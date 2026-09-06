/**
 * Chinese (Simplified) UI strings.
 *
 * Every value below is still the English text. Translate them, then delete the
 * `TODO translate` marker. The `satisfies typeof en` below makes a missing or
 * misspelled key a compile error.
 */
import type { en } from './en.ts';

// TODO translate
export const zh = {
  siteTitle: 'Discover Islam',
  siteTagline: 'An introduction to Islam, in your language.',

  chooseLanguage: 'Choose your language',
  languageChooserNote: 'This page is deliberately plain so it loads anywhere.',

  navHome: 'Home',
  navIntro: 'Introduction',
  navQuran: 'The Quran',
  navSources: 'Sources',

  introHeading: 'Introduction',
  introEmpty: 'No pages have been published in this language yet.',

  quranHeading: 'Read the Quran',
  quranIntro: 'Translations and recitations available in this language.',
  quranEmpty: 'No translations have been listed for this language yet.',

  sourcesHeading: 'Sources and attribution',
  sourcesIntro: 'Everything quoted on this site, with its publisher and licence.',

  labelPublisher: 'Publisher',
  labelLicense: 'Licence',
  labelLanguages: 'Languages',
  labelNotes: 'Notes',
  labelSources: 'Sources',
  labelReviewedBy: 'Reviewed by',

  draftBadge: 'Draft — not yet reviewed',
  backToIndex: 'Back to the introduction',

  // TODO translate
  skipToContent: 'Skip to content',
  languageLabel: 'Language',
  readMore: 'Read more',
  showLicense: 'Licence terms',
  quranCalloutNote: 'Every translation we link to, with who published it.',
  sourcesIntroHeading: 'Cited on the introduction pages',
} satisfies typeof en;
