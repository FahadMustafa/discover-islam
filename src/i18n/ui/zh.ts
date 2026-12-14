/**
 * Chinese (Simplified) UI strings.
 *
 * The `satisfies typeof en` below makes a missing or misspelled key a compile
 * error.
 */
import type { en } from './en.ts';

export const zh = {
  siteTitle: '走近伊斯兰',
  siteTagline: '用你的语言了解伊斯兰。',
  homeTitle: '伊斯兰与《古兰经》入门',
  chooserDescription: '十二种语言的伊斯兰入门：简明介绍核心信仰、五功以及可信的《古兰经》译本。',
  homeDescription:
    '简明的中文伊斯兰入门：阅读可信的《古兰经》译本，了解六大信仰、五大功修以及常见问题解答。',
  ogImageAlt: '青金石蓝底金色字样的 discover-islam.com',

  chooseLanguage: '选择语言',
  languageChooserNote: '本站以这些语言发布。',

  navHome: '首页',
  navQuran: '《古兰经》',
  navSources: '资料来源',

  introHeading: '入门',
  introEmpty: '这种语言还没有发布任何页面。',

  quranHeading: '阅读《古兰经》',
  quranIntro: '这种语言可用的译本和诵读。',
  quranEmpty: '还没有为这种语言列出任何译本。',
  quranTitle: '中文《古兰经》译本',
  quranDescription:
    '阅读中文《古兰经》：来自 Noor International、法赫德国王古兰经印刷厂、Quran.com 等可信出版机构的译本，并附阿拉伯语诵读。',

  sourcesHeading: '来源与出处',
  sourcesIntro: '本站所依据的全部资料，附出版方和使用条款。',

  labelPublisher: '出版方',
  labelLanguages: '语言',
  labelReviewedBy: '审校',

  draftBadge: '草稿，尚未审校',
  backToIndex: '返回入门目录',
  articleNavLabel: '文章导航',
  prevArticle: '上一篇',
  nextArticle: '下一篇',

  notFound: '页面不存在。请选择一种语言，从那里开始。',
  skipToContent: '跳到正文',
  languageLabel: '语言',
  themeToggle: '切换浅色和深色模式',
  darkTheme: '深色主题',
  readMore: '阅读全文',
  quranMoreLanguages: '《古兰经》百科提供的译本语言远多于本站涵盖的语言。',
  quranMoreLanguagesLink: '查看列表',
  quranIndexHeading: '其他语言',
  quranIndexIntro:
    '《古兰经》百科也提供以下语言的译本。每个链接都会在 quranenc.com 上打开对应译本。',
  quranCta: '选择译本',
  quranGuideHeading: '如何选择译本',
  quranGuideBody1:
    '译本传达的是《古兰经》的经义，并不能替代阿拉伯语原文。以上出版方均标明了译者，并支持对照阿拉伯语原文阅读，大多附有诵读音频。',
  quranGuideBody2:
    '若是初次阅读，对照两部译本有助于理解凝练的阿拉伯语表达。各章大体按篇幅由长到短排列，而非按降示先后排序。',
  quranGuideLink: '了解《古兰经》的编排方式',
  showLicense: '授权条款',
  sourcesIntroHeading: '入门页面引用的资料',
  artworkHeading: '图像',
  artworkQuranNote: '古兰经标志由 Viiticus 绘制，取自维基共享资源，重绘为单色。',
  otherSites: '我们的其他网站',
  khairAtharTitle: 'Khair Athar',
} satisfies typeof en;
