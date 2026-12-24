# KotoMichi (ことみち) — Japanese Learning & JLPT N5/N4 Platform (V2.2)

**KotoMichi (ことみち — "Jalan Bahasa")** adalah aplikasi web **local-first Progressive Web App (PWA)** untuk mempelajari bahasa dan budaya Jepang secara terstruktur bagi pembelajar berbahasa Indonesia — mulai dari nol (Hiragana, Katakana, & menulis tangan), membaca bertahap (**Japanese Reading Lab**), **100 Kanji**, **260 kosakata**, percakapan praktis, budaya & etika kerja Jepang, hingga **Persiapan & Simulasi Ujian JLPT N5/N4**.

Dirancang dengan identitas visual *Japanese editorial workbook* ("Washi & Sumi Editorial") yang optimal di Desktop, Tablet, Mobile Portrait, maupun **Mobile Landscape** (`844×390`, `915×412`, `800×360`, `640×360`), tanpa akun wajib, tanpa iklan, dan tanpa nilai atau leaderboard palsu.

---

## Fitur Utama (V1 + V2 + V2.1 + V2.2)

1. **Optimasi Mobile Landscape Khusus (V2.2)** — Bilah navigasi atas ringkas (`44px`) dengan navigasi cepat 6 tautan (menyembunyikan bottom nav pada layar horizontal pendek), tata letak dua panel horizontal sejajar untuk **Reading Lab**, **JLPT Mock Exam**, dan **Writing Lab**, target sentuh `≥ 44px`, dukungan `100dvh` & `safe-area-inset-*`, serta ketahanan penuh terhadap rotasi layar tanpa mereset timer ujian atau goresan kanvas.
2. **Japanese Reading Lab (V2.2 — 6 Level · 26 Bacaan)** — Progresif dari Level 0 (Kana), Level 1 (Kosakata Dasar), Level 2 (Kalimat Sederhana), Level 3 (Paragraf Pemula), Level 4 (**10 bacaan JLPT N5**), hingga Level 5 (**10 bacaan JLPT N4**). Dilengkapi pengatur ukuran font, toggle `ふりがな`/Romaji/Terjemahan, klik kosakata untuk simpan ke **Buku Kosakata Pribadi**, bookmark kalimat, kuis pemahaman 7 tipe soal, dan **Analitik Membaca**.
3. **Kanji Learning Studio (V2.2 — 100 Kanji · 10 Unit)** — 20 Kanji Pemula, 40 Kanji JLPT N5, dan 40 Kanji JLPT N4 dengan Onyomi/Kunyomi, kosakata majemuk nyata, kalimat konteks + audio, FSRS Daily Review, 5 mode kuis, dan kanvas latihan menulis berpanduan Kyōkasho jujur.
4. **Persiapan JLPT N5/N4 & Simulasi Ujian Mock Exam (V2.2 — 260 Soal Orisinal + 20 Skrip Audio)** — Peta belajar 9 tahap N5 & 8 tahap N4 dengan **Indikator Kesiapan N4 jujur**, **Tes Diagnostik 12 soal**, **Study Planner**, serta **JLPT Mock Exam** berdurasi resmi JEES 2026 (N5 `20/40/30 mnt`; N4 `25/55/35 mnt`), timer *timestamp* anti-reset, flag & navigator soal, laporan 4 keterampilan, standar kelulusan resmi + penafian *IRT scaled scoring*, dan ulasan kesalahan lengkap.
5. **Koto Practice Center, Daily Practice Mix & Buku Catatan (V2.2)** — **12 kategori latihan × 6 mode** (*Learning*, *Test*, *Timed Challenge*, *Daily Challenge*, *Weakness*, *Random*), **Daily Practice Mix**, **Buku Kesalahan (Mistake Notebook)** otomatis, dan **Buku Kosakata Pribadi**.
6. **Sistem Pembelajaran Hiragana & Katakana Lengkap (V2.1)** — 234 entri Kana (46 dasar, 20 dakuten, 5 handakuten, 36 yōon, sokuon, chōon, dan 15 kombinasi kata serapan Katakana), 9 pelajaran bertahap, tabel 6 kelompok + perbandingan langsung, serta studio kuis 12 mode.
7. **Kana Writing Lab (KanjiVG CC BY-SA 3.0)** — Kanvas tulis tangan interaktif (Mouse, Touch, Stylus) tahan rotasi layar dengan animasi urutan goresan KanjiVG (termasuk kombinasi 2 huruf) dan 3 mode (*Terpandu*, *Latihan*, *Uji Ingatan*).
8. **Streak Living Flame, Koto Focus Timer & Study League (V2 + V2.1.1)** — Streak berbasis kalender lokal IANA dengan animasi medali api hidup, heatmap 12 minggu, 11 achievement terverifikasi, timer belajar berbasis *timestamp* (11 kategori), serta Study League opt-in berprivasi (batas 180 mnt/hari, nol data palsu).
9. **Kosakata (260 Kata), Percakapan (15 Dialog + 4 Roleplay), Tata Bahasa (14 Topik) & Japanese Culture Academy (26 Artikel + 7 Simulasi)** — Kurikulum A1–A2 lengkap dengan sumber resmi Japan Foundation, NHK, JMA, dan MHLW.
10. **Migrasi Data Aman (`v1/v2 → v3`), Export/Import & Offline PWA** — Migrasi non-destruktif otomatis dengan cadangan `kotomichi_backup_v1`/`v2`, validasi keamanan ketat, dan Service Worker offline caching (60 *precache entries*).

