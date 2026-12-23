# KotoMichi (ことみち) — Japanese Learning Companion

**KotoMichi (ことみち — "Jalan Bahasa")** adalah aplikasi web **local-first Progressive Web App (PWA)** pembelajaran bahasa dan budaya Jepang bagi pemula berbahasa Indonesia.

Dirancang dengan pendekatan *Japanese editorial workbook* yang bersih, tenang, dan berfokus pada penguasaan jangka panjang tanpa akun wajib dan tanpa gamifikasi hukuman.

---

## Fitur Utama

1. **Kurikulum Terstruktur (*Learning Path*)** — 6 tahap progresif mulai dari Hiragana, Katakana, Kosakata Dasar, Fondasi Tata Bahasa, Percakapan Praktis, hingga Budaya & Kehidupan Kerja Jepang.
2. **Modul Hiragana Lengkap** — Seluruh 46 karakter dasar (*gojūon*), 25 *dakuten* & *handakuten*, 33 *youon*, aturan bunyi (*sokuon* `っ`, vokal panjang, bunyi mirip), mnemonik Indonesia, contoh kata, audio, serta diagram urutan goresan.
3. **Modul Katakana Lengkap** — Setara Hiragana (46 dasar, 25 *dakuten/handakuten*, *youon* & kombinasi serapan asing), tanda vokal panjang `ー` (*chōonpu*), *sokuon* `ッ`, perbedaan fungsi Hiragana vs Katakana, trik anti-tertukar `シ/ツ/ソ/ン`, dan studi kata serapan (`コーヒー`, `テレビ`, `コンピューター`, `アイスクリーム`, `スマートフォン`, dll.).
4. **10 Mode Latihan Pengenalan & Membaca** — Kana→Romaji, Romaji→Kana, Kata Kana→Arti, Mendengarkan, Flashcard FSRS, Campuran Hiragana+Katakana, Tantangan 60 Detik, Review Karakter Sering Salah, Latihan Acak, dan Latihan Membaca Kata, lengkap dengan penjelasan setiap kesalahan.
5. **Spaced Repetition (FSRS) & Pusat Ulasan Harian** — Menggunakan algoritma modern **FSRS (`ts-fsrs`)** dengan 4 tingkat penguasaan (*Baru → Belajar → Ulasan → Dikuasai*) dan pintasan keyboard (`Spasi`, `1–4`).
6. **Kana Writing Lab (Fitur Prioritas)** — Kanvas tulis tangan interaktif mendukung **Mouse, Touchscreen, dan Stylus** dengan 3 mode (**Terpandu**, **Latihan**, **Uji Ingatan**), kontrol Undo/Redo/Clear/Try Again/Show Example/Grid, animasi stroke order dari **KanjiVG**, serta evaluasi geometris transparan (urutan, arah, titik awal/akhir, bentuk, dan posisi tengah).
7. **Kosakata Dasar (15 Kategori, 3 Unit)** — Salam, Perkenalan Diri, Angka, Hari & Tanggal, Waktu, Keluarga, Makanan & Minuman, Sekolah/Universitas, Transportasi, Belanja, Tempat, Kata Kerja, Kata Sifat, Aktivitas Harian, dan Kosakata Tempat Kerja.
8. **Percakapan, Tata Bahasa & Self Introduction Builder** — 7 salam harian, **Self Introduction Builder** interaktif, 9 dialog situasional nyata, 6 fondasi tata bahasa, latihan susun kalimat/lengkapi/terjemah/listening, serta roleplay skenario (100% offline tanpa AI berbayar).
9. **Panduan Budaya, Pemilahan Sampah & Budaya Kerja Jepang** — Budaya dasar (*ojigi*, *omiyage*, *genkan*, sumpit, transportasi), sistem pemilahan sampah dengan **penanda perbedaan wilayah** & contoh resmi Yokohama vs Shibuya, budaya kerja & **報連相 (Hō-Ren-Sō)** serta **Shūkatsu/Rirekisho/Shokumukeirekisho** (JASSO 2027), hingga apartemen, konbini, gempa bumi (`110`/`119`), dan onsen/sentō — dilengkapi mini kuis & tautan sumber resmi.
10. **Local-First PWA, Progres & Keamanan Data** — Penyimpanan lokal via IndexedDB (+ fallback `localStorage`), offline caching melalui Service Worker dengan notifikasi pembaruan cache, serta Export/Import JSON tervalidasi ketat (batas 2 MB & proteksi *prototype pollution*).

