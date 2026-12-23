import type { CultureTopic } from '../types';

export const CULTURE_TOPICS: CultureTopic[] = [
  // =========================================================================
  // 7.1 BASIC JAPANESE CULTURE
  // =========================================================================
  {
    id: 'culture-ojigi-etiquette',
    section: 'basic',
    title: 'Ojigi (Membungkuk), Memberi & Menerima, dan Omiyage',
    subtitle: 'Bahasa tubuh sopan, interaksi dua tangan, serta tradisi oleh-oleh Jepang.',
    japaneseTerm: 'お辞儀・お土産',
    reading: 'ojigi · omiyage',
    factDistinctionNote: 'Kebiasaan sosial umum di Jepang; tingkat formalitas menyesuaikan hubungan (rekan kerja, atasan, atau teman akrab).',
    summary: 'Memahami sudut membungkuk sesuai situasi, etiket menyerahkan benda dengan dua tangan, serta makna omiyage untuk menjaga keharmonisan relasi.',
    explanation: [
      'Ojigi (membungkuk) memiliki tiga tingkat umum: Eshaku (約15°) untuk sapaan ringan saat berpapasan, Keirei (約30°) untuk tamu, klien, atau perkenalan resmi, dan Saikeirei (約45°) untuk permintaan maaf mendalam atau rasa terima kasih besar.',
      'Saat memberikan atau menerima benda penting (kartu nama/meishi, hadiah, uang di konter formal, atau dokumen), gunakan kedua tangan sebagai tanda perhatian dan hormat.',
      'Omiyage adalah oleh-oleh khas daerah (umumnya camilan yang dibungkus satuan agar mudah dibagi) yang dibawa setelah bepergian jauh untuk rekan kantor, teman, atau tetangga.',
      'Bandingkan bahasa formal (Teineigo/Keigo) vs informal (Tameguchi): gunakan bentuk sopan です/ます kepada orang baru, lebih tua, dan di tempat kerja; bahasa santai hanya setelah hubungan akrab disepakati.',
    ],
    realLifeContext: 'Saat Anda pulang dari Indonesia atau liburan luar kota dan kembali ke kampus/kantor di Jepang, membawa camilan terbungkus satuan untuk dibagikan di meja tim adalah gestur yang sangat diapresiasi.',
    caseStudy: {
      situation: 'Anda baru kembali dari kunjungan keluarga ke kantor di Tokyo dan ingin membagikan camilan khas kepada rekan satu divisi.',
      goodAction: 'Pilih camilan yang terbungkus individual, letakkan di area bersama atau bagikan sambil berkata 「よろしければ どうぞ」(silakan jika berkenan).',
      why: 'Kemasan satuan menjaga higienitas dan memudahkan rekan yang sedang sibuk atau memiliki preferensi makan berbeda.',
    },
    dos: [
      'Jaga punggung dan leher tetap lurus saat membungkuk (bukan sekadar mengangguk tajam).',
      'Gunakan dua tangan saat menerima kartu nama atau hadiah, lalu baca/hargai sebelum menyimpannya.',
      'Gunakan bentuk sopan です/ます sebagai standar aman kepada siapa pun yang baru dikenal.',
    ],
    donts: [
      'Jangan langsung mengantongi kartu nama orang lain di saku belakang celana tepat di depannya.',
      'Jangan memaksa berjabat tangan atau memeluk pada pertemuan pertama bila lawan bicara sudah membungkuk.',
      'Jangan langsung memakai bahasa kasual kepada senior/atasan meski mereka berbicara santai kepada Anda.',
    ],
    checklist: [
      'Pahami beda Eshaku (15°), Keirei (30°), dan Saikeirei (45°)',
      'Biasakan memberi/menerima dokumen dan hadiah dengan dua tangan',
      'Pilih omiyage dengan kemasan terpisah (individual wrap)',
    ],
    relevantVocab: [
      { japanese: 'お辞儀', kana: 'おじぎ', romaji: 'ojigi', meaningId: 'membungkuk hormat' },
      { japanese: 'お土産', kana: 'おみやげ', romaji: 'omiyage', meaningId: 'oleh-oleh perjalanan' },
      { japanese: '名刺', kana: 'めいし', romaji: 'meishi', meaningId: 'kartu nama' },
      { japanese: '敬語', kana: 'けいご', romaji: 'keigo', meaningId: 'bahasa hormat / formal' },
    ],
    miniQuiz: [
      {
        question: 'Sudut membungkuk ringan sekitar 15° saat berpapasan dengan rekan di koridor disebut:',
        options: ['Eshaku (会釈)', 'Saikeirei (最敬礼)', 'Omiyage (お土産)', 'Tatebashi'],
        correctIndex: 0,
        explanation: 'Eshaku (~15°) dipakai untuk sapaan ringan sehari-hari, sedangkan Saikeirei (~45°) untuk permintaan maaf atau penghormatan paling dalam.',
      },
      {
        question: 'Mengapa omiyage untuk kantor di Jepang idealnya dikemas satuan (individual wrap)?',
        options: [
          'Agar lebih mahal',
          'Agar mudah dibagikan, higienis, dan bisa dimakan kapan saja oleh rekan',
          'Karena diwajibkan hukum pemerintah',
          'Agar tidak perlu dibagikan',
        ],
        correctIndex: 1,
        explanation: 'Kemasan satuan sangat praktis bagi rekan kerja yang sedang rapat atau ingin menyimpannya untuk jam istirahat.',
      },
    ],
    references: [
      {
        title: 'Japanese Customs and Etiquette (Responsible Travel Guide)',
        organization: 'Japan National Tourism Organization (JNTO)',
        url: 'https://www.japan.travel/en/responsible-travel-guide/japanese-customs-and-etiquette/',
        accessedAt: '23 Desember 2026',
      },
      {
        title: 'Understanding and Mastering Japanese Manners and Etiquette',
        organization: 'Japan National Tourism Organization (JNTO)',
        url: 'https://www.japan.travel/en/guide/understanding-and-mastering-japanese-manners-and-etiquette/',
        accessedAt: '23 Desember 2026',
      },
    ],
  },
  {
    id: 'culture-home-dining',
    section: 'basic',
    title: 'Melepas Sepatu, Berkunjung ke Rumah, dan Etika Makan & Sumpit',
    subtitle: 'Batas bersih genkan, tatami, ungkapan makan, serta larangan utama penggunaan sumpit.',
    japaneseTerm: '玄関・食事マナー',
    reading: 'genkan · shokuji manā',
    factDistinctionNote: 'Norma kebersihan dan tata krama meja makan yang sangat luas diterapkan di seluruh Jepang.',
    summary: 'Memahami batas ruang luar–dalam (genkan), tata krama bertamu, cara menggunakan oshibori, serta tabu sumpit yang wajib dihindari.',
    explanation: [
      'Di rumah Jepang, sekolah, ruang pas toko tertentu, klinik tradisional, dan restoran beralas tatami, sepatu wajib dilepas di area pintu masuk (genkan / 玄関) sebelum melangkah ke lantai yang lebih tinggi.',
      'Setelah melepas sepatu, rapikan ujung sepatu menghadap ke pintu keluar (keluar rumah) agar rapi dan memudahkan saat pulang. Pakai sandal rumah yang disediakan, dan ganti ke sandal khusus toilet saat masuk toilet.',
      'Di meja makan: ucapkan いただきます (itadakimasu) sebelum makan dan ごちそうさまでした (gochisōsamadeshita) sesudah selesai. Handuk kecil basah (oshibori) dipakai hanya untuk menyeka tangan, bukan wajah atau meja.',
      'Dua larangan terbesar sumpit: (1) Jangan menancapkan sumpit tegak lurus di mangkuk nasi (tatebashi) dan (2) jangan mengoper makanan langsung dari sumpit ke sumpit (hashiwatashi), karena keduanya menyerupai ritual pemakaman Buddha di Jepang.',
    ],
    realLifeContext: 'Saat diundang makan di rumah teman Jepang, datang tepat waktu, bawa buah/kue kecil (temiyage), ucapkan おじゃまします (permisi mengganggu) saat masuk, dan pastikan memakai kaus kaki bersih.',
    caseStudy: {
      situation: 'Anda makan bersama di izakaya dan ada piring lauk bersama di tengah meja, tetapi tidak ada sumpit saji khusus.',
      goodAction: 'Minta sumpit saji (とりばし) atau balik ujung sumpit Anda? Catatan modern: JNTO menyebutkan meminta sumpit saji baru atau mengambil rapi ke piring kecil pribadi (torizara) lebih higienis daripada memakan langsung dari piring bersama.',
      why: 'Makan langsung dari piring komunal atau menusuk makanan dengan sumpit dianggap kurang sopan.',
    },
    dos: [
      'Rapikan sepatu di genkan dengan ujung menghadap ke pintu keluar.',
      'Letakkan sumpit di atas hashioki (tatakan sumpit) atau di tepi piring, bukan langsung di meja.',
      'Minta sendok/garpu secara sopan jika memang kesulitan memakai sumpit — staf restoran umumnya senang membantu.',
    ],
    donts: [
      'JANGAN menancapkan sumpit berdiri di nasi (tatebashi).',
      'JANGAN memindahkan makanan dari sumpit ke sumpit orang lain (hashiwatashi).',
      'Jangan menusuk makanan, menunjuk orang, atau menarik piring memakai sumpit.',
      'Jangan meninggalkan tip di restoran Jepang (tidak lazim dan sering membuat staf bingung).',
    ],
    relevantVocab: [
      { japanese: '玄関', kana: 'げんかん', romaji: 'genkan', meaningId: 'area pintu masuk tempat melepas sepatu' },
      { japanese: 'いただきます', kana: 'いただきます', romaji: 'itadakimasu', meaningId: 'ungkapan syukur sebelum makan' },
      { japanese: 'ごちそうさまでした', kana: 'ごちそうさまでした', romaji: 'gochisōsamadeshita', meaningId: 'terima kasih atas hidangannya (setelah makan)' },
      { japanese: 'おしぼり', kana: 'おしぼり', romaji: 'oshibori', meaningId: 'handuk kecil penyeka tangan di restoran' },
    ],
    miniQuiz: [
      {
        question: 'Mengapa menancapkan sumpit tegak lurus di atas nasi sangat dihindari di Jepang?',
        options: [
          'Karena merusak mangkuk',
          'Karena menyerupai persembahan dupa/nasi dalam ritual pemakaman',
          'Karena membuat nasi cepat dingin',
          'Karena sumpit akan patah',
        ],
        correctIndex: 1,
        explanation: 'Tatebashi (menancapkan sumpit berdiri di nasi) erat kaitannya dengan ritual kematian sehingga dianggap tabu besar.',
      },
      {
        question: 'Apa fungsi yang tepat dari oshibori yang diberikan di restoran Jepang?',
        options: [
          'Untuk mengelap meja makan',
          'Untuk menyeka tangan sebelum makan',
          'Untuk membungkus sisa makanan',
          'Untuk mengelap sepatu',
        ],
        correctIndex: 1,
        explanation: 'Oshibori disediakan khusus untuk menyeka tangan sebelum makan; lipat kembali dengan rapi setelah digunakan.',
      },
    ],
    references: [
      {
        title: 'Japanese Food Etiquette Guide (Chopsticks Do\'s and Don\'ts)',
        organization: 'Japan National Tourism Organization (JNTO)',
        url: 'https://www.japan.travel/en/guide/japanese-food-etiquette/',
        accessedAt: '23 Desember 2026',
      },
      {
        title: 'Japanese Customs and Etiquette',
        organization: 'Japan National Tourism Organization (JNTO)',
        url: 'https://www.japan.travel/en/responsible-travel-guide/japanese-customs-and-etiquette/',
        accessedAt: '23 Desember 2026',
      },
    ],
  },
  {
    id: 'culture-public-transit',
    section: 'basic',
    title: 'Etika di Transportasi Umum, Antrean, dan Ruang Publik',
    subtitle: 'Menjaga ketenangan bersama di kereta, antrean peron, dan percakapan publik.',
    japaneseTerm: '公共マナー・乗車マナー',
    reading: 'kōkyō manā · jōsha manā',
    factDistinctionNote: 'Standar ketertiban publik di seluruh Jepang; aturan eskalator (berdiri di kiri vs kanan) berbeda antara wilayah Kanto/Tokyo (kiri) dan Kansai/Osaka (kanan).',
    summary: 'Mengapa kereta Jepang sangat hening, bagaimana aturan tas punggung, kursi prioritas, serta tertib antre.',
    explanation: [
      'Di dalam kereta dan bus dalam kota, atur ponsel ke mode senyap (manner mode) dan hindari menelepon. Pada kereta jarak jauh seperti Shinkansen, panggilan telepon dilakukan di area sambungan antargerbong (deck).',
      'Bicaralah dengan volume suara rendah agar tidak mengganggu penumpang lain. Saat kereta padat, lepaskan ransel dari punggung dan pegang di depan badan atau letakkan di rak atas.',
      'Perhatikan kursi prioritas (ゆうせんせき) untuk lansia, ibu hamil, penyandang disabilitas, dan penumpang cedera — berikan tempat duduk serta matikan ponsel bila berdiri dekat area prioritas saat penuh.',
      'Antrelah mengikuti garis di peron, mesin tiket, kasir, dan halte bus. Beri ruang penumpang turun terlebih dahulu sebelum naik.',
    ],
    realLifeContext: 'Pada jam sibuk pagi hari di kota besar, beberapa gerbong khusus perempuan (じょせいせんようしゃ / Women-Only Car) diberlakukan sesuai tanda merah muda di peron.',
    caseStudy: {
      situation: 'Anda naik kereta Yamanote Line jam 8 pagi membawa ransel besar, lalu menerima panggilan telepon penting.',
      goodAction: 'Pegang ransel di depan tubuh/tangan, tolak panggilan sementara lalu kirim pesan teks, dan hubungi kembali setelah turun di peron.',
      why: 'Menahan panggilan di dalam gerbong penuh menjaga kenyamanan bersama dan menghindari teguran sesama penumpang.',
    },
    dos: [
      'Aktifkan mode senyap (マナーモード) saat naik kereta atau bus.',
      'Pegang ransel di depan atau taruh di rak atas ketika kereta ramai.',
      'Antre di garis lantai dan dahulukan penumpang yang keluar dari kereta/lift.',
    ],
    donts: [
      'Jangan berbicara keras atau menelepon di dalam kereta komuter.',
      'Jangan makan makanan berbau tajam di kereta komuter harian (makan bento di Shinkansen jarak jauh diperbolehkan).',
      'Jangan menyerobot antrean meski hanya satu orang.',
    ],
    relevantVocab: [
      { japanese: '優先席', kana: 'ゆうせんせき', romaji: 'yūsenseki', meaningId: 'kursi prioritas' },
      { japanese: 'マナーモード', kana: 'マナーモード', romaji: 'manā mōdo', meaningId: 'mode senyap ponsel' },
      { japanese: '女性専用車', kana: 'じょせいせんようしゃ', romaji: 'josei senyōsha', meaningId: 'gerbong khusus wanita (jam tertentu)' },
    ],
    miniQuiz: [
      {
        question: 'Apa yang sebaiknya dilakukan terhadap tas ransel saat kereta komuter sedang padat?',
        options: [
          'Tetap dipakai di punggung agar aman',
          'Dilepas dan dipegang di depan badan atau diletakkan di rak atas',
          'Diletakkan di kursi kosong di sebelah kita',
          'Ditaruh di tengah pintu kereta',
        ],
        correctIndex: 1,
        explanation: 'Melepas ransel mencegah tas menyenggol penumpang lain dan memberi ruang berdiri lebih lega.',
      },
    ],
    references: [
      {
        title: 'How to Travel by Train and Bus in Japan — Manners',
        organization: 'Japan National Tourism Organization (JNTO)',
        url: 'https://www.japan.travel/en/guide/how-to-travel-by-train-and-bus-in-japan/',
        accessedAt: '23 Desember 2026',
      },
    ],
  },

  // =========================================================================
  // 7.2 JAPANESE WASTE SEPARATION SYSTEM (DEDICATED)
  // =========================================================================
  {
    id: 'culture-waste-system',
    section: 'waste',
    title: 'Sistem Pemilahan Sampah di Jepang (Bunbetsu)',
    subtitle: 'Kategori sampah utama, cara membersihkan kemasan, jadwal, dan perbedaan aturan antar kota.',
    japaneseTerm: 'ごみの分別',
    reading: 'gomi no bunbetsu',
    regionNotice: 'BERGANTUNG WILAYAH: Aturan kategori, warna kantong, dan jadwal pembuangan BERBEDA di setiap kota/distrik (市・区・町・村). Wajib cek panduan resmi balai kota/distrik tempat tinggal Anda!',
    factDistinctionNote: 'Fakta regulasi lokal: Contoh perbandingan di bawah merujuk langsung ke panduan resmi Kota Yokohama (横浜市) dan Distrik Shibuya, Tokyo (渋谷区).',
    summary: 'Panduan lengkap memahami 7 kelompok sampah umum di Jepang, cara menyiapkan botol PET/kaleng/kaca, hingga menghindari kesalahan klasik pendatang baru.',
    explanation: [
      'Jepang menerapkan sistem pemilahan sampah (分別 / bunbetsu) yang ketat demi efisiensi pembakaran dan daur ulang. Namun TIDAK ADA SATU ATURAN UNIVERSAL untuk seluruh Jepang — setiap pemerintah kota/distrik menetapkan kategori dan jadwal sendiri.',
      'Tujuh istilah kunci yang hampir selalu Anda temui: (1) 可燃ごみ / 燃やすごみ (kanen-gomi = sampah dapat dibakar: sisa dapur yang sudah ditiriskan, kertas kotor, tisu), (2) 不燃ごみ / 燃えないごみ (funen-gomi = tidak dapat dibakar: keramik, kaca pecah, barang logam/elektronik kecil tergantung kota), (3) 資源ごみ (shigen-gomi = sampah daur ulang), (4) ペットボトル (botol PET bertanda segitiga angka 1 / PET), (5) 缶 (kan = kaleng minuman/makanan), (6) びん (bin = botol kaca), dan (7) 粗大ごみ (sodai-gomi = sampah besar seperti furnitur/sepeda yang perlu reservasi & stiker berbayar).',
      'Contoh nyata perbedaan antar wilayah: Di Kota Yokohama (横浜市, panduan resmi diperbarui Juni 2026), sampah dibagi spesifik — barang plastik murni <50 cm masuk kategori Plastik, barang logam <30 cm masuk Logam Kecil, sedangkan keramik/kaca/lampu masuk Non-burnable; barang logam ≥30 cm atau barang lain ≥50 cm masuk Oversized Garbage (粗大ごみ) yang perlu reservasi ke Oversized Garbage Reception Center. Sementara di Distrik Shibuya, Tokyo (渋谷区), sistem dikelompokkan dalam Burnable, Non-burnable, dan Recyclable Resources (botol PET, kaleng, botol kaca, kertas, plastik kemasan).',
      'Persiapan kemasan sebelum dibuang: kosongkan sisa makanan/minuman, bilas bersih bagian dalam botol PET/kaleng/botol kaca, lepas tutup dan label plastik pada botol PET (tutup & label umumnya masuk kategori plastik/bakar sesuai aturan lokal, bukan di wadah botol PET), lalu pipihkan botol jika diminta. Kertas/kardus dilipat rapi dan diikat silang dengan tali.',
      'Kantong, jadwal, & lokasi: Beberapa kota mengharuskan kantong resmi berbayar dari supermarket/konbini setempat, sementara kota lain (seperti Yokohama & banyak distrik Tokyo) memakai kantong transparan atau semi-transparan agar petugas dapat memeriksa isinya. Buang sampah hanya pada pagi hari jadwal kategori tersebut (biasanya sebelum pukul 08.00 pagi) di titik kumpul (ごみ集積所) gedung/RT Anda — jangan buang malam sebelumnya kecuali diizinkan pengelola apartemen!',
    ],
    realLifeContext: 'Barang elektronik besar tertentu (AC, TV, kulkas, mesin cuci/pengering) di bawah Home Appliance Recycling Law TIDAK diambil oleh truk sampah kota — harus didaur ulang melalui toko elektronik atau jasa resmi berbayar.',
    caseStudy: {
      situation: 'Anda baru pindah ke apartemen di Yokohama dan hendak membuang botol teh plastik (PET), kaleng kopi, dan kipas angin rusak setinggi 60 cm.',
      goodAction: 'Botol PET dibilas, lepas tutup & label (tutup/label masuk plastik, botol masuk botol PET); kaleng dibilas dan dimasukkan jadwal kaleng/botol; kipas angin 60 cm (≥50 cm) didaftarkan sebagai 粗大ごみ (sodai-gomi), beli stiker biayanya di konbini, tempel, lalu keluarkan di tanggal reservasi.',
      why: 'Jika dibuang sembarangan di tempat sampah biasa, petugas akan menempelkan stiker pelanggaran merah/kuning dan menolak mengangkutnya, yang dapat memicu teguran dari pengelola apartemen.',
    },
    dos: [
      'Ambil buku panduan pemilahan sampah (ごみの分け方・出し方) dan kalender jadwal dari kuyakusho/shiyakusho saat daftar alamat.',
      'Bilas botol PET, kaleng, dan botol kaca agar bersih dan tidak bau; lepas tutup dan label botol PET.',
      'Tiriskan air dari sisa makanan dapur (生ごみ) sebelum dibuang ke sampah dapat dibakar.',
      'Keluarkan sampah di pagi hari sesuai jadwal kategori dan jam batas wilayah Anda.',
    ],
    donts: [
      'Jangan mengasumsikan aturan kota tempat teman Anda sama dengan aturan kota Anda.',
      'Jangan membuang sampah pada malam sebelumnya di tempat terbuka (rawan diacak gagak/hewan & melanggar aturan lingkungan).',
      'Jangan mencampur baterai kering/lithium atau kaleng semprot bertekanan ke sampah bakar — berisiko memicu kebakaran truk sampah!',
      'Jangan membuang furnitur besar atau kulkas/TV di tempat sampah rutin tanpa prosedur 粗大ごみ / daur ulang resmi.',
    ],
    checklist: [
      '可燃ごみ (Bisa dibakar): sisa makanan kering/tiriskan, kertas kotor',
      '不燃ごみ (Tidak bisa dibakar): keramik, pecahan kaca (bungkus kertas & beri label "キケン/Bahaya")',
      'ペットボトル: kosongkan → bilas → lepas tutup & label → pipihkan',
      '缶 & びん: kosongkan → bilas bersih',
      '粗大ごみ (Sampah besar): reservasi online/telepon → beli stiker biaya di konbini → tempel → keluarkan di hari H',
    ],
    relevantVocab: [
      { japanese: '可燃ごみ（燃やすごみ）', kana: 'かねんごみ', romaji: 'kanen-gomi', meaningId: 'sampah dapat dibakar' },
      { japanese: '不燃ごみ（燃えないごみ）', kana: 'ふねんごみ', romaji: 'funen-gomi', meaningId: 'sampah tidak dapat dibakar' },
      { japanese: '資源ごみ', kana: 'しげんごみ', romaji: 'shigen-gomi', meaningId: 'sampah sumber daya / daur ulang' },
      { japanese: 'ペットボトル', kana: 'ペットボトル', romaji: 'pettobotoru', meaningId: 'botol plastik PET' },
      { japanese: '缶・びん', kana: 'かん・びん', romaji: 'kan · bin', meaningId: 'kaleng · botol kaca' },
      { japanese: '粗大ごみ', kana: 'そだいごみ', romaji: 'sodai-gomi', meaningId: 'sampah berukuran besar (perlu reservasi)' },
    ],
    miniQuiz: [
      {
        question: 'Apakah aturan pemilahan sampah dan jenis kantong berlaku seragam di seluruh Jepang?',
        options: [
          'Ya, sama persis dari Hokkaido sampai Okinawa',
          'Tidak — aturan berbeda menurut kota, distrik, dan pemerintah daerah masing-masing',
          'Hanya berlaku untuk warga negara Jepang',
          'Hanya berlaku di Tokyo saja',
        ],
        correctIndex: 1,
        explanation: 'MOFA dan pemerintah daerah menegaskan aturan pemilahan, jadwal, dan kantong sampah ditetapkan masing-masing pemerintah kota/distrik.',
      },
      {
        question: 'Apa langkah benar sebelum membuang botol minuman PET (ペットボトル) di banyak kota di Jepang?',
        options: [
          'Langsung buang bersama tutup dan isinya ke sampah bakar',
          'Kosongkan, bilas bagian dalam, serta lepas tutup dan label sesuai ketentuan lokal',
          'Bakar sendiri di halaman',
          'Masukkan ke kategori sodai-gomi',
        ],
        correctIndex: 1,
        explanation: 'Botol PET daur ulang perlu dibilas bersih; tutup dan label plastik umumnya dipisahkan dari badan botol PET.',
      },
      {
        question: 'Bagaimana prosedur membuang meja belajar atau sepeda bekas (粗大ごみ / sodai-gomi)?',
        options: [
          'Ditaruh diam-diam di samping tempat sampah biasa pada malam hari',
          'Reservasi ke pusat penerimaan sampah besar kota, beli stiker biaya (biasanya di konbini), lalu keluarkan pada hari yang ditetapkan',
          'Dimasukkan ke kantong sampah bakar',
          'Dibuang ke tempat sampah konbini',
        ],
        correctIndex: 1,
        explanation: 'Sodai-gomi membutuhkan pendaftaran/reservasi dan stiker pembayaran resmi pemerintah setempat.',
      },
    ],
    references: [
      {
        title: 'Sorting and Disposal Procedures for Garbage and Recyclables',
        organization: 'City of Yokohama (横浜市) — Official Portal',
        url: 'https://www.city.yokohama.lg.jp/lang/residents/en/garbage/sortinganddisposal.html',
        accessedAt: '23 Desember 2026',
        scopeNote: 'Contoh resmi wilayah Kota Yokohama (diperbarui Juni 2026).',
      },
      {
        title: 'Garbage and Recycling — Living in Shibuya',
        organization: 'Shibuya City (渋谷区), Tokyo',
        url: 'https://www.city.shibuya.tokyo.jp/contents/living-in-shibuya/en/daily/garbage.html',
        accessedAt: '23 Desember 2026',
        scopeNote: 'Contoh resmi wilayah Distrik Shibuya, Tokyo.',
      },
      {
        title: 'Guide to Living in Japan (Community Life & Waste Management)',
        organization: 'Ministry of Foreign Affairs of Japan (MOFA)',
        url: 'https://www.mofa.go.jp/j_info/visit/visa/pdfs/leaflet_living_en.pdf',
        accessedAt: '23 Desember 2026',
      },
    ],
  },

  // =========================================================================
  // 7.3 JAPANESE WORKPLACE CULTURE (DEEP & NUANCED)
  // =========================================================================
  {
    id: 'culture-workplace-basics',
    section: 'workplace',
    title: 'Etika Masuk Perusahaan, Aisatsu, Ketepatan Waktu & Hierarki',
    subtitle: 'Fondasi perilaku profesional, hubungan senpai–kōhai, keigo, rapat, email, nomikai, dan keselamatan kerja.',
    japaneseTerm: '職場のマナー・挨拶',
    reading: 'shokuba no manā · aisatsu',
    factDistinctionNote: 'PENTING — Budaya kerja Jepang TIDAK SERAGAM: praktik di perusahaan manufaktur tradisional, korporasi besar (Nikkei), perusahaan asing (Gaishikei), dan startup teknologi modern bisa sangat berbeda menurut industri, generasi, dan jabatan.',
    summary: 'Mengenali etika harian di lingkungan kerja Jepang secara realistis tanpa stereotip kaku.',
    explanation: [
      'Aisatsu (salam) adalah fondasi kepercayaan di kantor Jepang: おはようございます saat datang, お疲れ様です (otsukaresama desu) sepanjang hari kepada rekan internal, dan お先に失礼します saat pulang lebih dulu.',
      'Ketepatan waktu sangat dijunjung — banyak tempat kerja membiasakan "5-pun mae kōdō" (siap 5 menit sebelum rapat/shift mulai). Jika kereta terlambat, segera kirim kabar (Renraku) dan minta surat keterangan keterlambatan kereta (ちえんしょうめいしょ) jika diminta perusahaan.',
      'Hierarki & Senpai–Kōhai: senior (先輩) membimbing junior (後輩), sedangkan junior menunjukkan rasa hormat lewat bahasa sopan (Keigo: Teineigo, Sonkeigo untuk meninggikan pihak lain, Kenjōgo untuk merendahkan tindakan sendiri). Namun di banyak perusahaan IT atau startup muda Jepang saat ini, komunikasi jauh lebih datar dan kasual dibanding korporasi tradisional.',
      'Rapat & Email Bisnis: Siapkan agenda sebelum rapat, catat poin penting, dan pastikan tindak lanjut jelas. Email bisnis Jepang klasik memiliki struktur salam pembuka, nama pengirim, inti pesan ringkas, dan penutup sopan (よろしくお願いいたします); sementara komunikasi harian internal makin banyak memakai Slack/Teams.',
      'Nomikai (acara makan/minum bersama kantor), Teamwork, & Keselamatan Kerja: Nomikai berfungsi mempererat tim — saat ini banyak kantor makin menghormati pilihan non-alkohol (minum oolong tea atau jus sepenuhnya wajar!). Di industri manufaktur/konstruksi/logistik, keselamatan kerja (安全第一 / anzen daiichi, 5S: Seiri–Seiton–Seisō–Seiketsu–Shitsuke, dan Kiken Yochi) menjadi prioritas mutlak.',
    ],
    realLifeContext: 'Saat pertama bergabung dengan tim di Jepang, amati gaya komunikasi tim Anda selama minggu pertama dan tanyakan ekspektasi manajer mengenai saluran komunikasi (email vs chat), jam kerja, dan format laporan.',
    caseStudy: {
      situation: 'Kereta pagi Anda berhenti 15 menit karena gangguan sinyal sehingga Anda akan terlambat 10 menit dari jam masuk kerja.',
      goodAction: 'Segera hubungi atasan/tim via chat atau telepon begitu tahu akan terlambat, sebutkan alasan singkat + perkiraan jam tiba, lalu ambil bukti keterlambatan kereta (chien shōmeisho) di gerbang stasiun atau situs operator kereta.',
      why: 'Memberi kabar proaktif sebelum jam mulai menunjukkan tanggung jawab dan memungkinkan tim mengatur jadwal.',
    },
    dos: [
      'Ucapkan salam (aisatsu) jelas setiap pagi dan saat pulang kerja.',
      'Hadir beberapa menit sebelum rapat atau shift dimulai.',
      'Pahami bahwa budaya tiap perusahaan berbeda — amati aturan lokal kantor Anda (mis. pakaian, saluran chat, cara memanggil rekan).',
      'Di acara nomikai, Anda boleh memilih minuman non-alkohol sambil tetap berpartisipasi ramah.',
    ],
    donts: [
      'Jangan berasumsi semua perusahaan Jepang kaku atau semua startup Jepang bebas aturan — sesuaikan dengan konteks perusahaan Anda.',
      'Jangan diam saja saat terlambat atau mengalami kendala tugas; segera kabari tim.',
      'Jangan mengabaikan prosedur keselamatan kerja (5S/APD) di area pabrik atau lapangan.',
    ],
    relevantVocab: [
      { japanese: '挨拶', kana: 'あいさつ', romaji: 'aisatsu', meaningId: 'salam' },
      { japanese: '先輩・後輩', kana: 'せんぱい・こうはい', romaji: 'senpai · kōhai', meaningId: 'senior · junior' },
      { japanese: '安全第一', kana: 'あんぜんだいいち', romaji: 'anzen daiichi', meaningId: 'keselamatan nomor satu' },
      { japanese: '飲み会', kana: 'のみかい', romaji: 'nomikai', meaningId: 'acara makan/minum sosial kantor' },
    ],
    miniQuiz: [
      {
        question: 'Apakah seluruh perusahaan di Jepang menerapkan budaya kerja, tingkat keigo, dan aturan pakaian yang sama persis?',
        options: [
          'Ya, seluruh perusahaan di Jepang seragam 100%',
          'Tidak — kebiasaan kerja bervariasi menurut industri, ukuran perusahaan, generasi, dan jenis pekerjaan',
          'Hanya perusahaan di luar Tokyo yang punya aturan',
          'Startup Jepang selalu melarang penggunaan bahasa sopan',
        ],
        correctIndex: 1,
        explanation: 'Budaya kerja Jepang sangat beragam antara korporasi tradisional, manufaktur, perusahaan asing, dan startup modern.',
      },
      {
        question: 'Apa yang harus dilakukan jika kereta terlambat dan Anda akan telat masuk kerja?',
        options: [
          'Diam saja lalu menjelaskan setelah sampai kantor',
          'Segera mengabari atasan dengan estimasi waktu tiba dan mengambil surat keterlambatan kereta jika diperlukan',
          'Langsung mengambil cuti tanpa memberi tahu',
          'Menunggu hingga jam makan siang',
        ],
        correctIndex: 1,
        explanation: 'Komunikasi cepat sebelum jam mulai sangat dihargai dalam etika kerja Jepang.',
      },
    ],
    references: [
      {
        title: 'IRODORI: Japanese for Life in Japan (Workplace & Daily Communication)',
        organization: 'The Japan Foundation',
        url: 'https://www.irodori.jpf.go.jp/en/about.html',
        accessedAt: '23 Desember 2026',
      },
      {
        title: 'Job Hunting Guide for International Students 2027 (Workplace & Interview Manners)',
        organization: 'Japan Student Services Organization (JASSO)',
        url: 'https://www.jasso.go.jp/en/ryugaku/after_study_j/job/guide.html',
        accessedAt: '23 Desember 2026',
      },
    ],
  },
  {
    id: 'culture-horenso',
    section: 'workplace',
    title: '報連相 (Hō-Ren-Sō): Pilar Komunikasi Kerja Jepang',
    subtitle: 'Kapan dan bagaimana melakukan Hōkoku (Melapor), Renraku (Mengabari), dan Sōdan (Berkonsultasi).',
    japaneseTerm: '報連相',
    reading: 'hō-ren-sō',
    factDistinctionNote: 'Hō-Ren-Sō dikenal luas di seluruh Jepang sebagai kerangka komunikasi dasar, namun frekuensi dan medianya (lisan, email, Slack, rapat harian) berbeda di tiap tim — selalu sepakati ekspektasi dengan manajer Anda.',
    summary: 'Membedakan 報告 (Hōkoku), 連絡 (Renraku), dan 相談 (Sōdan) lewat skenario kerja realistis agar tidak terjadi miskomunikasi di tempat kerja.',
    explanation: [
      '報連相 (Hō-Ren-Sō) adalah akronim tiga kata kerja komunikasi kerja (bunyinya mirip "hōrensō" = bayam, sehingga mudah diingat):',
      '1. 報告 (Hōkoku — Melaporkan): Menyampaikan progres, hasil akhir, atau kendala atas tugas yang diberikan kepada atasan. Prinsip emas: sampaikan KESIMPULAN lebih dulu, lalu detail pendukung — dan laporkan kabar buruk/masalah LEBIH CEPAT daripada kabar baik!',
      '2. 連絡 (Renraku — Menginformasikan): Menyampaikan fakta objektif, perubahan jadwal, atau informasi penting kepada rekan/tim terkait (bukan hanya atasan) tanpa menyisipkan opini pribadi yang membingungkan.',
      '3. 相談 (Sōdan — Berkonsultasi): Meminta masukan atau arahan sebelum memutuskan langkah sulit atau saat buntu. Agar efektif, datanglah membawa ringkasan masalah dan 1–2 opsi solusi, bukan hanya berkata "saya bingung".',
    ],
    realLifeContext: 'Banyak karyawan baru dari luar Jepang ragu melakukan Sōdan karena takut dianggap tidak mampu. Di banyak tim Jepang, berkonsultasi lebih awal sebelum kesalahan membesar justru dinilai sebagai kedewasaan dan tanggung jawab.',
    caseStudy: {
      situation: 'Anda mengerjakan laporan klien yang tenggatnya besok pukul 15.00, tetapi data dari pemasok terlambat sehingga ada risiko molor 1 hari.',
      goodAction: 'Segera lakukan Hōkoku + Sōdan hari ini juga: "Tanaka-san, mengenai laporan besok, data pemasok terlambat sehingga berisiko mundur 1 hari (Hōkoku). Saya menyiapkan dua opsi: (A) kirim draf awal besok tanpa angka final, atau (B) ajukan perpanjangan ke klien hari ini. Bagaimana menurut Anda?" (Sōdan).',
      why: 'Atasan langsung paham situasi, tidak kaget di menit terakhir, dan bisa segera memutuskan solusi terbaik bersama Anda.',
    },
    dos: [
      'Gunakan pola "Kesimpulan dulu → Fakta/Detail → Langkah selanjutnya" saat melakukan Hōkoku.',
      'Laporkan masalah atau kesalahan segera saat ditemukan — jangan disembunyikan hingga melewati tenggat.',
      'Bawa usulan solusi saat melakukan Sōdan agar diskusi efisien.',
      'Tanyakan di awal bergabung: kapan tim lebih menyukai laporan via chat vs berbicara langsung.',
    ],
    donts: [
      'Jangan menunggu sampai tugas gagal total baru melapor.',
      'Jangan mengganti jadwal rapat atau spesifikasi tanpa melakukan Renraku ke semua pihak terdampak.',
      'Jangan berasumsi manajer "pasti sudah tahu" perkembangan pekerjaan Anda.',
    ],
    checklist: [
      '報告 (Hōkoku): Sudah melaporkan progres & penyelesaian tugas?',
      '連絡 (Renraku): Sudah mengabari perubahan jadwal/fakta ke seluruh pihak terkait?',
      '相談 (Sōdan): Sudah berkonsultasi dengan membawa opsi sebelum mengambil keputusan berisiko?',
    ],
    relevantVocab: [
      { japanese: '報告', kana: 'ほうこく', romaji: 'hōkoku', meaningId: 'melaporkan progres/hasil/masalah' },
      { japanese: '連絡', kana: 'れんらく', romaji: 'renraku', meaningId: 'menginformasikan fakta/jadwal ke tim' },
      { japanese: '相談', kana: 'そうだん', romaji: 'sōdan', meaningId: 'berkonsultasi meminta masukan' },
      { japanese: '結論から言いますと', kana: 'けつろんから いいますと', romaji: 'ketsuron kara iimasu to', meaningId: 'jika saya sampaikan kesimpulannya dulu...' },
    ],
    miniQuiz: [
      {
        question: 'Jadwal rapat tim besok berubah dari pukul 10.00 menjadi pukul 14.00. Tindakan mengabari seluruh anggota tim termasuk bagian mana dari Hō-Ren-Sō?',
        options: ['報告 (Hōkoku)', '連絡 (Renraku)', '相談 (Sōdan)', 'お辞儀 (Ojigi)'],
        correctIndex: 1,
        explanation: 'Menyampaikan fakta objektif/perubahan jadwal ke pihak terkait adalah 連絡 (Renraku).',
      },
      {
        question: 'Saat menghadapi hambatan teknis dan ingin melakukan 相談 (Sōdan) kepada atasan, pendekatan mana yang paling efektif?',
        options: [
          'Menunggu hingga deadline lewat baru bertanya',
          'Menjelaskan masalah secara singkat disertai 1–2 opsi solusi untuk dimintai masukan',
          'Langsung mengubah keputusan besar sendirian tanpa memberi tahu siapa pun',
          'Mengirim pesan panjang tanpa inti masalah',
        ],
        correctIndex: 1,
        explanation: 'Membawa konteks singkat dan opsi solusi membantu atasan memberi keputusan lebih cepat dan menunjukkan inisiatif.',
      },
    ],
    references: [
      {
        title: 'IRODORI: Japanese for Life in Japan (Communication at Work)',
        organization: 'The Japan Foundation',
        url: 'https://www.irodori.jpf.go.jp/en/about.html',
        accessedAt: '23 Desember 2026',
      },
      {
        title: 'Working in Japan: The Importance of Hō-Ren-Sō (報・連・相)',
        organization: 'III Career / Japan Workplace Reference',
        url: 'https://iiicareer.com/eng/2025/05/22/working-in-japan-the-importance-of-%E3%80%8C%E5%A0%B1%E3%83%BB%E9%80%A3%E3%83%BB%E7%9B%B8%E3%80%8D/',
        accessedAt: '23 Desember 2026',
      },
    ],
  },
  {
    id: 'culture-shukatsu',
    section: 'workplace',
    title: 'Shūkatsu (就活), Rirekisho, Wawancara & Etika Magang',
    subtitle: 'Alur rekrutmen lulusan baru & karier di Jepang berdasarkan panduan resmi JASSO 2027.',
    japaneseTerm: '就活・履歴書・面接',
    reading: 'shūkatsu · rirekisho · mensetsu',
    factDistinctionNote: 'Fakta berbasis JASSO Job Hunting Guide for International Students 2027 (terbit Januari 2026). Jadwal pedoman pemerintah berlaku terutama untuk jalur lulusan baru (shinsotsu); banyak perusahaan juga membuka rekrutmen sepanjang tahun (tsūnen saiyō) dan jalur profesional (chūto saiyō).',
    summary: 'Memahami tahapan pencarian kerja di Jepang, perbedaan Rirekisho vs Shokumukeirekisho vs Entry Sheet, persiapan wawancara, dan etika internship.',
    explanation: [
      'Shūkatsu (就職活動 / pencarian kerja) untuk lulusan baru di Jepang (新卒一括採用) umumnya berjalan sinkron agar kandidat lulus Maret dan mulai bekerja April. Berdasarkan pedoman pemerintah yang dikutip JASSO 2027: publisitas & seminar perusahaan mulai 1 Maret tahun sebelum kelulusan, seleksi/wawancara mulai 1 Juni, dan tawaran resmi (内定 / naitei) pada 1 Oktober. Namun dalam praktiknya, banyak perusahaan mengadakan magang dan kontak lebih awal, serta banyak pula perusahaan yang merekrut sepanjang tahun (通年採用).',
      'Tiga dokumen lamaran utama: (1) 履歴書 (Rirekisho) — CV standar berisi data diri, foto resmi berjas, riwayat pendidikan/kerja, sertifikasi (termasuk kualifikasi dari negara asal), dan motivasi singkat; (2) エントリーシート (Entry Sheet / ES) — formulir khusus tiap perusahaan dengan pertanyaan esai (seperti gakuchika = pengalaman berkesan saat kuliah); (3) 職務経歴書 (Shokumukeirekisho) — ringkasan detail pengalaman kerja, proyek, dan pencapaian terukur, wajib untuk pelamar berpengalaman (mid-career / chūto saiyō).',
      'Tahapan seleksi umum: Pre-entry & sesi informasi perusahaan (説明会) → pengiriman ES/Rirekisho → tes kemampuan (seperti SPI/tes tertulis) → beberapa tahap wawancara (HR, manajer, direksi) → tawaran awal (内々定) & tawaran resmi (内定) → pengurusan perubahan status izin tinggal (dari 留学/pelajar ke visa kerja yang sesuai).',
      'Etika Wawancara & Magang (Internship): Siapkan riset perusahaan & analisis diri (自己分析). Pada wawancara daring, pastikan pencahayaan baik, jaringan stabil, dan busana rapi; pada wawancara tatap muka, ketuk pintu 3 kali, ucapkan 失礼します sebelum masuk, dan duduk setelah dipersilakan. Saat magang, perlakukan sebagai lingkungan kerja nyata — patuhi kerahasiaan data (NDA), aktif mencatat, dan terapkan Hō-Ren-Sō.',
    ],
    realLifeContext: 'Jika Anda sudah memiliki pengalaman kerja di Indonesia dan melamar jalur mid-career (中途採用 / chūto saiyō), fokus utama bukan jadwal Maret/Juni lulusan baru, melainkan kekuatan Shokumukeirekisho (dampak kerja terukur) dan kecocokan skill teknis/bahasa.',
    caseStudy: {
      situation: 'Anda mahasiswa asing tingkat akhir yang akan mengikuti wawancara daring (online interview) dengan perusahaan Jepang.',
      goodAction: 'Uji kamera, mikrofon, dan Wi-Fi 15 menit sebelumnya; gunakan latar belakang rapi; kenakan pakaian formal sesuai industri; sapa jelas dengan nama dan terima kasih telah meluangkan waktu.',
      why: 'Panduan JASSO 2027 menekankan kerapian visual, kestabilan koneksi, dan penyampaian pencapaian yang konkret (dengan angka jika memungkinkan).',
    },
    dos: [
      'Lakukan analisis diri (自己分析) dan riset industri jauh sebelum jadwal pendaftaran.',
      'Gunakan format Rirekisho standar (mis. format Kementerian Kesehatan, Tenaga Kerja & Kesejahteraan Jepang) dan tulis nama sesuai kartu izin tinggal (在留カード) jika tinggal di Jepang.',
      'Pada Entry Sheet dengan batas karakter, JASSO menyarankan mengisi 90–100% ruang secara padat dan bernas.',
      'Sertakan hasil/angka terukur pada pengalaman kerja di Shokumukeirekisho.',
    ],
    donts: [
      'Jangan menunda pencarian kerja hingga setelah wisuda jika mengincar jalur shinsotsu April.',
      'Jangan menyalin-tempel motivasi identik ke semua perusahaan tanpa menyebut keunikan perusahaan tujuan.',
      'Jangan lupa memantau tenggat pergantian status visa kerja sebelum masa tinggal pelajar berakhir.',
    ],
    checklist: [
      'Pahami perbedaan Rirekisho (profil standar), Entry Sheet (esai perusahaan), dan Shokumukeirekisho (riwayat proyek/karier)',
      'Siapkan perkenalan diri 1 menit (自己紹介) dan motivasi melamar (志望動機)',
      'Ketahui apakah target Anda jalur Shinsotsu (lulusan baru) atau Chūto Saiyō (berpengalaman)',
    ],
    relevantVocab: [
      { japanese: '就活（就職活動）', kana: 'しゅうかつ', romaji: 'shūkatsu', meaningId: 'aktivitas pencarian kerja' },
      { japanese: '履歴書', kana: 'りれきしょ', romaji: 'rirekisho', meaningId: 'CV / daftar riwayat hidup standar Jepang' },
      { japanese: '職務経歴書', kana: 'しょくむけいれきしょ', romaji: 'shokumukeirekisho', meaningId: 'riwayat pengalaman & pencapaian kerja (mid-career)' },
      { japanese: '面接', kana: 'めんせつ', romaji: 'mensetsu', meaningId: 'wawancara kerja' },
      { japanese: '内定', kana: 'ないてい', romaji: 'naitei', meaningId: 'tawaran kerja resmi' },
    ],
    miniQuiz: [
      {
        question: 'Apa perbedaan utama antara Rirekisho (履歴書) dan Shokumukeirekisho (職務経歴書)?',
        options: [
          'Keduanya dokumen yang persis sama',
          'Rirekisho adalah profil/riwayat standar ringkas, sedangkan Shokumukeirekisho merinci pengalaman kerja, peran, proyek, dan pencapaian',
          'Rirekisho hanya untuk orang asing, Shokumukeirekisho hanya untuk orang Jepang',
          'Shokumukeirekisho hanya berisi foto diri',
        ],
        correctIndex: 1,
        explanation: 'Rirekisho berformat baku dan ringkas; Shokumukeirekisho (sangat penting untuk pelamar berpengalaman) menjabarkan detail pekerjaan dan kontribusi terukur.',
      },
      {
        question: 'Menurut pedoman jadwal pemerintah yang dirujuk JASSO 2027 untuk lulusan baru (shinsotsu), kapan tanggal resmi pembukaan seleksi/wawancara dan tawaran resmi (naitei)?',
        options: [
          'Seleksi 1 Januari, Naitei 1 Februari',
          'Seleksi 1 Juni, Naitei resmi 1 Oktober (meski banyak perusahaan mulai lebih awal atau merekrut sepanjang tahun)',
          'Seleksi 1 Desember, Naitei 31 Desember',
          'Tidak pernah ada jadwal seleksi di Jepang',
        ],
        correctIndex: 1,
        explanation: 'Pedoman pemerintah menetapkan 1 Maret (publisitas), 1 Juni (seleksi), dan 1 Oktober (naitei resmi), sembari mencatat banyak perusahaan juga mengadakan rekrutmen sepanjang tahun (tsūnen saiyō).',
      },
    ],
    references: [
      {
        title: 'Job Hunting Guide for International Students 2027 (Official Portal & PDF)',
        organization: 'Japan Student Services Organization (JASSO)',
        url: 'https://www.jasso.go.jp/en/ryugaku/after_study_j/job/guide.html',
        accessedAt: '23 Desember 2026',
      },
      {
        title: 'Job Hunting Guide for International Students 2027 — Full PDF',
        organization: 'Japan Student Services Organization (JASSO)',
        url: 'https://www.jasso.go.jp/en/ryugaku/after_study_j/job/__icsFiles/afieldfile/2026/01/27/guide_2027_all_e.pdf',
        accessedAt: '23 Desember 2026',
      },
    ],
  },

  // =========================================================================
  // 7.4 OTHER IMPORTANT DAILY LIFE TOPICS
  // =========================================================================
  {
    id: 'culture-daily-living',
    section: 'daily-life',
    title: 'Apartemen, Konbini, Kartu IC & Kereta, dan Kota vs Daerah',
    subtitle: 'Navigasi kehidupan harian praktis bagi pendatang baru di Jepang.',
    japaneseTerm: '日本の暮らし',
    reading: 'nihon no kurashi',
    regionNotice: 'PERBEDAAN WILAYAH: Di kota besar (Tokyo/Osaka), kereta dan pembayaran nontunai sangat dominan. Di kota kecil/daerah (inaka), bus lebih jarang, mobil sering diperlukan, dan uang tunai tetap wajib disiapkan.',
    summary: 'Panduan praktis tinggal di apartemen, memanfaatkan layanan konbini, membeli tiket kereta/kartu IC, serta memahami beda hidup di kota besar vs daerah.',
    explanation: [
      'Tinggal di Apartemen: Daftarkan alamat di kantor kota/distrik dalam 14 hari setelah pindah (MOFA). Dinding apartemen di Jepang (terutama konstruksi kayu アパート) bisa tipis — jaga kebisingan pada malam dan dini hari (termasuk mesin cuci, musik, dan langkah kaki). Menyapa tetangga sebelah saat baru pindah adalah kebiasaan baik.',
      'Menggunakan Konbini (7-Eleven, FamilyMart, Lawson): Selain makanan siap saji, konbini menyediakan ATM internasional, mesin multi-copy (cetak dokumen/foto paspor), pengiriman paket (takuhaibin), pengisian saldo kartu IC, dan pembayaran tagihan listrik/gas/air/asuransi kesehatan.',
      'Sistem Transportasi & Membeli Tiket: Kartu IC prabayar (Suica, PASMO, ICOCA, dll.) dapat dipakai lintas kereta, bus kota, dan belanja ringan dengan cukup menempelkan kartu (tap in & tap out). Jika membeli tiket kertas di mesin, cek peta tarif di atas mesin, pilih bahasa Inggris, masukkan uang, dan SIMPAN tiketnya karena dibutuhkan lagi saat keluar gerbang. Untuk bus non-tarif-datar, ambil tiket bernomor (整理券 / seiriken) saat naik di pintu belakang dan bayar sesuai layar saat turun di pintu depan.',
      'Perbedaan Kota Besar vs Daerah (Inaka): Kota besar menawarkan jadwal kereta tiap beberapa menit, banyak pilihan layanan berbahasa Inggris, namun ukuran apartemen lebih kecil dan biaya sewa lebih tinggi. Daerah menawarkan ruang tinggal lebih luas, alam dekat, dan biaya hidup lebih terjangkau, namun jadwal transportasi lebih terbatas sehingga manajemen waktu dan uang tunai lebih krusial.',
    ],
    realLifeContext: 'Bila saldo kartu IC Anda kurang saat keluar gerbang stasiun, jangan panik — cari mesin Fare Adjustment (のりこしせいさんき) berwarna kuning/oranye tepat sebelum gerbang keluar untuk mengisi selisihnya.',
    caseStudy: {
      situation: 'Anda tinggal di apartemen lantai 2 di pinggiran Tokyo dan baru pulang pukul 23.00 dengan pakaian kotor menumpuk.',
      goodAction: 'Tunda mencuci dengan mesin cuci hingga pagi hari (setelah pukul 08.00) agar suara getaran tidak mengganggu tetangga di lantai bawah dan sebelah.',
      why: 'MOFA secara khusus mengingatkan bahwa kebisingan harian pada larut malam dan dini hari adalah sumber konflik tetangga paling umum di Jepang.',
    },
    dos: [
      'Daftarkan alamat di kuyakusho/shiyakusho dalam 14 hari setelah menempati tempat tinggal baru.',
      'Gunakan kartu IC (Suica/PASMO/ICOCA) untuk mobilitas harian yang mulus, dan tetap bawa sedikit uang tunai pecahan kecil.',
      'Manfaatkan konbini untuk membayar tagihan utilitas dan mencetak dokumen resmi.',
    ],
    donts: [
      'Jangan membuang tiket kertas kereta sebelum melewati gerbang keluar di stasiun tujuan.',
      'Jangan menyalakan mesin cuci, penyedot debu, atau berbicara keras larut malam di apartemen.',
    ],
    relevantVocab: [
      { japanese: '住民登録', kana: 'じゅうみんとうろく', romaji: 'jūmin tōroku', meaningId: 'pendaftaran penduduk / alamat' },
      { japanese: 'ICカード', kana: 'アイシーカード', romaji: 'IC kādo', meaningId: 'kartu transportasi prabayar (Suica/PASMO/ICOCA)' },
      { japanese: '精算機', kana: 'せいさんき', romaji: 'seisanki', meaningId: 'mesin penyesuaian tarif di stasiun' },
      { japanese: '整理券', kana: 'せいりけん', romaji: 'seiriken', meaningId: 'tiket bernomor saat naik bus jarak bertingkat' },
    ],
    miniQuiz: [
      {
        question: 'Apa yang harus dilakukan jika memakai tiket kertas biasa saat naik kereta di Jepang?',
        options: [
          'Langsung dibuang setelah melewati gerbang masuk',
          'Disimpan baik-baik karena harus dimasukkan kembali di gerbang keluar stasiun tujuan',
          'Diberikan ke masinis',
          'Tidak perlu tiket saat keluar stasiun',
        ],
        correctIndex: 1,
        explanation: 'Gerbang masuk mengembalikan tiket kertas Anda agar dapat diperiksa dan diambil mesin di gerbang keluar.',
      },
      {
        question: 'Berapa batas waktu pelaporan pendaftaran alamat (jūmin tōroku) bagi penduduk menengah–jangka panjang setelah menentukan tempat tinggal di Jepang menurut MOFA?',
        options: ['Dalam 14 hari', 'Dalam 6 bulan', 'Dalam 1 tahun', 'Tidak perlu melapor'],
        correctIndex: 0,
        explanation: 'Menurut panduan resmi MOFA, pendaftaran alamat di kantor distrik/kota wajib dilakukan dalam 14 hari.',
      },
    ],
    references: [
      {
        title: 'How to Travel by Train and Bus in Japan',
        organization: 'Japan National Tourism Organization (JNTO)',
        url: 'https://www.japan.travel/en/guide/how-to-travel-by-train-and-bus-in-japan/',
        accessedAt: '23 Desember 2026',
      },
      {
        title: 'Guide to Living in Japan (Registration & Community Life)',
        organization: 'Ministry of Foreign Affairs of Japan (MOFA)',
        url: 'https://www.mofa.go.jp/j_info/visit/visa/pdfs/leaflet_living_en.pdf',
        accessedAt: '23 Desember 2026',
      },
    ],
  },
  {
    id: 'culture-disaster-onsen',
    section: 'daily-life',
    title: 'Kesiapsiagaan Gempa, Nomor Darurat & Etika Onsen / Sentō',
    subtitle: 'Prosedur keselamatan bencana resmi (Tokyo Bousai / JNTO) serta tata cara pemandian umum Jepang.',
    japaneseTerm: '防災・温泉マナー',
    reading: 'bōsai · onsen manā',
    regionNotice: 'KESELAMATAN & FASILITAS LOKAL: Lokasi titik evakuasi (避難場所) berbeda per lingkungan (cek peta bahaya/hazard map kota Anda). Kebijakan tato di onsen/sentō berbeda di setiap pengelola fasilitas.',
    summary: 'Langkah tepat saat gempa bumi, nomor darurat vital di Jepang, aplikasi peringatan resmi, serta etiket mandi di onsen dan sentō.',
    explanation: [
      'Kesiapsiagaan Gempa Bumi: Jepang memiliki sistem Peringatan Dini Gempa (緊急地震速報 / Earthquake Early Warning) dari Japan Meteorological Agency. Saat guncangan terasa: lindungi kepala dan berlindung di bawah meja kokoh (jauhi kaca/rak tinggi), jangan panik berlari keluar saat bangunan masih berguncang, matikan api/kompor setelah guncangan mereda, dan buka pintu agar jalur keluar tidak macet.',
      'Siapkan tas darurat (防災バッグ) berisi air minum (minimal 3 hari), makanan tahan lama, senter, powerbank, salinan paspor/kartu tinggal, obat pribadi, dan uang tunai kecil. Unduh aplikasi resmi "Safety tips" dari JNTO untuk peringatan gempa/tsunami multibahasa.',
      'Nomor Darurat Resmi Jepang: Polisi = 110 | Pemadam Kebakaran & Ambulans = 119 | JNTO Japan Visitor Hotline 24 jam (dukungan darurat/medis/bencana bahasa Inggris/Jepang) = 050-3816-2787.',
      'Kebiasaan di Onsen (pemandian air panas alami) & Sentō (pemandian umum): (1) Lepas seluruh pakaian di ruang ganti (mandi dilakukan tanpa baju renang kecuali di taman spa khusus), (2) WAJIB mandi/membilas tubuh bersih menggunakan sabun di area shower sambil duduk sebelum masuk kolam berendam, (3) Jangan mencelupkan handuk kecil atau rambut panjang ke dalam air kolam (letakkan handuk di tepi/atas kepala dan ikat rambut), (4) Keringkan badan sebelum kembali ke ruang ganti, (5) Cek kebijakan tato fasilitas terlebih dahulu (beberapa fasilitas mengizinkan, menyediakan stiker penutup, atau menawarkan pemandian privat/kashikiri).',
    ],
    realLifeContext: 'Saat baru pindah ke tempat tinggal baru di Jepang, sempatkan 10 menit mengecek peta bahaya (ハザードマップ) dan lokasi sekolah/taman evakuasi terdekat dari rumah Anda.',
    caseStudy: {
      situation: 'Anda sedang berkunjung ke pemandian air panas (onsen) untuk pertama kalinya bersama teman.',
      goodAction: 'Lepas pakaian di ruang ganti, bawa hanya handuk kecil ke ruang mandi, duduk di bangku shower untuk mencuci badan dan membilas busa hingga tuntas, baru masuk perlahan ke kolam air panas tanpa mencelupkan handuk.',
      why: 'Air kolam onsen dipakai bersama untuk berendam rileks, bukan untuk mencuci badan — menjaga kebersihan air adalah inti etika onsen.',
    },
    dos: [
      'Simpan nomor darurat: 110 (Polisi), 119 (Ambulans/Pemadam), 050-3816-2787 (JNTO Hotline 24 jam).',
      'Pasang aplikasi peringatan bencana resmi "Safety tips" dan ketahui titik evakuasi lingkungan Anda.',
      'Cuci badan hingga bersih di area shower sebelum masuk ke kolam onsen/sentō.',
    ],
    donts: [
      'Jangan memakai lift saat terjadi gempa bumi.',
      'Jangan masuk kolam onsen tanpa mandi/membilas tubuh terlebih dahulu atau mencelupkan handuk ke air kolam.',
      'Jangan memotret atau membawa ponsel di ruang ganti dan area pemandian umum.',
    ],
    checklist: [
      'Catat nomor 110 (Polisi) & 119 (Ambulans/Pemadam)',
      'Ketahui lokasi titik evakuasi (避難場所) dekat tempat tinggal',
      'Onsen: Lepas pakaian → Mandi bersih di shower → Berendam (handuk tidak masuk air) → Lap kering sebelum ke ruang ganti',
    ],
    relevantVocab: [
      { japanese: '地震', kana: 'じしん', romaji: 'jishin', meaningId: 'gempa bumi' },
      { japanese: '避難場所', kana: 'ひなんばしょ', romaji: 'hinan basho', meaningId: 'tempat evakuasi bencana' },
      { japanese: '温泉・銭湯', kana: 'おんせん・せんとう', romaji: 'onsen · sentō', meaningId: 'pemandian air panas alami · pemandian umum' },
      { japanese: '救急車', kana: 'きゅうきゅうしゃ', romaji: 'kyūkyūsha', meaningId: 'ambulans (hubungi 119)' },
    ],
    miniQuiz: [
      {
        question: 'Nomor darurat resmi di Jepang untuk memanggil ambulans atau pemadam kebakaran adalah:',
        options: ['110', '119', '911', '112'],
        correctIndex: 1,
        explanation: 'Di Jepang, 119 untuk Pemadam Kebakaran & Ambulans, sedangkan 110 untuk Polisi.',
      },
      {
        question: 'Apa urutan yang benar sebelum masuk ke kolam berendam onsen atau sentō?',
        options: [
          'Langsung berendam dengan baju renang, lalu mandi setelahnya',
          'Mandi dan membilas seluruh badan hingga bersih di area shower terlebih dahulu, baru masuk kolam tanpa mencelupkan handuk',
          'Mencuci handuk kecil di dalam air kolam onsen',
          'Mandi berdiri sambil menyipratkan air ke sekitar',
        ],
        correctIndex: 1,
        explanation: 'Membilas badan hingga bersih sebelum berendam dan menjaga handuk tidak menyentuh air kolam adalah aturan utama onsen dan sentō.',
      },
    ],
    references: [
      {
        title: 'Safety Tips for Travelers & Emergencies (110 / 119 / JNTO Hotline)',
        organization: 'Japan National Tourism Organization (JNTO)',
        url: 'https://www.japan.travel/en/plan/emergencies/',
        accessedAt: '23 Desember 2026',
      },
      {
        title: 'Tokyo Bousai — Disaster Preparedness Guide',
        organization: 'Tokyo Metropolitan Government',
        url: 'https://www.bousai.metro.tokyo.lg.jp/content/e_book_04/guide-english/pdf/guide-english.pdf',
        accessedAt: '23 Desember 2026',
      },
      {
        title: 'JNTO FAQ — Onsen & Public Bath Etiquette',
        organization: 'Japan National Tourism Organization (JNTO)',
        url: 'https://www.japan.travel/en/faq/',
        accessedAt: '23 Desember 2026',
      },
    ],
  },
];