---

## Teknologi

- **Framework:** React 19 + TypeScript 6 + Vite 8
- **Routing:** `react-router-dom` (`HashRouter` untuk kompatibilitas static hosting & offline PWA)
- **Spaced Repetition:** `ts-fsrs` (MIT)
- **Styling:** Modular Vanilla CSS Design System ("Washi & Sumi Editorial") mode Terang & Gelap + arsitektur Mobile Landscape
- **Ikon:** `lucide-react`
- **Audio:** Web Speech API (`ja-JP`) dengan kontrol kecepatan & cadangan transkrip aksesibilitas/offline
- **PWA:** `vite-plugin-pwa` (Workbox)
- **Testing:** Vitest + Testing Library + jsdom

---

## Struktur Project

```text
koto-michi/
├── README.md                 # Ringkasan produk V2.2, fitur, setup, dan atribusi
├── ARCHITECTURE.md           # Arsitektur V2.2, skema data v3, migrasi, landscape & design system
├── RESEARCH_NOTES.md         # Riset 8 repo GitHub, lisensi, UI/UX, & sumber resmi JLPT/JEES/Budaya
├── AUDIT_V22.md              # Audit internal pre-V2.2 & verifikasi resmi JEES 2026
├── DEPLOYMENT.md             # Evaluasi platform, panduan GitHub Pages & kesiapan Firebase
├── CHANGELOG.md              # Catatan perubahan V1.0.0 -> V2.0.0 -> V2.1.x -> V2.2.0
├── firestore.rules           # Blueprint Security Rules Cloud Firestore untuk Study League cloud opt-in
├── public/                   # Favicon & ikon PWA SVG
├── src/
│   ├── components/           # Layout (landscape quick-nav), StreakHeroCard, StreakFlameEmblem, ActivityHeatmap, AudioButton, StrokeOrderPlayer, KanaLessonFlow, KanaQuizStudio, KanaModuleView, PwaUpdatePrompt
│   ├── context/              # AppContext (state global v3, IndexedDB + migrasi, FSRS, streak, timer, league, JLPT, notebooks)
│   ├── data/
│   │   ├── jlpt/             # n5VocabGrammar.ts (80), n5ReadingListening.ts (50+10 audio), n4VocabGrammar.ts (80), n4ReadingListening.ts (50+10 audio), index.ts (spek JEES)
│   │   ├── kanji.ts          # 100 Kanji terkurasi dalam 10 unit (Pemula, N5, N4)
│   │   ├── readingPassages*.ts # 26 bacaan progresif Level 0–5 (termasuk 10 N5 & 10 N4)
│   │   ├── vocab/            # 260 kosakata terkurasi (26 kategori / 10 unit)
│   │   ├── culture/          # 26 artikel budaya bersumber resmi + 7 simulasi interaktif
│   │   ├── hiragana.ts & katakana.ts # 234 entri Kana lengkap + 9 pelajaran (kanaLessons.ts)
│   │   ├── strokeOrder.json  # 161 karakter SVG stroke paths KanjiVG (CC BY-SA 3.0)
│   │   └── conversation.ts, grammar.ts, curriculum.ts (9 tahap)
│   ├── pages/                # 18 halaman aplikasi (termasuk ReadingLabPage, KanjiPage, PracticeCenterPage, JlptPrepPage, MockExamPage)
│   ├── services/             # jlptEngine.ts, kanaProgress.ts, kanaQuizEngine.ts, dateUtils.ts, migration.ts (v3), streak.ts, timer.ts, league.ts, srs.ts, storage.ts, writingEvaluator.ts, speech.ts, dataTransfer.ts
│   ├── styles/               # tokens.css, base.css, layout.css (landscape system), components.css
│   ├── test/                 # v22Jlpt.test.ts, kanaV21.test.ts, dataIntegrity.test.ts, services.test.ts, v2Features.test.ts, appRender.test.tsx (43 tes)
│   └── types/                # Definisi tipe TypeScript domain V2.2
└── .github/workflows/        # CI/CD build, test, & deploy GitHub Pages
```

