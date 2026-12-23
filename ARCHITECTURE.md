# ARCHITECTURE & DESIGN SYSTEM — KotoMichi (ことみち)

Dokumen ini mendefinisikan arsitektur produk, alur pembelajaran, struktur informasi (*information architecture*), model data, arsitektur teknis *local-first* PWA, keamanan, serta spesifikasi **Design System** untuk aplikasi **KotoMichi (ことみち — Pendamping Belajar Bahasa & Budaya Jepang untuk Pemula Berbahasa Indonesia)**.

---

## 1. Visi Produk & Pengguna Target

- **Identitas Brand:** **KotoMichi (ことみち)** — *こと* (kata/hal) + *みち* (jalan/jalur).
- **Target Pengguna:** Pemula berbahasa Indonesia (0 pengalaman bahasa Jepang) yang ingin menguasai fondasi membaca, menulis, melafalkan, bercakap dasar, serta memahami etika hidup & budaya kerja di Jepang secara bertahap dan terukur.
- **Prinsip Pengalaman Belajar:**
  1. *Local-first & bebas hambatan*: langsung bisa belajar tanpa akun atau login.
  2. *Structured progression*: materi tidak ditumpahkan sekaligus; dikelompokkan dalam jalur belajar (*Learning Path*) bertahap.
  3. *Active recall + spaced repetition*: hafalan jangka panjang berbasis algoritma **FSRS** (`ts-fsrs`).
  4. *Authentic handwriting*: latihan menulis interaktif dengan data stroke order asli dari **KanjiVG** (CC BY-SA 3.0) dan evaluasi geometris yang jujur.
  5. *Tanpa gamifikasi hukuman*: konsistensi didukung tanpa menghukum pengguna yang melewatkan hari belajar.

---

## 2. Information Architecture & Sitemap

Routing menggunakan `HashRouter` agar seluruh *deep link* bekerja 100% stabil di static hosting (GitHub Pages) dan mode offline PWA.

| Route | Halaman | Tujuan Utama |
|-------|---------|--------------|
| `/` | **Beranda (Learning Dashboard)** | Ringkasan progres Hiragana & Katakana, target harian, materi terakhir, antrean *Daily Review* FSRS, rekomendasi langkah berikutnya, dan aktivitas mingguan. |
| `/jalur` | **Jalur Belajar (Learning Path)** | Peta perjalanan progresif 6 tahap: Hiragana → Katakana → Kosakata Dasar → Tata Bahasa Fondasi → Percakapan Praktis → Budaya & Kehidupan Jepang. |
| `/hiragana` | **Modul Hiragana** | Tabel interaktif 46 dasar, 25 dakuten/handakuten, 33 youon, aturan bunyi (sokuon/vokal panjang/bunyi mirip), kartu detail + stroke order, flashcard, serta 10 mode latihan pengenalan. |
| `/katakana` | **Modul Katakana** | Setara Hiragana (46 dasar, 25 dakuten/handakuten, youon & kombinasi serapan, sokuon, chōon `ー`, perbedaan Hiragana vs Katakana, kata serapan umum), kartu detail, flashcard, dan latihan pengenalan. |
| `/menulis` | **Kana Writing Lab** | Studio latihan menulis interaktif (Mouse/Touch/Stylus) dengan animasi stroke order KanjiVG, 3 mode (Terpandu, Latihan, Uji Ingatan), Undo/Redo/Clear/Example, serta evaluasi geometris goresan. |
| `/kosakata` | **Kosakata Dasar** | 15 kategori tematik pemula (Salam s.d. Kosakata Tempat Kerja), unit bertahap, toggle Romaji, audio pelafalan, contoh kalimat, catatan formal/informal, tambah ke SRS & latihan kosakata. |
| `/percakapan` | **Percakapan & Perkenalan** | Salam harian, pelajaran Perkenalan Diri + **Self Introduction Builder**, 9 dialog situasional nyata, tata bahasa fondasi ringkas, dan 6 mode latihan percakapan (susun kalimat, lengkapi, pilih respons, terjemahan, mendengarkan, roleplay skenario). |
| `/budaya` | **Panduan Budaya & Hidup di Jepang** | Budaya Dasar & Etika, Sistem Pemilahan Sampah (dengan penanda wilayah & contoh Yokohama/Shibuya), Budaya Kerja & Hō-Ren-Sō + Shūkatsu, serta Kehidupan Sehari-hari (apartemen, konbini, kereta, gempa, onsen). Tiap topik memuat konteks, studi kasus, Do/Don't, kosakata, mini quiz, dan sumber resmi. |
| `/ulasan` | **Pusat Ulasan (Daily Review & SRS)** | Antrean ulasan FSRS hari ini (karakter & kosakata), sesi flashcard 4-rating (*Lupa/Sulit/Baik/Mudah*), serta filter khusus *Karakter Sering Salah*. |
| `/progres` | **Progres & Analitik** | Penguasaan per kategori (*Baru/Belajar/Ulasan/Dikuasai*), daftar karakter rawan salah, akurasi kuis, skor Writing Lab, penguasaan kosakata, pencapaian (*milestones*), dan riwayat aktivitas 14 hari. |
| `/pengaturan` | **Pengaturan & Data** | Tampilan (Kertas Terang / Sumi Gelap), pengaturan Romaji, suara & kecepatan audio `ja-JP`, target harian, toggle tampilan konsistensi, Export/Import JSON tervalidasi, Reset data, serta atribusi lisensi & sumber. |

