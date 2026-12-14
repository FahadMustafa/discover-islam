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
  chooserDescription:
    'Entdecken Sie den Islam in zwölf Sprachen: klare Einführungen in Glauben, die fünf Säulen und zuverlässige Koranübersetzungen.',
  homeDescription:
    'Eine klare Einführung in den Islam auf Deutsch: zuverlässige Koranübersetzungen, die sechs Glaubensartikel, die fünf Säulen und häufige Fragen.',
  ogImageAlt: 'discover-islam.com in Gold auf lapislazuliblauem Hintergrund',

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
    'Den Koran auf Deutsch lesen: Übersetzungen von Noor International, König-Fahd-Komplex und Quran.com mit arabischer Rezitation.',

  sourcesHeading: 'Quellen und Nachweise',
  sourcesIntro: 'Alles, worauf sich diese Seite stützt, mit Herausgeber und Nutzungsbedingungen.',

  labelPublisher: 'Herausgeber',
  labelLanguages: 'Sprachen',
  labelReviewedBy: 'Geprüft von',

  draftBadge: 'Entwurf, noch nicht geprüft',
  backToIndex: 'Zurück zur Einführung',
  articleNavLabel: 'Artikelnavigation',
  prevArticle: 'Zurück',
  nextArticle: 'Weiter',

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
  quranGuideHeading: 'Eine Übersetzung auswählen',
  quranGuideBody1:
    'Eine Übersetzung gibt die Bedeutungen des Korans wieder und ersetzt nicht den arabischen Text. Jeder oben genannte Herausgeber weist den Übersetzer aus und bietet den arabischen Originaltext oft samt Rezitation an.',
  quranGuideBody2:
    'Wenn Sie den Koran zum ersten Mal lesen, hilft der Vergleich zweier Übersetzungen bei knappen arabischen Wendungen. Die Suren sind grob von lang nach kurz geordnet, nicht chronologisch.',
  quranGuideLink: 'Mehr über den Aufbau des Korans',
  sourcesIntroHeading: 'Auf den Einführungsseiten zitiert',
  artworkHeading: 'Illustrationen',
  artworkQuranNote: 'Koran-Zeichen von Viiticus, aus Wikimedia Commons, einfarbig neu gezeichnet.',
  otherSites: 'Unsere weiteren Websites',
  khairAtharTitle: 'Khair Athar',
} satisfies typeof en;
