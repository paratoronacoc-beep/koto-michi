import type { LearningPathStage } from '../types';

export const LEARNING_PATH_STAGES: LearningPathStage[] = [
  {
    id: 'stage-hiragana',
    order: 1,
    module: 'hiragana',
    title: 'Tahap 1: Menguasai Hiragana',
    japaneseLabel: 'ひらがな',
    description: 'Fondasi membaca dan menulis seluruh 46 huruf dasar Hiragana, dakuten/handakuten, youon, serta aturan bunyi.',
    route: '/hiragana',
    estimatedMinutes: 45,
    lessons: [
      { id: 'lp-h-1', title: 'Vokal & Baris K–S (あ–そ)', summary: 'Kenali 15 karakter pertama beserta bunyi dan mnemoniknya.', route: '/hiragana', targetCheck: { type: 'kana-row', key: 'h-unit-1-3' } },
      { id: 'lp-h-2', title: 'Baris T–H (た–ほ)', summary: 'Pelajari 15 karakter lanjutan termasuk ち, つ, ふ, dan partikel は.', route: '/hiragana', targetCheck: { type: 'kana-row', key: 'h-unit-4-6' } },
      { id: 'lp-h-3', title: 'Baris M–N (ま–ん) & Latihan Tulis', summary: 'Tuntaskan 16 huruf terakhir dan latih goresan di Writing Lab.', route: '/menulis', targetCheck: { type: 'kana-row', key: 'h-unit-7-10' } },
      { id: 'lp-h-4', title: 'Dakuten, Handakuten, Youon & Aturan Bunyi', summary: 'Pahami perubahan suara ゛/゜, kombinasi きゃ–ぴょ, sokuon っ, dan vokal panjang.', route: '/hiragana', targetCheck: { type: 'manual', key: 'lp-h-4' } },
    ],
  },
  {
    id: 'stage-katakana',
    order: 2,
    module: 'katakana',
    title: 'Tahap 2: Menguasai Katakana',
    japaneseLabel: 'カタカナ',
    description: 'Baca kata serapan modern (コーヒー, コンピューター, スマートフォン) dan kuasai pasangan rawan tertukar シ/ツ/ソ/ン.',
    route: '/katakana',
    estimatedMinutes: 45,
    lessons: [
      { id: 'lp-k-1', title: 'Katakana Dasar Vokal–S (ア–ソ)', summary: 'Bandingkan bentuk tajam Katakana dan pelajari arah goresan シ vs ソ.', route: '/katakana', targetCheck: { type: 'kana-row', key: 'k-unit-1-3' } },
      { id: 'lp-k-2', title: 'Baris T–H (タ–ホ) & Chōon ー', summary: 'Kuasai ツ, tanda vokal panjang ー, serta sokuon ッ.', route: '/katakana', targetCheck: { type: 'kana-row', key: 'k-unit-4-6' } },
      { id: 'lp-k-3', title: 'Baris M–N (マ–ン), Dakuten & Kata Serapan', summary: 'Tuntaskan seluruh Katakana dan baca kosakata serapan harian.', route: '/katakana', targetCheck: { type: 'kana-row', key: 'k-unit-7-10' } },
    ],
  },
  {
    id: 'stage-vocab',
    order: 3,
    module: 'vocabulary',
    title: 'Tahap 3: Kosakata Dasar Bertahap',
    japaneseLabel: 'きほんごい',
    description: 'Bangun perbendaharaan kata pemula dari 15 kategori tematik — mulai salam, angka, waktu, hingga istilah tempat kerja.',
    route: '/kosakata',
    estimatedMinutes: 35,
    lessons: [
      { id: 'lp-v-1', title: 'Unit 1: Salam, Perkenalan, Angka, Hari & Waktu', summary: 'Kosakata bertahan hidup hari pertama.', route: '/kosakata', targetCheck: { type: 'manual', key: 'lp-v-1' } },
      { id: 'lp-v-2', title: 'Unit 2: Keluarga, Makanan, Kampus, Transportasi & Belanja', summary: 'Kosakata aktivitas sehari-hari di Jepang.', route: '/kosakata', targetCheck: { type: 'manual', key: 'lp-v-2' } },
      { id: 'lp-v-3', title: 'Unit 3: Tempat, Kata Kerja/Sifat & Kosakata Kerja', summary: 'Memperluas kemampuan membentuk kalimat utuh.', route: '/kosakata', targetCheck: { type: 'manual', key: 'lp-v-3' } },
    ],
  },
  {
    id: 'stage-grammar',
    order: 4,
    module: 'grammar',
    title: 'Tahap 4: Fondasi Tata Bahasa',
    japaneseLabel: 'ぶんぽう',
    description: 'Pahami pola kalimat SOV, です/ます, partikel は/の/を/に/で, dan permintaan sopan tanpa istilah linguistik rumit.',
    route: '/percakapan?tab=grammar',
    estimatedMinutes: 25,
    lessons: [
      { id: 'lp-g-1', title: 'Pola です, Kalimat Tanya か & Kepemilikan の', summary: 'Menyusun kalimat perkenalan dan pertanyaan sederhana.', route: '/percakapan', targetCheck: { type: 'manual', key: 'lp-g-1' } },
      { id: 'lp-g-2', title: 'Kata Kerja ます, Partikel Objek を & Lokasi に/で', summary: 'Menceritakan aktivitas harian secara alami.', route: '/percakapan', targetCheck: { type: 'manual', key: 'lp-g-2' } },
    ],
  },
  {
    id: 'stage-conversation',
    order: 5,
    module: 'conversation',
    title: 'Tahap 5: Percakapan & Perkenalan Praktis',
    japaneseLabel: 'かいわ',
    description: 'Susun perkenalan diri pribadi Anda, pelajari 9 dialog situasional, dan latih respons lewat skenario roleplay.',
    route: '/percakapan',
    estimatedMinutes: 35,
    lessons: [
      { id: 'lp-c-1', title: 'Salam Harian & Self Introduction Builder', summary: 'Bangun naskah perkenalan diri pribadi Anda dalam bahasa Jepang.', route: '/percakapan', targetCheck: { type: 'manual', key: 'lp-c-1' } },
      { id: 'lp-c-2', title: '9 Dialog Situasional & Latihan Roleplay', summary: 'Berlatih memesan makanan, bertanya arah, belanja konbini, hingga komunikasi kantor.', route: '/percakapan', targetCheck: { type: 'manual', key: 'lp-c-2' } },
    ],
  },
  {
    id: 'stage-culture',
    order: 6,
    module: 'culture',
    title: 'Tahap 6: Budaya, Sampah, & Etika Kerja Jepang',
    japaneseLabel: 'にほんのぶんか',
    description: 'Pahami konteks sosial, tata krama, sistem pemilahan sampah lintas wilayah, Hō-Ren-Sō, Shūkatsu, hingga kesiapsiagaan gempa.',
    route: '/budaya',
    estimatedMinutes: 40,
    lessons: [
      { id: 'lp-cu-1', title: 'Budaya Dasar, Rumah, Sumpit & Transportasi', summary: 'Etiket sehari-hari agar percaya diri saat berinteraksi.', route: '/budaya', targetCheck: { type: 'culture-section', key: 'basic' } },
      { id: 'lp-cu-2', title: 'Sistem Pemilahan Sampah (Bunbetsu)', summary: 'Kategori sampah dan contoh nyata perbedaan Yokohama vs Shibuya.', route: '/budaya', targetCheck: { type: 'culture-section', key: 'waste' } },
      { id: 'lp-cu-3', title: 'Budaya Kerja, Hō-Ren-Sō & Shūkatsu', summary: 'Komunikasi profesional, Rirekisho/Shokumukeirekisho, dan keberagaman kantor Jepang.', route: '/budaya', targetCheck: { type: 'culture-section', key: 'workplace' } },
      { id: 'lp-cu-4', title: 'Kehidupan Harian, Gempa & Onsen', summary: 'Apartemen, konbini, nomor darurat 110/119, dan aturan onsen/sentō.', route: '/budaya', targetCheck: { type: 'culture-section', key: 'daily-life' } },
    ],
  },
];

