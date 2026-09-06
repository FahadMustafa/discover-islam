/**
 * Spanish UI strings.
 *
 * The `satisfies typeof en` below makes a missing or misspelled key a compile
 * error.
 */
import type { en } from './en.ts';

export const es = {
  siteTitle: 'Descubre el Islam',
  siteTagline: 'Una introducción al islam, en tu idioma.',

  chooseLanguage: 'Elige tu idioma',
  languageChooserNote: 'Elige un idioma para empezar. Todas las páginas existen en todos ellos.',

  navHome: 'Inicio',
  navIntro: 'Introducción',
  navQuran: 'El Corán',
  navSources: 'Fuentes',

  introHeading: 'Introducción',
  introEmpty: 'Todavía no se ha publicado ninguna página en este idioma.',

  quranHeading: 'Leer el Corán',
  quranIntro: 'Traducciones y recitaciones disponibles en este idioma.',
  quranEmpty: 'Todavía no hay traducciones listadas para este idioma.',

  sourcesHeading: 'Fuentes y atribución',
  sourcesIntro:
    'Todo aquello en lo que se apoya este sitio, con su editor y sus condiciones de uso.',

  labelPublisher: 'Editor',
  labelLicense: 'Licencia',
  labelLanguages: 'Idiomas',
  labelNotes: 'Notas',
  labelSources: 'Fuentes',
  labelReviewedBy: 'Revisado por',

  draftBadge: 'Borrador, todavía sin revisar',
  backToIndex: 'Volver a la introducción',

  skipToContent: 'Saltar al contenido',
  languageLabel: 'Idioma',
  readMore: 'Leer más',
  showLicense: 'Condiciones de la licencia',
  quranCalloutNote: 'Todas las traducciones que enlazamos, y quién las publicó.',
  sourcesIntroHeading: 'Citado en las páginas de introducción',
} satisfies typeof en;
