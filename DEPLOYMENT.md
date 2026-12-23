# Panduan Deployment — KotoMichi (ことみち)

Dokumen ini menjelaskan evaluasi platform deployment, konfigurasi produksi, langkah publikasi ke **GitHub Pages** (serta alternatif Firebase Hosting / Cloudflare Pages / Vercel), dan daftar periksa verifikasi pasca-deployment.

---

## 1. Evaluasi Platform Deployment

| Platform | Biaya | Kesesuaian Arsitektur Local-First PWA | Ketersediaan Akses Saat Ini | Keputusan |
|----------|-------|----------------------------------------|-----------------------------|-----------|
| **GitHub Pages** | Gratis (\$0, repo publik) | Sangat cocok (static SPA + `HashRouter` + `base: './'` + PWA Service Worker HTTPS otomatis) | **Tersedia** (`gh` terautentikasi) | **Dipilih (Utama)** |
| **Firebase Hosting** | Gratis (Spark Plan) | Sangat cocok (CDN global + HTTPS) | Plugin Google Cloud belum dihubungkan | Alternatif siap pakai (tinggal `firebase deploy` jika dihubungkan) |
| **Cloudflare Pages** | Gratis | Sangat cocok | Kredensial Wrangler belum terpasang | Alternatif |
| **Vercel** | Gratis (Hobby) | Sangat cocok | Kredensial Vercel belum terpasang | Alternatif |

---

## 2. Konfigurasi Production

- **Relative Asset Base (`base: './'`)**: Diatur pada `vite.config.ts` agar seluruh chunk JS/CSS, ikon SVG, `manifest.webmanifest`, dan Service Worker bekerja baik di root domain maupun subpath seperti `https://<username>.github.io/koto-michi/`.
- **Hash Routing (`HashRouter`)**: Menghindari 404 pada static host saat pengguna melakukan refresh atau membuka deep-link langsung (mis. `#/menulis?char=あ`).
- **PWA Update Strategy**: Menggunakan `vite-plugin-pwa` dengan `registerType: 'prompt'` + `cleanupOutdatedCaches: true` sehingga pengguna mendapat banner *"Perbarui Sekarang"* ketika versi baru terbit dan tidak terjebak cache lama.
- **Keamanan**: Tidak ada API key, token, atau secret di bundle frontend (`dist/`).

---

## 3. Deployment Otomatis via GitHub Pages

Workflow CI/CD sudah disiapkan di `.github/workflows/deploy-pages.yml`:

1. Setiap push ke branch `main` memicu job `build`:
   - `npm ci`
   - `npm run typecheck && npm run test` (memblokir rilis bila tes gagal)
   - `npm run build`
2. Job `deploy` mengunggah folder `dist/` melalui `actions/deploy-pages@v4`.
3. Pastikan di **Repository Settings → Pages → Build and deployment → Source** dipilih **GitHub Actions** (atau branch `gh-pages` bila memakai publikasi manual).

---

## 4. Alternatif Deployment ke Firebase Hosting (Opsional)

Jika di masa depan Anda ingin men-deploy ke Firebase Hosting:

```bash
npm install -g firebase-tools
firebase login
firebase init hosting   # pilih public directory: dist, single-page app: No (karena HashRouter)
npm run build
firebase deploy --only hosting
```

---

## 5. Checklist Verifikasi Pasca-Deployment

- [ ] URL produksi dapat diakses via HTTPS tanpa error sertifikat.
- [ ] Seluruh 11 route utama (`#/`, `#/jalur`, `#/hiragana`, `#/katakana`, `#/menulis`, `#/kosakata`, `#/percakapan`, `#/budaya`, `#/ulasan`, `#/progres`, `#/pengaturan`) termuat normal.
- [ ] Kanvas **Kana Writing Lab** dan animasi **KanjiVG** berfungsi penuh.
- [ ] `manifest.webmanifest` dan `sw.js` terdaftar dengan status `200 OK`.
- [ ] Nol error JavaScript/console kritis pada Desktop maupun Mobile (`390×844`).
