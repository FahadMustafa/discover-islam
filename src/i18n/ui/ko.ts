/**
 * Korean UI strings.
 *
 * The `satisfies typeof en` below makes a missing or misspelled key a compile
 * error.
 */
import type { en } from './en.ts';

export const ko = {
  siteTitle: '이슬람 알아보기',
  siteTagline: '당신의 언어로 만나는 이슬람 입문.',
  homeTitle: '이슬람과 꾸란 입문',

  chooseLanguage: '언어 선택',
  languageChooserNote: '이 사이트는 다음 언어로 제공됩니다.',

  navHome: '홈',
  navQuran: '꾸란',
  navSources: '자료 출처',

  introHeading: '입문',
  introEmpty: '이 언어로 게시된 페이지가 아직 없습니다.',

  quranHeading: '꾸란 읽기',
  quranIntro: '이 언어로 이용할 수 있는 번역본과 낭송입니다.',
  quranEmpty: '이 언어로 등록된 번역본이 아직 없습니다.',
  quranTitle: '한국어 꾸란',
  quranDescription:
    '한국어로 꾸란 읽기: Noor International, 파흐드 국왕 꾸란 인쇄소, Quran.com 등 신뢰할 수 있는 발행처의 번역본과 아랍어 낭송.',

  sourcesHeading: '출처와 저작권',
  sourcesIntro: '이 사이트가 참고한 모든 자료와 그 발행처, 이용 조건입니다.',

  labelPublisher: '발행처',
  labelLanguages: '언어',
  labelReviewedBy: '검수',

  draftBadge: '초안, 아직 검수 전',
  backToIndex: '입문 목록으로',

  notFound: '존재하지 않는 페이지입니다. 언어를 고른 뒤 거기서 시작하세요.',
  skipToContent: '본문으로 건너뛰기',
  languageLabel: '언어',
  themeToggle: '밝은 화면과 어두운 화면 전환',
  darkTheme: '어두운 테마',
  readMore: '더 읽기',
  showLicense: '이용 조건',
  quranMoreLanguages:
    '꾸란 백과사전은 이 사이트가 다루는 것보다 훨씬 많은 언어로 번역본을 펴냅니다.',
  quranMoreLanguagesLink: '목록 보기',
  quranIndexHeading: '다른 언어',
  quranIndexIntro:
    '꾸란 백과사전은 다음 언어로도 번역본을 펴냅니다. 각 링크는 quranenc.com에서 해당 번역본을 엽니다.',
  quranCta: '번역본 선택',
  sourcesIntroHeading: '입문 페이지에서 인용한 자료',
  artworkHeading: '이미지',
  artworkQuranNote:
    '꾸란 마크는 위키미디어 공용에 있는 Viiticus의 작품을 단색으로 다시 그린 것입니다.',
} satisfies typeof en;
