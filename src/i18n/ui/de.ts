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
  homeTitle: 'Einführung in den Islam und den Koran',

  chooseLanguage: 'Wählen Sie Ihre Sprache',
  languageChooserNote: 'Diese Website erscheint in diesen Sprachen.',

  navHome: 'Start',
  navQuran: 'Der Koran',
  navSources: 'Quellen',

  introHeading: 'Einführung',
  introEmpty: 'In dieser Sprache ist noch keine Seite veröffentlicht.',

  quranHeading: 'Den Koran lesen',
  quranIntro: 'Übersetzungen und Rezitationen, die in dieser Sprache vorliegen.',
  quranEmpty: 'Für diese Sprache ist noch keine Übersetzung eingetragen.',
  quranTitle: 'Der Koran auf Deutsch',
  quranDescription:
    'Lesen Sie den Koran auf Deutsch: Übersetzungen seiner Bedeutungen von Noor International, dem König-Fahd-Komplex, Quran.com und weiteren vertrauenswürdigen Herausgebern, mit arabischer Rezitation.',

  sourcesHeading: 'Quellen und Nachweise',
  sourcesIntro: 'Alles, worauf sich diese Seite stützt, mit Herausgeber und Nutzungsbedingungen.',

  labelPublisher: 'Herausgeber',
  labelLanguages: 'Sprachen',
  labelReviewedBy: 'Geprüft von',

  draftBadge: 'Entwurf, noch nicht geprüft',
  backToIndex: 'Zurück zur Einführung',

  notFound: 'Diese Seite gibt es nicht. Wählen Sie eine Sprache und beginnen Sie dort.',
  skipToContent: 'Zum Inhalt springen',
  languageLabel: 'Sprache',
  themeToggle: 'Zwischen hellem und dunklem Modus wechseln',
  darkTheme: 'Dunkles Design',
  readMore: 'Weiterlesen',
  showLicense: 'Lizenzbedingungen',
  quranMoreLanguages:
    'Die Enzyklopädie des edlen Korans veröffentlicht Übersetzungen in weit mehr Sprachen, als diese Website abdeckt.',
  quranMoreLanguagesLink: 'Zur Liste',
  quranIndexHeading: 'Weitere Sprachen',
  quranIndexIntro:
    'Die Enzyklopädie des edlen Korans veröffentlicht auch Übersetzungen in diesen Sprachen. Jeder Link öffnet die Übersetzung auf quranenc.com.',
  quranCta: 'Übersetzung wählen',
  sourcesIntroHeading: 'Auf den Einführungsseiten zitiert',
  artworkHeading: 'Illustrationen',
  artworkQuranNote: 'Koran-Zeichen von Viiticus, aus Wikimedia Commons, einfarbig neu gezeichnet.',
} satisfies typeof en;
