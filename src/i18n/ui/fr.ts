/**
 * French UI strings.
 *
 * The `satisfies typeof en` below makes a missing or misspelled key a compile
 * error.
 */
import type { en } from './en.ts';

export const fr = {
  siteTitle: 'Découvrir l’islam',
  siteTagline: 'Une introduction à l’islam, dans votre langue.',
  homeTitle: 'Introduction à l’islam et au Coran',
  chooserDescription:
    'Découvrez l’islam en douze langues : introductions claires aux croyances, aux cinq piliers et à des traductions fiables du Coran.',
  homeDescription:
    'Introduction claire à l’islam en français : traductions fiables du Coran, six articles de foi, cinq piliers et réponses aux questions fréquentes.',
  ogImageAlt: 'discover-islam.com en doré sur fond bleu lapis-lazuli',

  chooseLanguage: 'Choisissez votre langue',
  languageChooserNote: 'Le site est publié dans ces langues.',

  navHome: 'Accueil',
  navQuran: 'Le Coran',
  navSources: 'Sources',

  introHeading: 'Introduction',
  introEmpty: 'Aucune page n’a encore été publiée dans cette langue.',

  quranHeading: 'Lire le Coran',
  quranIntro: 'Traductions et récitations disponibles dans cette langue.',
  quranEmpty: 'Aucune traduction n’a encore été répertoriée pour cette langue.',
  quranTitle: 'Le Coran en français',
  quranDescription:
    'Lisez le Coran en français : traductions de ses sens publiées par Noor International, Quran.com et d’autres éditeurs de confiance, avec récitation en arabe.',

  sourcesHeading: 'Sources et attribution',
  sourcesIntro:
    'Tout ce sur quoi ce site s’appuie, avec son éditeur et ses conditions d’utilisation.',

  labelPublisher: 'Éditeur',
  labelLanguages: 'Langues',
  labelReviewedBy: 'Relu par',

  draftBadge: 'Brouillon, pas encore relu',
  backToIndex: 'Retour à l’introduction',
  articleNavLabel: 'Navigation entre les articles',
  prevArticle: 'Précédent',
  nextArticle: 'Suivant',

  notFound: 'Cette page n’existe pas. Choisissez une langue et repartez de là.',
  skipToContent: 'Aller au contenu',
  languageLabel: 'Langue',
  themeToggle: 'Basculer entre le mode clair et le mode sombre',
  darkTheme: 'Thème sombre',
  readMore: 'Lire la suite',
  showLicense: 'Conditions de la licence',
  quranMoreLanguages:
    'L’Encyclopédie du noble Coran publie des traductions dans bien plus de langues que celles couvertes par ce site.',
  quranMoreLanguagesLink: 'Voir la liste',
  quranIndexHeading: 'Autres langues',
  quranIndexIntro:
    'L’Encyclopédie du noble Coran publie aussi des traductions dans ces langues. Chaque lien ouvre la traduction sur quranenc.com.',
  quranCta: 'Choisir une traduction',
  quranGuideHeading: 'Choisir une traduction',
  quranGuideBody1:
    'Une traduction restitue les sens du Coran sans remplacer le texte arabe lui-même. Chaque éditeur ci-dessus indique son traducteur et permet de lire face à l’arabe, souvent avec une récitation audio.',
  quranGuideBody2:
    'Pour une première lecture, comparer deux traductions aide à éclairer des formulations très concises en arabe. Les sourates sont classées grosso modo de la plus longue à la plus courte, et non par ordre chronologique.',
  quranGuideLink: 'Comprendre la structure du Coran',
  sourcesIntroHeading: 'Cité dans les pages d’introduction',
  artworkHeading: 'Illustrations',
  artworkQuranNote:
    'Marque du Coran par Viiticus, depuis Wikimedia Commons, redessinée en une seule couleur.',
  otherSites: 'Nos autres sites',
  khairAtharTitle: 'Khair Athar',
} satisfies typeof en;
