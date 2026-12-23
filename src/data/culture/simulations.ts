import type { CultureSimulation } from '../../types';

// 7 Interactive Culture Simulations (Phase 6.3)
export const CULTURE_SIMULATIONS: CultureSimulation[] = [
  {
    id: 'sim-waste-sorting',
    title: 'Simulasi Pemilahan Sampah (Contoh Aturan Yokohama / Shibuya)',
    category: 'waste',
    badge: 'Simulasi Gomi Bunbetsu',
    regionNotice:
      'Simulasi ini memakai contoh panduan resmi Pemerintah Kota Yokohama dan Distrik Shibuya (Tokyo). Aturan di kota Anda dapat berbeda—selalu cek panduan pemerintah daerah setempat.',
    description:
      'Latih keputusan nyata memilah 5 benda rumah tangga sehari-hari di apartemen Jepang agar tidak keliru kategori atau membahayakan petugas.',
    steps: [
      {
        prompt:
          'Benda 1: Botol teh hijau PET 500 ml yang sudah kosong (tutup dan label masih terpasang). Di kota yang sedang dipelajari (Yokohama/Shibuya), langkah dan kategori apa yang tepat?',
        contextNote: 'Sumber acuan: Panduan Resmi Kota Yokohama & Distrik Shibuya',
        options: [
          {
            label: 'Lepas tutup & label (pisahkan ke kemasan plastik/bakar sesuai kota), bilas dalam botol, pipihkan, lalu masukkan ke 資源ごみ (ペットボトル)',
            isCorrect: true,
            explanation:
              'Benar! Badan botol PET terbuat dari resin berbeda dari tutup dan labelnya. Membilas dan memipihkan membuatnya siap didaur ulang.',
          },
          {
            label: 'Langsung buang utuh bersama tutup dan sisa cairan ke 可燃ごみ (sampah bakar)',
            isCorrect: false,
            explanation:
              'Keliru. Botol PET masuk kategori daur ulang 資源ごみ dan harus dikosongkan serta dibilas terlebih dahulu.',
          },
          {
            label: 'Masukkan ke 粗大ごみ (sampah berukuran besar)',
            isCorrect: false,
            explanation:
              '粗大ごみ hanya untuk benda berukuran besar seperti koper, meja, atau kasur (umumnya >30–50 cm).',
          },
        ],
      },
      {
        prompt: 'Benda 2: Sisa kulit buah dan sayur dari dapur yang masih basah.',
        options: [
          {
            label: 'Tiriskan airnya (水切り), lalu masukkan ke 可燃ごみ (sampah yang dapat dibakar)',
            isCorrect: true,
            explanation:
              'Tepat! Meniriskan air mencegah kantong bocor, mengurangi bau, dan menghemat energi insinerasi.',
          },
          {
            label: 'Masukkan ke 不燃ごみ (sampah tidak dapat dibakar)',
            isCorrect: false,
            explanation: 'Sisa makanan organik termasuk sampah bakar (可燃ごみ), bukan 不燃ごみ.',
          },
          {
            label: 'Masukkan ke wadah botol kaca (びん)',
            isCorrect: false,
            explanation: 'Wadah びん khusus untuk botol kaca minuman/makanan yang sudah dibilas.',
          },
        ],
      },
      {
        prompt: 'Benda 3: Mangkuk keramik yang baru saja pecah berkeping-keping di dapur.',
        options: [
          {
            label: 'Bungkus rapat beberapa lapis koran, tulis 「キケン」(berbahaya), lalu buang pada jadwal 不燃ごみ (tidak dapat dibakar)',
            isCorrect: true,
            explanation:
              'Tepat sekali! Keramik tidak dapat dibakar dan label キケン melindungi tangan petugas kebersihan.',
          },
          {
            label: 'Buang langsung ke kantong tipis 可燃ごみ bersama tisu',
            isCorrect: false,
            explanation:
              'Sangat berbahaya karena pecahan keramik dapat merobek kantong dan melukai petugas.',
          },
          {
            label: 'Masukkan ke keranjang daur ulang botol kaca (びん)',
            isCorrect: false,
            explanation:
              'Keramik memiliki titik leleh berbeda dari kaca botol sehingga tidak boleh dicampur ke びん.',
          },
        ],
      },
      {
        prompt: 'Benda 4: Koper besar (tinggi 70 cm) yang pegangan dan rodanya sudah patah.',
        options: [
          {
            label: 'Reservasi ke Pusat 粗大ごみ kota, beli stiker resmi (処理券) di konbini setempat, tempelkan, lalu keluarkan pada pagi hari jadwal',
            isCorrect: true,
            explanation:
              'Benar! Barang berukuran besar (>30–50 cm) wajib diproses lewat prosedur reservasi dan stiker 粗大ごみ.',
          },
          {
            label: 'Taruh diam-diam di samping tempat sampah biasa saat tengah malam',
            isCorrect: false,
            explanation:
              'Ini termasuk pembuangan ilegal (不法投棄) dan truk sampah biasa tidak akan mengangkutnya.',
          },
        ],
      },
      {
        prompt: 'Benda 5: Powerbank (baterai lithium-ion) lama yang sudah rusak dan menggembung.',
        options: [
          {
            label: 'Jangan dibuang ke sampah harian! Isolasi terminalnya dan serahkan ke kotak pengumpulan baterai isi ulang (toko elektronik / titik resmi kota)',
            isCorrect: true,
            explanation:
              'Tepat! Baterai lithium-ion yang tercampur di truk pemadat sampah merupakan penyebab utama kebakaran fasilitas sampah di Jepang.',
          },
          {
            label: 'Campurkan ke 可燃ごみ atau 不燃ごみ biasa saja',
            isCorrect: false,
            explanation:
              'Sangat berbahaya karena baterai lithium-ion mudah meledak atau terbakar bila tergencet.',
          },
        ],
      },
    ],
  },
  {
    id: 'sim-workplace-horenso',
    title: 'Simulasi Komunikasi Kantor & 報連相 (Hō-Ren-Sō)',
    category: 'workplace',
    badge: 'Simulasi Dunia Kerja',
    description:
      'Uji kemampuan Anda memilih langkah 報告 (Hōkoku), 連絡 (Renraku), atau 相談 (Sōdan) serta bahasa sopan dalam 4 situasi kerja nyata.',
    steps: [
      {
        prompt:
          'Situasi 1: Pukul 08.15 pagi, kereta menuju kantor berhenti mendadak karena gangguan teknis. Anda diperkirakan tiba pukul 09.20 (jam masuk 09.00).',
        options: [
          {
            label: 'Segera lakukan 連絡 (Renraku): kirim pesan/telepon ke atasan sekarang dengan perkiraan jam tiba, lalu ambil 遅延証明書 di stasiun',
            isCorrect: true,
            explanation:
              'Tepat! Mengabari lebih awal sebelum jam masuk memungkinkan tim menyesuaikan jadwal pagi, dan 遅延証明書 menjadi bukti resmi.',
          },
          {
            label: 'Tunggu sampai tiba pukul 09.20 baru minta maaf langsung di meja atasan',
            isCorrect: false,
            explanation:
              'Terlambat tanpa kabar membuat tim khawatir dan dianggap kurang disiplin dalam 連絡.',
          },
        ],
      },
      {
        prompt:
          'Situasi 2: Tugas rekap data yang diberikan atasan kemarin baru saja Anda selesaikan 100% dan sudah Anda periksa ulang.',
        options: [
          {
            label: 'Lakukan 報告 (Hōkoku): laporkan bahwa tugas telah selesai (kesimpulan di awal) beserta lokasi file/hasil ringkasnya',
            isCorrect: true,
            explanation:
              'Benar! Jangan menunggu atasan bertanya; melapor segera setelah tugas selesai adalah inti 報告.',
          },
          {
            label: 'Simpan saja di komputer sampai atasan menanyakannya minggu depan',
            isCorrect: false,
            explanation:
              'Atasan mungkin membutuhkan data tersebut untuk rapat berikutnya. Melapor proaktif membangun kepercayaan.',
          },
        ],
      },
      {
        prompt:
          'Situasi 3: Saat menyusun slide klien, Anda menemukan dua pendekatan berbeda dan ragu mana yang sesuai ekspektasi klien. Tenggat masih 2 hari lagi.',
        options: [
          {
            label: 'Lakukan 相談 (Sōdan) sekarang: siapkan ringkasan Opsi A & B beserta kelebihan/kekurangannya, lalu minta 5 menit arahan senior/atasan',
            isCorrect: true,
            explanation:
              'Sangat profesional! Datang berkonsultasi dengan membawa opsi analisis menghemat banyak waktu revisi.',
          },
          {
            label: 'Tebak saja sendiri sampai hari-H tenggat agar tidak dianggap tidak tahu',
            isCorrect: false,
            explanation:
              'Jika arahnya keliru, seluruh tim kekurangan waktu untuk memperbaiki menjelang presentasi klien.',
          },
        ],
      },
      {
        prompt:
          'Situasi 4: Atasan meminta Anda merevisi satu tabel data via email. Kalimat balasan mana yang paling tepat?',
        options: [
          {
            label: '「お疲れ様です。承知しました。本日16時までに修正してご報告いたします。」',
            isCorrect: true,
            explanation:
              'Tepat! Menggunakan salam internal お疲れ様です, ungkapan sopan 承知しました, serta kejelasan waktu penyelesaian.',
          },
          {
            label: '「了解！あとで直すよ。」',
            isCorrect: false,
            explanation:
              'Terlalu kasual untuk atasan; gunakan 承知しました dan bahasa sopan bisnis.',
          },
        ],
      },
    ],
  },
  {
    id: 'sim-social-etiquette',
    title: 'Kuis Situasi Etika Sosial & Meja Makan Jepang',
    category: 'basic',
    badge: 'Simulasi Etika Sosial',
    description:
      'Hadapi 4 skenario sosial yang sering dialami pendatang baru: bertamu ke rumah, makan bersama, omiyage, dan pembayaran restoran.',
    steps: [
      {
        prompt: 'Anda diundang makan malam ke rumah keluarga teman Jepang. Saat masuk melewati pintu depan (genkan), apa urutan yang benar?',
        options: [
          {
            label: 'Ucapkan 「おじゃまします」, lepas sepatu di area rendah genkan, naik memakai kaus kaki bersih, rapikan sepatu menghadap pintu keluar, lalu pakai sandal tamu',
            isCorrect: true,
            explanation:
              'Tepat! Menata ujung sepatu ke arah luar dan menjaga batas bersih lantai adalah detail etika yang sangat dihargai tuan rumah.',
          },
          {
            label: 'Masuk memakai sepatu sampai ruang tamu agar tidak dingin',
            isCorrect: false,
            explanation:
              'Sepatu luar tidak pernah dipakai melewati genkan di dalam rumah Jepang.',
          },
        ],
      },
      {
        prompt: 'Di meja makan, teman di seberang meminta sepotong tempura dari piring Anda. Bagaimana cara memberikannya?',
        options: [
          {
            label: 'Letakkan tempura itu ke piring kecil teman Anda (atau berikan piringnya) — JANGAN oper langsung dari sumpit ke sumpit',
            isCorrect: true,
            explanation:
              'Benar! Mengoper makanan langsung antar-sumpit (hashiwatashi) menyerupai ritual kremasi pemakaman.',
          },
          {
            label: 'Jepit dengan sumpit Anda lalu biarkan teman langsung menjepitnya dengan sumpitnya di udara',
            isCorrect: false,
            explanation:
              'Gerakan ini disebut 箸渡し (hashiwatashi) dan merupakan salah satu tabu makan terbesar di Jepang.',
          },
        ],
      },
      {
        prompt: 'Anda baru kembali dari liburan di Indonesia dan ingin membawa oleh-oleh (お土産) untuk 12 rekan satu kantor di Jepang.',
        options: [
          {
            label: 'Pilih kue/camilan yang setiap potongnya terbungkus satuan (individual wrap) sehingga higienis dan mudah dibagikan',
            isCorrect: true,
            explanation:
              'Sangat tepat! Kemasan satuan adalah standar emas omiyage kantor di Jepang.',
          },
          {
            label: 'Membeli satu kue tart besar tanpa pisau dan piring untuk dimakan ramai-ramai di meja kerja',
            isCorrect: false,
            explanation:
              'Kurang praktis di lingkungan kantor karena rekan memiliki jadwal istirahat dan kesibukan berbeda.',
          },
        ],
      },
      {
        prompt: 'Selesai makan di restoran ramen yang pelayanannya sangat ramah, total tagihan ¥980 dan Anda membayar dengan uang ¥1.000.',
        options: [
          {
            label: 'Ambil kembalian ¥20, ucapkan 「ごちそうさまでした」 dengan ramah, tanpa meninggalkan tip',
            isCorrect: true,
            explanation:
              'Benar! Di Jepang tidak ada budaya uang tip; ucapan terima kasih setelah makan adalah apresiasi terbaik.',
          },
          {
            label: 'Tinggalkan ¥200 di meja sebagai tip wajib',
            isCorrect: false,
            explanation:
              'Pelayan justru akan berlari mengejar Anda karena mengira uang Anda tertinggal.',
          },
        ],
      },
    ],
  },
  {
    id: 'sim-train-etiquette',
    title: 'Simulasi Etika Kereta & Navigasi Stasiun Jepang',
    category: 'transportation',
    badge: 'Simulasi Transportasi',
    description:
      'Latih keputusan cepat di stasiun dan di dalam kereta komuter Jepang agar perjalanan Anda aman dan bebas canggung.',
    steps: [
      {
        prompt: 'Kereta tiba di peron Stasiun Shinjuku yang padat. Penumpang di dalam siap keluar dan Anda ingin cepat mendapat tempat duduk.',
        options: [
          {
            label: 'Berdiri di samping garis pintu (bukan di tengah), tunggu seluruh penumpang turun terlebih dahulu, baru melangkah masuk dengan tertib',
            isCorrect: true,
            explanation:
              'Tepat! Mendahulukan penumpang turun (降りる人が優先) mempercepat arus keluar-masuk di stasiun tersibuk dunia.',
          },
          {
            label: 'Langsung menerobos masuk begitu pintu terbuka agar kebagian kursi',
            isCorrect: false,
            explanation:
              'Menghalangi pintu menghambat arus penumpang dan dianggap sangat melanggar etiket stasiun.',
          },
        ],
      },
      {
        prompt: 'Anda duduk di area 優先席 (kursi prioritas) karena gerbong sempat kosong. Dua stasiun kemudian naik seorang lansia dan ibu hamil.',
        options: [
          {
            label: 'Segera berdiri dan persilakan mereka duduk dengan sopan (「どうぞ」)',
            isCorrect: true,
            explanation:
              'Sangat baik! Kursi prioritas boleh diduduki saat kosong, namun wajib segera diberikan kepada penumpang prioritas yang naik.',
          },
          {
            label: 'Pura-pura tidur agar tidak perlu berdiri',
            isCorrect: false,
            explanation:
              'Kursi prioritas memang diperuntukkan bagi lansia, ibu hamil, penyandang disabilitas, dan pemakai tanda Help Mark.',
          },
        ],
      },
      {
        prompt: 'Anda hendak turun di stasiun kecil tetapi di papan peron kereta yang mendekat bertuliskan 「快速」(Rapid). Apa yang harus diperiksa?',
        options: [
          {
            label: 'Cek daftar perhentian di layar LED peron; jika stasiun tujuan tidak tercantum, tunggu kereta 「各駅停車」(Local)',
            isCorrect: true,
            explanation:
              'Benar! Kereta 快速 (Rapid) melompati beberapa stasiun kecil, sedangkan 各駅停車 berhenti di semua stasiun.',
          },
          {
            label: 'Langsung naik saja karena pasti berhenti di semua stasiun di jalur itu',
            isCorrect: false,
            explanation:
              'Risiko besar Anda terlewat jauh dari stasiun tujuan.',
          },
        ],
      },
    ],
  },
  {
    id: 'sim-konbini-shopping',
    title: 'Simulasi Belanja di Konbini (7-Eleven / FamilyMart / Lawson)',
    category: 'daily-life',
    badge: 'Simulasi Konbini',
    description:
      'Praktikkan percakapan kasir konbini Jepang yang serba cepat: memanaskan bento, menolak kantong plastik, dan pajak makan di tempat.',
    steps: [
      {
        prompt: 'Anda membawa sekotak bento ke meja kasir. Kasir bertanya cepat: 「お弁当、温めますか？」 (Obentō, atatamemasu ka?)',
        options: [
          {
            label: 'Jawab 「はい、お願いします」(Ya, tolong hangatkan) jika ingin dihangatkan, atau 「そのままで大丈夫です」 jika tidak perlu',
            isCorrect: true,
            explanation:
              'Tepat! 温めますか berarti menanyakan apakah bento ingin dihangatkan di microwave kasir.',
          },
          {
            label: 'Menjawab 「ジャカルタから来ました」(Saya dari Jakarta)',
            isCorrect: false,
            explanation:
              'Kasir menanyakan apakah bento mau dihangatkan, bukan menanyakan asal negara.',
          },
        ],
      },
      {
        prompt: 'Anda sudah membawa tas lipat sendiri. Kasir bertanya: 「レジ袋はご利用ですか？」 (Perlu kantong plastik berbayar?)',
        options: [
          {
            label: 'Tunjukkan tas Anda sambil menjawab 「いえ、いりません / 大丈夫です」(Tidak perlu)',
            isCorrect: true,
            explanation:
              'Benar! Hemat ¥3–¥5 sekaligus mengurangi sampah plastik sekali pakai.',
          },
          {
            label: 'Meminta 5 kantong plastik gratis karena mengira kantong masih gratis',
            isCorrect: false,
            explanation:
              'Sejak Juli 2020, kantong plastik sekali pakai di toko ritel Jepang dikenai biaya per lembar.',
          },
        ],
      },
      {
        prompt: 'Anda ingin langsung memakan roti yang baru dibeli di kursi area makan (イートイン) di dalam konbini. Apa yang perlu disampaikan di kasir?',
        options: [
          {
            label: 'Beri tahu kasir 「ここで食べます」(Makan di sini) agar dihitung dengan pajak konsumsi eat-in 10% secara benar',
            isCorrect: true,
            explanation:
              'Tepat! Makanan bawa pulang dikenai pajak 8%, sedangkan makan di area eat-in toko dikenai pajak 10%.',
          },
          {
            label: 'Bilang bawa pulang (8%) lalu diam-diam duduk makan di area eat-in',
            isCorrect: false,
            explanation:
              'Tidak sesuai aturan pajak konsumsi setempat; selalu informasikan jujur saat di kasir.',
          },
        ],
      },
    ],
  },
  {
    id: 'sim-apartment-living',
    title: 'Simulasi Kehidupan Apartemen di Jepang',
    category: 'daily-life',
    badge: 'Simulasi Hunian',
    description:
      'Hadapi 3 dilema sehari-hari penghuni apartemen di Jepang agar terhindar dari keluhan tetangga atau biaya denda kontrak.',
    steps: [
      {
        prompt: 'Pukul 23.15 malam Anda baru pulang kerja dan cucian menumpuk. Apartemen Anda berstruktur kayu (アパート). Apa tindakan terbaik?',
        options: [
          {
            label: 'Menunda mencuci hingga pagi hari (setelah pukul 07.00–08.00) atau memakai koin laundry di luar gedung',
            isCorrect: true,
            explanation:
              'Tepat! Suara dan getaran mesin cuci larut malam adalah sumber keluhan paling umum di apartemen Jepang.',
          },
          {
            label: 'Tetap menyalakan mesin cuci sekarang karena itu kamar sewaan Anda sendiri',
            isCorrect: false,
            explanation:
              'Dinding apāto kayu meneruskan getaran suara ke tetangga dan bisa memicu surat teguran dari 管理会社.',
          },
        ],
      },
      {
        prompt: 'Anda ingin memajang bingkai foto berat di dinding apartemen sewaan dengan memaku 4 paku besar ke dinding gipsum.',
        options: [
          {
            label: 'Cek kontrak terlebih dahulu; gunakan pengait tanpa bekas/pin halus yang diizinkan atau letakkan bingkai di rak meja tanpa melubangi dinding',
            isCorrect: true,
            explanation:
              'Benar! Lubang besar tanpa izin bisa membuat Anda menanggung biaya ganti wallpaper saat keluar apartemen.',
          },
          {
            label: 'Langsung bor dan paku saja karena nanti pasti dicat ulang pemilik',
            isCorrect: false,
            explanation:
              'Di Jepang penyewa bertanggung jawab atas kerusakan di luar pemakaian wajar (原状回復).',
          },
        ],
      },
      {
        prompt: 'Kantong sampah dapur Anda sudah penuh pukul 21.00 malam sebelum hari pengambilan, tetapi apartemen Anda hanya punya titik kumpul terbuka di pinggir jalan (tanpa ruang tertutup 24 jam).',
        options: [
          {
            label: 'Simpan dulu di dalam kamar/balkon tertutup malam ini, lalu keluarkan besok pagi sebelum pukul 08.00 dan tutup jaring anti-gagak',
            isCorrect: true,
            explanation:
              'Tepat! Menaruh kantong sampah semalaman di luar rawan dirobek burung gagak (カラス) dan melanggar aturan titik kumpul.',
          },
          {
            label: 'Taruh saja di koridor luar pintu apartemen atau di trotoar malam ini juga',
            isCorrect: false,
            explanation:
              'Koridor harus steril untuk jalur evakuasi, dan sampah di trotoar malam hari sering dirobek gagak.',
          },
        ],
      },
    ],
  },
  {
    id: 'sim-emergency-response',
    title: 'Simulasi Kesiapsiagaan Gempa & Tsunami (JMA / Tokyo Bousai)',
    category: 'disaster',
    badge: 'Simulasi Siaga Bencana',
    description:
      'Latih keputusan keselamatan yang tepat saat alarm gempa berbunyi, terjadi peringatan tsunami, atau keadaan darurat medis di Jepang.',
    steps: [
      {
        prompt: 'Anda berada di lantai 3 gedung perkuliahan ketika ponsel berbunyi 緊急地震速報 dan ruangan berguncang keras.',
        options: [
          {
            label: 'Segera berlindung di bawah meja kokoh melindungi kepala dan leher, jauh dari jendela kaca, dan tunggu guncangan mereda sebelum bergerak',
            isCorrect: true,
            explanation:
              'Tepat! Melindungi kepala dari benda jatuh (Drop, Cover, Hold On) adalah langkah pertama resmi Tokyo Bousai & JMA.',
          },
          {
            label: 'Langsung lari ke lift untuk turun secepatnya saat guncangan masih keras',
            isCorrect: false,
            explanation:
              'Berbahaya! Lift dapat berhenti mendadak saat gempa dan berlari saat guncangan kuat memicu jatuh atau tertimpa kaca.',
          },
        ],
      },
      {
        prompt: 'Anda sedang berwisata di kota pantai saat gempa kuat terjadi, diikuti sirene 「津波警報」(Tsunami Warning) dari JMA. Gelombang pertama kecil lalu air surut.',
        options: [
          {
            label: 'Segera evakuasi berjalan kaki ke daratan tinggi atau gedung evakuasi tsunami dan BERTAHAN di sana sampai JMA resmi mencabut peringatan',
            isCorrect: true,
            explanation:
              'Benar! Gelombang tsunami datang berulang dan gelombang kedua/ketiga sering jauh lebih besar daripada yang pertama.',
          },
          {
            label: 'Turun kembali ke pantai untuk memotret air yang surut karena terlihat tenang',
            isCorrect: false,
            explanation:
              'Sangat fatal—air surut adalah tanda bahaya besar menjelang gelombang tsunami berikutnya.',
          },
        ],
      },
      {
        prompt: 'Teman sekamar Anda tiba-tiba pingsan dan sulit bernapas di apartemen. Nomor darurat mana yang harus dihubungi di Jepang?',
        options: [
          {
            label: 'Hubungi 119 (Ambulans / Pemadam Kebakaran) dan ucapkan 「きゅうきゅうしゃ おねがいします」 beserta alamat apartemen',
            isCorrect: true,
            explanation:
              'Tepat! 119 adalah nomor darurat nasional Jepang untuk ambulans dan pemadam kebakaran (gratis).',
          },
          {
            label: 'Hubungi 110 (Polisi) atau 171 (Pesan Suara Bencana)',
            isCorrect: false,
            explanation:
              '110 adalah Polisi (kejahatan/lalu lintas), sedangkan 171 adalah papan pesan suara bencana NTT—bukan ambulans.',
          },
        ],
      },
    ],
  },
];
