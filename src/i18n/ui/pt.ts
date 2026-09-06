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

  chooseLanguage: 'Escolha o seu idioma',
  languageChooserNote:
    'Escolha um idioma para começar. Todas as páginas daqui existem em todos eles.',

  navHome: 'Início',
  navIntro: 'Introdução',
  navQuran: 'O Alcorão',
  navSources: 'Fontes',

  introHeading: 'Introdução',
  introEmpty: 'Ainda não há páginas publicadas neste idioma.',

  quranHeading: 'Leia o Alcorão',
  quranIntro: 'Traduções e recitações disponíveis neste idioma.',
  quranEmpty: 'Ainda não há traduções listadas para este idioma.',

  sourcesHeading: 'Fontes e créditos',
  sourcesIntro: 'Tudo em que este site se apoia, com quem publicou e as condições de uso.',

  labelPublisher: 'Editor',
  labelLicense: 'Licença',
  labelLanguages: 'Idiomas',
  labelNotes: 'Observações',
  labelSources: 'Fontes',
  labelReviewedBy: 'Revisado por',

  draftBadge: 'Rascunho, ainda sem revisão',
  backToIndex: 'Voltar à introdução',

  skipToContent: 'Ir para o conteúdo',
  languageLabel: 'Idioma',
  readMore: 'Leia mais',
  showLicense: 'Termos da licença',
  quranCalloutNote: 'Todas as traduções que indicamos, e quem as publicou.',
  sourcesIntroHeading: 'Citado nas páginas de introdução',
} satisfies typeof en;
