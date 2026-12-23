import type { CultureTopic } from '../../types';
import { REFS } from './refs';

// 10 Articles: 5 Daily Life + 5 Social Etiquette (preserving V1 IDs)
export const DAILY_AND_SOCIAL_TOPICS: CultureTopic[] = [
  // =========================================================================
  // A. DAILY LIFE (5 Articles)
  // =========================================================================
  {
    id: 'culture-daily-living',
    section: 'daily-life',
    title: 'Kehidupan Sehari-hari, Registrasi Alamat & Kota vs Daerah',
    subtitle: 'Prosedur awal pendatang baru (kuyakusho/shiyakusho) serta perbedaan ritme kota besar dan daerah.',
    learningObjective: 'Memahami kewajiban administrasi dasar 14 hari pertama tinggal di Jepang dan perbedaan gaya hidup kota besar vs daerah.',
    japaneseTerm: '日本での暮らし',
    reading: 'nihon de no kurashi',
    regionNotice: 'Layanan kantor distrik/kota (区役所/市役所), pajak daerah, dan ketersediaan transportasi sangat bergantung pada prefektur dan pemerintah kota tempat Anda berdomisili.',
    factDistinctionNote: 'Fakta administratif dari MOFA & imigrasi dipisahkan dari gambaran kebiasaan hidup di kota metropolitan (Tokyo/Osaka) dibandingkan kota menengah atau daerah.',
    summary: 'Panduan praktis administrasi dasar bagi penghuni baru di Jepang beserta gambaran realistis perbedaan tinggal di kota besar dan daerah.',
    explanation: [
      'Bagi penduduk asing dengan masa tinggal menengah atau panjang (visa studi, kerja, atau magang), langkah administratif terpenting setelah tiba adalah mendaftarkan alamat tempat tinggal (住民登録 / jūmin tōroku) di kantor distrik (区役所) atau balai kota (市役所) setempat dalam waktu 14 hari sejak menetap, dengan membawa Kartu Izin Tinggal (在留カード / Zairyū kādo).',
      'Pada kunjungan yang sama, penduduk baru umumnya juga mendaftar Asuransi Kesehatan Nasional (国民健康保険) bila belum ditanggung asuransi perusahaan (社会保険), serta menerima Nomor Pribadi (My Number) yang nantinya digunakan untuk keperluan pajak, jaminan sosial, dan administrasi resmi.',
      'Kehidupan di kota metropolitan seperti Tokyo, Yokohama, atau Osaka ditopang oleh jaringan kereta yang rapat, toko buka hingga larut, dan akses luas ke komunitas internasional—namun biaya sewa apartemen lebih tinggi dan ukuran ruangan cenderung lebih ringkas.',
      'Sebaliknya, kehidupan di kota daerah atau prefektur di luar metropolitan menawarkan biaya hunian lebih terjangkau, ruangan lebih luas, udara yang tenang, dan kedekatan dengan alam. Namun, kepemilikan sepeda atau mobil sering kali lebih dibutuhkan karena jadwal bus/kereta lebih jarang, dan layanan berbahasa asing lebih terbatas.',
    ],
    realLifeContext: 'Setelah tiba di asrama atau apartemen baru, jadwalkan kunjungan pagi ke kantor distrik terdekat dengan membawa paspor, Zairyū kādo, dan surat alamat sewa agar rekening bank serta nomor ponsel Jepang segera dapat diurus.',
    caseStudy: {
      situation: 'Anda baru pindah ke apartemen di Tokyo minggu ini dan ingin membuka rekening bank serta mendaftar asuransi kesehatan.',
      goodAction: 'Datang lebih dulu ke kantor distrik (区役所) membawa paspor dan Zairyū kādo untuk mencatat alamat resmi di bagian belakang kartu tinggal Anda.',
      why: 'Sebagian besar bank, operator seluler, dan perusahaan di Jepang mensyaratkan alamat yang telah tercetak resmi oleh pemerintah daerah pada Zairyū kādo.',
    },
    dos: [
      'Daftarkan alamat di kantor kota/distrik dalam batas waktu 14 hari sejak pindah.',
      'Bawa selalu Zairyū kādo bagi penduduk asing (atau paspor bagi wisatawan singkat) saat bepergian keluar rumah sesuai ketentuan hukum Jepang.',
      'Pelajari nama stasiun, supermarket, apotek, dan klinik terdekat pada minggu pertama.',
    ],
    donts: [
      'Jangan menunda pelaporan pindah alamat (転出/転入) saat berpindah kota karena memengaruhi surat resmi, pajak, dan asuransi.',
      'Jangan menyamakan biaya hidup atau frekuensi transportasi kota daerah dengan pusat kota Tokyo.',
    ],
    checklist: [
      'Catat alamat resmi dalam huruf Jepang di ponsel untuk formulir administrasi',
      'Selesaikan registrasi alamat di 区役所/市役所 dalam 14 hari',
      'Aktifkan asuransi kesehatan yang berlaku (Shakai Hoken atau Kokumin Kenkō Hoken)',
    ],
    relevantVocab: [
      { japanese: '区役所・市役所', kana: 'くやくしょ・しやくしょ', romaji: 'kuyakusho / shiyakusho', meaningId: 'kantor distrik / balai kota' },
      { japanese: '在留カード', kana: 'ざいりゅうカード', romaji: 'zairyū kādo', meaningId: 'kartu izin tinggal penduduk asing' },
      { japanese: '住所', kana: 'じゅうしょ', romaji: 'jūsho', meaningId: 'alamat tempat tinggal' },
      { japanese: '保険証', kana: 'ほけんしょう', romaji: 'hokenshō', meaningId: 'kartu asuransi kesehatan' },
    ],
    interactiveScenario: {
      prompt: 'Anda baru tiba di Jepang dengan visa pelajar 2 tahun dan baru saja masuk ke asrama hari ini. Langkah administratif pertama apa yang harus diprioritaskan dalam 14 hari?',
      options: [
        {
          label: 'Mendaftarkan alamat tempat tinggal (住民登録) di kantor kota/distrik membawa Zairyū kādo',
          isRecommended: true,
          feedback: 'Tepat! Pendaftaran alamat dalam 14 hari wajib bagi penduduk jangka menengah/panjang dan membuka akses ke asuransi kesehatan serta pembukaan rekening bank.',
        },
        {
          label: 'Menunggu hingga akhir semester agar tidak repot mengantre',
          isRecommended: false,
          feedback: 'Kurang tepat. Keterlambatan melewati 14 hari melanggar aturan registrasi kependudukan dan menghambat urusan asuransi maupun bank.',
        },
      ],
    },
    miniQuiz: [
      {
        question: 'Berapa batas waktu umum untuk mendaftarkan alamat baru di kantor kota/distrik setelah menetap di Jepang?',
        options: ['3 hari', '14 hari', '60 hari', '1 tahun'],
        correctIndex: 1,
        explanation: 'Menurut panduan MOFA, penduduk asing baru wajib melaporkan alamat di kantor kota/distrik dalam 14 hari sejak menentukan tempat tinggal.',
      },
      {
        question: 'Apa perbedaan paling umum antara tinggal di kota metropolitan (Tokyo/Osaka) dan kota daerah di Jepang?',
        options: [
          'Di daerah semua kereta beroperasi 24 jam',
          'Kota metropolitan memiliki transportasi rapat dan sewa lebih tinggi; daerah umumnya lebih luas/hemat namun transportasi lebih jarang',
          'Di daerah tidak perlu asuransi kesehatan',
          'Tidak ada perbedaan biaya sewa maupun transportasi',
        ],
        correctIndex: 1,
        explanation: 'Kota metropolitan sangat praktis dengan kereta, sedangkan kota daerah umumnya menawarkan ruang lebih lega dan biaya sewa lebih ramah namun jadwal transportasi lebih terbatas.',
      },
    ],
    references: [REFS.mofaLiving, REFS.jfIrodori],
  },
  {
    id: 'culture-konbini',
    section: 'daily-life',
    title: 'Menggunakan Konbini (Minimarket 24 Jam): Kasir, Layanan & Etika',
    subtitle: 'Pusat kebutuhan harian di Jepang: dari makanan siap saji, ATM, print dokumen, hingga kirim paket.',
    learningObjective: 'Mengenali layanan multifungsi konbini Jepang dan mampu merespons pertanyaan standar kasir dengan percaya diri.',
    japaneseTerm: 'コンビニ',
    reading: 'konbini',
    factDistinctionNote: 'Layanan dasar konbini besar (7-Eleven, FamilyMart, Lawson) relatif serupa secara nasional, namun ketersediaan area makan (eat-in) dan jenis pembayaran dapat berbeda per gerai.',
    summary: 'Konbini di Jepang bukan sekadar toko camilan; tempat ini melayani pembayaran tagihan, penarikan uang tunai internasional, cetak PDF, hingga penitipan paket belanja online.',
    explanation: [
      'Konbini (singkatan dari convenience store seperti 7-Eleven, FamilyMart, dan Lawson) menjadi tulang punggung kehidupan harian di Jepang. Selain menjual onigiri, bento, roti, dan minuman panas/dingin, konbini menyediakan mesin fotokopi/print multifungsi (cetak dokumen dari USB/aplikasi), ATM (termasuk ATM 7-Bank yang ramah kartu internasional), layanan kirim koper/paket (宅急便), dan pembayaran tagihan listrik, air, atau belanja online.',
      'Saat membayar di kasir, staf akan menanyakan beberapa hal standar dengan cepat: (1) 「温めますか」(Atatamemasu ka — Mau dihangatkan?) untuk bento/makanan siap saji; (2) 「レジ袋はいりますか」(Rejibukuro wa irimasu ka — Perlu kantong plastik berbayar?); (3) 「お箸はお付けしますか」(Ohashi wa otsuke shimasu ka — Perlu sumpit/sendok?).',
      'Sejak Juli 2020, kantong plastik sekali pakai dikenakan biaya tambahan (umumnya ¥3–¥5) sebagai kebijakan pengurangan sampah plastik nasional. Membawa tas lipat sendiri (エコバッグ) adalah kebiasaan sehari-hari warga Jepang.',
      'Perhatikan perbedaan pajak konsumsi saat membeli makanan di konbini: 8% untuk dibawa pulang (テイクアウト), sedangkan 10% bila dimakan di kursi area makan di dalam toko (イートイン). Karena itu kasir kadang menanyakan apakah makanan akan dimakan di tempat.',
    ],
    realLifeContext: 'Ketika tidak sempat memasak setelah kelas atau kerja, membeli bento di konbini lalu menjawab 「はい、おねがいします」(ya, tolong hangatkan) dan 「ふくろは だいじょうぶです」(kantong tidak perlu) membuat transaksi berjalan lancar dalam hitungan detik.',
    caseStudy: {
      situation: 'Anda membeli onigiri dan bento di FamilyMart, sudah membawa tas kain sendiri, dan ingin bento dihangatkan sebelum dibawa pulang ke asrama.',
      goodAction: 'Saat kasir bertanya 「温めますか」, jawab 「はい、おねがいします」. Saat ditanya kantong plastik, tunjukkan tas Anda sambil berkata 「ふくろは いりません」.',
      why: 'Respons singkat dan sopan membantu antrean tetap bergerak cepat sekaligus menghindari biaya kantong plastik yang tidak perlu.',
    },
    dos: [
      'Letakkan uang tunai atau kartu di baki kecil (コイントレー) yang tersedia di meja kasir, bukan langsung ke tangan kasir.',
      'Bawa tas kain lipat sendiri dan periksa tanda antrean di lantai sebelum maju ke kasir.',
      'Tanyakan bahan makanan atau gunakan aplikasi penerjemah label jika memiliki pantangan makanan (seperti daging babi atau alkohol).',
    ],
    donts: [
      'Jangan membuka dan memakan barang sebelum membayarnya di kasir.',
      'Jangan membuang sampah rumah tangga berukuran besar ke tempat sampah konbini (tempat sampah toko khusus untuk kemasan yang dibeli di sana).',
    ],
    checklist: [
      'Hafalkan 3 pertanyaan standar kasir: 温めますか, 袋はいりますか, お箸は要りますか',
      'Siapkan kartu IC (Suica/PASMO) atau uang tunai di baki kasir',
      'Cek apakah akan makan di tempat (pajak 10%) atau bawa pulang (8%)',
    ],
    relevantVocab: [
      { japanese: '温めますか', kana: 'あたためますか', romaji: 'atatamemasu ka', meaningId: 'apakah mau dihangatkan?' },
      { japanese: 'レジ袋', kana: 'レジぶくろ', romaji: 'rejibukuro', meaningId: 'kantong plastik kasir' },
      { japanese: 'イートイン', kana: 'イートイン', romaji: 'īto-in', meaningId: 'makan di tempat (eat-in)' },
      { japanese: '公共料金', kana: 'こうきょうりょうきん', romaji: 'kōkyō ryōkin', meaningId: 'tagihan utilitas (listrik/air/gas)' },
    ],
    interactiveScenario: {
      prompt: 'Anda membeli bento di konbini, membawa tas kain sendiri, dan tidak ingin kantong plastik. Kasir bertanya: 「レジ袋はご利用ですか？」 Jawaban paling tepat:',
      options: [
        {
          label: '「いえ、大丈夫です」(Ie, daijōbu desu — Tidak, tidak perlu)',
          isRecommended: true,
          feedback: 'Tepat dan sangat natural! Di Jepang 「だいじょうぶです」 atau 「いりません」 dengan nada ramah adalah cara paling umum menolak kantong plastik.',
        },
        {
          label: 'Diam saja sambil langsung mengambil kantong dari balik meja kasir',
          isRecommended: false,
          feedback: 'Kurang sopan; kantong plastik berbayar perlu dipindai barcode-nya oleh kasir.',
        },
      ],
    },
    miniQuiz: [
      {
        question: 'Apa arti pertanyaan kasir konbini 「あたためますか」(atatamemasu ka)?',
        options: [
          'Apakah Anda punya kartu poin?',
          'Apakah makanan ini mau dihangatkan?',
          'Apakah mau bayar dengan kartu?',
          'Apakah butuh struk?',
        ],
        correctIndex: 1,
        explanation: 'あたためます (温めます) berarti menghangatkan makanan di microwave kasir.',
      },
      {
        question: 'Mengapa kasir konbini kadang menanyakan apakah makanan akan dimakan di area eat-in toko?',
        options: [
          'Karena makanan tidak boleh dibawa pulang',
          'Karena tarif pajak konsumsi berbeda (8% bawa pulang vs 10% makan di tempat)',
          'Karena eat-in gratis untuk semua pengunjung',
          'Karena hanya berlaku pada hari Minggu',
        ],
        correctIndex: 1,
        explanation: 'Sistem pajak konsumsi Jepang menerapkan 8% untuk makanan bawa pulang dan 10% untuk makan di tempat (eat-in).',
      },
    ],
    references: [REFS.jntoKonbini, REFS.jfIrodori],
  },
  {
    id: 'culture-grocery-shopping',
    section: 'daily-life',
    title: 'Belanja Kebutuhan Harian, Supermarket & Penghematan Bijak',
    subtitle: 'Perbedaan supermarket, toko 100 yen, drugstore, serta sistem label diskon dan kasir mandiri.',
    learningObjective: 'Mengenali jenis toko kebutuhan harian di Jepang serta etiket belanja di supermarket dan kasir mandiri (self-checkout).',
    japaneseTerm: 'スーパー・買い物',
    reading: 'sūpā · kaimono',
    factDistinctionNote: 'Kebiasaan umum belanja rumah tangga di Jepang; jadwal potongan harga malam hari berbeda-beda antar jaringan supermarket.',
    summary: 'Membedakan tempat belanja paling hemat untuk bahan masak, kebutuhan rumah tangga, serta etiket menimbang/membungkus belanjaan sendiri di supermarket Jepang.',
    explanation: [
      'Untuk tinggal jangka panjang, memasak dari bahan yang dibeli di supermarket lokal (スーパー) jauh lebih ekonomis dibandingkan selalu membeli makanan siap saji di konbini. Untuk perlengkapan dapur, alat tulis, dan wadah penyimpanan, toko 100 yen (百円ショップ seperti Daiso, Seria, Can Do) menjadi pilihan praktis bagi mahasiswa dan pekerja baru.',
      'Drugstore (ドラッグストア seperti Matsumoto Kiyoshi atau Welcia) tidak hanya menjual obat bebas, tetapi juga sampo, deterjen, tisu, hingga minuman/mi instan dengan harga sering kali lebih murah dari supermarket.',
      'Di supermarket Jepang, setelah membayar di kasir, staf akan memindahkan barang ke keranjang belanja (bukan memasukkan ke tas Anda). Anda membawa keranjang tersebut ke meja pengemasan khusus (サッカー台 / sakkā-dai) di belakang kasir untuk memasukkan barang ke tas belanja Anda sendiri agar antrean kasir tetap cepat.',
      'Menjelang malam (umumnya 1–2 jam sebelum tutup, berbeda tiap toko), makanan siap saji seperti bento, sushi, dan gorengan sering ditempeli stiker diskon 20%–30% hingga 半額 (hangaku / setengah harga).',
    ],
    realLifeContext: 'Selesai berbelanja di supermarket lokal, jangan berdiri lama memasukkan barang ke tas di jalur kasir; pindahkan keranjang ke meja pengemasan di belakang kasir lalu kembalikan keranjang kosong ke tumpukannya.',
    caseStudy: {
      situation: 'Anda baru selesai membayar 15 item belanjaan di kasir supermarket dan melihat beberapa pembeli antre di belakang Anda.',
      goodAction: 'Angkat keranjang berisi barang yang sudah dipindai menuju meja pengemasan (sakkā-dai), masukkan barang ke tas Anda di sana, lalu kembalikan keranjang kosong.',
      why: 'Ini adalah sistem standar supermarket Jepang agar perputaran antrean di kasir tetap efisien dan nyaman bagi semua pembeli.',
    },
    dos: [
      'Pindah ke meja pengemasan (サッカー台) setelah membayar untuk menata belanjaan ke tas sendiri.',
      'Cek label tanggal kedaluwarsa: 賞味期限 (batas rasa terbaik) vs 消費期限 (batas aman konsumsi untuk makanan segar).',
      'Manfaatkan toko 100 yen dan drugstore untuk perlengkapan rumah awal yang hemat.',
    ],
    donts: [
      'Jangan menekan-nekan buah atau sayuran terlalu keras untuk mengecek kematangan di rak supermarket.',
      'Jangan meninggalkan keranjang belanja supermarket di luar area toko atau membawanya pulang.',
    ],
    checklist: [
      'Bedakan 賞味期限 (best before) dan 消費期限 (use by)',
      'Siapkan tas belanja sendiri dan gunakan meja pengemasan',
      'Cek stiker diskon (割引 / 半額) pada makanan segar di sore/malam hari',
    ],
    relevantVocab: [
      { japanese: '半額', kana: 'はんがく', romaji: 'hangaku', meaningId: 'setengah harga (diskon 50%)' },
      { japanese: '消費期限', kana: 'しょうひきげん', romaji: 'shōhi kigen', meaningId: 'batas aman konsumsi (use by)' },
      { japanese: '賞味期限', kana: 'しょうみきげん', romaji: 'shōmi kigen', meaningId: 'batas rasa terbaik (best before)' },
      { japanese: '百円ショップ', kana: 'ひゃくえんショップ', romaji: 'hyakuen shoppu', meaningId: 'toko serba 100 yen' },
    ],
    interactiveScenario: {
      prompt: 'Anda selesai membayar belanjaan di kasir supermarket dan barang sudah ditaruh di keranjang kedua oleh kasir. Apa langkah yang sesuai kebiasaan setempat?',
      options: [
        {
          label: 'Membawa keranjang ke meja pengemasan (サッカー台) untuk memasukkan belanjaan ke tas, lalu mengembalikan keranjang',
          isRecommended: true,
          feedback: 'Benar! Memasukkan barang di meja pengemasan menjaga antrean kasir tetap lancar.',
        },
        {
          label: 'Membungkus semua barang satu per satu di meja kasir sambil pembeli lain menunggu',
          isRecommended: false,
          feedback: 'Di supermarket Jepang, meja kasir khusus untuk pemindaian dan pembayaran, sedangkan pengemasan dilakukan di meja belakang.',
        },
      ],
    },
    miniQuiz: [
      {
        question: 'Apa arti label 消費期限 (shōhi kigen) pada kemasan makanan segar di Jepang?',
        options: [
          'Tanggal produksi pabrik',
          'Batas waktu aman dikonsumsi (jangan dikonsumsi lewat tanggal ini)',
          'Harga setelah diskon',
          'Saran penyajian microwave',
        ],
        correctIndex: 1,
        explanation: '消費期限 adalah batas aman konsumsi untuk makanan cepat basi (bento, roti segar, daging), sedangkan 賞味期限 adalah batas rasa paling optimal.',
      },
      {
        question: 'Stiker bertuliskan 半額 (hangaku) pada bento supermarket berarti:',
        options: ['Gratis', 'Diskon 10%', 'Setengah harga (diskon 50%)', 'Khusus anggota'],
        correctIndex: 2,
        explanation: '半 berarti setengah dan 額 berarti nominal harga, sehingga 半額 berarti diskon 50%.',
      },
    ],
    references: [REFS.mofaLiving, REFS.jfIrodori],
  },
  {
    id: 'culture-apartment-living',
    section: 'daily-life',
    title: 'Tinggal di Apartemen Jepang: Aturan Ketenangan & Hubungan Tetangga',
    subtitle: 'Memahami dinding tipis, jam tenang malam hari, salam pindahan, dan aturan kontrak hunian.',
    learningObjective: 'Menerapkan norma bertetangga dan aturan ketenangan hunian di apartemen/asrama Jepang agar terhindar dari konflik.',
    japaneseTerm: 'アパート・近所付き合い',
    reading: 'apāto · kinjozukiai',
    factDistinctionNote: 'Aturan khusus seperti jam mesin cuci, larangan hewan peliharaan, atau izin tamu menginap tertulis secara spesifik pada kontrak masing-masing gedung (管理規約).',
    summary: 'Mengenal etika tinggal di apartemen Jepang (apāto & manshon): menjaga ketenangan suara, jam pemakaian mesin cuci, ventilasi kelembapan, dan cara menjaga hubungan harmonis dengan tetangga.',
    explanation: [
      'Di Jepang, bangunan apartemen umumnya dibedakan antara アパート (apāto — struktur kayu/baja ringan, 2–3 lantai, sewa lebih terjangkau, insulasi suara lebih tipis) dan マンション (manshon — struktur beton bertulang, kedap suara lebih baik). Karena jarak antarunit dekat, perhatian terhadap kebisingan (騒音 / sōon) adalah hal paling krusial.',
      'Hindari menyalakan mesin cuci, penyedot debu, musik keras, atau panggilan video dengan suara lantang pada larut malam (umumnya setelah pukul 21.00–22.00 hingga pukul 07.00 pagi). Berjalan dengan tumit terhentak di lantai atas juga dapat terdengar jelas oleh penghuni di bawah Anda.',
      'Di lingkungan perumahan atau keluarga, kebiasaan menyapa tetangga sebelah saat baru pindah (引っ越しの挨拶) sambil memberi buah tangan kecil seperti handuk atau camilan masih sering dilakukan—namun di apartemen studio khusus lajang di kota besar, demi alasan privasi dan keamanan, banyak penghuni cukup menyapa ramah (「こんにちは」) saat berpapasan di koridor.',
      'Periksa pula aturan kontrak hunian Anda sebelum memasang paku di dinding, mengajak teman menginap berhari-hari, atau menjemur barang yang melampaui pagar balkon. Gunakan selalu exhaust fan kamar mandi agar jamur tidak tumbuh di musim hujan (梅雨).',
    ],
    realLifeContext: 'Jika Anda sering melakukan panggilan telepon dengan keluarga di Indonesia (yang zona waktunya 2 jam lebih lambat dari Jepang), pastikan memakai earphone dan berbicara pelan bila sudah melewati pukul 21.00 waktu Jepang.',
    caseStudy: {
      situation: 'Anda baru pulang kerja pukul 23.00 dan pakaian kotor menumpuk, tetapi apartemen Anda berstruktur kayu dengan tetangga tepat di sebelah kamar.',
      goodAction: 'Tunda mencuci pakaian hingga esok pagi (setelah pukul 07.00–08.00) atau gunakan mesin cuci koin (コインランドリー) di luar gedung.',
      why: 'Getaran mesin cuci tengah malam adalah salah satu pemicu keluhan paling sering ke pengelola gedung (管理会社) di Jepang.',
    },
    dos: [
      'Gunakan earphone saat menonton video atau menelepon keluarga di malam hari.',
      'Sapa tetangga dengan ramah (おはようございます / こんにちは) saat berpapasan di koridor atau lift.',
      'Baca buku panduan penghuni gedung mengenai jadwal sampah, parkir sepeda, dan kontak pengelola (管理会社).',
    ],
    donts: [
      'Jangan menyalakan mesin cuci, vacuum cleaner, atau mengobrol keras di balkon pada larut malam.',
      'Jangan meletakkan barang pribadi atau kantong sampah di koridor bersama (juga mengganggu jalur evakuasi kebakaran).',
      'Jangan membuat lubang paku di dinding sewaan tanpa izin tertulis agar tidak terkena biaya perbaikan besar saat pindah.',
    ],
    checklist: [
      'Catat nomor telepon pengelola gedung (管理会社) bila terjadi kerusakan air/listrik',
      'Jaga ketenangan suara antara pukul 21.00–07.00',
      'Nyalakan ventilasi kamar mandi setelah mandi untuk mencegah jamur',
    ],
    relevantVocab: [
      { japanese: '騒音', kana: 'そうおん', romaji: 'sōon', meaningId: 'kebisingan / polusi suara' },
      { japanese: '管理会社', kana: 'かんりがいしゃ', romaji: 'kanrigaisha', meaningId: 'perusahaan pengelola apartemen' },
      { japanese: '隣の人', kana: 'となりのひと', romaji: 'tonari no hito', meaningId: 'tetangga sebelah' },
      { japanese: '契約', kana: 'けいやく', romaji: 'keiyaku', meaningId: 'kontrak (sewa/kerja)' },
    ],
    interactiveScenario: {
      prompt: 'Pukul 22.45 waktu Jepang, keluarga dari Indonesia mengajak video call grup. Dinding apartemen kayu Anda cukup tipis. Apa tindakan terbaik?',
      options: [
        {
          label: 'Memakai earphone, menutup jendela, dan berbicara dengan volume suara pelan atau menjadwalkan ke akhir pekan siang',
          isRecommended: true,
          feedback: 'Tepat! Menjaga volume di malam hari mencegah keluhan kebisingan dan menjaga kenyamanan bersama di gedung.',
        },
        {
          label: 'Menyalakan speaker ponsel dengan volume penuh di dekat jendela',
          isRecommended: false,
          feedback: 'Suara speaker larut malam mudah menembus dinding apartemen kayu dan dapat memicu peringatan dari pengelola gedung.',
        },
      ],
    },
    miniQuiz: [
      {
        question: 'Apa penyebab keluhan tetangga yang paling umum di apartemen Jepang pada malam hari?',
        options: [
          'Membaca buku dengan lampu meja',
          'Suara mesin cuci, musik keras, langkah berat, atau percakapan lantang larut malam',
          'Menyalakan kulkas standar',
          'Menutup tirai jendela',
        ],
        correctIndex: 1,
        explanation: 'Suara getaran mesin cuci, langkah kaki, dan percakapan keras setelah pukul 21.00–22.00 adalah sumber keluhan paling umum.',
      },
      {
        question: 'Mengapa tidak dianjurkan menaruh barang atau kantong sampah di koridor luar pintu apartemen?',
        options: [
          'Karena koridor bersama harus bebas hambatan untuk kenyamanan tetangga dan jalur evakuasi darurat',
          'Karena koridor selalu basah hujan',
          'Karena dilarang membawa sepatu',
          'Agar tidak terlihat petugas pos',
        ],
        correctIndex: 0,
        explanation: 'Koridor apartemen adalah ruang bersama sekaligus jalur evakuasi kebakaran yang wajib bebas hambatan.',
      },
    ],
    references: [REFS.mofaLiving, REFS.jfIrodori],
  },
  {
    id: 'culture-onsen-sento',
    section: 'daily-life',
    title: 'Kebiasaan di Onsen, Sentō & Fasilitas Umum',
    subtitle: 'Tata cara mandi air panas Jepang, aturan kebersihan kolam, kebijakan tato, dan etika ruang publik.',
    learningObjective: 'Mengikuti urutan mandi yang benar di onsen/sentō serta memahami kebijakan fasilitas umum di Jepang.',
    japaneseTerm: '温泉・銭湯',
    reading: 'onsen · sentō',
    regionNotice: 'Kebijakan mengenai tato (タトゥー) berbeda-beda di setiap penginapan atau onsen: sebagian melarang di kolam umum, sebagian mengizinkan jika ditutup stiker khusus, dan banyak sentō perkotaan atau onsen privat (貸切風呂) menerimanya.',
    factDistinctionNote: 'Urutan membersihkan diri sebelum berendam adalah aturan kebersihan universal di seluruh pemandian umum Jepang.',
    summary: 'Panduan lengkap menikmati pemandian air panas alami (onsen) dan pemandian umum lingkungan (sentō) tanpa melanggar norma kebersihan setempat.',
    explanation: [
      'Onsen (温泉) adalah pemandian sumber air panas alami yang kaya mineral, sedangkan Sentō (銭湯) adalah pemandian umum perkotaan yang menggunakan air keran yang dipanaskan. Keduanya merupakan tempat relaksasi penting dalam budaya keseharian Jepang.',
      'Aturan utama yang berlaku di hampir seluruh onsen dan sentō: kolam berendam BUKAN tempat menyabuni badan. Anda wajib melepas seluruh pakaian di ruang ganti (tanpa baju renang kecuali di taman rekreasi air khusus), lalu duduk di bangku kecil di area bilas (洗い場) untuk mandi dengan sabun dan membilas seluruh busa hingga benar-benar bersih sebelum masuk ke kolam.',
      'Handuk kecil (手ぬぐい / tenugui) boleh dibawa masuk untuk menyeka keringat, tetapi TIDAK BOLEH dicelupkan ke air kolam—letakkan di atas kepala atau di tepi batu kolam yang kering. Ikat rambut panjang agar tidak menyentuh air kolam, dan keringkan badan sebelum kembali ke ruang ganti agar lantai tidak licin.',
      'Di fasilitas umum lain seperti perpustakaan kota, taman, dan toilet umum: Jepang terkenal dengan toilet umum yang bersih dan gratis. Pastikan tisu toilet dibuang ke kloset (dirancang larut air), bukan ke tempat sampah kecil di sampingnya (yang khusus untuk pembalut).',
    ],
    realLifeContext: 'Jika Anda memiliki tato atau merasa kurang nyaman berendam di pemandian umum terbuka, cari penginapan yang menawarkan 貸切風呂 (kashikiri-buro / pemandian privat yang bisa dipesan per kamar) atau cek kebijakan situs resmi fasilitas terlebih dahulu.',
    caseStudy: {
      situation: 'Pertama kali mengunjungi onsen di Hakone bersama teman, Anda melihat kolam air panas terlihat sangat jernih dan menggoda.',
      goodAction: 'Duduklah di area shower (洗い場), cuci badan dan bilas sabun sampai tuntas, ikat rambut panjang bila ada, baru melangkah masuk perlahan ke kolam sambil menaruh handuk kecil di luar air.',
      why: 'Air kolam dipakai bersama oleh banyak pengunjung; kebersihan tubuh sebelum berendam adalah inti etika onsen.',
    },
    dos: [
      'Bilas dan sabuni badan hingga bersih di area shower sebelum masuk ke kolam air panas.',
      'Letakkan handuk kecil di tepi kolam atau atas kepala agar tidak menyentuh air kolam.',
      'Keringkan tubuh dengan handuk kecil sebelum melangkah kembali ke ruang ganti.',
    ],
    donts: [
      'Jangan memakai pakaian renang atau pakaian dalam di kolam onsen tradisional.',
      'Jangan berenang, mencipratkan air, atau membawa kamera/ponsel ke dalam area pemandian.',
      'Jangan mencelupkan handuk ke air kolam berendam.',
    ],
    checklist: [
      'Cek kebijakan tato atau opsi kolam privat (貸切風呂) sebelum berkunjung',
      'Mandi bersih dengan sabun di area bilas sebelum berendam',
      'Keringkan badan sebelum masuk ruang loker ganti',
    ],
    relevantVocab: [
      { japanese: '温泉', kana: 'おんせん', romaji: 'onsen', meaningId: 'pemandian air panas alami' },
      { japanese: '銭湯', kana: 'せんとう', romaji: 'sentō', meaningId: 'pemandian umum lingkungan' },
      { japanese: '貸切風呂', kana: 'かしきりぶろ', romaji: 'kashikiri-buro', meaningId: 'kolam onsen privat' },
      { japanese: '洗い場', kana: 'あらいば', romaji: 'araiba', meaningId: 'area bilas / shower' },
    ],
    interactiveScenario: {
      prompt: 'Anda membawa handuk kecil ke ruang pemandian onsen dan siap masuk ke kolam air panas setelah mandi bersih. Di mana handuk kecil tersebut diletakkan?',
      options: [
        {
          label: 'Diletakkan di tepi kolam yang kering atau dilipat di atas kepala, jangan dicelupkan ke air kolam',
          isRecommended: true,
          feedback: 'Tepat! Menjaga handuk tetap di luar air kolam adalah aturan etika utama di onsen dan sentō.',
        },
        {
          label: 'Dicelupkan ke kolam untuk membasuh badan sambil berendam',
          isRecommended: false,
          feedback: 'Ini melanggar aturan kebersihan onsen karena air kolam dipakai bersama.',
        },
      ],
    },
    miniQuiz: [
      {
        question: 'Apa langkah wajib sebelum melangkah masuk ke kolam air panas onsen?',
        options: [
          'Memakai baju renang terlebih dahulu',
          'Mandi dan membilas seluruh sabun sampai bersih di area shower (洗い場)',
          'Mencelupkan handuk ke kolam untuk mengecek suhu',
          'Langsung masuk lalu membilas di akhir',
        ],
        correctIndex: 1,
        explanation: 'Di seluruh onsen dan sentō Jepang, pengunjung wajib mandi bersih di area bilas sebelum berendam.',
      },
      {
        question: 'Fasilitas onsen apa yang bisa dipilih jika menginginkan privasi penuh atau memiliki tato di tempat yang membatasi kolam umum?',
        options: ['貸切風呂 (kashikiri-buro / pemandian privat)', '洗い場 (area bilas)', '改札 (gerbang stasiun)', '区役所 (kantor distrik)'],
        correctIndex: 0,
        explanation: '貸切風呂 (kashikiri-buro) adalah pemandian privat yang disewakan khusus untuk individu, pasangan, atau keluarga.',
      },
    ],
    references: [REFS.jntoFaq, REFS.jntoCustoms],
  },

  // =========================================================================
  // B. SOCIAL ETIQUETTE (5 Articles)
  // =========================================================================
  {
    id: 'culture-ojigi-etiquette',
    section: 'basic',
    title: 'Ojigi (Membungkuk), Memberi & Menerima, dan Budaya Omiyage',
    subtitle: 'Bahasa tubuh sopan, interaksi dua tangan, serta tradisi oleh-oleh Jepang.',
    learningObjective: 'Membedakan tiga derajat membungkuk (ojigi), mempraktikkan etika menyerahkan benda dua tangan, dan memilih omiyage yang sesuai.',
    japaneseTerm: 'お辞儀・お土産',
    reading: 'ojigi · omiyage',
    factDistinctionNote: 'Kebiasaan sosial umum di Jepang; tingkat formalitas menyesuaikan hubungan (rekan kerja, atasan, atau teman akrab).',
    summary: 'Memahami sudut membungkuk sesuai situasi, etiket menyerahkan benda dengan dua tangan, serta makna omiyage untuk menjaga keharmonisan relasi.',
    explanation: [
      'Ojigi (membungkuk) memiliki tiga tingkat umum: Eshaku (会釈, sekitar 15°) untuk sapaan ringan saat berpapasan di koridor, Keirei (敬礼, sekitar 30°) untuk tamu, klien, atau perkenalan resmi, dan Saikeirei (最敬礼, sekitar 45°) untuk permintaan maaf mendalam atau rasa terima kasih besar.',
      'Saat memberikan atau menerima benda penting (kartu nama/meishi, hadiah, dokumen resmi, atau amplop), gunakan kedua tangan sebagai bentuk perhatian dan rasa hormat kepada lawan bicara.',
      'Omiyage adalah oleh-oleh khas daerah yang umumnya berupa camilan berbungkus satuan (individual wrap) agar mudah dibagikan secara higienis kepada rekan kantor, teman kampus, atau tetangga setelah bepergian jauh.',
      'Perlu dibedakan antara oleh-oleh perjalanan (お土産 / omiyage) dan buah tangan saat bertamu ke rumah seseorang (手土産 / temiyage), meski keduanya memiliki semangat yang sama: menghargai relasi sosial.',
    ],
    realLifeContext: 'Saat Anda pulang dari kunjungan ke Indonesia atau perjalanan luar kota lalu kembali ke kampus/kantor di Jepang, membawa camilan terbungkus satuan untuk meja tim adalah gestur hangat yang sangat dihargai.',
    caseStudy: {
      situation: 'Anda baru kembali dari perjalanan luar kota ke kantor di Tokyo dan ingin membagikan camilan khas kepada rekan satu divisi.',
      goodAction: 'Pilih camilan terbungkus individual, letakkan di area bersama atau bagikan sambil berkata 「よろしければ どうぞ」(silakan jika berkenan).',
      why: 'Kemasan satuan menjaga higienitas dan memudahkan rekan yang sedang sibuk atau memiliki preferensi makan berbeda.',
    },
    dos: [
      'Jaga punggung dan leher tetap lurus saat membungkuk (bukan sekadar mengangguk cepat).',
      'Gunakan dua tangan saat menerima kartu nama atau hadiah, lalu baca/hargai sebelum menyimpannya.',
      'Pilih omiyage berkemasan individual untuk kantor atau kelompok besar.',
    ],
    donts: [
      'Jangan langsung memasukkan kartu nama orang lain ke saku celana belakang tepat di hadapannya.',
      'Jangan memaksa berjabat tangan atau memeluk pada pertemuan pertama bila lawan bicara membungkuk.',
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
      { japanese: '手土産', kana: 'てみやげ', romaji: 'temiyage', meaningId: 'buah tangan saat bertamu' },
    ],
    interactiveScenario: {
      prompt: 'Anda baru saja berkenalan dengan klien di kantor dan beliau menyerahkan kartu nama (名刺) dengan dua tangan. Apa respons terbaik?',
      options: [
        {
          label: 'Menerima dengan dua tangan sambil berkata 「ちょうだいいたします」, membaca namanya sejenak, lalu meletakkannya rapi di atas tempat kartu nama di meja',
          isRecommended: true,
          feedback: 'Sangat tepat! Menghargai kartu nama mencerminkan penghormatan terhadap pribadi dan perusahaan pengirimnya.',
        },
        {
          label: 'Mengambil dengan satu tangan dan langsung memasukkannya ke saku belakang',
          isRecommended: false,
          feedback: 'Kurang sopan dalam budaya bisnis Jepang; selalu terima dengan dua tangan dan perlakukan kartu nama dengan hormat.',
        },
      ],
    },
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
    references: [REFS.jntoCustoms, REFS.jntoManners],
  },
  {
    id: 'culture-aisatsu-keigo',
    section: 'basic',
    title: 'Aisatsu (Salam Sosial) & Bahasa Formal vs Informal (Teineigo & Keigo)',
    subtitle: 'Memilih tingkat kesopanan yang tepat antara teman akrab, orang baru, senior, dan dunia kerja.',
    learningObjective: 'Membedakan kapan menggunakan bahasa sopan (です/ます), bahasa kasual (tameguchi), dan pengantar keigo.',
    japaneseTerm: '挨拶・敬語',
    reading: 'aisatsu · keigo',
    factDistinctionNote: 'Tingkat kesopanan bahasa Jepang bergantung pada kedekatan relasi (uchi/soto), usia, dan situasi formal/santai—bukan sekadar aturan kaku.',
    summary: 'Mengenal peran aisatsu sebagai fondasi keharmonisan sosial serta tiga lapisan kesopanan bahasa Jepang bagi pemula.',
    explanation: [
      'Aisatsu (挨拶 / salam) merupakan fondasi komunikasi di Jepang. Menyapa tetangga, dosen, sopir bus, atau rekan kantor dengan suara jelas dan ekspresi ramah membangun rasa saling percaya sejak hari pertama, bahkan ketika kosakata bahasa Jepang Anda masih terbatas.',
      'Bahasa Jepang membedakan gaya bicara menurut jarak sosial. Untuk pemula, bentuk sopan standar atau Teineigo (丁寧語 — kalimat berakhiran です dan ます) adalah "zona aman" yang tepat dipakai kepada orang yang baru dikenal, guru, staf toko, tetangga, dan rekan kerja.',
      'Bahasa kasual atau Tameguchi (タメ口 — bentuk kamus seperti いく, おいしい tanpa です/ます) dipakai kepada teman sebaya yang sudah akrab, keluarga dekat, atau anak-anak. Jangan langsung berpindah ke bahasa kasual kepada senior atau rekan baru sebelum mereka menyepakatinya.',
      'Di tingkat lebih formal (kantor, layanan pelanggan, atau kepada atasan/klien), digunakan Keigo (敬語) yang terdiri dari Sonkeigo (meninggikan tindakan lawan bicara) dan Kenjōgo (merendahkan tindakan diri sendiri). Pemula tidak dituntut langsung fasih Keigo penuh; cukup kuasai です/ます yang rapi serta ungkapan sopan inti.',
    ],
    realLifeContext: 'Jika rekan kerja sebaya di Jepang berkata 「敬語じゃなくていいよ」(tidak perlu terlalu formal), itu tanda hangat bahwa Anda boleh sedikit lebih santai—namun tetap gunakan です/ます saat rapat resmi atau berbicara dengan atasan.',
    caseStudy: {
      situation: 'Anda baru seminggu bergabung di klub olahraga kampus dan bertemu senior (senpai) yang lebih tua dua angkatan.',
      goodAction: 'Gunakan bentuk sopan です/ます (mis. 「おはようございます」「ありがとうございます」) sampai tercipta kesepakatan lain.',
      why: 'Menggunakan Teineigo menunjukkan respek yang matang dan tidak pernah dianggap salah bagi pembelajar bahasa Jepang.',
    },
    dos: [
      'Jadikan bentuk です/ます (Teineigo) sebagai standar utama saat berbicara dengan orang baru.',
      'Ucapkan salam (おはようございます, こんにちは, ありがとうございます) dengan suara terdengar jelas.',
      'Panggil orang yang baru dikenal dengan nama belakang + さん (mis. たなかさん), bukan nama depan tanpa akhiran.',
    ],
    donts: [
      'Jangan langsung memanggil orang baru dengan nama depan atau akhiran -ちゃん tanpa izin.',
      'Jangan langsung memakai bahasa kasual hanya karena lawan bicara (mis. atasan/dosen) memakai gaya santai kepada Anda.',
    ],
    checklist: [
      'Biasakan bentuk です/ます untuk semua interaksi awal',
      'Gunakan [Nama Belakang] + さん sebagai panggilan standar',
      'Kuasai 5 salam utama: おはようございます, こんにちは, すみません, ありがとうございます, おつかれさまです',
    ],
    relevantVocab: [
      { japanese: '挨拶', kana: 'あいさつ', romaji: 'aisatsu', meaningId: 'salam / sapaan sosial' },
      { japanese: '丁寧語', kana: 'ていねいご', romaji: 'teineigo', meaningId: 'bahasa sopan standar (です/ます)' },
      { japanese: '敬語', kana: 'けいご', romaji: 'keigo', meaningId: 'bahasa hormat / formal' },
      { japanese: 'タメ口', kana: 'タメぐち', romaji: 'tameguchi', meaningId: 'bahasa kasual sesama teman akrab' },
    ],
    interactiveScenario: {
      prompt: 'Anda baru pertama kali bertemu rekan satu proyek di kampus yang bernama Sato Kenji. Cara menyapa yang paling aman dan sopan:',
      options: [
        {
          label: '「はじめまして。さとうさん、よろしくお願いします。」(Memakai nama belakang + さん dan bentuk sopan)',
          isRecommended: true,
          feedback: 'Tepat! Nama belakang + さん bersama bentuk sopan adalah standar sosial yang aman di Jepang.',
        },
        {
          label: '「やあ、けんじ！よろしく！」(Langsung nama depan dengan bahasa kasual)',
          isRecommended: false,
          feedback: 'Terlalu akrab untuk pertemuan pertama di Jepang dan dapat terasa kurang sopan.',
        },
      ],
    },
    miniQuiz: [
      {
        question: 'Bentuk bahasa Jepang mana yang paling aman digunakan pemula saat berbicara dengan orang yang baru dikenal atau staf toko?',
        options: ['Tameguchi (kasual)', 'Teineigo (bentuk です/ます)', 'Bahasa slank', 'Tanpa kata akhir'],
        correctIndex: 1,
        explanation: 'Teineigo (です/ます) adalah tingkat kesopanan standar yang aman dan menghargai lawan bicara.',
      },
      {
        question: 'Jika atasan atau dosen berbicara dengan gaya sedikit santai kepada Anda, bagaimana sebaiknya Anda membalas?',
        options: [
          'Langsung membalas dengan bahasa kasual',
          'Tetap menggunakan bentuk sopan です/ます (atau keigo dasar)',
          'Tidak perlu menjawab',
          'Memanggil beliau dengan nama depan saja',
        ],
        correctIndex: 1,
        explanation: 'Dalam relasi vertikal di Jepang, pihak yang lebih senior boleh berbicara santai sementara pihak junior tetap menjaga bentuk sopan.',
      },
    ],
    references: [REFS.jfIrodori, REFS.jntoManners],
  },
  {
    id: 'culture-home-dining',
    section: 'basic',
    title: 'Melepas Sepatu (Genkan), Etika Bertamu & Etika Meja Makan',
    subtitle: 'Batas bersih genkan, sandal rumah/toilet, tatami, serta ungkapan sebelum dan sesudah makan.',
    learningObjective: 'Menerapkan aturan batas sepatu di genkan, tata krama saat diundang ke rumah orang Jepang, dan adab makan bersama.',
    japaneseTerm: '玄関・食事マナー',
    reading: 'genkan · shokuji manā',
    factDistinctionNote: 'Norma kebersihan genkan dan ungkapan makan (itadakimasu/gochisōsamadeshita) dipraktikkan sangat luas di seluruh Jepang.',
    summary: 'Memahami batas ruang luar–dalam (genkan), tata krama bertamu ke rumah, penggunaan oshibori, serta ungkapan syukur saat makan.',
    explanation: [
      'Di rumah Jepang, sekolah, ruang pas toko pakaian, klinik tertentu, dan restoran tradisional beralas tatami, sepatu wajib dilepas di area pintu masuk (玄関 / genkan) yang lantainya lebih rendah sebelum melangkah naik ke lantai dalam ruangan.',
      'Setelah melangkah naik dengan kaus kaki, berbaliklah sejenak untuk menata ujung sepatu menghadap ke pintu keluar agar rapi dan memudahkan saat pulang. Kenakan sandal rumah yang disediakan tuan rumah—namun lepas sandal rumah saat melangkah ke ruangan beralas tikar tatami, dan ganti ke sandal khusus toilet ketika masuk toilet.',
      'Saat diundang bertamu ke rumah orang Jepang, datanglah tepat waktu, bawalah buah tangan kecil seperti buah atau kue (手土産), kenakan kaus kaki bersih tanpa lubang, dan ucapkan 「おじゃまします」(ojama shimasu — permisi mengganggu) ketika memasuki rumah.',
      'Di meja makan, ucapkan 「いただきます」(itadakimasu) sebelum mulai makan dan 「ごちそうさまでした」(gochisōsamadeshita) setelah selesai. Handuk basah (おしぼり / oshibori) digunakan hanya untuk menyeka tangan sebelum makan, bukan untuk mengelap wajah atau meja.',
    ],
    realLifeContext: 'Ketika diundang makan malam di rumah rekan Jepang, hindari langsung masuk ruang tamu sebelum dipersilakan, dan jangan lupa melepas sandal khusus toilet begitu keluar dari toilet!',
    caseStudy: {
      situation: 'Anda diundang berkunjung ke rumah keluarga teman di Osaka dan melihat beberapa pasang sandal berjajar di lantai atas genkan.',
      goodAction: 'Ucapkan 「おじゃまします」, lepas sepatu di lantai bawah genkan, naik ke lantai atas memakai kaus kaki bersih, rapikan ujung sepatu menghadap pintu keluar, lalu kenakan sandal tamu yang disodorkan.',
      why: 'Menjaga batas luar–dalam genkan adalah lambang menghargai kebersihan rumah tuan rumah.',
    },
    dos: [
      'Pakai kaus kaki bersih saat berkunjung ke rumah atau restoran tradisional.',
      'Rapikan ujung sepatu menghadap pintu keluar di genkan.',
      'Ucapkan いただきます sebelum makan dan ごちそうさまでした sesudah makan.',
    ],
    donts: [
      'Jangan menginjak lantai bawah genkan dengan kaus kaki atau melangkah ke lantai dalam dengan sepatu luar.',
      'Jangan lupa melepas sandal khusus toilet saat kembali ke ruang tamu.',
      'Jangan memakai sandal rumah di atas tikar tatami.',
    ],
    checklist: [
      'Cek kondisi kaus kaki sebelum bertamu atau ke restoran tatami',
      'Bawa temiyage sederhana saat diundang ke rumah orang',
      'Hafalkan おじゃまします, いただきます, dan ごちそうさまでした',
    ],
    relevantVocab: [
      { japanese: '玄関', kana: 'げんかん', romaji: 'genkan', meaningId: 'area pintu masuk tempat melepas sepatu' },
      { japanese: 'お邪魔します', kana: 'おじゃまします', romaji: 'ojama shimasu', meaningId: 'permisi mengganggu (saat masuk rumah orang)' },
      { japanese: '畳', kana: 'たたみ', romaji: 'tatami', meaningId: 'tikar anyaman lantai tradisional' },
      { japanese: 'おしぼり', kana: 'おしぼり', romaji: 'oshibori', meaningId: 'handuk basah penyeka tangan' },
    ],
    interactiveScenario: {
      prompt: 'Anda selesai menggunakan toilet di rumah teman Jepang dan akan kembali ke ruang makan. Hal kecil apa yang sering membuat tamu lupa?',
      options: [
        {
          label: 'Melepas sandal khusus toilet di dalam toilet lalu kembali mengenakan sandal rumah',
          isRecommended: true,
          feedback: 'Tepat! Membawa sandal toilet keluar ke ruang tamu adalah kesalahan paling klasik bagi pendatang baru.',
        },
        {
          label: 'Tetap memakai sandal toilet sampai duduk di ruang makan',
          isRecommended: false,
          feedback: 'Sandal toilet dipisahkan secara ketat demi kebersihan rumah di Jepang.',
        },
      ],
    },
    miniQuiz: [
      {
        question: 'Ucapan sopan apa yang diucapkan ketika memasuki rumah orang Jepang sebagai tamu?',
        options: ['いってきます', 'おじゃまします', 'お先に失礼します', 'おかえりなさい'],
        correctIndex: 1,
        explanation: 'おじゃまします (ojama shimasu) secara harfiah berarti "permisi saya mengganggu", ungkapan sopan standar saat bertamu.',
      },
      {
        question: 'Untuk apa handuk basah kecil (oshibori) yang diberikan sebelum makan di restoran Jepang?',
        options: [
          'Untuk mengelap wajah dan leher',
          'Untuk menyeka tangan sebelum makan',
          'Untuk membersihkan lantai meja',
          'Untuk dibawa pulang sebagai suvenir',
        ],
        correctIndex: 1,
        explanation: 'Oshibori disediakan khusus untuk menyeka tangan sebelum mulai makan.',
      },
    ],
    references: [REFS.jntoFood, REFS.jntoManners],
  },
  {
    id: 'culture-chopsticks-restaurant',
    section: 'basic',
    title: 'Etika Sumpit (Hashi) & Tata Krama di Restoran Jepang',
    subtitle: 'Tabu utama sumpit yang wajib dihindari, cara memanggil pelayan, dan aturan pembayaran tanpa tip.',
    learningObjective: 'Menghindari pantangan utama penggunaan sumpit dan mengetahui etiket memesan serta membayar di restoran Jepang.',
    japaneseTerm: '箸のマナー・レストラン',
    reading: 'hashi no manā · resutoran',
    factDistinctionNote: 'Tidak memberi uang tip adalah norma nasional di restoran Jepang; beberapa izakaya menerapkan biaya duduk (お通し / otōshi) yang sudah tercantum dalam tagihan.',
    summary: 'Panduan ringkas pantangan sumpit (tatebashi, hashiwatashi), etika mengambil lauk bersama, memanggil staf restoran, hingga pembayaran di kasir.',
    explanation: [
      'Dalam budaya makan Jepang, dua larangan sumpit paling sensitif berkaitan dengan ritual pemakaman Buddha: (1) 立て箸 (tatebashi) — menancapkan sumpit tegak lurus di dalam mangkuk nasi, dan (2) 箸渡し (hashiwatashi) — mengoper makanan langsung dari sumpit seseorang ke sumpit orang lain. Hindari keduanya di segala situasi.',
      'Hindari pula menusuk makanan dengan sumpit (刺し箸), menggeser piring dengan ujung sumpit, atau menunjuk orang menggunakan sumpit. Saat berhenti sejenak, letakkan sumpit di atas penyangga sumpit (箸置き / hashioki) atau di tepi nampan/kertas pembungkus sumpit yang dilipat.',
      'Saat makan mi seperti ramen, soba, atau udon, menyedot mi dengan sedikit suara (menyeruput) adalah hal wajar dan diterima di Jepang karena membantu mendinginkan mi panas sekaligus menikmati aroma kuah.',
      'Di restoran Jepang, tunggu arahan staf sebelum duduk (kecuali kedai cepat saji dengan mesin tiket/券売機). Panggil pelayan dengan sopan menggunakan 「すみません」 atau tombol panggilan meja. Budaya tip (uang tambahan) TIDAK berlaku di Jepang—bahkan bisa membingungkan staf; cukup bayar sesuai nominal tagihan di kasir depan sambil mengucapkan 「ごちそうさまでした」.',
    ],
    realLifeContext: 'Jika ingin membagi lauk dari piring tengah ke teman di izakaya, letakkan makanan tersebut ke piring kecil teman Anda terlebih dahulu (bukan langsung ke sumpitnya), atau gunakan sumpit saji (取り箸) bila tersedia.',
    caseStudy: {
      situation: 'Anda makan bersama di izakaya, ada piring karaage bersama di tengah meja, dan teman meminta satu potong.',
      goodAction: 'Ambil potongan karaage dengan sumpit saji (atau jika tidak ada, letakkan ke piring kecil teman Anda—jangan oper langsung dari sumpit ke sumpit).',
      why: 'Mengoper makanan langsung antar-sumpit (hashiwatashi) menyerupai prosesi memindahkan tulang kremasi dalam upacara pemakaman Jepang.',
    },
    dos: [
      'Letakkan sumpit di penyangga sumpit (箸置き) saat tidak digunakan.',
      'Gunakan 「すみません」 atau tombol panggil meja untuk memanggil staf restoran.',
      'Bayar sesuai tagihan di kasir pintu keluar tanpa meninggalkan uang tip di meja.',
    ],
    donts: [
      'Jangan pernah menancapkan sumpit berdiri di mangkuk nasi (tatebashi).',
      'Jangan pernah mengoper makanan langsung dari sumpit ke sumpit (hashiwatashi).',
      'Jangan meninggalkan uang kembalian sebagai tip di atas meja restoran.',
    ],
    checklist: [
      'Hindari tatebashi dan hashiwatashi di meja makan',
      'Kenali mesin tiket makan (券売機) di kedai ramen/gyūdon',
      'Ucapkan ごちそうさまでした saat meninggalkan restoran',
    ],
    relevantVocab: [
      { japanese: 'お箸', kana: 'おはし', romaji: 'ohashi', meaningId: 'sumpit' },
      { japanese: '箸置き', kana: 'はしおき', romaji: 'hashioki', meaningId: 'penyangga sumpit' },
      { japanese: '券売機', kana: 'けんばいき', romaji: 'kenbaiki', meaningId: 'mesin tiket pemesanan makanan' },
      { japanese: 'お会計', kana: 'おかいけい', romaji: 'okaikei', meaningId: 'pembayaran tagihan' },
    ],
    interactiveScenario: {
      prompt: 'Anda selesai makan ramen yang sangat lezat di Tokyo dan kasir mengembalikan uang kembalian ¥200. Apakah Anda perlu meninggalkan uang tip?',
      options: [
        {
          label: 'Tidak perlu memberi tip; ambil kembalian lalu ucapkan 「ごちそうさまでした」 dengan senyum',
          isRecommended: true,
          feedback: 'Tepat! Pelayanan prima di Jepang sudah termasuk dalam harga; meninggalkan tip justru membuat staf mengejar Anda untuk mengembalikan uang.',
        },
        {
          label: 'Tinggalkan ¥200 di meja sebagai tip wajib 10%',
          isRecommended: false,
          feedback: 'Jepang tidak memiliki budaya tip; staf akan mengira uang Anda tertinggal.',
        },
      ],
    },
    miniQuiz: [
      {
        question: 'Mengapa menancapkan sumpit tegak lurus di nasi (tatebashi) dan mengoper makanan sumpit-ke-sumpit (hashiwatashi) sangat dilarang?',
        options: [
          'Karena dapat mematahkan sumpit kayu',
          'Karena kedua gerakan tersebut menyerupai ritual pemakaman di Jepang',
          'Karena membuat nasi cepat dingin',
          'Hanya berlaku untuk anak-anak',
        ],
        correctIndex: 1,
        explanation: 'Kedua gestur ini sangat erat dengan upacara pemakaman Buddha sehingga dianggap sangat tabu di meja makan.',
      },
      {
        question: 'Bagaimana aturan uang tip di restoran Jepang?',
        options: [
          'Wajib minimal 15%',
          'Tidak ada budaya tip di Jepang; cukup bayar sesuai tagihan',
          'Wajib memberi koin ¥500 di meja',
          'Hanya diberikan di kedai ramen',
        ],
        correctIndex: 1,
        explanation: 'Jepang tidak menerapkan budaya tip; penghargaan terbaik adalah ucapan ごちそうさまでした.',
      },
    ],
    references: [REFS.jntoFood, REFS.jntoCustoms],
  },
  {
    id: 'culture-queue-public-manners',
    section: 'basic',
    title: 'Antrean, Ketertiban & Etika Berbicara di Ruang Publik',
    subtitle: 'Menjaga kenyamanan bersama (meiwaku o kakenai), antre rapi, makan sambil berjalan, dan eskalator.',
    learningObjective: 'Mempraktikkan budaya antre, pengelolaan suara di tempat umum, dan kebiasaan eskalator yang berbeda antarwilayah di Jepang.',
    japaneseTerm: 'マナー・公共の場',
    reading: 'manā · kōkyō no ba',
    regionNotice: 'Kebiasaan berdiri di eskalator berbeda menurut wilayah: di Tokyo/Kanto orang biasanya berdiri di sisi KIRI, sedangkan di Osaka/Kansai umumnya di sisi KANAN. Meski begitu, kampanye keselamatan stasiun modern menganjurkan berdiri tenang di kedua sisi tanpa berjalan.',
    factDistinctionNote: 'Konsep 迷惑をかけない (tidak merepotkan orang lain) adalah nilai sosial umum yang mendasari berbagai aturan tak tertulis di ruang publik.',
    summary: 'Memahami prinsip menjaga kenyamanan ruang bersama: antrean tertib, volume suara, larangan makan sambil berjalan di jalan ramai, dan aturan foto.',
    explanation: [
      'Banyak etiket publik Jepang berakar pada satu prinsip sederhana: 迷惑をかけない (meiwaku o kakenai — tidak menimbulkan ketidaknyamanan bagi orang lain). Prinsip ini tampak jelas dalam kerapian antrean di peron kereta, halte bus, kasir, hingga lift.',
      'Di tempat umum seperti kafe tenang, kereta, atau perpustakaan, biasakan berbicara dengan volume moderat dan hindari memutar video/musik tanpa earphone. Saat naik lift, orang yang berdiri di dekat tombol biasanya menekan tombol "Buka" (開) hingga semua penumpang keluar/masuk dengan aman.',
      'Makan atau minum sambil berjalan kaki (食べ歩き / tabearuki) di jalanan sibuk atau di dalam pertokoan umumnya kurang dianjurkan—bahkan dilarang di beberapa distrik perbelanjaan tradisional seperti Nishiki Market Kyoto—agar tidak menumpahkan makanan atau mengotori orang lain. Habiskan makanan di samping gerai penjual atau area duduk yang disediakan, lalu buang bungkusnya di tempat sampah toko tersebut.',
      'Tempat sampah umum di jalanan Jepang sangat jarang ditemukan. Siapkan kantong plastik kecil di dalam tas untuk menyimpan sementara bungkus camilan atau botol kosong hingga Anda tiba di rumah atau menemukan tempat sampah khusus.',
    ],
    realLifeContext: 'Saat membeli camilan di pasar tradisional atau dekat kuil, berdirilah di samping toko untuk menghabiskannya dan kembalikan tusuk/bungkus ke tempat sampah toko sebelum melanjutkan jalan.',
    caseStudy: {
      situation: 'Anda membeli es krim dan minuman botol di area wisata ramai, tetapi tidak menemukan satu pun tempat sampah di sepanjang jalan.',
      goodAction: 'Habiskan es krim di dekat toko penjualnya (buang bungkus di tempat sampah toko), lalu simpan botol kosong di tas sampai Anda menemukan mesin penjual otomatis dengan tempat sampah botol atau sampai di rumah.',
      why: 'Menyimpan sampah sendiri hingga menemukan tempat pembuangan yang tepat adalah kunci kebersihan jalanan Jepang.',
    },
    dos: [
      'Ikuti garis marka antrean di peron, halte, dan kasir.',
      'Bawa kantong kecil di tas untuk menyimpan sampah pribadi sementara.',
      'Perhatikan tanda larangan memotret (撮影禁止) di kuil, museum, atau toko tertentu.',
    ],
    donts: [
      'Jangan menyerobot antrean atau menghalangi jalur tengah trotoar saat berhenti melihat peta.',
      'Jangan membuang sampah sembarangan atau meninggalkannya di keranjang sepeda orang lain.',
      'Jangan memotret wajah warga lokal atau anak-anak secara dekat tanpa izin.',
    ],
    checklist: [
      'Selalu bawa kantong kecil untuk sampah pribadi saat bepergian',
      'Ikuti posisi antrean dan arah berdiri eskalator setempat',
      'Jaga volume suara dan gunakan earphone di ruang publik',
    ],
    relevantVocab: [
      { japanese: '迷惑', kana: 'めいわく', romaji: 'meiwaku', meaningId: 'gangguan / ketidaknyamanan bagi orang lain' },
      { japanese: '並ぶ', kana: 'ならぶ', romaji: 'narabu', meaningId: 'mengantre / berbaris' },
      { japanese: '撮影禁止', kana: 'さつえいきんし', romaji: 'satsuei kinshi', meaningId: 'dilarang memotret' },
      { japanese: '食べ歩き', kana: 'たべあるき', romaji: 'tabearuki', meaningId: 'makan sambil berjalan' },
    ],
    interactiveScenario: {
      prompt: 'Anda sedang berjalan di distrik pertokoan yang ramai dan baru selesai minum teh botol, tetapi belum ada tempat sampah umum di sekitar Anda. Apa langkah yang tepat?',
      options: [
        {
          label: 'Menyimpan botol kosong di dalam tas hingga menemukan tempat sampah daur ulang botol PET atau membawanya pulang',
          isRecommended: true,
          feedback: 'Tepat! Membawa pulang sampah pribadi adalah praktik sehari-hari warga Jepang.',
        },
        {
          label: 'Meletakkan botol kosong di atas kotak surat atau keranjang sepeda yang terparkir',
          isRecommended: false,
          feedback: 'Ini dianggap sangat tidak sopan dan melanggar ketertiban publik di Jepang.',
        },
      ],
    },
    miniQuiz: [
      {
        question: 'Apa kebiasaan posisi berdiri di eskalator yang lazim terlihat di Tokyo vs Osaka?',
        options: [
          'Tokyo di kanan, Osaka di kiri',
          'Tokyo umumnya di kiri, Osaka umumnya di kanan (meski stasiun modern mengimbau berdiri tenang di kedua sisi)',
          'Keduanya dilarang berdiri',
          'Hanya boleh di tengah',
        ],
        correctIndex: 1,
        explanation: 'Secara historis Tokyo (Kanto) berdiri di kiri dan Osaka (Kansai) di kanan, meski demi keselamatan kini banyak operator mengimbau tidak berjalan di eskalator.',
      },
      {
        question: 'Mengapa jalanan Jepang tetap bersih meskipun tempat sampah umum di pinggir jalan sangat sedikit?',
        options: [
          'Karena tidak ada orang yang membeli minuman',
          'Karena warga terbiasa menyimpan sampah sementara di tas lalu memilahnya di rumah atau tempat sampah khusus',
          'Karena semua kemasan bisa dimakan',
          'Karena dilarang membawa tas di jalan',
        ],
        correctIndex: 1,
        explanation: 'Kebiasaan membawa pulang sampah sendiri dan menghabiskan makanan di dekat toko penjual menjaga kebersihan kota.',
      },
    ],
    references: [REFS.jntoCustoms, REFS.jntoManners],
  },
];