---

## Teknologi

- **Framework:** React 19 + TypeScript 6 + Vite 8
- **Routing:** `react-router-dom` (`HashRouter` agar stabil di static hosting & mode offline)
- **Spaced Repetition:** `ts-fsrs` (MIT)
- **Styling:** Modular Vanilla CSS Design System ("Washi & Sumi Editorial") dengan mode Terang & Gelap
- **Ikon:** `lucide-react`
- **Audio:** Web Speech API (`ja-JP`) dengan kontrol Play/Pause/Replay/Speed + fallback offline Web Audio chimes
- **PWA:** `vite-plugin-pwa` (Workbox)
- **Testing:** Vitest + Testing Library + jsdom

---

## Struktur Project

```text
koto-michi/
├── RESEARCH_NOTES.md       # Hasil riset 8 repo GitHub, lisensi, UI/UX, & sumber resmi
├── ARCHITECTURE.md         # Arsitektur produk, model data, keamanan & design system
├── public/                 # Favicon & ikon PWA SVG
├── src/
│   ├── components/         # Layout, AudioButton, StrokeOrderPlayer, KanaQuizStudio, KanaModuleView, PwaUpdatePrompt
│   ├── context/            # AppContext (state global, IndexedDB sync, FSRS, audio)
│   ├── data/               # hiragana.ts, katakana.ts, strokeOrder.json (KanjiVG), vocabulary.ts, grammar.ts, conversation.ts, culture.ts, curriculum.ts
│   ├── pages/              # 11 halaman aplikasi (Beranda s.d. Pengaturan)
│   ├── services/           # srs.ts, storage.ts, writingEvaluator.ts, speech.ts, dataTransfer.ts
│   ├── styles/             # tokens.css, base.css, layout.css, components.css
│   ├── test/               # Suite pengujian otomatis integritas Kana, FSRS, evaluator, & keamanan
│   └── types/              # Definisi tipe TypeScript domain
└── .github/workflows/      # Otomasi build & deployment GitHub Pages
```

---

## Cara Menjalankan Secara Lokal

Prasyarat: Node.js 20+ dan npm.

```bash
# 1. Install dependensi
npm install

# 2. Jalankan server pengembangan lokal
npm run dev
```

## Pengujian, Validasi & Production Build

```bash
# Type checking TypeScript
npm run typecheck

# Jalankan seluruh automated tests (audit 46 Hiragana, 46 Katakana, KanjiVG, FSRS, Writing Evaluator, Security)
npm run test

# Linting
npm run lint

# Build production (termasuk Service Worker & Manifest PWA)
npm run build

# Pratinjau hasil build production secara lokal
npm run preview
```

---

## Deployment (GitHub Pages / Static Hosting)

Aplikasi dibangun sebagai bundel statis dengan `base: './'` dan `HashRouter`, sehingga dapat di-deploy langsung ke **GitHub Pages**, **Firebase Hosting**, **Cloudflare Pages**, atau **Vercel** tanpa server backend.

Workflow otomatis GitHub Pages tersedia pada `.github/workflows/deploy-pages.yml` yang menjalankan `npm ci`, `npm run typecheck`, `npm run test`, `npm run build`, lalu memublikasikan folder `dist/` ke GitHub Pages.

---

## Sumber Data & Atribusi Lisensi

- **Data Urutan Goresan (*Stroke Order*):** Diambil dari [KanjiVG](https://kanjivg.tagaini.net) (`KanjiVG/kanjivg`, Copyright © 2009–2026 Ulrich Apel & kontributor KanjiVG) di bawah lisensi **Creative Commons Attribution-ShareAlike 3.0 (CC BY-SA 3.0)**. File turunan `src/data/strokeOrder.json` juga tersedia di bawah lisensi CC BY-SA 3.0.
- **Algoritma Spaced Repetition:** [`ts-fsrs`](https://github.com/open-spaced-repetition/ts-fsrs) (Lisensi MIT).
- **Font:** Plus Jakarta Sans, Noto Sans JP, Klee One, dan JetBrains Mono melalui Google Fonts (SIL Open Font License 1.1).
- **Sumber Edukasi & Budaya Jepang:** The Japan Foundation (IRODORI), NHK WORLD-JAPAN (Easy Japanese), JNTO, JASSO (*Job Hunting Guide for International Students 2027*), MOFA, Tokyo Metropolitan Government (*Tokyo Bousai*), City of Yokohama, dan Shibuya City.
