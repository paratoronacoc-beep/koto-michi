# KotoMichi (ことみち) — Japanese Learning Ecosystem (V2)

**KotoMichi (ことみち — "Jalan Bahasa")** adalah aplikasi web **local-first Progressive Web App (PWA)** untuk mempelajari bahasa dan budaya Jepang secara terstruktur bagi pemula berbahasa Indonesia — dari 0 dasar hingga kosakata A1–A2, percakapan praktis, dan kesiapan hidup/bekerja di Jepang.

Dirancang dengan identitas visual *Japanese editorial workbook* ("Washi & Sumi Editorial") yang bersih, tenang, responsif di mobile maupun desktop, tanpa akun wajib, tanpa iklan, dan tanpa statistik atau leaderboard palsu.

---

## Fitur Utama (V1 + V2)

1. **Streak Dashboard & Activity Heatmap (Kalender Lokal)** — Menghitung *current streak*, *longest streak*, progres target fokus harian (default 15 menit, dapat diatur 5/10/15/20/30/45 menit), kalender mingguan Senin–Minggu, *heatmap* aktivitas 12 minggu ala GitHub, serta **11 Achievement Streak & Jam Belajar** yang hanya terbuka dari data terverifikasi. Seluruh tanggal memakai kalender lokal IANA (`Intl.DateTimeFormat`) — tidak memakai tanggal UTC.
2. **Koto Focus — Study Timer & Study Statistics** — Timer belajar akurat berbasis *timestamp* (kebal *throttling* `setInterval`) dengan 3 mode (**Pomodoro** 15/25/45/60m + kustom, **Stopwatch**, **Open Study**), 8 kategori belajar, jeda otomatis saat tab di *background* (`visibilitychange`), deteksi diam (*idle*) yang wajar, pemulihan sesi setelah refresh, pencegahan sesi duplikat, riwayat sesi transparan (dapat dihapus), dan halaman **Statistik Belajar** (filter Hari Ini / 7 Hari / 30 Hari / Semua Waktu, grafik mingguan SVG aktual, distribusi kategori, dan rekor pribadi).
3. **Koto Study League (Kompetisi Sehat & Privasi)** — Mode kompetisi **opt-in** berbasis waktu fokus terverifikasi dengan batas wajar **maksimal 180 menit/hari** (waktu aktual tetap ditampilkan terpisah), tampilan Harian/Mingguan/Bulanan/Pribadi/Teman, tanpa mengekspos email/ID, dukungan **Kartu Skor Teman (JSON tervalidasi)** untuk kompetisi antar-teman secara *local-first*, serta **0 data pengguna palsu**. Blueprint aturan keamanan cloud siap pakai tersedia di [`firestore.rules`](./firestore.rules) untuk aktivasi Firebase di masa mendatang.
4. **Kurikulum Hiragana & Katakana Lengkap + 10 Mode Latihan** — Seluruh 46 karakter dasar (*gojūon*), 25 *dakuten* & *handakuten*, *youon*, *sokuon* (`っ`/`ッ`), *chōon* (`ー`), aturan bunyi, kata serapan modern (`コーヒー`, `テレビ`, `コンピューター`, `アイスクリーム`, `スマートフォン`), serta 10 mode latihan pengenalan + ulasan FSRS.
5. **Kana Writing Lab (KanjiVG CC BY-SA 3.0)** — Kanvas tulis tangan interaktif (**Mouse, Touchscreen, Stylus**) dengan animasi urutan goresan terverifikasi (161 karakter KanjiVG), 3 mode (**Terpandu**, **Latihan**, **Uji Ingatan**), Undo/Redo/Clear/Show Example, dan evaluasi geometris goresan yang jujur.
6. **Spaced Repetition (FSRS) & Pusat Ulasan Harian** — Penjadwalan modern berbasis `ts-fsrs` (4 status: *Baru → Belajar → Ulasan → Dikuasai*) untuk Hiragana, Katakana, sekaligus seluruh 260 kosakata.
7. **Kosakata Dasar (260 Kata · 26 Kategori · 10 Unit A1–A2)** — Terkurasi dengan kanji, kana, toggle romaji, arti bahasa Indonesia, tingkat kesopanan, catatan pemakaian, contoh kalimat + audio, target kosakata harian, **Favorit (★)**, **Kata Sulit otomatis**, dan studio latihan **7 mode** (Flashcard SRS, JP→ID, ID→JP, Baca Kana, Dengar, Lengkapi Kalimat, Tantangan Acak).
8. **Percakapan (15 Dialog + 4 Roleplay) & Tata Bahasa Fondasi (14 Topik)** — 7 salam harian, **Self Introduction Builder**, 15 dialog situasional nyata (perkenalan, asal & hobi, restoran, konbini, arah, beli tiket, naik kereta, harga, waktu, minta bantuan, kampus, kantor, keterlambatan, permintaan maaf), 12 latihan interaktif, 4 roleplay multi-langkah, serta 14 topik tata bahasa pemula (`A は B です`, `はじめまして`, `です/ではありません`, `は/も/の/か/を/に/で`, `これ/それ/あれ`, kata kerja `ます`, kata sifat `い/な`, `〜ください`, angka & *counters*).
9. **Japanese Culture Academy (26 Materi Bersumber Resmi + 7 Simulasi Interaktif)** — Mencakup 6 kategori (**Kehidupan Harian**, **Etika Sosial**, **Pemilahan Sampah** dengan penanda perbedaan wilayah Yokohama/Shibuya, **Transportasi Kereta & Shinkansen**, **Kesiapsiagaan Gempa & Tsunami** JMA/Tokyo Bousai, dan **Budaya & Hukum Kerja Jepang** Hō-Ren-Sō/Shūkatsu/MHLW) plus 7 simulasi pengambilan keputusan interaktif.
10. **Migrasi Data Aman (v1 → v2), Export/Import & Offline PWA** — Migrasi otomatis non-destruktif dari v1 ke v2 dengan cadangan `kotomichi_backup_v1`, kompatibilitas impor file v1 & v2, validasi keamanan ketat (batas 2 MB & proteksi *prototype pollution*), serta Service Worker offline caching.

