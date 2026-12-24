# RESEARCH NOTES — KotoMichi (ことみち) Japanese Learning Companion

**Tanggal Riset:** 23 Desember 2026  
**Tim:** Autonomous Product Development Team  
**Tujuan:** Menjadi landasan keputusan teknis, desain UI/UX, kurikulum bahasa Jepang, lisensi aset/data, keamanan, dan validasi sumber budaya sebelum implementasi produk **KotoMichi (ことみち)**.

---

## 1. Audit Workspace & Environment

- **Workspace awal:** `/home/antigravity` kosong dari project aplikasi (hanya berisi konfigurasi shell bawaan). Project baru dibuat di `/home/antigravity/koto-michi` agar bersih dari dotfiles sistem.
- **Toolchain terverifikasi:** Node.js 22 (`node`, `npm`, `pnpm`), `git`, `python3`, dan `gh` CLI (terautentikasi ke akun GitHub `paratoronacoc-beep`).
- **Platform deployment:** `google-cloud-agy-remote-beta` tidak terhubung; plugin `github` terhubung. Oleh karena itu, **GitHub Pages** (didukung GitHub Actions build Vite) menjadi kandidat deployment publik yang gratis, aman, dan realistis — dengan catatan jika akses publikasi repo membutuhkan pembuatan project/izin tambahan, statusnya akan dilaporkan secara transparan.

---

## 2. Riset Repository GitHub (Analisis Mendalam 8 Repository)

Pencarian aktif dilakukan menggunakan `gh search repos` dan inspeksi langsung melalui `gh api` (metadata, commit terbaru, rilis, isu, dan isi file lisensi).

