# ARCHITECTURE & DESIGN SYSTEM — KotoMichi V2.2 (ことみち)

Dokumen ini mendefinisikan arsitektur produk, skema data v1→v2→v3 beserta migrasi non-destruktif, sistem tanggal kalender lokal, mesin *Streak*, *Koto Focus Timer*, *Koto Study League*, sistem Kana lengkap V2.1, platform Membaca/Kanji/Latihan/JLPT N5–N4 & Mobile Landscape V2.2, keamanan, serta spesifikasi **Design System ("Washi & Sumi Editorial")**.

---

## 1. Visi Produk & Prinsip Arsitektur V2

- **Identitas Brand:** **KotoMichi (ことみち)** — *こと* (kata/bahasa) + *みち* (jalan/jalur).
- **Evolusi V2:** Mempertahankan 100% fitur fondasi V1 (Hiragana, Katakana, Writing Lab KanjiVG, FSRS, Self Intro Builder) sekaligus mengembangkan KotoMichi menjadi **ekosistem pembelajaran bahasa & budaya Jepang** yang terukur (Streak, Focus Timer, Study Statistics, Study League opt-in, 260 kosakata, 26 materi Culture Academy + 7 simulasi, 15 dialog + 4 roleplay, dan 14 tata bahasa fondasi).
- **Prinsip Inti:**
  1. **Local-First & Zero-Friction:** Semua fitur pembelajaran berjalan penuh offline di browser via IndexedDB (+ fallback `localStorage`) tanpa akun wajib.
  2. **Kalender Lokal Akurat:** Seluruh perhitungan Streak, Heatmap, Statistik Harian/Mingguan/Bulanan, dan nama file ekspor memakai zona waktu IANA pengguna (`Intl.DateTimeFormat('en-CA', { timeZone })`) — **dilarang** memakai tanggal UTC (`toISOString().slice(0, 10)`).
  3. **Integritas Data & Kejujuran Produk:** Zero angka contoh, zero pengguna leaderboard palsu, validasi ketat pada import JSON maupun kartu teman Study League, serta dokumentasi eksplisit batas validasi sisi klien.

---

## 2. Information Architecture & Sitemap (13 Halaman)

Routing memakai `HashRouter` agar seluruh *deep link* bekerja 100% stabil di static hosting (GitHub Pages) dan mode offline PWA.

| Route | Halaman | Tujuan Utama |
|-------|---------|--------------|
| `/` | **Beranda (Dashboard + Streak)** | Streak Dashboard (current/longest streak, progres menit fokus hari ini, kalender Senin–Minggu), Heatmap 12 minggu, ringkasan Kana/Fokus/Kosakata, rekomendasi kontekstual, dan tabel progres baris Kana. |
| `/jalur` | **Jalur Belajar (Learning Path)** | Peta progresif 6 tahap dari Hiragana hingga Culture Academy. |
| `/fokus` | **Koto Focus — Study Timer** | Timer akurat berbasis *timestamp* (Pomodoro 15/25/45/60m + kustom, Stopwatch, Open Study), 8 kategori, auto-pause background tab, idle detection, pemulihan reload, ringkasan akhir sesi, dan riwayat sesi transparan. |
| `/liga` | **Koto Study League** | Kompetisi sehat **opt-in** berbasis menit fokus (batas wajar 180 menit/hari), tab Pribadi/Harian/Mingguan/Bulanan/Teman, ekspor/impor Kartu Skor Teman JSON (tanpa email/ID), dan nol pengguna fiktif. |
| `/hiragana` | **Modul Hiragana** | 46 dasar, 25 dakuten/handakuten, 33 youon, aturan bunyi, stroke order, flashcard, & 10 mode kuis. |
| `/katakana` | **Modul Katakana** | 46 dasar, 25 dakuten/handakuten, youon/serapan, chōon `ー`, perbandingan Hiragana vs Katakana, kata serapan, & 10 mode kuis. |
| `/menulis` | **Kana Writing Lab** | Kanvas tulis tangan (Mouse/Touch/Stylus), animasi stroke order KanjiVG (161 huruf), 3 mode (Terpandu/Latihan/Uji Ingatan), dan evaluasi geometris goresan. |
| `/kosakata` | **Kosakata (260 Kata)** | 10 unit bertahap, 26 kategori (A1–A2), target harian, Favorit, Kata Sulit SRS, dan studio latihan 7 mode (Flashcard FSRS, JP→ID, ID→JP, Baca, Dengar, Lengkapi Kalimat, Tantangan Acak). |
| `/percakapan` | **Percakapan & Tata Bahasa** | 7 salam, Self Introduction Builder, 15 dialog situasional, 14 fondasi tata bahasa, 12 latihan interaktif, & 4 roleplay multi-langkah. |
| `/budaya` | **Japanese Culture Academy** | 26 artikel bersumber resmi lintas 6 kategori + skenario interaktif di tiap artikel + hub khusus 7 Simulasi Interaktif (Pemilahan Sampah, Hō-Ren-Sō, Etika Sosial, Kereta, Konbini, Apartemen, Gempa/Tsunami). |
| `/ulasan` | **Pusat Ulasan (Daily Review)** | Antrean ulasan FSRS hari ini (Hiragana, Katakana, & Kosakata) + filter item rawan keliru. |
| `/progres` | **Progres & Statistik Belajar** | Study Statistics berfilter (Hari Ini/7h/30h/Semua), grafik mingguan SVG aktual, distribusi kategori, Heatmap 12 minggu, 11 Achievement Streak/Jam Belajar, Milestones, trouble items, Writing Lab, & riwayat 14 hari. |
| `/pengaturan` | **Pengaturan & Data** | Tema Washi/Sumi, font Kana, Romaji, **Zona Waktu lokal**, target fokus & kosakata harian, pengaturan idle/background timer, audio `ja-JP`, Export/Import JSON v1 & v2, Reset data, & atribusi lisensi. |

