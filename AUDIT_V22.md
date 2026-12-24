# AUDIT TEKNIS KOTOMICHI V2.2 (PRA-IMPLEMENTASI)

**Tanggal Audit:** 23 Desember 2026  
**Baseline Repository:** `main` @ commit `ca97a83`, tag terakhir `v2.1.1` (tag historis: `v1.0.0-backup`, `v2.0.0`, `v2.1.0`, `v2.1.1`)  
**Live Production URL:** `https://paratoronacoc-beep.github.io/koto-michi/` (dipertahankan tanpa mengubah domain/URL)

---

## 1. Status Implementasi Aktual Sebelum V2.2

| Area | Status Aktual (`v2.1.1`) | Catatan Audit |
|------|--------------------------|---------------|
| **Kana Learning (V2.1)** | **Lengkap & Terverifikasi** | `src/data/hiragana.ts` (109 entri: 46 dasar, 20 dakuten, 5 handakuten, 21 yōon dasar, 12 voiced/semi-voiced yōon, 3 D-row langka, 2 khusus) dan `src/data/katakana.ts` (125 entri termasuk 15 kombinasi asing `ファ–ヴォ` + `ヴ`). Sudah dilengkapi 9 pelajaran bertahap (`kanaLessons.ts`, `KanaLessonFlow.tsx`), tabel 6 kelompok + perbandingan langsung, studio kuis 12 mode (`kanaQuizEngine.ts`), dan pelacakan FSRS mandiri (`kanaProgress.ts`). |
| **Writing Lab** | **Lengkap (Perlu Optimasi Landscape)** | Kanvas interaktif Mouse/Touch/Stylus dengan 161 glyph KanjiVG (CC BY-SA 3.0), 5 filter karakter, dukungan 2-glyph Yōon, dan tampilan jujur tanpa nomor goresan buatan untuk `ヴ`/`ゔ`. Pada smartphone landscape (`844×390`, `640×360`), tinggi kanvas & panel kontrol belum memanfaatkan ruang horizontal khusus secara adaptif. |
| **Vocabulary & Culture & Conversation** | **Lengkap (Dipertahankan 100%)** | 260 kosakata (26 kategori, 10 unit), 26 artikel Japanese Culture Academy + 7 simulasi, 15 dialog + 4 roleplay + Self Intro Builder, 14 tata bahasa dasar. |
| **Streak, Timer, Stats, League** | **Lengkap (V2.1.1 Living Flame)** | Streak kalender lokal IANA + `StreakHeroCard` + `StreakFlameEmblem`, Koto Focus Timer timestamp-accurate, Study Statistics 7h/30h/Semua, Koto Study League opt-in lokal + `firestore.rules`. |
| **Mobile Landscape** | **Belum Dioptimalkan** | `index.html` belum menggunakan `viewport-fit=cover`; `layout.css` hanya memiliki breakpoint lebar (`max-width: 960px` / `640px`) tanpa media query `(orientation: landscape) and (max-height: 520px)`, belum menyembunyikan bottom nav 64px pada landscape pendek, dan belum memiliki rail navigasi/split 2-panel landscape. |
| **Reading Lab, Kanji, Practice Center, JLPT N5/N4 & Mock Exam** | **Belum Tersedia (Target Utama V2.2)** | Belum ada modul Reading bertingkat Level 0–5, belum ada Kanji Learning, belum ada Practice Center terpusat, belum ada bank soal JLPT N5/N4 (`>=120` soal/level), belum ada simulasi ujian JLPT berwaktu dengan pemulihan refresh/rotasi, dan belum ada Mistake Notebook / Personal Vocab Notebook / Diagnostic / Study Planner. |
| **Storage & Migrasi** | **Schema v2 (Perlu Upgrade v3)** | `src/services/migration.ts` (`CURRENT_SCHEMA_VERSION = 2`) dengan IndexedDB + fallback `localStorage` dan backup `kotomichi_backup_v1`. V2.2 akan memperluas skema menjadi `version: 3` non-destruktif dengan backup `kotomichi_backup_v2` dan kompatibilitas impor v1/v2/v3. |
| **Automated Tests & CI/CD** | **36/36 Vitest Lulus** | 5 file tes (`kanaV21.test.ts`, `dataIntegrity.test.ts`, `v2Features.test.ts`, `services.test.ts`, `appRender.test.tsx`), GitHub Actions workflow `.github/workflows/deploy-pages.yml` berjalan otomatis pada push ke `main`. |

