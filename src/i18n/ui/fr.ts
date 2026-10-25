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
  sourcesIntroHeading: 'Cité dans les pages d’introduction',
  artworkHeading: 'Illustrations',
  artworkQuranNote:
    'Marque du Coran par Viiticus, depuis Wikimedia Commons, redessinée en une seule couleur.',
} satisfies typeof en;
