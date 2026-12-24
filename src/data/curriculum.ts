import type { LearningPathStage } from '../types';

export const LEARNING_PATH_STAGES: LearningPathStage[] = [
  {
    id: 'stage-hiragana',
    order: 1,
    module: 'hiragana',
    title: 'Tahap 1: Sistem Hiragana Lengkap',
    japaneseLabel: 'ひらがな',
    description: 'Fondasi membaca dan menulis seluruh 46 huruf dasar Hiragana, 20 dakuten (゛), 5 handakuten (゜), kombinasi yōon & voiced yōon, aturan ぢ/づ, serta sokuon っ.',
    route: '/hiragana',
    estimatedMinutes: 60,
    lessons: [
      { id: 'lp-h-1', title: 'Vokal & Baris K–S (あ–そ)', summary: 'Kenali 15 karakter dasar pertama beserta bunyi dan mnemoniknya.', route: '/hiragana?tab=chart&group=basic', targetCheck: { type: 'kana-row', key: 'h-unit-1-3' } },
      { id: 'lp-h-2', title: 'Baris T–H (た–ほ)', summary: 'Pelajari 15 karakter dasar lanjutan termasuk ち, つ, ふ, dan partikel は.', route: '/hiragana?tab=chart&group=basic', targetCheck: { type: 'kana-row', key: 'h-unit-4-6' } },
      { id: 'lp-h-3', title: 'Baris M–N (ま–ん) & Latihan Tulis', summary: 'Tuntaskan 16 huruf dasar terakhir dan latih goresan di Writing Lab.', route: '/menulis', targetCheck: { type: 'kana-row', key: 'h-unit-7-10' } },
      { id: 'lp-h-4', title: 'Dakuten (゛): Baris G, Z, D, B & Aturan ぢ/づ', summary: 'Kuasai 20 karakter dakuten (が–ぼ) termasuk aturan ejaan ちぢむ & つづく.', route: '/hiragana?tab=lessons&lesson=h-lesson-1-intro-dakuten', targetCheck: { type: 'kana-row', key: 'h-dakuten' } },
      { id: 'lp-h-5', title: 'Handakuten (゜): Baris P & Perbandingan は/ば/ぱ', summary: 'Pahami lingkaran kecil ゜ pada baris H (ぱ–ぽ) serta kontras 3 jalur H–B–P.', route: '/hiragana?tab=lessons&lesson=h-lesson-6-handakuten', targetCheck: { type: 'kana-row', key: 'h-handakuten' } },
      { id: 'lp-h-6', title: 'Yōon & Voiced/Semi-Voiced Yōon (きゃ–ぴょ)', summary: 'Baca kombinasi 1 ketukan (ぎゃ/じゃ/びゃ/ぴゃ) dan bedakan きや vs きゃ.', route: '/hiragana?tab=lessons&lesson=h-lesson-8-youon', targetCheck: { type: 'kana-row', key: 'h-youon' } },
      { id: 'lp-h-7', title: 'Kana Lanjutan: っ, Vokal Panjang & ゔ Langka', summary: 'Materi lanjutan opsional (bukan syarat lulus modul dasar).', route: '/hiragana?tab=lessons&lesson=h-lesson-9-advanced-special', isOptional: true, targetCheck: { type: 'manual', key: 'lp-h-7' } },
    ],
  },
  {
    id: 'stage-katakana',
    order: 2,
    module: 'katakana',
    title: 'Tahap 2: Sistem Katakana Lengkap',
    japaneseLabel: 'カタカナ',
    description: 'Baca kata serapan modern (コーヒー, コンピューター, スマートフォン), kuasai 20 dakuten & 5 handakuten Katakana, Yōon bersuara, pasangan シ/ツ/ソ/ン, serta kombinasi bunyi asing.',
    route: '/katakana',
    estimatedMinutes: 60,
    lessons: [
      { id: 'lp-k-1', title: 'Katakana Dasar Vokal–S (ア–ソ)', summary: 'Bandingkan bentuk tajam Katakana dan pelajari arah goresan シ vs ソ.', route: '/katakana?tab=chart&group=basic', targetCheck: { type: 'kana-row', key: 'k-unit-1-3' } },
      { id: 'lp-k-2', title: 'Baris T–H (タ–ホ) & Chōon ー', summary: 'Kuasai ツ, tanda vokal panjang ー, serta sokuon ッ.', route: '/katakana?tab=chart&group=basic', targetCheck: { type: 'kana-row', key: 'k-unit-4-6' } },
      { id: 'lp-k-3', title: 'Baris M–N (マ–ン) & Anti-Tertukar シ/ツ/ソ/ン', summary: 'Tuntaskan seluruh 46 Katakana dasar dengan trik arah goresan.', route: '/katakana?tab=chart&group=basic', targetCheck: { type: 'kana-row', key: 'k-unit-7-10' } },
      { id: 'lp-k-4', title: 'Katakana Dakuten (ガ–ボ) & Handakuten (パ–ポ)', summary: 'Pelajari 25 perubahan bunyi Katakana beserta perbandingan ハ/バ/パ.', route: '/katakana?tab=lessons&lesson=k-lesson-1-intro-dakuten', targetCheck: { type: 'kana-row', key: 'k-dakuten-handakuten' } },
      { id: 'lp-k-5', title: 'Katakana Yōon & Voiced Yōon (キャ–ピョ)', summary: 'Baca kata harian seperti コンピューター (ピュ) & ジュース (ジュ).', route: '/katakana?tab=lessons&lesson=k-lesson-8-youon', targetCheck: { type: 'kana-row', key: 'k-youon' } },
      { id: 'lp-k-6', title: 'Kombinasi Bunyi Asing (ファ–ヴォ) & ヴ', summary: 'Materi lanjutan opsional untuk membaca kata serapan modern (bukan syarat lulus dasar).', route: '/katakana?tab=lessons&lesson=k-lesson-9-advanced-special', isOptional: true, targetCheck: { type: 'manual', key: 'lp-k-6' } },
    ],
  },
  {
    id: 'stage-vocab',
    order: 3,
    module: 'vocabulary',
    title: 'Tahap 3: Kosakata Dasar Bertahap (260 Kata)',
    japaneseLabel: 'きほんごい',
    description: 'Bangun perbendaharaan 260 kosakata terkurasi dari 26 kategori dalam 10 unit bertahap (A1–A2) lengkap dengan Flashcard FSRS dan kuis kalimat.',
    route: '/kosakata',
    estimatedMinutes: 60,
    lessons: [
      { id: 'lp-v-1', title: 'Unit 1–4: Salam, Perkenalan, Keluarga, Angka & Waktu', summary: '70 kosakata inti A1 untuk komunikasi hari pertama.', route: '/kosakata', targetCheck: { type: 'manual', key: 'lp-v-1' } },
      { id: 'lp-v-2', title: 'Unit 5–6: Makanan, Belanja, Uang, Transportasi & Wisata', summary: '80 kosakata A1+ untuk mobilitas, konbini, dan layanan publik.', route: '/kosakata', targetCheck: { type: 'manual', key: 'lp-v-2' } },
      { id: 'lp-v-3', title: 'Unit 7–10: Rumah, Kata Kerja/Sifat, Cuaca, Kesehatan & Kerja', summary: '110 kosakata lanjutan hingga komunikasi kantor dan teknologi.', route: '/kosakata', targetCheck: { type: 'manual', key: 'lp-v-3' } },
    ],
  },
  {
    id: 'stage-grammar',
    order: 4,
    module: 'grammar',
    title: 'Tahap 4: Fondasi Tata Bahasa (14 Topik)',
    japaneseLabel: 'ぶんぽう',
    description: 'Pahami pola kalimat A は B です, です/ではありません, partikel は/も/の/か/を/に/で, kata kerja ます, kata sifat い/な, これ/それ/あれ, dan satuan hitung dasar.',
    route: '/percakapan?tab=grammar',
    estimatedMinutes: 40,
    lessons: [
      { id: 'lp-g-1', title: 'Unit 1: A は B です, Negatif, Partikel は/も/の/か', summary: 'Menyusun kalimat perkenalan, penyangkalan, dan pertanyaan sederhana.', route: '/percakapan?tab=grammar', targetCheck: { type: 'manual', key: 'lp-g-1' } },
      { id: 'lp-g-2', title: 'Unit 2–3: これ/それ/あれ, ます, を/に/で, Kata Sifat & Counters', summary: 'Menceritakan aktivitas harian, lokasi, permintaan sopan, dan jumlah.', route: '/percakapan?tab=grammar', targetCheck: { type: 'manual', key: 'lp-g-2' } },
    ],
  },
  {
    id: 'stage-conversation',
    order: 5,
    module: 'conversation',
    title: 'Tahap 5: Percakapan & Perkenalan Praktis',
    japaneseLabel: 'かいわ',
    description: 'Susun perkenalan diri pribadi Anda, pelajari 15 dialog situasional nyata, dan latih respons lewat 12 latihan serta 4 skenario roleplay.',
    route: '/percakapan',
    estimatedMinutes: 45,
    lessons: [
      { id: 'lp-c-1', title: 'Salam Harian & Self Introduction Builder', summary: 'Bangun naskah perkenalan diri pribadi Anda dalam bahasa Jepang.', route: '/percakapan', targetCheck: { type: 'manual', key: 'lp-c-1' } },
      { id: 'lp-c-2', title: '15 Dialog Situasional & 4 Roleplay Interaktif', summary: 'Memesan makanan, beli tiket, bertanya waktu, minta bantuan, hingga melapor keterlambatan.', route: '/percakapan', targetCheck: { type: 'manual', key: 'lp-c-2' } },
    ],
  },
  {
    id: 'stage-culture',
    order: 6,
    module: 'culture',
    title: 'Tahap 6: Japanese Culture Academy (26 Materi & 7 Simulasi)',
    japaneseLabel: 'にほんのぶんか',
    description: 'Kuasai kehidupan harian, etika sosial, pemilahan sampah lintas wilayah, transportasi kereta, kesiapsiagaan gempa/tsunami, serta budaya & hukum kerja Jepang.',
    route: '/budaya',
    estimatedMinutes: 60,
    lessons: [
      { id: 'lp-cu-1', title: 'Kehidupan Harian & Etika Sosial (10 Materi)', summary: 'Konbini, apartemen, onsen, ojigi, aisatsu, bertamu, sumpit, dan antrean.', route: '/budaya', targetCheck: { type: 'culture-section', key: 'basic' } },
      { id: 'lp-cu-2', title: 'Pemilahan Sampah & Transportasi (7 Materi)', summary: 'Gomi bunbetsu Yokohama/Shibuya, kartu IC, kereta lokal/ekspres, dan Shinkansen.', route: '/budaya', targetCheck: { type: 'culture-section', key: 'waste' } },
      { id: 'lp-cu-3', title: 'Budaya Kerja, Hō-Ren-Sō, Shūkatsu & Hukum MHLW (6 Materi)', summary: 'Etika kantor, email bisnis, nomikai non-alkohol, Rirekisho, dan hak pekerja.', route: '/budaya', targetCheck: { type: 'culture-section', key: 'workplace' } },
      { id: 'lp-cu-4', title: 'Siaga Bencana & 7 Simulasi Interaktif', summary: 'Prosedur gempa JMA, tsunami, nomor 110/119, dan simulasi pengambilan keputusan.', route: '/budaya', targetCheck: { type: 'culture-section', key: 'disaster' } },
    ],
  },
  {
    id: 'stage-kanji',
    order: 7,
    module: 'kanji',
    title: 'Tahap 7: Kanji Studio (100 Karakter · Pemula, N5 & N4)',
    japaneseLabel: 'かんじ',
    description: 'Pelajari 100 Kanji terkurasi dalam 10 unit bertahap beserta bacaan Onyomi/Kunyomi, kosakata majemuk nyata, SRS FSRS, 5 mode kuis, dan kanvas menulis.',
    route: '/kanji',
    estimatedMinutes: 75,
    lessons: [
      { id: 'lp-kj-1', title: 'Unit 1–2: 20 Kanji Pemula (Angka, Hari & Alam)', summary: 'Fondasi kanji harian 一–十, 日–土, 山, 川, 人.', route: '/kanji', targetCheck: { type: 'manual', key: 'lp-kj-1' } },
      { id: 'lp-kj-2', title: 'Unit 3–6: 40 Kanji JLPT N5 (Arah, Waktu, Keluarga, Kata Kerja)', summary: 'Kanji inti membaca jadwal, peta stasiun, dan kalimat N5.', route: '/kanji', targetCheck: { type: 'manual', key: 'lp-kj-2' } },
      { id: 'lp-kj-3', title: 'Unit 7–10: 40 Kanji JLPT N4 (Kantor, Transportasi, Belajar, Kesehatan)', summary: 'Kanji komunikasi kantor, perjalanan, dan kehidupan nyata di Jepang.', route: '/kanji', targetCheck: { type: 'manual', key: 'lp-kj-3' } },
    ],
  },
  {
    id: 'stage-reading',
    order: 8,
    module: 'reading',
    title: 'Tahap 8: Japanese Reading Lab (Level 0–5 · 26 Bacaan)',
    japaneseLabel: 'どっかい',
    description: 'Latih pemahaman membaca secara progresif dari Kana dan kalimat sederhana hingga 10 bacaan JLPT N5 dan 10 bacaan JLPT N4 lengkap dengan furigana & buku kosakata.',
    route: '/membaca',
    estimatedMinutes: 60,
    lessons: [
      { id: 'lp-rd-1', title: 'Level 0–3: Kana, Kosakata, Kalimat Sederhana & Paragraf Pemula', summary: 'Mulai membaca langsung tanpa bergantung pada romaji.', route: '/membaca', targetCheck: { type: 'manual', key: 'lp-rd-1' } },
      { id: 'lp-rd-2', title: 'Level 4: 10 Bacaan JLPT N5 (Pengumuman, Pesan, Surat, Jadwal)', summary: 'Latih ketelitian pencarian informasi & gagasan utama N5.', route: '/membaca', targetCheck: { type: 'manual', key: 'lp-rd-2' } },
      { id: 'lp-rd-3', title: 'Level 5: 10 Bacaan JLPT N4 (Email Kerja, Gomi, Etika, Klinik, Esai)', summary: 'Memahami wacana nyata tingkat menengah-dasar di Jepang.', route: '/membaca', targetCheck: { type: 'manual', key: 'lp-rd-3' } },
    ],
  },
  {
    id: 'stage-jlpt',
    order: 9,
    module: 'jlpt',
    title: 'Tahap 9: Persiapan & Simulasi Ujian JLPT N5 / N4',
    japaneseLabel: 'JLPT 対策・模擬試験',
    description: 'Jalani Tes Diagnostik, latih 12 kategori di Practice Center, susun Study Planner harian, dan uji kesiapan lewat Simulasi JLPT N5 & N4 (260 soal orisinal + 20 audio).',
    route: '/jlpt',
    estimatedMinutes: 90,
    lessons: [
      { id: 'lp-jlpt-1', title: 'Tes Diagnostik & Study Planner Pribadi', summary: 'Tentukan titik awal paling realistis dan checklist harian Anda.', route: '/jlpt', targetCheck: { type: 'manual', key: 'lp-jlpt-1' } },
      { id: 'lp-jlpt-2', title: 'Koto Practice Center & Daily Practice Mix', summary: 'Latih 12 kategori soal dan tuntaskan catatan di Buku Kesalahan.', route: '/latihan', targetCheck: { type: 'manual', key: 'lp-jlpt-2' } },
      { id: 'lp-jlpt-3', title: 'Simulasi Penuh JLPT N5 (90m) & JLPT N4 (115m)', summary: 'Evaluasi performa 4 keterampilan dengan timer resmi JEES.', route: '/ujian', targetCheck: { type: 'manual', key: 'lp-jlpt-3' } },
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
