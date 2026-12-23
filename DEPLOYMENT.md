# Panduan Deployment — KotoMichi V2 (ことみち)

Dokumen ini menjelaskan evaluasi platform deployment, konfigurasi produksi V2, publikasi otomatis ke **GitHub Pages**, kesiapan infrastruktur **Firebase / Firestore** untuk Study League lintas-perangkat, serta daftar periksa verifikasi pasca-deployment.

---

## 1. Evaluasi Platform & Status Akses Infrastruktur

| Platform / Layanan | Biaya | Kesesuaian Arsitektur | Status Akses Lingkungan Saat Ini | Keputusan |
|--------------------|-------|-----------------------|----------------------------------|-----------|
| **GitHub Pages** | Gratis (\$0, repo publik) | Sangat cocok (Static PWA + `HashRouter` + `base: './'` + HTTPS + Service Worker) | **Tersedia & Aktif** (`paratoronacoc-beep/koto-michi`) | **Dipilih sebagai Production Host Utama** |
| **Firebase Hosting** | Gratis (Spark Plan) | Sangat cocok | Plugin Google Cloud belum dihubungkan | Alternatif siap pakai |
| **Cloud Firestore + Firebase Auth** | Gratis (kuota Spark) | Dibutuhkan untuk sinkronisasi Study League global real-time lintas perangkat | Plugin Google Cloud belum dihubungkan | Blueprint aturan keamanan disiapkan di [`firestore.rules`](./firestore.rules); aplikasi menjalankan mode **Local-First Personal & Peer-Share Friends League** yang 100% jujur tanpa data palsu |
| **Cloudflare Pages / Vercel** | Gratis | Sangat cocok | Kredensial CLI belum terpasang | Alternatif |

---

## 2. Konfigurasi Production

- **Relative Asset Base (`base: './'`)**: Diatur pada `vite.config.ts` agar seluruh chunk JS/CSS, ikon SVG, `manifest.webmanifest`, dan Service Worker bekerja stabil pada subpath GitHub Pages (`https://paratoronacoc-beep.github.io/koto-michi/`).
- **Hash Routing (`HashRouter`)**: Menghindari error 404 pada static host saat pengguna melakukan refresh atau membuka deep-link langsung (`#/fokus`, `#/liga`, `#/menulis?char=あ`, dll.).
- **PWA Update Strategy**: `vite-plugin-pwa` dengan `registerType: 'prompt'` + `cleanupOutdatedCaches: true` memastikan pengguna mendapat notifikasi pembaruan ke V2 tanpa terjebak cache V1.
- **Keamanan:** Zero API key/secret di frontend, `npm audit --omit=dev` 0 vulnerability, validasi skema ketat untuk Import JSON & Kartu Skor Teman Study League.

---

## 3. Deployment Otomatis via GitHub Pages

Workflow `.github/workflows/deploy-pages.yml` berjalan otomatis di setiap push ke `main`:

1. `npm ci`
2. `npm run typecheck && npm run test` (seluruh 28 automated tests termasuk integritas Kana, 260 kosakata, 26 artikel budaya, Streak, Timer, League, dan Migrasi V1→V2 wajib lulus sebelum build).
3. `npm run build`
4. Deploy folder `dist/` ke GitHub Pages via `actions/deploy-pages@v4`.

---

## 4. Panduan Aktivasi Opsional Firebase Hosting & Cloud Study League

Apabila di masa mendatang Anda ingin mengaktifkan **Cloud Study League lintas perangkat** secara real-time di Firebase:

1. Buat project Firebase baru khusus KotoMichi (jangan menimpa project lain) dan aktifkan **Firebase Authentication (Anonymous / Google Sign-In)** serta **Cloud Firestore** pada paket Spark (gratis, tanpa mengaktifkan billing berbayar).
2. Deploy aturan keamanan yang sudah tersedia:
   ```bash
   firebase login
   firebase init firestore hosting
   firebase deploy --only firestore:rules
   ```
3. Aturan di [`firestore.rules`](./firestore.rules) telah membatasi:
   - Hanya pengguna terautentikasi yang dapat membaca profil/peringkat opt-in.
   - Setiap pengguna hanya bisa menulis dokumen miliknya sendiri (`request.auth.uid == userId`).
   - Penolakan field PII/email dan pembatasan ketat `countedMinutes <= 180` per hari di sisi server.
   - *(Catatan: integritas mutlak anti-cheat waktu fokus di cloud tetap memerlukan Cloud Functions / server-side session verification bila dibutuhkan di skala besar.)*

---

## 5. Checklist Verifikasi Pasca-Deployment V2

- [x] URL produksi dapat diakses via HTTPS (`https://paratoronacoc-beep.github.io/koto-michi/`).
- [x] Seluruh 13 route utama (`#/`, `#/jalur`, `#/fokus`, `#/liga`, `#/hiragana`, `#/katakana`, `#/menulis`, `#/kosakata`, `#/percakapan`, `#/budaya`, `#/ulasan`, `#/progres`, `#/pengaturan`) termuat normal.
- [x] Streak Dashboard, Heatmap 12 minggu, Koto Focus Timer (Start/Pause/Finish/Reload), Study League (Opt-in/Privasi/Nol data palsu), 260 Kosakata (10 Unit + 7 mode latihan), 26 Materi Culture Academy + 7 Simulasi, 15 Dialog + 14 Tata Bahasa, dan Writing Lab KanjiVG berfungsi penuh.
- [x] Nol error console/JavaScript kritis & nol horizontal overflow pada Desktop (`1280×800`) dan Mobile (`390×844`).
