/**
 * Portuguese UI strings.
 *
 * The `satisfies typeof en` below makes a missing or misspelled key a compile
 * error.
 */
import type { en } from './en.ts';

export const pt = {
  siteTitle: 'Descubra o Islã',
  siteTagline: 'Uma introdução ao islã, na sua língua.',
  homeTitle: 'Introdução ao islã e ao Alcorão',

  chooseLanguage: 'Escolha o seu idioma',
  languageChooserNote: 'O site é publicado nestes idiomas.',

  navHome: 'Início',
  navQuran: 'O Alcorão',
  navSources: 'Fontes',

  introHeading: 'Introdução',
  introEmpty: 'Ainda não há páginas publicadas neste idioma.',

  quranHeading: 'Leia o Alcorão',
  quranIntro: 'Traduções e recitações disponíveis neste idioma.',
  quranEmpty: 'Ainda não há traduções listadas para este idioma.',
  quranTitle: 'O Alcorão em português',
  quranDescription:
    'Leia o Alcorão em português: traduções dos seus significados publicadas por Noor International, Quran.com e outras fontes confiáveis, com recitação em árabe.',

  sourcesHeading: 'Fontes e créditos',
  sourcesIntro: 'Tudo em que este site se apoia, com quem publicou e as condições de uso.',

  labelPublisher: 'Editor',
  labelLanguages: 'Idiomas',
  labelReviewedBy: 'Revisado por',

  draftBadge: 'Rascunho, ainda sem revisão',
  backToIndex: 'Voltar à introdução',

  notFound: 'Esta página não existe. Escolha um idioma e comece por aí.',
  skipToContent: 'Ir para o conteúdo',
  languageLabel: 'Idioma',
  themeToggle: 'Alternar entre modo claro e escuro',
  darkTheme: 'Tema escuro',
  readMore: 'Leia mais',
  showLicense: 'Termos da licença',
  quranMoreLanguages:
    'A Enciclopédia do Nobre Alcorão publica traduções em muitos mais idiomas do que este site abrange.',
  quranMoreLanguagesLink: 'Ver a lista',
  quranIndexHeading: 'Outros idiomas',
  quranIndexIntro:
    'A Enciclopédia do Nobre Alcorão publica traduções também nestes idiomas. Cada link abre a tradução em quranenc.com.',
  quranCta: 'Escolha uma tradução',
  sourcesIntroHeading: 'Citado nas páginas de introdução',
  artworkHeading: 'Ilustrações',
  artworkQuranNote:
    'Marca do Alcorão por Viiticus, do Wikimedia Commons, redesenhada em uma só cor.',
} satisfies typeof en;
