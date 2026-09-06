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

  chooseLanguage: 'اختر لغتك',
  languageChooserNote: 'اختر لغة لتبدأ. كل صفحة هنا موجودة بجميع هذه اللغات.',

  navHome: 'الرئيسة',
  navIntro: 'مقدمة',
  navQuran: 'القرآن الكريم',
  navSources: 'المصادر',

  introHeading: 'مقدمة',
  introEmpty: 'لم تُنشر بعد أي صفحة بهذه اللغة.',

  quranHeading: 'اقرأ القرآن الكريم',
  quranIntro: 'ترجمات وتلاوات متاحة بهذه اللغة.',
  quranEmpty: 'لم تُدرج بعد أي ترجمة بهذه اللغة.',

  sourcesHeading: 'المصادر وحقوقها',
  sourcesIntro: 'كل ما يعتمد عليه هذا الموقع، مع ناشره وشروط استخدامه.',

  labelPublisher: 'الناشر',
  labelLicense: 'الترخيص',
  labelLanguages: 'اللغات',
  labelNotes: 'ملاحظات',
  labelSources: 'المصادر',
  labelReviewedBy: 'راجعها',

  draftBadge: 'مسودة لم تُراجع بعد',
  backToIndex: 'رجوع إلى المقدمة',

  skipToContent: 'تخطَّ إلى المحتوى',
  languageLabel: 'اللغة',
  readMore: 'اقرأ المزيد',
  showLicense: 'شروط الترخيص',
  quranCalloutNote: 'كل ترجمة نضع رابطها، ومن نشرها.',
  sourcesIntroHeading: 'مذكورة في صفحات المقدمة',
} satisfies typeof en;
