# Changelog — KotoMichi (ことみち)

Seluruh perubahan penting pada aplikasi **KotoMichi — Japanese Learning Companion** didokumentasikan secara kronologis di sini.

---

## [2.2.0] — 2026-12-24 (Mobile Landscape Optimization, Reading Lab, Kanji Studio, Practice Center & JLPT N5/N4 Platform)

### Ditambahkan & Ditingkatkan
- **Arsitektur Mobile Landscape Khusus (`viewport-fit=cover`, `env(safe-area-inset-*)`, `100dvh` + fallback):**
  - Menambahkan media query khusus `@media (orientation: landscape) and (max-height: 540px)` yang menyembunyikan bar navigasi bawah mobile (`64px`) dan menggantinya dengan bilah atas ringkas (`44px`) plus navigasi cepat 6 tautan (`Beranda · Membaca · Latihan · JLPT · Ujian · Tulis`) yang pas tanpa terpotong hingga layar `640×360`.
  - Tata letak dua panel horizontal sejajar (`.reading-split`, `.exam-split`, `.writing-landscape-grid`, `.landscape-split`) dengan panel gulir internal independen (`.landscape-scroll-pane`), target sentuh `≥ 44px`, dan header ujian ringkas 1 baris (`48px`).
  - **Ketahanan Rotasi Layar:** `WritingLabPage` menambahkan `ResizeObserver` + `orientationchange` agar kanvas HD tetap terkalibrasi tanpa kehilangan goresan saat HP diputar; `MockExamPage` menyimpan seluruh jawaban, flag, dan stempel waktu sesi secara persisten sehingga rotasi maupun *reload* halaman tidak pernah mereset timer atau jawaban.
- **Japanese Reading Lab (`/membaca` — 6 Tingkat · 26 Bacaan Terkurasi):**
  - Progresif dari **Level 0 (Kana Reading)**, **Level 1 (Basic Words)**, **Level 2 (Simple Sentences — termasuk pola `わたしはまいにちがっこうへいきます。`)**, **Level 3 (Beginner Paragraphs)**, **Level 4 (10 bacaan JLPT N5)**, hingga **Level 5 (10 bacaan JLPT N4: email kantor, aturan pemilahan sampah, etika kereta, perjalanan, konsultasi karier, esai memasak, magang Hō-Ren-Sō, klinik, latihan bencana, & surat kebiasaan belajar)**.
  - Dilengkapi pengaturan ukuran font Jepang (`A-/A+`), toggle `ふりがな` (Furigana), toggle Romaji (default mati pada Level 2–5 agar terbiasa membaca langsung), toggle Terjemahan, klik kosakata interaktif untuk simpan langsung ke **Buku Kosakata Pribadi**, sorot & tandai kalimat, kuis pemahaman 7 tipe soal, serta tab **Analitik Membaca** (akurasi, rata-rata waktu/soal, tipe soal yang sering salah, & rekomendasi bacaan berikutnya).
- **Kanji Learning Studio (`/kanji` — 100 Kanji Terkurasi · 10 Unit):**
  - 20 Kanji Pemula (Unit 1–2), 40 Kanji JLPT N5 (Unit 3–6), dan 40 Kanji JLPT N4 (Unit 7–10) lengkap dengan Onyomi, Kunyomi, arti Indonesia, jumlah goresan resmi, mnemonik, pemisahan tegas antara kanji tunggal vs kosakata majemuk nyata, kalimat contoh + audio, lompatan kanji terkait, integrasi FSRS (`itemType: 'kanji'` di Daily Review), **5 mode latihan interaktif**, serta **Kanvas Menulis Kanji** dengan panduan proporsi Kyōkasho yang jujur (tanpa mengarang urutan goresan).
- **Bank Soal Orisinal JLPT N5 & N4 (260 Soal Unik + 20 Skrip Audio):**
  - **JLPT N5 (130 soal unik + 10 skrip audio):** mencakup seluruh tipe resmi N5 (*Kanji Reading*, *Orthography*, *Context*, *Paraphrase*, *Sentence Grammar*, *Grammar Form*, *Sentence Composition ★*, *Text Grammar*, *Reading Short/Mid/Info Retrieval*, dan *Listening Task/Keypoints/Verbal/Quick*).
  - **JLPT N4 (130 soal unik + 10 skrip audio):** peningkatan kompleksitas nyata dengan **10 soal khusus N4 Penggunaan Kata (`用法` / Word Usage)**, pasif, kausatif, pengandaian, keigo dasar, susun kalimat ★ N4, wacana email/pengumuman, dan dialog audio kerja/harian.
