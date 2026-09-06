/**
 * Russian UI strings.
 *
 * The `satisfies typeof en` below makes a missing or misspelled key a compile
 * error.
 */
import type { en } from './en.ts';

export const ru = {
  siteTitle: 'Открой для себя ислам',
  siteTagline: 'Введение в ислам на вашем языке.',

  chooseLanguage: 'Выберите язык',
  languageChooserNote: 'Выберите язык, чтобы начать. Все страницы есть на каждом из них.',

  navHome: 'Главная',
  navIntro: 'Введение',
  navQuran: 'Коран',
  navSources: 'Источники',

  introHeading: 'Введение',
  introEmpty: 'На этом языке пока не опубликовано ни одной страницы.',

  quranHeading: 'Читать Коран',
  quranIntro: 'Переводы и чтения, доступные на этом языке.',
  quranEmpty: 'Для этого языка переводы пока не указаны.',

  sourcesHeading: 'Источники и указание авторства',
  sourcesIntro: 'Всё, на что опирается сайт, с издателем и условиями использования.',

  labelPublisher: 'Издатель',
  labelLicense: 'Лицензия',
  labelLanguages: 'Языки',
  labelNotes: 'Примечания',
  labelSources: 'Источники',
  labelReviewedBy: 'Проверил',

  draftBadge: 'Черновик, ещё не проверен',
  backToIndex: 'Назад к введению',

  skipToContent: 'Перейти к содержанию',
  languageLabel: 'Язык',
  readMore: 'Читать дальше',
  showLicense: 'Условия лицензии',
  quranCalloutNote: 'Каждый перевод, на который мы ссылаемся, и кто его издал.',
  sourcesIntroHeading: 'Цитируется на страницах введения',
} satisfies typeof en;
