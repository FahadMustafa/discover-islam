/**
 * Indonesian UI strings.
 *
 * The `satisfies typeof en` below makes a missing or misspelled key a compile
 * error.
 */
import type { en } from './en.ts';

export const id = {
  siteTitle: 'Mengenal Islam',
  siteTagline: 'Pengantar tentang Islam, dalam bahasa Anda.',

  chooseLanguage: 'Pilih bahasa Anda',
  languageChooserNote:
    'Pilih satu bahasa untuk memulai. Semua halaman di sini tersedia dalam semuanya.',

  navHome: 'Beranda',
  navIntro: 'Pengantar',
  navQuran: "Al-Qur'an",
  navSources: 'Sumber',

  introHeading: 'Pengantar',
  introEmpty: 'Belum ada halaman yang terbit dalam bahasa ini.',

  quranHeading: "Membaca Al-Qur'an",
  quranIntro: 'Terjemahan dan bacaan yang tersedia dalam bahasa ini.',
  quranEmpty: 'Belum ada terjemahan yang terdaftar untuk bahasa ini.',

  sourcesHeading: 'Sumber dan atribusi',
  sourcesIntro:
    'Semua yang menjadi rujukan situs ini, lengkap dengan penerbit dan ketentuan pemakaiannya.',

  labelPublisher: 'Penerbit',
  labelLicense: 'Lisensi',
  labelLanguages: 'Bahasa',
  labelNotes: 'Catatan',
  labelSources: 'Sumber',
  labelReviewedBy: 'Ditinjau oleh',

  draftBadge: 'Draf, belum ditinjau',
  backToIndex: 'Kembali ke pengantar',

  skipToContent: 'Lompat ke konten',
  languageLabel: 'Bahasa',
  readMore: 'Selengkapnya',
  showLicense: 'Ketentuan lisensi',
  quranCalloutNote: 'Setiap terjemahan yang kami tautkan, dan siapa penerbitnya.',
  sourcesIntroHeading: 'Dikutip pada halaman pengantar',
} satisfies typeof en;