- **Persiapan JLPT N5 & N4 (`/jlpt`), Tes Diagnostik & Study Planner:**
  - Peta belajar **9 tahap N5** & **8 tahap N4** lengkap dengan **Indikator Kesiapan N4 yang jujur** (dihitung dari penguasaan N5 aktual, bukan sekadar membuka menu).
  - **Tes Diagnostik 12 soal** untuk merekomendasikan titik awal belajar (dengan penafian bukan skor resmi JLPT) + **Study Planner** harian yang sinkron dengan target menit fokus & Streak.
- **JLPT Mock Examination System (`/ujian`) & Analitik Hasil:**
  - Mendukung JLPT N5 & N4 dengan 5 mode (*Full Mock Test*, *Vocabulary*, *Grammar & Reading*, *Listening*, *Custom Practice*), durasi resmi JEES 2026 (**N5: 20/40/30 mnt**, **N4: 25/55/35 mnt**), timer *countdown* berbasis *timestamp*, tanpa bocoran jawaban saat ujian aktif, navigasi status soal (*dijawab / kosong / ditandai / aktif*), konfirmasi keluar, serta pencegahan *double submit*.
  - Laporan hasil mendalam: akurasi latihan, 4 keterampilan (*Kosakata, Tata Bahasa, Membaca, Mendengarkan*), keterampilan terkuat/terlemah, penjelasan transparan **3 bagian ujian vs 2 bagian skor resmi**, standar lulus resmi (**N5: 80/180**, **N4: 90/180**; **38/120** & **19/60**), penafian jujur *IRT scaled scoring*, filter pembahasan (*Semua / Salah / Kosong / Ditandai*), simpan kosakata, bookmark soal sulit, dan **Ulangi Soal yang Salah**.
- **Koto Practice Center (`/latihan`), Daily Practice Mix & Buku Catatan:**
  - **12 Kategori Latihan × 6 Mode** (*Learning*, *Test*, *Timed Challenge*, *Daily Challenge*, *Weakness Mode*, *Random Practice*), **Daily Practice Mix** (5 Kana + 5 Kosakata + 5 Tata Bahasa + Bacaan + 3 Mendengarkan), **Buku Kesalahan (Mistake Notebook)** otomatis lintas modul, dan **Buku Kosakata Pribadi (Personal Vocabulary Notebook)**.
- **Skema Data v3 & Migrasi Non-Destruktif (`v1/v2 → v3`):**
  - Migrasi otomatis lossless dengan cadangan `kotomichi_backup_v2` dan kompatibilitas penuh Export/Import JSON v1, v2, dan v3.

### Pengujian & Verifikasi (QA V2.2)
- **Automated Tests (Vitest):** **43/43 tes lulus** (`6` file termasuk `v22Jlpt.test.ts` baru memverifikasi integritas 100 Kanji, 26 bacaan, 260 soal JLPT, 20 skrip audio, durasi JEES, timer timestamp, diagnostik, kesiapan N4, dan migrasi `v2→v3`).
- **Static & Security Checks:** `tsc -b` 0 error, `eslint .` 0 error/warning, `npm audit --omit=dev` 0 vulnerability, PWA build (`dist/sw.js`, 60 precache entries) bersih.
- **Multi-Viewport Browser QA (7 Ukuran Layar + Rotasi):** Terverifikasi langsung di Desktop (`1280×800`), Tablet (`768×1024`), Portrait (`390×844`), dan seluruh Mobile Landscape (`844×390`, `915×412`, `800×360`, `640×360`) dengan **`0px` horizontal overflow**, **`0` error runtime JS**, rotasi tanpa kehilangan goresan Writing Lab maupun jawaban/timer Mock Exam, serta inspeksi visual screenshot langsung (termasuk perbaikan 3 temuan kecil QA sebelum rilis).

---

## [2.1.1] — 2026-12-23 (Living Flame Streak Redesign & Animations)

### Ditingkatkan
- **Medali Api Hidup (`StreakFlameEmblem` & `StreakMiniFlame`):** Mengganti ikon statis dengan animasi vektor multi-lapisan 3 tingkat (lidah api luar *vermilion*, lidah tengah emas-amber, inti bercahaya, percikan bara naik, cincin progres fokus melingkar SVG, serta interaksi klik memicu gelombang nyala *ignite ripple*; penuh dukungan `prefers-reduced-motion`).
- **Streak Hero Editorial Baru (`StreakHeroCard`):** Latar hangat *washi-ember* (adaptif mode terang & gelap), angka streak besar kontras tinggi, stempel peringkat api Jepang (`初火` / `灯` / `炎` / `烈火` / `不滅`), bilah bahan bakar fokus dengan kilau halus (*shimmer*), tombol cepat `Nyalakan Streak`, dan **Jejak Api Mingguan (Senin–Minggu)** berupa simpul lingkaran terhubung dengan garis oranye menyala pada hari beruntun.
- **Perayaan Sesi & Badge Navigasi:** Banner selesai sesi di `Koto Focus` kini menampilkan animasi `StreakFlameEmblem` otomatis, sementara footer sidebar desktop dan header mobile menampilkan pil streak beranimasi (`streak-nav-pill`).