export interface MilestoneBadge {
  id: string;
  title: string;
  description: string;
  check: (metrics: {
    hiraganaStarted: number;
    hiraganaMastered: number;
    katakanaStarted: number;
    katakanaMastered: number;
    writtenUnique: number;
    vocabStudied: number;
    cultureQuizzesPassed: number;
    totalReviews: number;
  }) => boolean;
}

export const LEARNING_MILESTONES: MilestoneBadge[] = [
  {
    id: 'ms-first-step',
    title: 'Langkah Pertama (第一歩)',
    description: 'Menyelesaikan minimal 5 ulasan atau kuis pengenalan pertama.',
    check: (m) => m.totalReviews >= 5,
  },
  {
    id: 'ms-hiragana-explorer',
    title: 'Penjelajah Hiragana',
    description: 'Mempelajari minimal 20 karakter Hiragana.',
    check: (m) => m.hiraganaStarted >= 20,
  },
  {
    id: 'ms-hiragana-46',
    title: 'Tuntas 46 Hiragana Dasar',
    description: 'Seluruh 46 karakter dasar Hiragana sudah masuk riwayat belajar.',
    check: (m) => m.hiraganaStarted >= 46,
  },
  {
    id: 'ms-katakana-explorer',
    title: 'Penjelajah Katakana',
    description: 'Mempelajari minimal 20 karakter Katakana.',
    check: (m) => m.katakanaStarted >= 20,
  },
  {
    id: 'ms-calligrapher',
    title: 'Latihan Kuas (書道練習)',
    description: 'Berlatih menulis minimal 10 karakter berbeda di Kana Writing Lab.',
    check: (m) => m.writtenUnique >= 10,
  },
  {
    id: 'ms-vocab-builder',
    title: 'Kolektor Kosakata',
    description: 'Mempelajari minimal 15 kosakata dasar ke dalam sistem ulasan.',
    check: (m) => m.vocabStudied >= 15,
  },
  {
    id: 'ms-culture-aware',
    title: 'Paham Etika Jepang',
    description: 'Menyelesaikan minimal 3 mini-kuis Panduan Budaya & Kerja Jepang.',
    check: (m) => m.cultureQuizzesPassed >= 3,
  },
  {
    id: 'ms-deep-memory',
    title: 'Ingatan Jangka Panjang',
    description: 'Mencapai status "Dikuasai" (Mastered) pada minimal 10 item di FSRS.',
    check: (m) => m.hiraganaMastered + m.katakanaMastered >= 10,
  },
];