---

## 3. Arsitektur Data & Pemisahan Modul

Seluruh data materi dan data pengguna dipisahkan secara bersih agar mudah dirawat dan diperluas:

```text
src/
├── data/
│   ├── hiragana.ts          # 46 dasar, 25 dakuten/handakuten, 33 youon, aturan bunyi
│   ├── katakana.ts          # 46 dasar, 25 dakuten/handakuten, youon/serapan, chōon, perbandingan
│   ├── strokeOrder.json     # 151 karakter SVG stroke paths & nomor goresan dari KanjiVG (CC BY-SA 3.0)
│   ├── vocabulary.ts        # 15 kategori kosakata pemula (120+ entri terkurasi dengan contoh & nuansa)
│   ├── grammar.ts           # Fondasi tata bahasa pemula (です/ます, partikel は/が/を/に/で/の, dll.)
│   ├── conversation.ts      # Salam, Perkenalan Diri, 9 dialog situasional, bank latihan & roleplay
│   ├── culture.ts           # Budaya dasar, sampah (penanda wilayah), kerja/Hō-Ren-Sō/Shūkatsu, hidup harian + referensi resmi
│   └── curriculum.ts        # Definisi Learning Path bertahap & milestones
├── services/
│   ├── storage.ts           # Persistence local-first (IndexedDB utama + fallback localStorage)
│   ├── srs.ts               # Wrapper ts-fsrs -> state New/Learning/Review/Mastered
│   ├── writingEvaluator.ts  # Sampling SVG path & evaluasi geometris goresan (urutan, arah, posisi, bentuk)
│   ├── speech.ts            # Engine Web Speech API ja-JP (Play/Pause/Replay/Speed + fallback offline)
│   └── dataTransfer.ts      # Export JSON & Import dengan validasi skema + proteksi prototype pollution
├── context/
│   └── AppContext.tsx       # State terpadu progress, SRS, settings, activity log, dan audio status
├── components/              # Komponen Design System & modul interaktif reusable
├── pages/                   # 11 halaman utama sesuai Sitemap
└── styles/                  # Design tokens, base typography, layout shell, dan gaya komponen
```

### Model State Pengguna (`UserProgressState`)
- `srsCards: Record<string, SrsCardRecord>` — status FSRS (`due`, `stability`, `difficulty`, `reps`, `lapses`, `state`, `last_review`) + `mastery` (`new | learning | review | mastered`) + `mistakes` + `correct`.
- `writingStats: Record<string, WritingCharStat>` — jumlah latihan, skor terbaik, skor rata-rata, terakhir dilatih.
- `completedLessons: string[]` — ID unit Learning Path / pelajaran yang telah diselesaikan.
- `completedCultureQuizzes: Record<string, { score: number; total: number }>` — skor mini quiz per topik budaya.
- `activityLog: Record<string, DailyActivity>` — ringkasan aktivitas per tanggal ISO (`YYYY-MM-DD`): ulasan, kuis, goresan ditulis, menit belajar.
- `lastVisited: { path: string; label: string; timestamp: string }` — untuk tombol "Lanjutkan Terakhir Dipelajari" di Beranda.
- `selfIntroDraft: SelfIntroDraft` — draf Self Introduction Builder tersimpan otomatis.
- `settings: UserSettings` — `theme`, `showRomaji`, `audioRate`, `audioEnabled`, `uiSoundEffects`, `dailyGoal`, `showConsistency`, `kanaFontStyle` (`kyokasho` | `gothic`).

---

## 4. Arsitektur Teknis, Offline & PWA