---

## [2.1.0] — 2026-12-23 (Complete Hiragana & Katakana Learning System)

### Ditambahkan & Ditingkatkan
- **Dataset Kana Terstruktur & Lengkap (234 Entri Total — 0 Duplikat ID):**
  - **Hiragana (109):** 46 Dasar (`あ–ん`), 20 Dakuten (`が–ぼ`), 5 Handakuten (`ぱ–ぽ`), 21 Yōon Dasar (`きゃ–りょ`), 12 Voiced & Semi-Voiced Yōon (`ぎゃ–ぴょ`), 3 Yōon Baris D Langka (`ぢゃ・ぢゅ・ぢょ`), serta 2 Kana Khusus (`っ`, langka `ゔ`).
  - **Katakana (125):** 46 Dasar (`ア–ン`), 20 Dakuten (`ガ–ボ`), 5 Handakuten (`パ–ポ`), 21 Yōon Dasar (`キャ–リョ`), 12 Voiced & Semi-Voiced Yōon (`ギャ–ピョ`), 3 Yōon Baris D Langka (`ヂャ・ヂュ・ヂョ`), serta 18 Kana Khusus & Bunyi Asing (`ッ`, `ー`, `ヴ`, plus seluruh 15 kombinasi kata serapan: `ファ・フィ・フェ・フォ・ウィ・ウェ・ウォ・ティ・ディ・チェ・ジェ・ヴァ・ヴィ・ヴェ・ヴォ`).
  - Metadata konsisten pada setiap karakter (`baseCharacter`, `baseRomaji`, `modification`, `soundGroup`, `level`, `counterpart` dua arah Hiragana↔Katakana, `isRare`, `isAdvanced`) sambil mempertahankan 100% ID V1/V2.
- **Kurikulum 9 Pelajaran Bertahap (Hiragana & Katakana — `KanaLessonFlow`):**
  1. Pengantar Dakuten (`゛` / *tenten*, 4 baris K/S/T/H).
  2. Baris G (`が–ご` / `ガ–ゴ`).
  3. Baris Z (`ざ–ぞ` / `ザ–ゾ`, fokus `し→じ` dan anti-tertukar `ジ vs ヅ`).
  4. Baris D (`だ–ど` / `ダ–ド`) & penjelasan linguistik resmi `ぢ`/`づ` (romanisasi Hepburn `ji`/`zu`, pelafalan modern menyatu dengan `じ`/`ず`, tetapi tidak bebas dipertukarkan dalam ejaan baku seperti **`ちぢむ`** dan **`つづく`**).
  5. Baris B (`ば–ぼ` / `バ–ボ`).
  6. Handakuten (`゜` / *maru*) Baris P (`ぱ–ぽ` / `パ–ポ`) dengan **tabel perbandingan 3 jalur (`は/ば/ぱ`..`ほ/ぼ/ぽ` & `ハ/バ/パ`..`ホ/ボ/ポ`)**.
  7. Latihan Gabungan Dasar + Dakuten + Handakuten (pasangan rawan tertukar).
  8. Yōon, Dakuten Yōon & Handakuten Yōon + **kontras ukuran Kana Normal vs Kecil (`きや vs きゃ`, `しゆ vs しゅ`, `ぎや vs ぎゃ`, `ぴゆ vs ぴゅ`)** dengan audio dua sisi serta bagian terpisah Yōon Baris D langka.
  9. Kana Lanjutan & Bunyi Khusus (**Opsional** — bukan syarat menyelesaikan modul dasar).
- **Upgrade Kana Chart (6 Kelompok + Tabel Perbandingan Langsung):**
  - Pengelompokan eksplisit: *Basic Kana*, *Dakuten*, *Handakuten*, *Yōon Dasar*, *Voiced & Semi-Voiced Yōon*, *Khusus & Bunyi Asing*, plus tab *Perbandingan Langsung* dan panel inspektor asal karakter (`か → が`), padanan aksara (`が ↔ ガ`), serta tautan penuh ke Writing Lab (`?char=ぎゃ`).
