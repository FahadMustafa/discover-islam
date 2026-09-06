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

  chooseLanguage: 'Choisissez votre langue',
  languageChooserNote:
    'Choisissez une langue pour commencer. Toutes les pages existent dans chacune.',

  navHome: 'Accueil',
  navIntro: 'Introduction',
  navQuran: 'Le Coran',
  navSources: 'Sources',

  introHeading: 'Introduction',
  introEmpty: 'Aucune page n’a encore été publiée dans cette langue.',

  quranHeading: 'Lire le Coran',
  quranIntro: 'Traductions et récitations disponibles dans cette langue.',
  quranEmpty: 'Aucune traduction n’a encore été répertoriée pour cette langue.',

  sourcesHeading: 'Sources et attribution',
  sourcesIntro:
    'Tout ce sur quoi ce site s’appuie, avec son éditeur et ses conditions d’utilisation.',

  labelPublisher: 'Éditeur',
  labelLicense: 'Licence',
  labelLanguages: 'Langues',
  labelNotes: 'Remarques',
  labelSources: 'Sources',
  labelReviewedBy: 'Relu par',

  draftBadge: 'Brouillon, pas encore relu',
  backToIndex: 'Retour à l’introduction',

  skipToContent: 'Aller au contenu',
  languageLabel: 'Langue',
  readMore: 'Lire la suite',
  showLicense: 'Conditions de la licence',
  quranCalloutNote: 'Toutes les traductions vers lesquelles nous renvoyons, et qui les a publiées.',
  sourcesIntroHeading: 'Cité dans les pages d’introduction',
} satisfies typeof en;
