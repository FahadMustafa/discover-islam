/**
 * German UI strings.
 *
 * The `satisfies typeof en` below makes a missing or misspelled key a compile
 * error.
 */
import type { en } from './en.ts';

export const de = {
  siteTitle: 'Islam entdecken',
  siteTagline: 'Eine Einführung in den Islam, in Ihrer Sprache.',

  chooseLanguage: 'Wählen Sie Ihre Sprache',
  languageChooserNote: 'Wählen Sie eine Sprache. Alle Seiten hier gibt es in jeder von ihnen.',

  navHome: 'Start',
  navIntro: 'Einführung',
  navQuran: 'Der Koran',
  navSources: 'Quellen',

  introHeading: 'Einführung',
  introEmpty: 'In dieser Sprache ist noch keine Seite veröffentlicht.',

  quranHeading: 'Den Koran lesen',
  quranIntro: 'Übersetzungen und Rezitationen, die in dieser Sprache vorliegen.',
  quranEmpty: 'Für diese Sprache ist noch keine Übersetzung eingetragen.',

  sourcesHeading: 'Quellen und Nachweise',
  sourcesIntro: 'Alles, worauf sich diese Seite stützt, mit Herausgeber und Nutzungsbedingungen.',

  labelPublisher: 'Herausgeber',
  labelLicense: 'Lizenz',
  labelLanguages: 'Sprachen',
  labelNotes: 'Anmerkungen',
  labelSources: 'Quellen',
  labelReviewedBy: 'Geprüft von',

  draftBadge: 'Entwurf, noch nicht geprüft',
  backToIndex: 'Zurück zur Einführung',

  skipToContent: 'Zum Inhalt springen',
  languageLabel: 'Sprache',
  readMore: 'Weiterlesen',
  showLicense: 'Lizenzbedingungen',
  quranCalloutNote: 'Jede Übersetzung, die wir verlinken, und wer sie herausgegeben hat.',
  sourcesIntroHeading: 'Auf den Einführungsseiten zitiert',
} satisfies typeof en;