---

## 3. Arsitektur Data, Skema v2 & Migrasi Non-Destruktif

### Pemisahan Modul Data (`src/data/`)
- `hiragana.ts` & `katakana.ts`: master data Kana.
- `strokeOrder.json`: 161 karakter SVG stroke order dari KanjiVG (CC BY-SA 3.0).
- `vocab/categories.ts`, `part1.ts`, `part2.ts`, `part3.ts` + barrel `vocabulary.ts`: 260 kosakata terkurasi (26 kategori, 10 unit) dirancang modular agar mudah berkembang ke 500–1.000 entri.
- `culture/refs.ts`, `dailyAndSocial.ts`, `wasteAndTransport.ts`, `disasterAndWorkplace.ts`, `simulations.ts` + barrel `culture.ts`: 26 artikel + 7 simulasi dengan registri referensi resmi terpusat.
- `conversation.ts` & `grammar.ts`: 15 dialog, 12 latihan, 4 roleplay, 14 tata bahasa.

### Skema State Pengguna (`UserProgressState` v2)
- `version: 2`
- **Preserved V1 Fields (100% dipertahankan):** `srsCards`, `writingStats`, `completedLessons`, `completedCultureQuizzes`, `activityLog`, `totalXp`, `lastVisited`, `selfIntroDraft`, `settings` (dasar).
- **V2 Expansion Fields:**
  - `completedCultureScenarios: Record<string, { score; total; completedAt }>`
  - `completedVocabUnits: number[]`
  - `favoriteVocabIds: string[]`
  - `studySessions: StudySession[]` (`id`, `category`, `mode`, `plannedDurationSeconds`, `startTimestamp`, `endTimestamp`, `focusedSeconds`, `completed`, `timeZone`, `dateKey`, `source`)
  - `activeTimerSnapshot: ActiveTimerSnapshot | null` (pemulihan timer setelah refresh)
  - `leagueProfile: LeagueProfile` (`optedIn`, `displayName`, `avatarSeal`, `joinedAt`, `friends[]`)
  - `settings` tambahan: `dailyFocusMinutesGoal` (default `15`), `dailyVocabGoal` (default `10`), `timeZone` (IANA default perangkat), `timerIdleMinutes` (default `10`), `pauseOnHiddenTab` (default `true`).

### Mekanisme Migrasi (`src/services/migration.ts`)
1. Saat memuat dari IndexedDB / `localStorage` atau mengimpor cadangan JSON v1, `migrateProgressState()` mendeteksi `version < 2`.
2. Sebelum upgrade, salinan mentah v1 otomatis dibackup ke `localStorage['kotomichi_backup_v1']` (non-destruktif, tidak menimpa backup pertama).
3. Seluruh kartu SRS, statistik Writing Lab, progres budaya/pelajaran, XP, draf perkenalan, dan pengaturan v1 digabung utuh dengan nilai default aman field v2, serta deduplikasi ID sesi.

---

## 4. Mesin Inti V2 (`src/services/`)

