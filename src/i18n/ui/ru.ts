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
  homeTitle: 'Введение в ислам и Коран',
  chooserDescription:
    'Введение в ислам на двенадцати языках: основы веры, пять столпов и проверенные переводы смыслов Корана.',
  homeDescription:
    'Ясное введение в ислам на русском языке: проверенные переводы Корана, шесть столпов веры, пять столпов ислама и ответы на частые вопросы.',
  ogImageAlt: 'discover-islam.com золотом на лазурном фоне',

  chooseLanguage: 'Выберите язык',
  languageChooserNote: 'Сайт выходит на этих языках.',

  navHome: 'Главная',
  navQuran: 'Коран',
  navSources: 'Источники',

  introHeading: 'Введение',
  introEmpty: 'На этом языке пока не опубликовано ни одной страницы.',

  quranHeading: 'Читать Коран',
  quranIntro: 'Переводы и чтения, доступные на этом языке.',
  quranEmpty: 'Для этого языка переводы пока не указаны.',
  quranTitle: 'Коран на русском языке',
  quranDescription:
    'Читайте Коран на русском языке: переводы смыслов от Noor International, Quran.com и других надёжных издателей, с чтением на арабском.',

  sourcesHeading: 'Источники и указание авторства',
  sourcesIntro: 'Всё, на что опирается сайт, с издателем и условиями использования.',

  labelPublisher: 'Издатель',
  labelLanguages: 'Языки',
  labelReviewedBy: 'Проверил',

  draftBadge: 'Черновик, ещё не проверен',
  backToIndex: 'Назад к введению',
  articleNavLabel: 'Навигация по статьям',
  prevArticle: 'Предыдущая',
  nextArticle: 'Следующая',

  notFound: 'Такой страницы нет. Выберите язык и начните оттуда.',
  skipToContent: 'Перейти к содержанию',
  languageLabel: 'Язык',
  themeToggle: 'Переключить светлую и тёмную тему',
  darkTheme: 'Тёмная тема',
  readMore: 'Читать дальше',
  showLicense: 'Условия лицензии',
  quranMoreLanguages:
    'Энциклопедия Священного Корана публикует переводы на гораздо большее число языков, чем охватывает этот сайт.',
  quranMoreLanguagesLink: 'Смотреть список',
  quranIndexHeading: 'Другие языки',
  quranIndexIntro:
    'Энциклопедия Священного Корана публикует переводы и на эти языки. Каждая ссылка открывает перевод на сайте quranenc.com.',
  quranCta: 'Выбрать перевод',
  quranGuideHeading: 'Как выбрать перевод',
  quranGuideBody1:
    'Перевод передаёт смыслы Корана, но не заменяет арабский оригинал. Каждый из издателей выше указывает переводчика и позволяет читать перевод рядом с арабским текстом, часто с аудиочтением.',
  quranGuideBody2:
    'При первом чтении полезно сравнивать два перевода — это помогает точнее понять сжатые арабские обороты. Суры расположены примерно от длинных к коротким, а не в хронологическом порядке.',
  quranGuideLink: 'Как устроен Коран',
  sourcesIntroHeading: 'Цитируется на страницах введения',
  artworkHeading: 'Иллюстрации',
  artworkQuranNote: 'Знак Корана работы Viiticus с Викисклада, перерисован в один цвет.',
  otherSites: 'Другие наши сайты',
  khairAtharTitle: 'Khair Athar',
} satisfies typeof en;
