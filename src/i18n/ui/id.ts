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
  homeTitle: "Pengantar tentang Islam dan Al-Qur'an",

  chooseLanguage: 'Pilih bahasa Anda',
  languageChooserNote: 'Situs ini terbit dalam bahasa-bahasa berikut.',

  navHome: 'Beranda',
  navQuran: "Al-Qur'an",
  navSources: 'Sumber',

  introHeading: 'Pengantar',
  introEmpty: 'Belum ada halaman yang terbit dalam bahasa ini.',

  quranHeading: "Membaca Al-Qur'an",
  quranIntro: 'Terjemahan dan bacaan yang tersedia dalam bahasa ini.',
  quranEmpty: 'Belum ada terjemahan yang terdaftar untuk bahasa ini.',
  quranTitle: "Al-Qur'an dalam bahasa Indonesia",
  quranDescription:
    "Baca Al-Qur'an dalam bahasa Indonesia: terjemahan maknanya dari Noor International, Kompleks Raja Fahd, Quran.com, dan penerbit tepercaya lainnya, disertai bacaan dalam bahasa Arab.",

  sourcesHeading: 'Sumber dan atribusi',
  sourcesIntro:
    'Semua yang menjadi rujukan situs ini, lengkap dengan penerbit dan ketentuan pemakaiannya.',

  labelPublisher: 'Penerbit',
  labelLanguages: 'Bahasa',
  labelReviewedBy: 'Ditinjau oleh',

  draftBadge: 'Draf, belum ditinjau',
  backToIndex: 'Kembali ke pengantar',

  notFound: 'Halaman ini tidak ada. Pilih bahasa dan mulailah dari sana.',
  skipToContent: 'Lompat ke konten',
  languageLabel: 'Bahasa',
  themeToggle: 'Beralih antara mode terang dan gelap',
  darkTheme: 'Tema gelap',
  readMore: 'Selengkapnya',
  showLicense: 'Ketentuan lisensi',
  quranMoreLanguages:
    "Ensiklopedia Al-Qur'an menerbitkan terjemahan dalam jauh lebih banyak bahasa daripada yang tersedia di situs ini.",
  quranMoreLanguagesLink: 'Lihat daftarnya',
  quranIndexHeading: 'Bahasa lain',
  quranIndexIntro:
    "Ensiklopedia Al-Qur'an juga menerbitkan terjemahan dalam bahasa-bahasa berikut. Setiap tautan membuka terjemahan di quranenc.com.",
  quranCta: 'Pilih terjemahan',
  sourcesIntroHeading: 'Dikutip pada halaman pengantar',
  artworkHeading: 'Ilustrasi',
  artworkQuranNote:
    'Tanda Al-Qur’an oleh Viiticus, dari Wikimedia Commons, digambar ulang dalam satu warna.',
} satisfies typeof en;