### A. Local Calendar Date (`dateUtils.ts`)
- `getLocalDateKey(date, timeZone)` memakai `Intl.DateTimeFormat('en-CA', { timeZone })` sehingga menghasilkan `YYYY-MM-DD` tepat sesuai kalender lokal pengguna di lintas zona waktu (`Asia/Jakarta`, `Asia/Tokyo`, `America/Los_Angeles`, dll.).
- Aritmetika hari (`addDaysToDateKey`, `getCurrentWeekKeys` Senin–Minggu) dilakukan secara murni pada komponen kalender `YYYY-MM-DD` tanpa terpengaruh DST atau geseran UTC.

### B. Streak & 11 Achievements (`streak.ts`)
- Kualifikasi hari streak mensyaratkan `focusedSeconds >= dailyFocusMinutesGoal * 60` (menjumlahkan beberapa sesi dalam satu tanggal lokal). Membuka halaman dashboard semata tidak pernah dihitung sebagai streak.
- Selama hari berjalan belum berakhir dan hari kemarin sudah tercapai, streak berjalan tetap terjaga (non-punitif) hingga batas tengah malam lokal.
- 11 achievement (`ach-first-day`, `ach-3-day`, `ach-7-day`, `ach-14-day`, `ach-30-day`, `ach-60-day`, `ach-100-day`, `ach-monthly`, `ach-5-hours`, `ach-10-hours`, `ach-50-hours`) dihitung deterministik dari data aktual.

### C. Timestamp-Accurate Focus Timer (`timer.ts`)
- Durasi berjalan selalu dihitung dari `accumulatedMs + (nowMs - runningSinceMs)`, bukan penambahan `+1` pada `setInterval`, sehingga kebal *background throttling* browser.
- Listener `visibilitychange` menjeda timer otomatis saat tab disembunyikan (`pausedReason: 'background'`).
- Deteksi diam (*idle detection*) melacak interaksi pengguna dan hanya menjeda setelah ambang wajar yang dapat diatur pengguna (default 10 menit, bisa dimatikan).
- `activeTimerSnapshot` disimpan ke penyimpanan lokal agar sesi dapat dipulihkan jika tab tidak sengaja di-refresh.

### D. Study League & Blueprint Cloud (`league.ts`, `firestore.rules`)
- **Mode Aktif Saat Ini (Local-First):** Opt-in penuh, Peringkat Pribadi + Peringkat Teman melalui ekspor/impor **Kartu Skor Teman (JSON tervalidasi)**.
- **Fair Competition:** Batas maksimal **180 menit fokus/hari** yang dihitung ke peringkat (waktu aktual tetap ditampilkan terpisah), deduplikasi `sessionId`, serta reset otomatis periode Harian/Mingguan/Bulanan berdasarkan `periodDateKey`.
- **Privasi:** Menolak alamat email (`@`) pada nama tampilan, tidak pernah menyertakan email atau UID pada kartu bagikan, dan menyediakan tombol hapus profil kompetisi kapan saja.
- **Kesiapan Cloud Backend:** File [`firestore.rules`](./firestore.rules) menyediakan aturan keamanan produksi untuk koleksi `leagueProfiles` dan `leagueDailyTotals` (authenticated-only, own-document write, 180-minute daily cap enforced in rules, zero email/PII fields) apabila Firebase Authentication & Cloud Firestore dihubungkan pada fase cloud mendatang.

---

## 5. Design System ("Washi & Sumi Editorial")

- **Palet Terkendali:** Kertas Washi (`#F9F7F2` terang) & Tinta Sumi (`#14171B` gelap), aksen Ai Indigo (`#1E4068`), Stempel Vermilion (`#C13C2F`), Matcha (`#2A6B4A`), dan Amber (`#9F5E15`).
- **Heatmap Intensity Scale:** 4 tingkat warna kontras adaptif (`.heatmap-lvl-0` s.d. `.heatmap-lvl-3`) untuk mode terang maupun gelap.
- **Anti-AI-Slop & Mobile-First:** Tanpa gradient ramai, tanpa glassmorphism, tanpa emoji pengganti ikon sistem (seluruh ikon memakai `lucide-react`), proteksi zero horizontal overflow pada layar 390px (`min-width: 0; max-width: 100%; overflow-wrap: anywhere`).

---

## 6. Arsitektur Sistem Kana Lengkap V2.1