---

## 2. Verifikasi Sumber Resmi JLPT (Diakses 23 Desember 2026)

- **Status Situs `www.jlpt.jp`:** Saat audit dilakukan, `https://www.jlpt.jp/e/guideline/testsections.html` menampilkan pemberitahuan pemeliharaan sementara dan merujuk resmi ke portal penyelenggara domestik **JEES** (`https://info.jees-jlpt.jp/`).
- **Verifikasi Resmi JEES 2026 (`https://info.jees-jlpt.jp/info/2026-2jisshiannnai.html` & `https://info.jees-jlpt.jp/myjlpt/precautions.html`):**
  - **JLPT N5 (Total 90 menit, berlaku sejak Des 2020):**
    - Pengetahuan Bahasa (Kosakata / 文字・語彙): **20 menit**
    - Pengetahuan Bahasa (Tata Bahasa) & Membaca (文法・読解): **40 menit**
    - Mendengarkan (聴解): **30 menit**
  - **JLPT N4 (Total 115 menit, berlaku sejak Des 2020):**
    - Pengetahuan Bahasa (Kosakata / 文字・語彙): **25 menit**
    - Pengetahuan Bahasa (Tata Bahasa) & Membaca (文法・読解): **55 menit**
    - Mendengarkan (聴解): **35 menit**
  - **Standar Kelulusan Resmi (2 Seksi Penilaian untuk N5 & N4 — Scaled Scoring IRT):**
    - **N5:** Total minimal **80/180**; Pengetahuan Bahasa (Kosakata/Tata Bahasa) & Membaca minimal **38/120**; Mendengarkan minimal **19/60**.
    - **N4:** Total minimal **90/180**; Pengetahuan Bahasa (Kosakata/Tata Bahasa) & Membaca minimal **38/120**; Mendengarkan minimal **19/60**.
  - **Perbedaan Jenis Soal N5 vs N4:** N4 menambahkan tipe soal Kosakata **Penggunaan Kata dalam Kalimat (*Word Usage* / 用法)** yang belum muncul di N5, memperpanjang teks bacaan (pendek ~100–200 karakter, menengah ~350–450 karakter), serta meningkatkan kompleksitas konjungsi, bentuk kata kerja (*te/nai/ta/potential/volitional/conditional/passive/causative*), dan *keigo* dasar.
- **Prinsip Kejujuran & Hak Cipta:** Seluruh bank soal N5 (≥120 soal) dan N4 (≥120 soal) adalah **soal orisinal KotoMichi** yang mengikuti format & kompetensi resmi JLPT — bukan salinan soal/audio resmi berhak cipta, dan hasil latihan ditampilkan sebagai *Practice Accuracy*, *Section Strength*, & *Readiness Indicator* (bukan skor resmi IRT JLPT).

---

## 3. Rencana Pelestarian & Arsitektur V2.2

1. **Zero Regression:** Seluruh 13 halaman V1–V2.1.1, seluruh kartu SRS, statistik tulisan, streak, sesi fokus, dan pengaturan pengguna tetap dipertahankan 100%.
2. **Skema `version: 3` Non-Destruktif:** Menambahkan `kanji` pada tipe SRS, `kanji`/`reading`/`jlpt` pada kategori Koto Focus, serta state baru (`mistakeNotebook`, `personalVocabNotebook`, `readingProgress`, `mockExamHistory`, `activeMockExam`, `diagnosticResult`, `studyPlan`).
3. **Code Splitting:** Seluruh halaman baru (`/membaca`, `/latihan`, `/kanji`, `/jlpt`, `/ujian`) dimuat secara *lazy* agar bundle utama tetap cepat untuk PWA mobile.
