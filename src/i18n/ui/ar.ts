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
  chooserDescription:
    'اكتشف الإسلام باثنتي عشرة لغة: مقدمة واضحة إلى أركان الإيمان وأركان الإسلام وترجمات موثوقة لمعاني القرآن الكريم.',
  homeDescription:
    'مقدمة واضحة إلى الإسلام بالعربية: اقرأ القرآن الكريم والتفسير الميسر، وتعرّف على أركان الإيمان، وأركان الإسلام الخمسة، والأسئلة الشائعة.',
  ogImageAlt: 'شعار discover-islam.com باللون الذهبي على خلفية لازوردية',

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
  articleNavLabel: 'التنقل بين المقالات',
  prevArticle: 'السابق',
  nextArticle: 'التالي',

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
  quranGuideHeading: 'كيف تختار مصحفًا أو تفسيرًا',
  quranGuideBody1:
    'تتيح لك المصادر أعلاه قراءة النص العربي للقرآن الكريم مع التفسير الميسر والاستماع إلى تلاوة مرتّلة من جهات علمية ومؤسسات موثوقة.',
  quranGuideBody2:
    'إن كنت تبدأ القراءة للمرة الأولى، فقد يفيدك الاطلاع على كيفية ترتيب السور — فالسور الطويلة تأتي غالبًا في الأوائل والقصيرة في الأواخر، لا بحسب ترتيب النزول.',
  quranGuideLink: 'اقرأ كيف جُمع القرآن ورُتّبت سوره',
  sourcesIntroHeading: 'مذكورة في صفحات المقدمة',
  artworkHeading: 'الأعمال الفنية',
  artworkQuranNote: 'رمز المصحف من تصميم Viiticus على ويكيميديا كومنز، أُعيد رسمه بلون واحد.',
  otherSites: 'من مواقعنا الأخرى',
  khairAtharTitle: 'خَيْرُ أَثَرْ',
} satisfies typeof en;