| # | Repository | Stars | Aktivitas Terakhir | Rilis Terbaru | Lisensi | Klasifikasi Keputusan |
|---|------------|------:|--------------------|---------------|---------|-----------------------|
| 1 | [KanjiVG/kanjivg](https://github.com/KanjiVG/kanjivg) | 1.440 | Nov 2026 (`9b39713`) | `r20260714` (Jul 2026) | **CC BY-SA 3.0** | **Sumber Data Terkurasi (Dipakai untuk dataset stroke order)** |
| 2 | [open-spaced-repetition/ts-fsrs](https://github.com/open-spaced-repetition/ts-fsrs) | 926 | Des 2026 (`f0e15ff`) | `binding@0.6.3` (Nov 2026) | **MIT** | **Dependency Resmi (Mesin Spaced Repetition)** |
| 3 | [WaniKani/WanaKana](https://github.com/WaniKani/WanaKana) | 952 | Jun 2026 (`63a00b5`) | `v5.3.1` | **MIT** | **Referensi Implementasi (Konversi & validasi kana/romaji)** |
| 4 | [parsimonhi/animCJK](https://github.com/parsimonhi/animCJK) | 489 | Nov 2026 (`5bcfade`) | Rolling master | **LGPL-3.0 / Arphic PL** | **Referensi Implementasi (Perbandingan format stroke)** |
| 5 | [zhengkyl/strokesvg](https://github.com/zhengkyl/strokesvg) | 26 | Agu 2026 (`e4c2c91`) | Rolling main | **MIT + SIL OFL 1.1** | **Referensi Implementasi & Inspirasi Tipografi (Klee One)** |
| 6 | [mbilbille/dmak](https://github.com/mbilbille/dmak) | 202 | Feb 2020 | Tidak aktif | **MIT** | **Sebaiknya Tidak Dipakai sebagai Dependency (Tidak terawat)** |
| 7 | [hexenq/kuroshiro](https://github.com/hexenq/kuroshiro) | 1.012 | Des 2026 (`ca63761`) | `2.0.0-beta.3` | **MIT** | **Sebaiknya Tidak Dipakai (Overkill / beban kamus besar)** |
| 8 | [meel-hd/japanese](https://github.com/meel-hd/japanese) | 140 | Mar 2026 | — | **Tanpa Lisensi (All Rights Reserved)** | **Inspirasi UI/UX Saja — Dilarang Menyalin Kode** |

### Analisis Mendalam per Repository

#### 1. `KanjiVG/kanjivg` — Dataset Vector Stroke Order
- **Tujuan & Fitur:** Menyediakan file SVG vector untuk karakter Kanji dan Kana dengan jalur goresan (*centerline paths*) berurutan (`kvg:StrokePaths`) dan koordinat nomor goresan (`kvg:StrokeNumbers`) dalam koordinat seragam `viewBox="0 0 109 109"`.
- **Cakupan Kana Terverifikasi:** Melalui tree GitHub `master`, tersedia **184 file SVG kana** (`03041.svg` s.d. `030fe.svg`) mencakup seluruh 46 Hiragana dasar, seluruh dakuten & handakuten Hiragana, small kana (`ぁぃぅぇぉっゃゅょ`), seluruh 46 Katakana dasar, seluruh dakuten & handakuten Katakana, small Katakana, serta tanda vokal panjang `ー` (`030fc.svg`).
- **Teknologi & Struktur:** File SVG murni (XML) tanpa dependensi runtime JS. Script Python hanya untuk build internal repo (tidak dijalankan).
- **Aktivitas & Kualitas:** Sangat aktif (PR #535 di-merge 28 Nov 2026, rilis `r20260714`, hanya 7 open issues). Dokumentasi format `kvg:*` sangat jelas.
- **Lisensi & Kepatuhan:** **CC BY-SA 3.0** (Ulrich Apel). Mewajibkan atribusi jelas ke KanjiVG (`https://kanjivg.tagaini.net`) dan berbagi-serupa (*ShareAlike*) atas data turunan SVG.
- **Keputusan:** **DIADOPSI** sebagai sumber utama dataset stroke order `src/data/strokeOrder.json`. Jalur *centerline* sangat ideal untuk animasi `stroke-dashoffset` sekaligus evaluasi geometris titik awal, akhir, arah, dan bentuk goresan pengguna. Data turunan kami dilisensikan CC BY-SA 3.0 dengan atribusi lengkap di file data, halaman Tentang/Pengaturan, dan `README.md`.

#### 2. `open-spaced-repetition/ts-fsrs` — Algoritma Spaced Repetition (FSRS)
- **Tujuan & Fitur:** Implementasi TypeScript resmi dari *Free Spaced Repetition Scheduler* (FSRS) yang memodelkan memori menggunakan *Difficulty*, *Stability*, dan *Retrievability* (model DSR).
- **Teknologi & Struktur:** TypeScript murni (ESM/CJS), teruji unit dengan Vitest, monorepo rapi, nol dependensi runtime berat.
- **Aktivitas & Kualitas:** Sangat aktif (commit terakhir 23 Des 2026, 926 stars, 11 open issues, dokumentasi lengkap).
- **Lisensi & Keamanan:** **MIT**, aman terhadap risiko supply-chain karena zero runtime dependencies dan dikelola komunitas Open Spaced Repetition.
- **Evaluasi FSRS vs SM-2:**
  - *SM-2* sederhana, tetapi memiliki kelemahan klasik "ease hell" (karakter yang sering salah di awal seperti `ぬ/め` atau `シ/ツ` terjebak di faktor kemudahan rendah selamanya meski pengguna sudah menguasainya).
  - *FSRS (`ts-fsrs`)* secara adaptif memulihkan stabilitas setelah kesalahan tanpa menghukum pengguna, serta menyediakan 4 rating intuitif (`Lupa / Again`, `Sulit / Hard`, `Baik / Good`, `Mudah / Easy`) dan state alami (`New`, `Learning`, `Review`, `Relearning`) yang kita petakan ke 4 tingkat penguasaan: **Baru**, **Belajar**, **Ulasan**, dan **Dikuasai** (saat stabilitas ≥ 21 hari & reps ≥ 3).
- **Keputusan:** **DIADOPSI sebagai dependency resmi** (`ts-fsrs`).

#### 3. `WaniKani/WanaKana` — Referensi Transliterasi Kana–Romaji
- **Tujuan & Fitur:** Deteksi dan konversi akurat antara Hiragana, Katakana, dan Romaji (Hepburn & variasi pengetikan).
- **Aktivitas & Lisensi:** 952 stars, **MIT**, rilis `v5.3.1`, stabil (30 issues minor, commit Jun 2026 menghapus Google Analytics).
- **Keputusan:** **Referensi Implementasi** (untuk pemetaan aturan transliterasi Hepburn, *sokuon* `っ`, dan *youon* `きゃ/しゃ/ちゃ`). Karena dataset kana kami bersifat terstruktur dan terkontrol, kami tidak perlu menambah dependency tambahan hanya untuk pengecekan input sederhana, sehingga bundle tetap ramping.

#### 4. `parsimonhi/animCJK` — Perbandingan Dataset Stroke Order
- **Tujuan & Fitur:** Menyediakan 187 entri kana (`graphicsJaKana.txt`) berisi poligon outline kuas *Kaisho* dan `medians` polyline dalam koordinat `1024×1024`.
- **Aktivitas & Lisensi:** Aktif (Nov 2026, 489 stars). File SVG kana berlisensi **LGPL-3.0** atau **Arphic Public License (APL)**.
- **Keputusan:** **Referensi Implementasi (Tidak Diadopsi sebagai Data Utama).** Alasan teknis: (a) file *graphics* poligon kuas jauh lebih besar untuk offline PWA dibanding kurva Bézier centerline KanjiVG, (b) `KanjiVG` memberikan titik label nomor goresan resmi dan kurva mulus yang langsung bisa disampling dengan `SVGPathElement.getPointAtLength()`, (c) lisensi CC BY-SA 3.0 pada data terpisah lebih sederhana untuk aplikasi web statis dibanding persyaratan relinking LGPL.

#### 5. `zhengkyl/strokesvg` — Referensi Animasi & Font Klee One
- **Tujuan & Fitur:** SVG kana animasi berbasis font **Klee One** (gaya tulisan tangan buku pelajaran Jepang).
- **Lisensi:** Kode **MIT**, derivasi glyph **SIL OFL 1.1**.
- **Temuan Penting:** Mengonfirmasi pentingnya perbedaan bentuk *print/Gothic* vs *handwritten/Kyōkasho* untuk huruf seperti **き (ki)**, **さ (sa)**, **そ (so)**, dan **り (ri)**.
- **Keputusan:** **Referensi & Inspirasi Tipografi.** Kami mengadopsi font **Klee One** (Google Fonts, SIL OFL 1.1) sebagai font model tulisan tangan di Writing Lab dan Kartu Karakter, dipadukan dengan **Noto Sans JP** (SIL OFL 1.1) untuk keterbacaan teks bacaan.

#### 6. `mbilbille/dmak` — Draw Me A Kanji
- **Temuan:** MIT, 202 stars, namun **tidak ada pembaruan sejak Februari 2020** dan bergantung pada `Raphael.js` (library SVG lama).
- **Keputusan:** **TIDAK DIGUNAKAN sebagai dependency** (risiko kode usang & dependensi legacy). Kami membangun komponen SVG animator modern sendiri berbasis React + CSS/RAF (`StrokeOrderPlayer`) yang ringan dan mendukung scrub per-goresan.

#### 7. `hexenq/kuroshiro` — Konverter Kalimat Jepang + Furigana
- **Temuan:** MIT, 1.012 stars, namun membutuhkan kamus morfologis `kuromoji` (~15–20 MB) di sisi klien untuk menganalisis kalimat bebas.
- **Keputusan:** **TIDAK DIGUNAKAN.** Untuk aplikasi pemula *local-first* PWA, mengunduh kamus 15+ MB akan merusak kecepatan muat dan kuota cache offline. Seluruh kalimat contoh, kosakata, dan dialog kami menyimpan `japanese`, `kana` (furigana/bacaan hiragana), dan `romaji` secara eksplisit dan tervalidasi.

#### 8. `meel-hd/japanese` — Aplikasi Latihan Hiragana/Katakana
- **Temuan:** 140 stars, dibangun dengan Svelte + Tauri, menyatukan hafalan, penulisan, pelafalan, dan kuis dalam alur cepat. **Tidak memiliki file LICENSE** (*All Rights Reserved*).
- **Keputusan:** **Inspirasi Alur Belajar Saja — Nol Kode Disalin.** Pelajaran UX yang diambil: pemisahan jelas antara mode *Belajar*, *Tulis*, dan *Uji*, serta penyaringan latihan berdasarkan baris kana (*gyō*) yang sudah dipelajari.

---

## 3. Riset UI/UX, Pedagogi & Design System

### Benchmark Produk Edukasi Nyata
1. **Tofugu & WaniKani** ([tofugu.com](https://www.tofugu.com/japanese/spaced-repetition/)):
   - **Kekuatan:** Menggunakan mnemonik untuk menurunkan beban kognitif awal, memisahkan tahap *Lesson* (pengenalan terstruktur) dari *Review* (pengujian aktif), dan menuntut *active recall* yang jujur.
   - **Kelemahan yang kita perbaiki:** WaniKani tidak melatih tulisan tangan (*handwriting*) dan tidak mencakup percakapan maupun budaya harian.
2. **Bunpro & Renshuu**:
   - **Kekuatan:** Progres terukur berdasarkan kategori/unit, dukungan toggle Romaji/Furigana, serta ulasan fokus pada item yang sering salah (*trouble items*).
   - **Prinsip Anti-Hukuman:** Berbeda dengan aplikasi gamifikasi agresif yang memutus *streak* sebagai hukuman, KotoMichi menampilkan konsistensi belajar secara suportif (riwayat aktivitas & target harian fleksibel yang dapat dimatikan) tanpa penalti saat pengguna beristirahat.
3. **Japanese Editorial Design & Buku Kerja Modern (*Workbook*)**:
   - **Hierarki Visual:** Ruang bernapas (*whitespace*) yang lega di sekitar glyph kana besar (64–96px) agar mata pemula mampu menangkap detail lekukan huruf.
   - **Palet Kertas & Tinta:** Latar kertas *washi* hangat (`#F9F7F2`), tinta *sumi* (`#1C2127`), aksen biru nila Jepang *Ai-iro* (`#1E4068`) untuk aksi utama, merah stempel *Shu-iro* (`#C13C2F`) hanya untuk nomor goresan, penanda Katakana, dan koreksi, serta hijau *Matcha* (`#2E6F4E`) untuk penguasaan.
   - **Tipografi Dwibahasa:**
     - **Klee One** (SIL OFL 1.1) — menampilkan bentuk kana gaya buku tulis (*kyōkasho*) agar pemula tidak bingung antara `さ/き` cetak dan tulis tangan.
     - **Noto Sans JP** (SIL OFL 1.1) — teks bacaan Jepang modern yang bersih dan tajam di semua ukuran.
     - **Plus Jakarta Sans** (SIL OFL 1.1) — antarmuka bahasa Indonesia dengan keterbacaan tinggi.
   - **Aksesibilitas (WCAG 2.1 AA):** Rasio kontras ≥ 4.5:1 untuk teks isi, navigasi keyboard penuh (`focus-visible` ring jelas), area sentuh ≥ 44×44px, `touch-action: none` pada kanvas tulis tangan, serta dukungan `prefers-reduced-motion`.

---

## 4. Riset Audio & Pengucapan

- **Hasil pencarian repository audio GitHub:** Repository audio hiragana kecil yang ditemukan di GitHub (`Ryuu-spec/Hiragana-Audio`, `education-tools-hash/hiragana-audio`) **tidak mencantumkan lisensi** maupun asal rekaman, sehingga **tidak aman secara hukum/hak cipta** untuk didistribusikan ulang.
- **Keputusan Teknis Audio:**
  1. Menggunakan **Web Speech API (`window.speechSynthesis`)** secara native di browser dengan seleksi cerdas suara `ja-JP` terbaik yang tersedia di OS/browser pengguna (dukungan kontrol **Play**, **Pause/Resume**, **Replay**, dan kecepatan **0.65× / 0.85× / 1.0× / 1.15×**).
  2. Menyediakan **penjelasan pelafalan fonetik bahasa Indonesia** (termasuk panduan mora, sokuon, dan vokal panjang) pada setiap karakter dan kata.
  3. **Fallback offline & perangkat tanpa suara Jepang:** Aplikasi mendeteksi ketersediaan suara `ja-JP` secara otomatis. Jika browser/perangkat tidak memiliki paket suara Jepang, aplikasi menampilkan pemberitahuan jujur (bukan gagal diam-diam) dan tetap memungkinkan seluruh modul (termasuk kuis) digunakan melalui mode panduan bunyi/teks, tanpa ketergantungan API berbayar.

---

## 5. Sumber Kredibel Materi Bahasa & Budaya Jepang

Seluruh klaim linguistik, etika, sistem sampah, keselamatan bencana, dan budaya kerja divalidasi dari sumber primer/institusi resmi (diakses 23 Desember 2026):

1. **The Japan Foundation — IRODORI: Japanese for Life in Japan (いろどり 生活の日本語)**  
   - URL: https://www.irodori.jpf.go.jp/en/about.html  
   - Edisi Indonesia (Japan Foundation Jakarta): https://sites.google.com/view/jf-irodori/halaman-muka  
   - *Digunakan untuk:* Kurikulum percakapan situasional A1–A2 (perkenalan diri, belanja, restoran, transportasi, dan komunikasi tempat kerja).
2. **NHK WORLD-JAPAN — Easy Japanese (やさしい日本語)**  
   - URL: https://www.nhk.or.jp/lesson/ & katalog resmi Japan Foundation: https://www.jpf.go.jp/e/urawa/e_rsorcs/e_rsorcs.html  
   - *Digunakan untuk:* Referensi urutan pengenalan Hiragana/Katakana, aturan bunyi dasar (*dakuten, handakuten, youon, sokuon, chōon*), dan ungkapan salam dasar.
3. **Japan National Tourism Organization (JNTO) — Manners, Food Etiquette, Onsen & Rail Guides**  
   - Etika & Tata Krama: https://www.japan.travel/en/responsible-travel-guide/japanese-customs-and-etiquette/  
   - Etika Makan & Sumpit: https://www.japan.travel/en/guide/japanese-food-etiquette/  
   - Transportasi Kereta, Bus & Kartu IC: https://www.japan.travel/en/guide/how-to-travel-by-train-and-bus-in-japan/  
   - FAQ & Onsen: https://www.japan.travel/en/faq/  
   - *Digunakan untuk:* Etika makan, larangan sumpit (*tatebashi*, *hashiwatashi*), *oshibori*, antrean, etiket kereta, kartu IC (Suica/PASMO/ICOCA), dan aturan *onsen/sentō*.
4. **Pemerintah Kota di Jepang (Contoh Wilayah Pemilahan Sampah — Non-Universal)**  
   - **City of Yokohama (横浜市) — Sorting and Disposal Procedures for Garbage and Recyclables** (diperbarui Juni 2026): https://www.city.yokohama.lg.jp/lang/residents/en/garbage/sortinganddisposal.html  
   - **Shibuya City (渋谷区, Tokyo) — Garbage and Recycling**: https://www.city.shibuya.tokyo.jp/contents/living-in-shibuya/en/daily/garbage.html  
   - **Ministry of Foreign Affairs of Japan (MOFA) — Guide to Living in Japan**: https://www.mofa.go.jp/j_info/visit/visa/pdfs/leaflet_living_en.pdf  
   - *Digunakan untuk:* Contoh nyata perbedaan aturan antar pemerintah daerah (mis. di Yokohama barang plastik <50cm masuk plastik & logam <30cm masuk logam kecil, sedangkan di Shibuya pembagian mengikuti kategori *burnable/non-burnable/recyclables* distrik Tokyo 23-ku; di seluruh Jepang aturan kantong, jadwal, dan pemisahan tutup/label wajib mengikuti aturan *kuyakusho/shiyakusho* setempat).
5. **Kesiapsiagaan Bencana & Nomor Darurat Resmi**  
   - **JNTO Safety Tips & Emergencies**: https://www.jnto.go.jp/safety-tips/eng/index.html & https://www.japan.travel/en/plan/emergencies/  
   - **Tokyo Metropolitan Government — Tokyo Bousai (東京防災)**: https://www.bousai.metro.tokyo.lg.jp/content/e_book_04/guide-english/pdf/guide-english.pdf  
   - *Digunakan untuk:* Nomor darurat nasional (Polisi `110`, Pemadam/Ambulans `119`, JNTO Visitor Hotline 24 jam `050-3816-2787`), sistem *Earthquake Early Warning* (JMA), dan tas darurat.
6. **JASSO (Japan Student Services Organization) — Job Hunting Guide for International Students 2027**  
   - URL: https://www.jasso.go.jp/en/ryugaku/after_study_j/job/guide.html  
   - PDF Resmi (Januari 2026): https://www.jasso.go.jp/en/ryugaku/after_study_j/job/__icsFiles/afieldfile/2026/01/27/guide_2027_all_e.pdf  
   - *Digunakan untuk:* Alur resmi *Shūkatsu* (就活), perbedaan *Rirekisho* (履歴書), *Entry Sheet* (ES), dan *Shokumukeirekisho* (職務経歴書), jadwal pedoman pemerintah (1 Maret publisitas, 1 Juni seleksi, 1 Oktober *naitei* resmi — serta catatan bahwa perekrutan sepanjang tahun *tsūnen saiyō* juga banyak diterapkan), dan etika wawancara/magang.
7. **Budaya Kerja & Hō-Ren-Sō (報連相)**  
   - Konteks komunikasi kerja Jepang (*Hōkoku, Renraku, Sōdan*), *keigo*, dan variasi antar industri/generasi dengan penekanan kuat agar tidak menggeneralisasi seluruh perusahaan Jepang (perbedaan antara perusahaan tradisional *Nikkei* besar, *startup* modern, dan manufaktur/lapangan).

---

## 6. Pertimbangan Keamanan & Privasi

- **Zero Backend Secrets:** Aplikasi bersifat *local-first* sepenuhnya di browser; tidak ada API key berbayar atau kredensial yang ditanamkan di bundle frontend.
- **Validasi Import Data:** Fitur *Import Progress* menerapkan batas ukuran file (maks 2 MB), validasi struktur JSON secara ketat (allowlist field & tipe data), serta pencegahan *prototype pollution* (`__proto__`, `constructor`, `prototype`).
- **Minimasi Dependency:** Hanya memasang paket inti yang aktif dan terverifikasi (`react`, `react-dom`, `react-router-dom`, `ts-fsrs`, `lucide-react`, `vite-plugin-pwa`, `vitest`).
- **Privacy by Design:** Tanpa tracker/analytics pihak ketiga; pengguna memiliki kontrol penuh untuk mengekspor maupun menghapus seluruh data lokal kapan saja.

---

## 7. Tambahan Riset & Sumber Primer Koto V2 (Diverifikasi 23 Desember 2026)

Untuk ekspansi **Koto V2** (Streak, Focus Timer, Study League, 260 Kosakata, 26 Artikel Japanese Culture Academy, 7 Simulasi, 15 Dialog, dan 14 Tata Bahasa), dilakukan verifikasi tambahan terhadap sumber resmi primer dan keputusan teknis:

### 7.1 Sumber Primer Tambahan (Diakses 23 Desember 2026)

1. **Ministry of Health, Labour and Welfare (MHLW) — Hukum Ketenagakerjaan Pekerja Asing**
   - Portal Resmi: https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/roudoukijun/foreign/index.html
   - Tokyo Employment Service Center for Foreigners (*Basic Knowledge of Labor Laws in Japan*): https://jsite.mhlw.go.jp/tokyo-foreigner/english/seekers_1/spec/spec_1c.html
   - *Fakta terverifikasi:* Pasal 3 Labor Standards Act melarang diskriminasi kewarganegaraan; standar 8 jam/hari & 40 jam/minggu; Pasal 37 menetapkan tarif lembur minimal +25% (lembur biasa), +35% (hari libur resmi), +25% (kerja malam 22.00–05.00); Pasal 39 menjamin hak cuti tahunan berbayar (*yūkyū kyūka*) setelah 6 bulan kerja dengan kehadiran ≥80%; Pasal 23 mengatur pelunasan upah tersisa dalam 7 hari; pemberitahuan PHK minimal 30 hari sebelumnya.
2. **Japan Meteorological Agency (JMA) — Gempa Bumi & Peringatan Tsunami**
   - Earthquake Early Warning & Observations: https://www.jma.go.jp/jma/en/Activities/earthquake.html
   - Tsunami Warnings / Advisories Action Guide: https://www.data.jma.go.jp/multi/tsunami/tsunami_advisory.html?lang=en
   - *Fakta terverifikasi:* Skala intensitas *Shindo* (0–7), 3 tingkat peringatan tsunami (*Advisory* ≤1 m, *Warning* ≤3 m, *Major Warning* >3–10 m+) terbit dalam ~2–3 menit, gelombang datang berulang kali, dan evakuasi tidak boleh dihentikan sebelum JMA resmi mencabut peringatan.
3. **JNTO — Panduan Konbini & JR Rail Pass / Shinkansen**
   - Konbini Guide: https://www.japan.travel/en/my/muslim-guide/travel-ideas/conbini-a-one-stop-shop-for-food-and-amenities/
   - JR Rail Pass & Shinkansen: https://www.japan.travel/en/guide/jr-rail-pass/
   - *Fakta terverifikasi:* Layanan multifungsi konbini (makanan, ATM, print, tagihan), tarif pajak konsumsi bawa pulang 8% vs *eat-in* 10%, tiket dasar vs ekspres Shinkansen, dan aturan reservasi bagasi ekstra besar (161–250 cm) pada jalur Tokaido–Sanyo–Kyushu.

### 7.2 Keputusan Arsitektur V2 (Kejujuran Teknis & Integritas Data)

- **Tanggal Kalender Lokal vs UTC:** Audit kode V1 menemukan `SettingsPage.tsx` masih menggunakan `new Date().toISOString().slice(0, 10)` untuk nama file ekspor. Pada V2, seluruh tanggal belajar, streak, heatmap, statistik, dan ekspor disatukan melalui `src/services/dateUtils.ts` berbasis `Intl.DateTimeFormat('en-CA', { timeZone })`.
- **Akurasi Timer:** Menghindari *drift* dan *throttling* tab browser dengan menghitung durasi dari selisih timestamp nyata (`accumulatedMs + (nowMs - runningSinceMs)`), auto-pause pada `visibilitychange`, dan *idle detection* yang wajar (default 10 menit).
- **Study League Tanpa Backend Cloud:** Karena lingkungan kerja belum terhubung dengan project Firebase/GCP, Koto V2 **sengaja tidak memalsukan data pengguna lain**. Study League dibangun dengan mode **opt-in Local-First** (Personal Ranking + Peer-Share Friends Ranking melalui kartu JSON tervalidasi tanpa PII/email, batas wajar 180 menit/hari) disertai [`firestore.rules`](./firestore.rules) yang siap dipakai ketika backend Firebase diaktifkan.

---

## 8. Validasi Linguistik & Audit Cakupan KanjiVG V2.1 (23 Desember 2026)

1. **Kaidah Ejaan Modern `じ/ぢ` dan `ず/づ` (*Gendai Kanazukai* — Agency for Cultural Affairs / Bunkacho):**
   - Referensi: Agency for Cultural Affairs of Japan — *Gendai Kanazukai (現代仮名遣い)* (https://www.bunka.go.jp/kokugo_nihongo/sisaku/joho/joho/kijun/naikaku/gendaikana/index.html) dan NHK *Easy Japanese* (https://www.nhk.or.jp/lesson/).
   - *Fakta linguistik terverifikasi:* Dalam bahasa Jepang standar modern (romanisasi Hepburn), `ぢ` dan `づ` umumnya ditulis `ji` dan `zu` serta dilafalkan sama dengan `じ` dan `ず`, namun keduanya **tidak dapat saling menggantikan secara sembarangan** dalam ejaan baku — `ぢ`/`づ` wajib digunakan pada pengulangan bunyi baris T dalam satu kata (mis. `ちぢむ`, `つづく`) serta kata majemuk dengan rendaku yang unsur keduanya jelas berawal `ち`/`つ` (mis. `はなぢ`, `みかづき`, `かんづめ`).
2. **Kombinasi Bunyi Asing Katakana (*Gairaigo no Hyōki* — Agency for Cultural Affairs):**
   - Referensi: Agency for Cultural Affairs of Japan — *Gairaigo no Hyōki (外来語の表記)* (https://www.bunka.go.jp/kokugo_nihongo/sisaku/joho/joho/kijun/naikaku/gairaigo/index.html).
   - *Fakta linguistik terverifikasi:* Kombinasi seperti `ファ・フィ・フェ・フォ`, `ウィ・ウェ・ウォ`, `ティ・ディ・チェ・ジェ`, dan `ヴァ・ヴィ・ヴェ・ヴォ` merupakan aturan penulisan kombinasi huruf dasar + vokal kecil untuk merepresentasikan bunyi serapan asing (bukan penambahan jumlah 46 karakter dasar). Penggunaan `ゔ` dalam Hiragana sangat tidak umum sehingga disajikan sebagai materi pengetahuan tambahan opsional.
3. **Audit Cakupan KanjiVG (`src/data/strokeOrder.json` — 161 Glyph, CC BY-SA 3.0):**
   - Terverifikasi 100% tersedia untuk seluruh 142 huruf tunggal (46+20+5 Hiragana & 46+20+5 Katakana), seluruh kana kecil (`ぁぃぅぇぉ ゃゅょ っ` & `ァィゥェォ ャュョ ッ`), dan `ー` — sehingga seluruh kombinasi 2-huruf Yōon dan bunyi serapan (`ぎゃ`, `ピュ`, `ファ`, `ティ`, `チェ`) dapat dianimasikan sekuensial dengan jalur KanjiVG autentik.
   - Hanya `ヴ` (U+30F4) dan `ゔ` (U+3094) yang tidak tersedia dalam dataset KanjiVG kami; demi kejujuran pedagogis, `StrokeOrderPlayer` dan `WritingLabPage` menampilkan referensi bentuk secara transparan tanpa mengarang nomor maupun arah goresan.

---

## 9. Riset Resmi JLPT N5/N4, Validasi Konten & Mobile Landscape V2.2 (Diverifikasi 23–24 Desember 2026)

### 9.1 Verifikasi Sumber Resmi JLPT & JEES (Diakses 23 Desember 2026)

Pada saat pemeriksaan 23 Desember 2026, domain utama `www.jlpt.jp` menampilkan pengumuman pemeliharaan sistem dan mengarahkan peserta ke portal resmi pelaksana **Japan Educational Exchanges and Services (JEES)**. Seluruh struktur seksi, durasi ujian, jenis soal, dan standar kelulusan resmi N5/N4 diverifikasi langsung dari dokumen resmi JEES 2026 dan panduan JLPT:

1. **JEES — Panduan Pelaksanaan JLPT 2026 (*2026-2 Jisshi Annai*)**
   - URL: https://info.jees-jlpt.jp/info/2026-2jisshiannnai.html
   - **Struktur & Durasi Ujian Terverifikasi:**
     - **JLPT N5 (Total 90 menit):** Pengetahuan Bahasa (Kosakata) **20 menit** | Pengetahuan Bahasa (Tata Bahasa) & Membaca **40 menit** | Mendengarkan **30 menit**.
     - **JLPT N4 (Total 115 menit):** Pengetahuan Bahasa (Kosakata) **25 menit** | Pengetahuan Bahasa (Tata Bahasa) & Membaca **55 menit** | Mendengarkan **35 menit**.
2. **Standar Kelulusan & Seksi Penilaian Resmi JLPT**
   - Rujukan resmi: https://www.jlpt.jp/e/guideline/testsections.html, https://www.jlpt.jp/e/guideline/results.html, https://www.jlpt.jp/e/samples/sampleindex.html, https://www.jlpt.jp/e/guideline/pdf/n5_e_revised.pdf, https://www.jlpt.jp/e/guideline/pdf/n4_e.pdf.
   - **Perbedaan Seksi Ujian vs Seksi Penilaian (N5 & N4):** Meskipun pelaksanaan ujian dibagi menjadi **3 seksi waktu**, skor resmi JLPT N5/N4 dilaporkan dalam **2 seksi penilaian**:
     - *Language Knowledge (Vocabulary/Grammar) and Reading*: **0–120** (batas minimal **38/120** untuk N5 maupun N4).
     - *Listening*: **0–60** (batas minimal **19/60** untuk N5 maupun N4).
     - *Overall Pass Mark*: **80/180** untuk N5 dan **90/180** untuk N4.
   - **Kejujuran Penilaian (Kebijakan Non-IRT):** JLPT resmi menggunakan *scaled scoring* berbasis *Item Response Theory (IRT)* sehingga persentase benar mentah **tidak dapat** dikonversi langsung menjadi nilai resmi 0–180. KotoMichi secara eksplisit menampilkan **Practice Accuracy**, analisis 4 keterampilan, dan **Readiness Indicator** dengan catatan transparan bahwa hasil simulasi bukan skor resmi JLPT.

### 9.2 Kepatuhan Hak Cipta & Validasi Linguistik Bank Soal V2.2

- **100% Konten Orisinal:** Tidak satu pun soal, bacaan, atau naskah audio disalin dari buku soal resmi JLPT/JEES. Seluruh **260 soal** (130 N5 + 130 N4), **26 bacaan Reading Lab**, **20 naskah Listening**, dan **100 entri Kanji** disusun orisinal mengikuti tipe kompetensi resmi (termasuk soal khusus N4 *Word Usage* / 用法 yang tidak ada di N5) dan diaudit terhadap akurasi bacaan Kana/Kanji, naturalitas konteks Jepang, kesesuaian distraktor, dan kejelasan pembahasan bahasa Indonesia.
- **Audit QA Temuan Linguistik:** Selama QA visual & fungsional V2.2, dua ketidaksesuaian prompt pada `n5-or-04` dan `n5-gf-07` terdeteksi dan diperbaiki sehingga 100% kunci jawaban dan penjelasan konsisten dengan kalimat soal.
- **Kejujuran Penulisan Kanji:** Karena dataset KanjiVG yang dibundel (`strokeOrder.json`) berfokus pada 161 glyph Kana, modul Kanji Studio secara sadar **tidak mengarang nomor/arah goresan Kanji**; sebaliknya menyediakan referensi bentuk *Klee One (Kyōkasho)* dan kanvas evaluasi proporsi jujur.

### 9.3 Keputusan Desain Mobile Landscape

- Berdasarkan pengujian 7 ukuran layar (`1280×800`, `768×1024`, `390×844`, `844×390`, `915×412`, `800×360`, dan `640×360`), tinggi vertikal efektif smartphone landscape sangat terbatas (~360–412px).
- Solusi yang diadopsi: menyembunyikan bottom navigation 64px saat `orientation: landscape` dan `max-height: 540px`, memadatkan topbar ke 44px dengan 6 tautan cepat tanpa overflow (bahkan pada `640×360`), memadatkan header ujian ke 1 baris (48px), serta memanfaatkan lebar horizontal melalui split dua panel berdampingan untuk Reading Lab, Mock Exam, dan Writing Lab dengan target sentuh ≥ 44×44 CSS px.