---

## Cara Menjalankan & Menguji Secara Lokal

Prasyarat: Node.js 20+ dan npm.

```bash
# 1. Install dependensi
npm install

# 2. Jalankan server pengembangan lokal
npm run dev

# 3. Jalankan pengujian lengkap (43 tes unit & integritas + typecheck + lint + build)
npm run test
npm run typecheck
npm run lint
npm run build
npm run preview
```

---

## Deployment

Aplikasi dibangun sebagai bundel statis dengan `base: './'` dan `HashRouter`. Workflow otomatis `.github/workflows/deploy-pages.yml` memublikasikan rilis terverifikasi ke **GitHub Pages** (`https://paratoronacoc-beep.github.io/koto-michi/`). Lihat [`DEPLOYMENT.md`](./DEPLOYMENT.md) untuk detail deployment serta panduan aktivasi opsional Firebase Hosting & Firestore Security Rules.

---

## Sumber Data & Atribusi Lisensi

- **Data Urutan Goresan (*Stroke Order*):** [KanjiVG](https://kanjivg.tagaini.net) (`KanjiVG/kanjivg`, Copyright © 2009–2026 Ulrich Apel & kontributor) — Lisensi **Creative Commons Attribution-ShareAlike 3.0 (CC BY-SA 3.0)**. File turunan `src/data/strokeOrder.json` didistribusikan dengan lisensi CC BY-SA 3.0 yang sama.
- **Spaced Repetition:** [`ts-fsrs`](https://github.com/open-spaced-repetition/ts-fsrs) (Lisensi MIT).
- **Font:** Plus Jakarta Sans, Noto Sans JP, Klee One, dan JetBrains Mono melalui Google Fonts (SIL Open Font License 1.1).
- **Sumber Primer Bahasa, Budaya, Keselamatan & Hukum Kerja Jepang (diverifikasi 23 Desember 2026):**
  - The Japan Foundation — *IRODORI: Japanese for Life in Japan*
  - NHK WORLD-JAPAN — *Easy Japanese*
  - Japan National Tourism Organization (JNTO) — *Customs & Etiquette*, *Food Etiquette*, *Train & Bus*, *JR Rail Pass*, *Konbini Guide*, *Emergencies*, *Safety Tips*
  - Japan Meteorological Agency (JMA) — *Earthquake Early Warning & Tsunami Warnings/Advisories*
  - Tokyo Metropolitan Government — *Disaster Preparedness Tokyo (Tokyo Bousai)*
  - Ministry of Foreign Affairs of Japan (MOFA) — *A Guide to Living in Japan*
  - Japan Student Services Organization (JASSO) — *Job Hunting Guide for International Students 2027*
  - Ministry of Health, Labour and Welfare (MHLW) — *Information on Labor Standards for Foreign Workers* & *Basic Knowledge of Labor Laws in Japan*
  - City of Yokohama & Shibuya City Office — *Garbage Sorting and Disposal Guides* (dicantumkan eksplisit sebagai contoh per wilayah)