- **Stack Inti:** React 19 + TypeScript 5 + Vite 6 + Vanilla CSS Modular Design System + `react-router-dom` + `ts-fsrs` + `lucide-react` + `vite-plugin-pwa`.
- **Alasan Pemilihan:**
  - Zero-backend runtime → sangat cepat, biaya hosting \$0, privasi penuh, langsung bekerja offline.
  - `ts-fsrs` memberikan penjadwalan memori modern yang akurat dalam ukuran kecil (~12 KB gzip).
  - `vite-plugin-pwa` (Workbox) melakukan precache seluruh aset statis, kurikulum, dan `strokeOrder.json` sehingga flashcard, kuis, Writing Lab, kosakata, percakapan, dan panduan budaya berjalan **100% offline**.
  - **Strategi Update Cache:** Menggunakan `registerType: 'prompt'` + komponen `PwaUpdatePrompt` yang menampilkan notifikasi pembaruan dan tombol *"Perbarui Sekarang"* sehingga pengguna tidak pernah terjebak di versi lama.

---

## 5. Spesifikasi Design System — "Washi & Sumi Editorial"

### Color Tokens
| Token | Mode Terang (*Washi*) | Mode Gelap (*Sumi*) | Penggunaan |
|-------|------------------------|----------------------|------------|
| `--bg-paper` | `#F9F7F2` | `#14171B` | Latar halaman utama |
| `--bg-surface` | `#FFFFFF` | `#1C2127` | Permukaan panel, lembar kerja, kanvas |
| `--bg-subtle` | `#F1ECE2` | `#242A32` | Area sekunder, tabel header, lintasan progress |
| `--border-hairline` | `#E3DCD0` | `#2E3540` | Garis pemisah tipis bergaya cetak |
| `--ink-primary` | `#1C2127` | `#F3EFE6` | Teks utama & glyph kana (kontras > 13:1) |
| `--ink-secondary` | `#4A525C` | `#B5BEC8` | Subjudul & penjelasan |
| `--ink-muted` | `#697079` | `#8B95A1` | Keterangan kecil & metadata |
| `--accent-indigo` | `#1E4068` | `#6FA3E0` | Aksi utama, fokus navigasi, identitas Hiragana |
| `--accent-vermilion` | `#C13C2F` | `#E46B5E` | Stempel hanko, nomor goresan, identitas Katakana, koreksi |
| `--accent-matcha` | `#2A6B4A` | `#57B886` | Penguasaan (*Mastered*), jawaban benar |
| `--accent-amber` | `#9F5E15` | `#E2A24B` | Status *Learning*, catatan perbedaan wilayah |

### Typography Scale
- **Font Keluarga:**
  - UI & Teks Indonesia: `'Plus Jakarta Sans', system-ui, -apple-system, sans-serif`
  - Kana Gaya Buku Tulis (*Kyōkasho*): `'Klee One', 'Noto Sans JP', serif`
  - Teks Jepang Standar: `'Noto Sans JP', 'Hiragino Sans', sans-serif`
  - Data / Romaji / Kode: `'JetBrains Mono', ui-monospace, monospace`
- **Skala:** Display Kana `4.5rem` (72px), H1 `1.875rem` (30px), H2 `1.375rem` (22px), H3 `1.0625rem` (17px), Body `0.9375rem` (15px, line-height `1.65`), Caption `0.8125rem` (13px).

### Spacing, Radius & Elevation
- **Spacing Scale:** `4, 8, 12, 16, 20, 24, 32, 40, 48px`.
- **Border Radius:** Terkendali dan editorial (`4px` badge/input, `8px` button/panel, `12px` lembar fokus & kanvas — menghindari kartu membulat berlebihan).
- **Elevation:** Mengutamakan batas *hairline* `1px solid var(--border-hairline)` dengan bayangan ultra-halus hanya pada modal/drawer (`0 12px 32px rgba(28, 33, 39, 0.12)`).
- **Aturan Anti-AI-Slop:** Tanpa gradient warna-warni, tanpa glassmorphism blur, tanpa ikon emoji sebagai elemen UI, tanpa kartu bersarang berlebihan, tanpa tombol dekoratif tanpa fungsi.

---

## 6. Keamanan & Privasi

- Tidak ada kredensial atau API key di kode frontend.
- Semua input pengguna dirender aman oleh React (tanpa `dangerouslySetInnerHTML` pada konten dinamis).
- Import JSON divalidasi ukuran (≤ 2 MB), struktur tipe, dan dibersihkan dari kunci berbahaya (`__proto__`, `constructor`, `prototype`) sebelum digabung ke IndexedDB.
- Audit dependensi dijalankan menggunakan `npm audit` sebelum rilis production.
