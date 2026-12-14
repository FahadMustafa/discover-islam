/**
 * Japanese UI strings.
 *
 * The `satisfies typeof en` below makes a missing or misspelled key a compile
 * error.
 */
import type { en } from './en.ts';

export const ja = {
  siteTitle: 'イスラームを知る',
  siteTagline: 'あなたの言語で読むイスラーム入門。',
  homeTitle: 'イスラームとクルアーン入門',
  chooserDescription:
    '12言語で読むイスラーム入門：基本的な信仰、五行、信頼できるクルアーン翻訳への案内。',
  homeDescription:
    '日本語で読むわかりやすいイスラーム入門：信頼できるクルアーン翻訳、六信、五行、よくある質問を簡潔に紹介します。',
  ogImageAlt: 'ラピスラズリ色の背景に金色で描かれた discover-islam.com',

  chooseLanguage: '言語を選ぶ',
  languageChooserNote: 'このサイトは以下の言語で公開しています。',

  navHome: 'ホーム',
  navQuran: 'クルアーン',
  navSources: '出典',

  introHeading: '入門',
  introEmpty: 'この言語ではまだページを公開していません。',

  quranHeading: 'クルアーンを読む',
  quranIntro: 'この言語で読める翻訳と朗誦。',
  quranEmpty: 'この言語の翻訳はまだ掲載していません。',
  quranTitle: '日本語のクルアーン',
  quranDescription:
    '日本語でクルアーンを読む：Noor International、ファハド国王クルアーン印刷所、Quran.com など信頼できる発行元による翻訳と、アラビア語の朗誦。',

  sourcesHeading: '出典と表示',
  sourcesIntro: 'このサイトが依拠した資料の一覧と、その発行元および利用条件。',

  labelPublisher: '発行元',
  labelLanguages: '言語',
  labelReviewedBy: '校閲',

  draftBadge: '下書き、校閲前',
  backToIndex: '入門の目次へ戻る',
  articleNavLabel: '記事の移動',
  prevArticle: '前へ',
  nextArticle: '次へ',

  notFound: 'このページはありません。言語を選んで、そこから読み始めてください。',
  skipToContent: '本文へ進む',
  languageLabel: '言語',
  themeToggle: 'ライトモードとダークモードを切り替える',
  darkTheme: 'ダークテーマ',
  readMore: '続きを読む',
  quranMoreLanguages:
    'クルアーン百科事典は、このサイトが扱う言語よりはるかに多くの言語で翻訳を公開しています。',
  quranMoreLanguagesLink: '一覧を見る',
  quranIndexHeading: 'ほかの言語',
  quranIndexIntro:
    'クルアーン百科事典は以下の言語でも翻訳を公開しています。各リンクは quranenc.com の該当する翻訳を開きます。',
  quranCta: '翻訳を選ぶ',
  quranGuideHeading: '翻訳の選び方',
  quranGuideBody1:
    '翻訳はクルアーンの意味を伝えるものであり、アラビア語原文そのものに代わるものではありません。上に挙げた発行元はいずれも訳者を明示し、原文と並べて読んだり朗誦を聴いたりできます。',
  quranGuideBody2:
    '初めて読む場合は、二つの翻訳を見比べると簡潔なアラビア語表現のニュアンスがつかみやすくなります。章はおおむね長いものから短いものへと並び、年代順ではありません。',
  quranGuideLink: 'クルアーンの構成について読む',
  showLicense: '利用条件',
  sourcesIntroHeading: '入門ページで引用した資料',
  artworkHeading: '図像',
  artworkQuranNote:
    'クルアーンの図像は Viiticus による作品（ウィキメディア・コモンズ）をもとに、単色で描き直したものです。',
  otherSites: '私たちのほかのサイト',
  khairAtharTitle: 'Khair Athar',
} satisfies typeof en;