- **Dataset Terstruktur (`src/data/hiragana.ts`, `src/data/katakana.ts`):** Memisahkan secara eksplisit `BASIC` (46), `DAKUTEN_ONLY` (20), `HANDAKUTEN` (5), `YOUON_BASIC` (21), `VOICED_YOUON` (12 standar + 3 D-row langka bertanda `isRare`), dan `SPECIAL` (`っ`/`ゔ` pada Hiragana; `ッ`, `ー`, `ヴ`, serta 15 kombinasi bunyi asing `ファ–ヴォ` bertanda `isAdvanced` pada Katakana), dengan `counterpart` dua arah serta mempertahankan seluruh ID V1/V2 agar progres lama tidak hilang.
- **Kurikulum 9 Pelajaran (`src/data/kanaLessons.ts` & `src/components/KanaLessonFlow.tsx`):** Menyajikan alur pembelajaran progresif dari pengantar dakuten, baris G/Z/D/B (termasuk kaidah resmi `ぢ`/`づ` pada `ちぢむ`/`つづく`), handakuten baris P dengan perbandingan 3 jalur (`Basic | Dakuten | Handakuten`), latihan gabungan, Yōon + kontras ukuran normal vs kecil (`きや vs きゃ`), hingga pelajaran opsional ke-9 (tidak memblokir kelulusan modul dasar).
- **Mesin Kuis Deterministik 12 Mode (`src/services/kanaQuizEngine.ts`):** Menggunakan PRNG *seeded* (Mulberry32) sehingga 100% murni (kompatibel React 19 ESLint) dan dapat diuji unit; menjamin 4 pilihan bebas duplikasi pada seluruh 12 mode pengenalan beserta penjelasan bahasa Indonesia di setiap soal.
- **Kana Writing Lab & Multi-Glyph KanjiVG (`src/components/StrokeOrderPlayer.tsx`, `src/pages/WritingLabPage.tsx`):** Menganimasikan kedua glyph penyusun kombinasi Yōon/serapan (`ぎゃ`, `ピュ`, `ファ`) secara berurutan dari data KanjiVG asli, serta menampilkan referensi bentuk jujur tanpa nomor goresan buatan untuk `ヴ`/`ゔ` yang memang belum tersedia di KanjiVG.
- **Progres Granular Mandiri (`src/services/kanaProgress.ts`):** Menghitung status SRS (*New/Learning/Review/Mastered*) secara independen per kelompok (Dasar, Dakuten, Handakuten, Yōon Dasar, Voiced Yōon, Lanjutan Opsional) — penguasaan huruf dasar (`か`) tidak pernah otomatis menandai variasinya (`が`/`ぱ`) sebagai dikuasai.

---

## 7. Arsitektur Platform Membaca, Latihan & Persiapan JLPT V2.2

V2.2 memperluas KotoMichi dari 13 halaman menjadi **18 halaman** tanpa mengubah fitur atau URL produksi yang sudah ada, sambil meningkatkan kenyamanan **Mobile Landscape** dan persiapan **JLPT N5 & N4**.

### 7.1 Penambahan Sitemap (+5 Halaman Baru, Total 18 Halaman)

| Route | Halaman | Tujuan Utama |
|-------|---------|--------------|
| `/membaca` | **Japanese Reading Lab** | 6 level bacaan progresif (Level 0 Kana s.d. Level 5 JLPT N4), 26 bacaan, tampilan dua panel landscape (`.reading-split`), kontrol ukuran font, toggle Furigana/Romaji/Terjemahan, glosarium klik-simpan ke Personal Vocabulary Notebook, highlight kalimat, 7 jenis soal pemahaman, dan Reading Comprehension Analytics. |
| `/kanji` | **Kanji Studio** | 100 Kanji terkurasi dalam 10 unit (20 Pemula, 40 N5, 40 N4), pemisahan tegas penguasaan Kanji individual vs kosakata majemuk, integrasi FSRS (`itemType: 'kanji'`), 5 mode latihan, dan kanvas latihan tulis responsif dengan panduan proporsi Kyōkasho jujur (tanpa nomor goresan buatan). |
| `/latihan` | **Koto Practice Center** | 12 kategori latihan × 6 mode (Learning, Test, Timed, Daily Challenge, Weakness, Random), Daily Practice Mix, **Mistake Notebook** lintas kategori, dan **Personal Vocabulary Notebook**. |
| `/jlpt` | **JLPT N5 & N4 Preparation** | Roadmap bertahap N5 (9 langkah) & N4 (8 langkah), indikator kesiapan N4 berbasis progres aktual (tidak menganggap pengguna siap hanya karena membuka menu), **Diagnostic Assessment** 12 soal, Study Planner terhubung Koto Focus/Streak, dan rujukan resmi JEES/JLPT. |
| `/ujian` | **JLPT Mock Examination** | Simulasi ujian resmi N5 (`20m / 40m / 30m`) & N4 (`25m / 55m / 35m`) dalam 5 mode, timer countdown berbasis timestamp (tahan reload & rotasi), zero-spoiler selama ujian, layout dua panel `.exam-split`, flag & navigator soal, proteksi keluar & submit ganda, serta laporan hasil 4 keterampilan + review kesalahan. |

