/**
 * Hindi UI strings.
 *
 * The `satisfies typeof en` below makes a missing or misspelled key a compile
 * error.
 */
import type { en } from './en.ts';

export const hi = {
  siteTitle: 'इस्लाम को जानिए',
  siteTagline: 'इस्लाम का परिचय, आपकी अपनी भाषा में।',
  homeTitle: 'इस्लाम और क़ुरआन का परिचय',
  chooserDescription:
    'बारह भाषाओं में इस्लाम का सरल परिचय: इस्लामी आस्था, पाँच स्तंभ और क़ुरआन के विश्वसनीय अनुवाद।',
  homeDescription:
    'हिन्दी में इस्लाम का सरल परिचय: क़ुरआन के विश्वसनीय अनुवाद पढ़ें, ईमान के छह सिद्धांत, इस्लाम के पाँच स्तंभ और आम सवाल जानें।',
  ogImageAlt: 'गहरे नीले रंग की पृष्ठभूमि पर सुनहरे अक्षरों में discover-islam.com',

  chooseLanguage: 'अपनी भाषा चुनिए',
  languageChooserNote: 'यह साइट इन भाषाओं में प्रकाशित होती है।',

  navHome: 'मुख्य पृष्ठ',
  navQuran: 'क़ुरआन',
  navSources: 'स्रोत',

  introHeading: 'परिचय',
  introEmpty: 'इस भाषा में अभी कोई पन्ना प्रकाशित नहीं हुआ है।',

  quranHeading: 'क़ुरआन पढ़िए',
  quranIntro: 'इस भाषा में उपलब्ध अनुवाद और तिलावत।',
  quranEmpty: 'इस भाषा के लिए अभी कोई अनुवाद दर्ज नहीं है।',
  quranTitle: 'हिन्दी में क़ुरआन',
  quranDescription:
    'हिन्दी में क़ुरआन पढ़िए: Noor International, किंग फ़हद कॉम्प्लेक्स, Quran.com और अन्य विश्वसनीय प्रकाशकों के अनुवाद, अरबी तिलावत के साथ।',

  sourcesHeading: 'स्रोत और श्रेय',
  sourcesIntro: 'इस साइट का हर स्रोत, उसके प्रकाशक और उपयोग की शर्तों के साथ।',

  labelPublisher: 'प्रकाशक',
  labelLanguages: 'भाषाएँ',
  labelReviewedBy: 'समीक्षक',

  draftBadge: 'मसौदा, समीक्षा अभी बाक़ी है',
  backToIndex: 'परिचय पर वापस',
  articleNavLabel: 'लेख नेविगेशन',
  prevArticle: 'पिछला',
  nextArticle: 'अगला',

  notFound: 'यह पृष्ठ मौजूद नहीं है। कोई भाषा चुनें और वहीं से शुरू करें।',
  skipToContent: 'सीधे सामग्री पर जाइए',
  languageLabel: 'भाषा',
  themeToggle: 'हल्के और गहरे मोड के बीच बदलें',
  darkTheme: 'गहरी थीम',
  readMore: 'और पढ़िए',
  showLicense: 'लाइसेंस की शर्तें',
  quranMoreLanguages:
    'पवित्र क़ुरआन विश्वकोश इस साइट से कहीं अधिक भाषाओं में अनुवाद प्रकाशित करता है।',
  quranMoreLanguagesLink: 'सूची देखें',
  quranIndexHeading: 'अन्य भाषाएँ',
  quranIndexIntro:
    'पवित्र क़ुरआन विश्वकोश इन भाषाओं में भी अनुवाद प्रकाशित करता है। हर लिंक quranenc.com पर अनुवाद खोलता है।',
  quranCta: 'अनुवाद चुनें',
  quranGuideHeading: 'अनुवाद कैसे चुनें',
  quranGuideBody1:
    'अनुवाद क़ुरआन के अर्थों को प्रस्तुत करता है, मूल अरबी पाठ का स्थान नहीं लेता। ऊपर दिए गए हर प्रकाशक ने अनुवादक का नाम दर्ज किया है और मूल अरबी पाठ के साथ, अक्सर तिलावत सहित, पढ़ने की सुविधा दी है।',
  quranGuideBody2:
    'यदि आप पहली बार क़ुरआन पढ़ रहे हैं, तो दो अनुवादों की तुलना करने से संक्षिप्त अरबी वाक्यांशों का भाव स्पष्ट होता है। अध्याय कालक्रम के बजाय मोटे तौर पर बड़े से छोटे क्रम में रखे गए हैं।',
  quranGuideLink: 'जानिए क़ुरआन कैसे व्यवस्थित है',
  sourcesIntroHeading: 'परिचय के पन्नों पर उद्धृत',
  artworkHeading: 'चित्र',
  artworkQuranNote:
    'क़ुरआन चिह्न Viiticus द्वारा, विकिमीडिया कॉमन्स से, एक रंग में फिर से बनाया गया।',
  otherSites: 'हमारी अन्य साइटें',
  khairAtharTitle: 'Khair Athar',
} satisfies typeof en;
