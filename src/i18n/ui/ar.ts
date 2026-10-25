/**
 * Arabic UI strings.
 *
 * The `satisfies typeof en` below makes a missing or misspelled key a compile
 * error.
 */
import type { en } from './en.ts';

export const ar = {
  siteTitle: 'اكتشف الإسلام',
  siteTagline: 'مقدمة إلى الإسلام بلغتك.',
  homeTitle: 'مقدمة إلى الإسلام والقرآن الكريم',

  chooseLanguage: 'اختر لغتك',
  languageChooserNote: 'يصدر هذا الموقع بهذه اللغات.',

  navHome: 'الرئيسة',
  navQuran: 'القرآن الكريم',
  navSources: 'المصادر',

  introHeading: 'مقدمة',
  introEmpty: 'لم تُنشر بعد أي صفحة بهذه اللغة.',

  quranHeading: 'اقرأ القرآن الكريم',
  quranIntro: 'ترجمات وتلاوات متاحة بهذه اللغة.',
  quranEmpty: 'لم تُدرج بعد أي ترجمة بهذه اللغة.',
  quranTitle: 'القرآن الكريم: المصحف والتفسير الميسر',
  quranDescription:
    'اقرأ القرآن الكريم مع التفسير الميسر واستمع إلى تلاوته من مصادر موثوقة: موسوعة القرآن الكريم، ومشروع المصحف الإلكتروني، وموقع Quran.com.',

  sourcesHeading: 'المصادر وحقوقها',
  sourcesIntro: 'كل ما يعتمد عليه هذا الموقع، مع ناشره وشروط استخدامه.',

  labelPublisher: 'الناشر',
  labelLanguages: 'اللغات',
  labelReviewedBy: 'راجعها',

  draftBadge: 'مسودة لم تُراجع بعد',
  backToIndex: 'رجوع إلى المقدمة',

  notFound: 'هذه الصفحة غير موجودة. اختر لغة وابدأ منها.',
  skipToContent: 'تخطَّ إلى المحتوى',
  languageLabel: 'اللغة',
  themeToggle: 'التبديل بين الوضع الفاتح والداكن',
  darkTheme: 'المظهر الداكن',
  readMore: 'اقرأ المزيد',
  showLicense: 'شروط الترخيص',
  quranMoreLanguages: 'تنشر موسوعة القرآن الكريم ترجمات بلغات أكثر بكثير مما يغطيه هذا الموقع.',
  quranMoreLanguagesLink: 'اطّلع على القائمة',
  quranIndexHeading: 'لغات أخرى',
  quranIndexIntro:
    'تنشر موسوعة القرآن الكريم ترجمات بهذه اللغات أيضًا. يفتح كل رابط الترجمة على موقع quranenc.com.',
  quranCta: 'اختر ترجمة',
  sourcesIntroHeading: 'مذكورة في صفحات المقدمة',
  artworkHeading: 'الأعمال الفنية',
  artworkQuranNote: 'رمز المصحف من تصميم Viiticus على ويكيميديا كومنز، أُعيد رسمه بلون واحد.',
} satisfies typeof en;
