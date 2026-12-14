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
  chooserDescription:
    'Descubre el islam en doce idiomas: introducciones claras a las creencias islámicas, los cinco pilares y traducciones fiables del Corán.',
  homeDescription:
    'Introducción clara al islam en español: lee traducciones fiables del Corán y conoce los seis artículos de fe, los cinco pilares y preguntas frecuentes.',
  ogImageAlt: 'discover-islam.com en dorado sobre fondo azul lapislázuli',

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
    'Lee el Corán en español: traducciones de sus significados de Noor International, Complejo Rey Fahd y Quran.com, con recitación árabe.',

  sourcesHeading: 'Fuentes y atribución',
  sourcesIntro:
    'Todo aquello en lo que se apoya este sitio, con su editor y sus condiciones de uso.',

  labelPublisher: 'Editor',
  labelLanguages: 'Idiomas',
  labelReviewedBy: 'Revisado por',

  draftBadge: 'Borrador, todavía sin revisar',
  backToIndex: 'Volver a la introducción',
  articleNavLabel: 'Navegación entre artículos',
  prevArticle: 'Anterior',
  nextArticle: 'Siguiente',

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
  quranGuideHeading: 'Cómo elegir una traducción',
  quranGuideBody1:
    'Una traducción expresa los significados del Corán sin sustituir el texto árabe original. Cada editor citado arriba indica el traductor y permite leer junto al árabe, a menudo con recitación.',
  quranGuideBody2:
    'Si lo lees por primera vez, comparar dos traducciones ayuda a aclarar pasajes muy concisos en árabe. Las suras están ordenadas aproximadamente de más larga a más corta, no por orden cronológico.',
  quranGuideLink: 'Cómo está ordenado el Corán',
  sourcesIntroHeading: 'Citado en las páginas de introducción',
  artworkHeading: 'Ilustraciones',
  artworkQuranNote:
    'Marca del Corán de Viiticus, de Wikimedia Commons, rediseñada en un solo color.',
  otherSites: 'Nuestros otros sitios',
  khairAtharTitle: 'Khair Athar',
} satisfies typeof en;