- **Studio Kuis Kana 12 Mode (`kanaQuizEngine.ts` + `KanaQuizStudio.tsx`):**
  - 12 mode pengenalan deterministik (Kana→Romaji, Romaji→Kana, Dasar→Modifikasi, Modifikasi→Dasar, Identifikasi Dakuten termasuk konsep Hepburn `じ vs ぢ`, Identifikasi Handakuten, Audio→Karakter, Karakter→Audio 4 tombol putar, Campuran Hiragana+Katakana dengan padanan `ぎゅ ↔ ギュ`, Pengenalan Yōon, Kana Kecil vs Normal, dan Latihan Membaca Kata) plus Flashcard FSRS, Tantangan 60 Detik, dan Karakter Sering Salah. Distraktor bebas duplikat dan disertai penjelasan di setiap soal.
- **Integrasi Penuh Kana Writing Lab & Multi-Glyph Stroke Order Player:**
  - 5 filter penulisan (*Dasar*, *Dakuten*, *Handakuten*, *Yōon*, *Khusus/Serapan*), panduan khusus penempatan tanda `゛` vs `゜`, animasi sekuensial KanjiVG untuk kombinasi 2 huruf (`ぎゃ`, `ピュ`, `ファ`), tata letak proporsi kanvas kiri + kana kecil kanan bawah, serta tampilan referensi jujur tanpa nomor goresan buatan untuk `ヴ`/`ゔ` yang belum memiliki jalur KanjiVG.
- **Spaced Repetition Mandiri & Pelacakan Progres Granular:**
  - Setiap variasi memiliki status penguasaan FSRS mandiri (`computeKanaScriptProgress`) yang ditampilkan terpisah (*Dasar*, *Dakuten*, *Handakuten*, *Yōon*, *Lanjutan Opsional*) di Modul Kana, Jalur Belajar (dengan auto-tracking), Beranda, Progres, dan Pusat Ulasan (termasuk paket enroll cepat +25 Dakuten/Handakuten).

### Pengujian & Verifikasi (QA V2.1)
- **Automated Tests (Vitest):** **36/36 tes lulus** (`5` file termasuk `kanaV21.test.ts` baru + seluruh regresi V1 & V2.0.0).
- **Static Checks & Security:** `tsc -b` 0 error, `eslint` 0 error/warning, `npm audit --omit=dev` 0 vulnerability, PWA build (`dist/sw.js`, 43 precache entries) sukses.
- **Browser QA (Desktop `1280×800` & Mobile `390×844`):** Seluruh alur V2.1 & regresi V2.0.0 terverifikasi dengan **0 console JS error** dan **`0px` horizontal overflow** di seluruh rute (termasuk perbaikan overflow dropdown `Cakupan` pada Studio Kuis mobile).

---

## [2.0.0] — 2026-12-23 (Product Expansion & Learning Ecosystem)

### Ditambahkan
- **Streak System & Activity Heatmap (Berbasis Kalender Lokal IANA):**
  - Streak Dashboard di Beranda (*Current Streak*, *Longest Streak*, progres menit fokus hari ini, total hari aktif, tanggal terakhir belajar, kalender mingguan Senin–Minggu, dan selebrasi visual non-punitif saat target tercapai).
  - Target fokus harian dapat dikustomisasi (`5, 10, 15, 20, 30, 45` menit/hari; default 15 menit). Streak hanya terkualifikasi dari aktivitas belajar terukur (bukan sekadar membuka halaman).
  - Heatmap aktivitas 12 minggu ala GitHub (4 tingkat intensitas adaptif mode terang & gelap) dengan inspektor rincian per tanggal.
  - **11 Achievement Streak & Jam Belajar terverifikasi** (Hari Belajar Pertama, Streak 3/7/14/30/60/100 Hari, Konsistensi Bulanan ≥20 hari, 5 Jam / 10 Jam / 50 Jam Fokus).
- **Koto Focus — Study Timer (`/fokus`) & Study Statistics (`/progres`):**
  - 3 mode timer: **Pomodoro** (15/25/45/60m + kustom), **Stopwatch**, dan **Open Study Session**.
  - 8 kategori belajar terpisah (Hiragana, Katakana, Kosakata, Tata Bahasa, Percakapan, Latihan Menulis, Budaya Jepang, Belajar Umum).
  - Kalkulasi waktu murni berbasis *timestamp* (kebal *throttling*), jeda otomatis saat tab di *background* (`visibilitychange`), *idle auto-pause* yang dapat diatur, pemulihan sesi setelah reload, pencegahan duplikasi sesi, ringkasan akhir sesi, dan riwayat sesi transparan dengan fitur hapus.
  - Statistik belajar lengkap dengan filter **Hari Ini / 7 Hari / 30 Hari / Semua Waktu**, grafik mingguan SVG aktual, distribusi waktu per kategori, dan rekor pribadi.