---

## Teknologi

- **Framework:** React 19 + TypeScript 6 + Vite 8
- **Routing:** `react-router-dom` (`HashRouter` untuk kompatibilitas static hosting & offline PWA)
- **Spaced Repetition:** `ts-fsrs` (MIT)
- **Styling:** Modular Vanilla CSS Design System ("Washi & Sumi Editorial") mode Terang & Gelap
- **Ikon:** `lucide-react`
- **Audio:** Web Speech API (`ja-JP`) dengan kontrol Play/Pause/Replay/Speed + fallback offline Web Audio chimes
- **PWA:** `vite-plugin-pwa` (Workbox)
- **Testing:** Vitest + Testing Library + jsdom

---

## Struktur Project

```text
koto-michi/
├── README.md                 # Ringkasan produk, fitur, setup, dan atribusi
├── ARCHITECTURE.md           # Arsitektur V2, skema data v2, migrasi, timer, league & design system
├── RESEARCH_NOTES.md         # Riset 8 repo GitHub, lisensi, UI/UX, & sumber resmi (V1 + V2)
├── DEPLOYMENT.md             # Evaluasi platform, panduan GitHub Pages & kesiapan Firebase
├── CHANGELOG.md              # Catatan perubahan V1.0.0 -> V2.0.0 & laporan QA
├── firestore.rules           # Blueprint Security Rules Cloud Firestore untuk Study League cloud opt-in
├── public/                   # Favicon & ikon PWA SVG
├── src/
│   ├── components/           # Layout, ActivityHeatmap, AudioButton, StrokeOrderPlayer, KanaQuizStudio, KanaModuleView, PwaUpdatePrompt
│   ├── context/              # AppContext (state global v2, IndexedDB + migrasi, FSRS, streak, timer, league)
│   ├── data/
│   │   ├── vocab/            # categories.ts (26 kategori / 10 unit), part1.ts, part2.ts, part3.ts (260 kata)
│   │   ├── culture/          # refs.ts, dailyAndSocial.ts, wasteAndTransport.ts, disasterAndWorkplace.ts (26 artikel), simulations.ts (7 simulasi)
│   │   ├── hiragana.ts       # 46 dasar, 25 dakuten/handakuten, 33 youon, aturan bunyi
│   │   ├── katakana.ts       # 46 dasar, 25 dakuten/handakuten, youon/serapan, chōon, perbandingan
│   │   ├── strokeOrder.json  # 161 karakter SVG stroke paths KanjiVG (CC BY-SA 3.0)
│   │   ├── conversation.ts   # 7 salam, Builder options, 15 dialog, 12 latihan, 4 roleplay
│   │   ├── grammar.ts        # 14 fondasi tata bahasa pemula
│   │   └── curriculum.ts     # Jalur belajar 6 tahap & milestone penguasaan
│   ├── pages/                # 13 halaman aplikasi (Beranda, Jalur, Koto Focus, Study League, Hiragana, Katakana, Writing Lab, Kosakata, Percakapan, Culture Academy, Ulasan, Progres, Pengaturan)
│   ├── services/             # dateUtils.ts, migration.ts, streak.ts, timer.ts, league.ts, srs.ts, storage.ts, writingEvaluator.ts, speech.ts, dataTransfer.ts
│   ├── styles/               # tokens.css, base.css, layout.css, components.css
│   ├── test/                 # dataIntegrity.test.ts, services.test.ts, v2Features.test.ts, appRender.test.tsx
│   └── types/                # Definisi tipe TypeScript domain V2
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

# 3. Jalankan pengujian lengkap (28 tes unit & integritas + typecheck + lint + build)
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
