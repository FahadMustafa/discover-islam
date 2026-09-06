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

  chooseLanguage: 'अपनी भाषा चुनिए',
  languageChooserNote: 'शुरू करने के लिए एक भाषा चुनिए। यहाँ का हर पन्ना सभी भाषाओं में मौजूद है।',

  navHome: 'मुख्य पृष्ठ',
  navIntro: 'परिचय',
  navQuran: 'क़ुरआन',
  navSources: 'स्रोत',

  introHeading: 'परिचय',
  introEmpty: 'इस भाषा में अभी कोई पन्ना प्रकाशित नहीं हुआ है।',

  quranHeading: 'क़ुरआन पढ़िए',
  quranIntro: 'इस भाषा में उपलब्ध अनुवाद और तिलावत।',
  quranEmpty: 'इस भाषा के लिए अभी कोई अनुवाद दर्ज नहीं है।',

  sourcesHeading: 'स्रोत और श्रेय',
  sourcesIntro: 'इस साइट का हर स्रोत, उसके प्रकाशक और उपयोग की शर्तों के साथ।',

  labelPublisher: 'प्रकाशक',
  labelLicense: 'लाइसेंस',
  labelLanguages: 'भाषाएँ',
  labelNotes: 'टिप्पणियाँ',
  labelSources: 'स्रोत',
  labelReviewedBy: 'समीक्षक',

  draftBadge: 'मसौदा, समीक्षा अभी बाक़ी है',
  backToIndex: 'परिचय पर वापस',

  skipToContent: 'सीधे सामग्री पर जाइए',
  languageLabel: 'भाषा',
  readMore: 'और पढ़िए',
  showLicense: 'लाइसेंस की शर्तें',
  quranCalloutNote: 'हर वह अनुवाद जिससे हम जोड़ते हैं, और उसका प्रकाशक कौन है।',
  sourcesIntroHeading: 'परिचय के पन्नों पर उद्धृत',
} satisfies typeof en;