- **Koto Study League (`/liga`):**
  - Sistem kompetisi sehat **opt-in** berbasis menit fokus terverifikasi dengan batas wajar **180 menit/hari** (waktu aktual ditampilkan terpisah).
  - Tab Harian, Mingguan, Bulanan, Pribadi, dan Teman dengan reset periode kalender lokal otomatis.
  - **Privasi & Kejujuran:** Tanpa email/UID, validasi nama tampilan anti-email, hapus profil kapan saja, ekspor/impor **Kartu Skor Teman JSON tervalidasi**, dan **0 data pengguna palsu**.
  - Menambahkan blueprint [`firestore.rules`](./firestore.rules) siap produksi untuk integrasi Firebase Auth + Cloud Firestore di masa mendatang.
- **Ekspansi Kosakata (41 → 260 Entri Terkurasi):**
  - 26 kategori tematik pemula (A1–A2) terstruktur dalam **10 unit progresif**.
  - Target kosakata harian, penanda **Favorit (★)**, daftar otomatis **Kata Sulit (SRS)**, dan studio latihan **7 mode** (Flashcard FSRS, JP→ID, ID→JP, Baca Kana, Dengar, Lengkapi Kalimat, Tantangan Acak).
- **Japanese Culture Academy (9 → 26 Materi Bersumber Resmi + 7 Simulasi Interaktif):**
  - 6 kategori penuh: Kehidupan Harian (5), Etika Sosial (5), Pemilahan Sampah (4, contoh resmi Yokohama & Shibuya dengan penanda perbedaan wilayah), Transportasi (3), Siaga Bencana Gempa/Tsunami (3, JMA & Tokyo Bousai), dan Budaya & Hukum Kerja Jepang (6, termasuk Hō-Ren-Sō, Shūkatsu/JASSO, serta hak pekerja MHLW).
  - Setiap artikel dilengkapi tujuan pembelajaran, studi kasus, Do/Don't, kosakata, skenario interaktif, mini kuis, dan tautan sumber resmi.
  - Hub khusus **7 Simulasi Interaktif** (Pemilahan Sampah, Komunikasi Hō-Ren-Sō, Etika Sosial, Etika Kereta, Belanja Konbini, Kehidupan Apartemen, dan Keputusan Darurat Gempa/Tsunami).
- **Ekspansi Percakapan & Tata Bahasa:**
  - Dialog situasional diperluas dari 9 → **15 skenario pemula**, latihan interaktif 8 → **12 soal**, dan roleplay 2 → **4 skenario multi-langkah**.
  - Tata bahasa fondasi diperluas dari 6 → **14 topik pemula** yang terhubung langsung ke kosakata dan dialog.
- **Migrasi Data Terversi (v1 → v2) & Koreksi Tanggal Lokal:**
  - Migrasi non-destruktif otomatis dengan cadangan `kotomichi_backup_v1` dan kompatibilitas impor file JSON v1 maupun v2.
  - Koreksi bug tanggal UTC pada nama file ekspor di Pengaturan agar 100% mengikuti zona waktu lokal pengguna (`Asia/Jakarta` / zona waktu perangkat yang dapat dipilih di Pengaturan).

### Pengujian & Verifikasi (QA)
- **Automated Tests (Vitest):** 28/28 tes lulus (4 file: `dataIntegrity.test.ts`, `v2Features.test.ts`, `services.test.ts`, `appRender.test.tsx`).
- **Static Checks & Security:** `tsc -b` 0 error, `eslint` 0 error/warning, `npm audit --omit=dev` 0 vulnerability.

---

## [1.0.0] — 2026-12-23 (Rilis Awal)

- Peluncuran awal **KotoMichi** local-first PWA: Kurikulum Hiragana (46+25+33) & Katakana (46+25+youon), 10 mode kuis pengenalan, **Kana Writing Lab** (161 karakter KanjiVG CC BY-SA 3.0 + evaluasi geometris), Spaced Repetition **FSRS (`ts-fsrs`)**, 15 kategori kosakata awal, Self Introduction Builder, 9 dialog, 6 tata bahasa, 9 panduan budaya dasar/sampah/kerja, IndexedDB + Export/Import JSON, dan deployment live di GitHub Pages.