### 7.2 Skema State v3 & Migrasi Lossless (`v1/v2 → v3`)

- **`CURRENT_SCHEMA_VERSION = 3`** pada [`src/services/migration.ts`](./src/services/migration.ts).
- **Backup otomatis non-destruktif:** State v1 dicadangkan ke `kotomichi_backup_v1` dan state v2 ke `kotomichi_backup_v2` sebelum peningkatan skema; ekspor/impor JSON mendukung format v1, v2, dan v3 secara penuh.
- **Field baru di v3 (`src/types/index.ts`):**
  - `readingProgress`: riwayat penyelesaian bacaan, akurasi, waktu rata-rata per soal, dan kesulitan per jenis pertanyaan.
  - `mistakeNotebook`: daftar kesalahan terstruktur per kategori (`kana`, `vocab`, `kanji`, `grammar`, `reading`, `listening`) yang dapat ditandai selesai atau diulang.
  - `vocabNotebook`: buku catatan kata pribadi dengan pencarian, penambahan manual, dan status penguasaan.
  - `mockExamHistory` & `activeMockExam`: riwayat ujian tersimpan serta snapshot ujian aktif (`sectionEndsAtMs`, jawaban, flag, soal aktif) untuk pemulihan penuh saat refresh atau rotasi layar.
  - `diagnosticResult` & `studyPlan`: hasil asesmen diagnostik awal serta target belajar terhubung ke Focus Timer dan Streak.
  - Kategori Focus Timer diperluas dengan `kanji`, `reading`, dan `jlpt`.

### 7.3 Arsitektur Mobile Landscape & Ketahanan Rotasi

- **Viewport & Safe Area (`index.html`, `src/styles/layout.css`, `src/styles/components.css`):** Menggunakan `viewport-fit=cover`, `100vh` + `100dvh`, serta `env(safe-area-inset-*)` agar konten tidak tertutup notch/home-indicator.
- **Media Query Khusus Short Landscape:** `@media (orientation: landscape) and (max-height: 540px)` menyembunyikan bottom navigation 64px, menampilkan topbar ringkas 44px dengan 6 tautan cepat `.landscape-quick-nav` (dengan aturan adaptif tambahan `max-width: 720px` agar tetap 0px overflow hingga layar `640×360`), serta mengaktifkan split panel dua kolom (`.reading-split`, `.exam-split`, `.writing-landscape-grid`) dengan panel scroll internal `.landscape-scroll-pane` dan target sentuh minimal `44×44px`.
- **Ketahanan Rotasi:**
  - `WritingLabPage.tsx` dan `KanjiPage.tsx` memakai `ResizeObserver` + listener `orientationchange` untuk memetakan ulang skala kanvas tanpa menghapus goresan yang sedang digambar.
  - `MockExamPage.tsx` menyimpan snapshot ujian (jawaban, flag, indeks soal, timestamp akhir seksi) di state & penyimpanan lokal sehingga orientasi portrait ↔ landscape maupun reload halaman tidak mereset timer atau jawaban.

### 7.4 Bank Soal Orisinal & Mesin Evaluasi JLPT (`src/data/jlpt/`, `src/services/jlptEngine.ts`)

- **Cakupan Bank Soal Terkurasi:** 130 soal unik N5 + 130 soal unik N4 (**260 soal total**), 26 bacaan Reading Lab (termasuk 10 bacaan N5 & 10 bacaan N4), dan 20 naskah Listening (10 N5 + 10 N4), seluruhnya orisinal berbahasa Jepang natural dengan pembahasan bahasa Indonesia (bukan salinan bank soal resmi JLPT).
- **Evaluasi Jujur (Non-IRT Disclaimer):** Karena JLPT resmi menggunakan *Item Response Theory (IRT)* scaled scoring (2 seksi penilaian resmi dari 3 seksi ujian pada N5/N4), `jlptEngine.ts` menampilkan **Practice Accuracy**, performa per 4 keterampilan, dan **Readiness Indicator** dengan penegasan eksplisit bahwa hasil latihan bukan nilai resmi JLPT.
