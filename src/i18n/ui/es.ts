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
  homeTitle: 'Introducción al islam y al Corán',

  chooseLanguage: 'Elige tu idioma',
  languageChooserNote: 'El sitio se publica en estos idiomas.',

  navHome: 'Inicio',
  navQuran: 'El Corán',
  navSources: 'Fuentes',

  introHeading: 'Introducción',
  introEmpty: 'Todavía no se ha publicado ninguna página en este idioma.',

  quranHeading: 'Leer el Corán',
  quranIntro: 'Traducciones y recitaciones disponibles en este idioma.',
  quranEmpty: 'Todavía no hay traducciones listadas para este idioma.',
  quranTitle: 'El Corán en español',
  quranDescription:
    'Lee el Corán en español: traducciones de sus significados publicadas por Noor International, el Complejo Rey Fahd, Quran.com y otras fuentes fiables, con recitación en árabe.',

  sourcesHeading: 'Fuentes y atribución',
  sourcesIntro:
    'Todo aquello en lo que se apoya este sitio, con su editor y sus condiciones de uso.',

  labelPublisher: 'Editor',
  labelLanguages: 'Idiomas',
  labelReviewedBy: 'Revisado por',

  draftBadge: 'Borrador, todavía sin revisar',
  backToIndex: 'Volver a la introducción',

  notFound: 'Esta página no existe. Elige un idioma y empieza desde ahí.',
  skipToContent: 'Saltar al contenido',
  languageLabel: 'Idioma',
  themeToggle: 'Cambiar entre modo claro y oscuro',
  darkTheme: 'Tema oscuro',
  readMore: 'Leer más',
  showLicense: 'Condiciones de la licencia',
  quranMoreLanguages:
    'La Enciclopedia del Noble Corán publica traducciones en muchos más idiomas de los que cubre este sitio.',
  quranMoreLanguagesLink: 'Ver la lista',
  quranIndexHeading: 'Otros idiomas',
  quranIndexIntro:
    'La Enciclopedia del Noble Corán publica traducciones también en estos idiomas. Cada enlace abre la traducción en quranenc.com.',
  quranCta: 'Elige una traducción',
  sourcesIntroHeading: 'Citado en las páginas de introducción',
  artworkHeading: 'Ilustraciones',
  artworkQuranNote:
    'Marca del Corán de Viiticus, de Wikimedia Commons, rediseñada en un solo color.',
} satisfies typeof en;
