import type { CultureTopic } from '../../types';
import { REFS } from './refs';

// 7 Articles: 4 Waste Management + 3 Transportation (preserving V1 IDs)
export const WASTE_AND_TRANSPORT_TOPICS: CultureTopic[] = [
  // =========================================================================
  // C. WASTE MANAGEMENT (4 Articles)
  // =========================================================================
  {
    id: 'culture-waste-system',
    section: 'waste',
    title: 'Pengantar Gomi Bunbetsu: 可燃ごみ (Bakar) vs 不燃ごみ (Non-Bakar)',
    subtitle: 'Memahami prinsip dasar pemilahan sampah di Jepang beserta perbedaan aturan antar pemerintah daerah.',
    learningObjective: 'Membedakan kategori sampah bakar (燃やすごみ/可燃ごみ) dan tidak dapat dibakar (燃やさないごみ/不燃ごみ) serta memahami mengapa aturan berbeda per kota.',
    japaneseTerm: 'ごみ分別（可燃・不燃）',
    reading: 'gomi bunbetsu (kanen · funen)',
    regionNotice: 'SANGAT PENTING: Aturan pemilahan sampah, warna kantong, dan klasifikasi plastik BERBEDA di setiap kota/distrik di Jepang. Contoh di bawah merujuk panduan resmi Kota Yokohama dan Distrik Shibuya (Tokyo); selalu cek buku panduan kota tempat Anda tinggal.',
    factDistinctionNote: 'Fakta bersumber langsung dari laman resmi Pemerintah Kota Yokohama dan Distrik Shibuya; jangan menyamaratakan aturan satu kota untuk seluruh Jepang.',
    summary: 'Kerangka dasar pemilahan sampah rumah tangga Jepang: apa yang masuk sampah bakar, sampah tidak dapat dibakar, serta aturan kantong dan jam pembuangan.',
    explanation: [
      'Pemilahan sampah (ごみ分別 / gomi bunbetsu) adalah bagian tak terpisahkan dari kehidupan sehari-hari di Jepang. Hampir seluruh pemerintah kota/distrik membagi sampah menjadi empat payung utama: (1) Sampah yang dapat dibakar (可燃ごみ / 燃やすごみ), (2) Sampah yang tidak dapat dibakar (不燃ごみ / 燃やさないごみ), (3) Sampah sumber daya/daur ulang (資源ごみ), dan (4) Sampah berukuran besar (粗大ごみ).',
      '可燃ごみ (Kanengomi / Sampah Bakar) umumnya mencakup sisa makanan/dapur (yang sudah ditiriskan airnya agar tidak bocor dan berbau), kertas tisu/kertas kotor, ranting kecil, popok sekali pakai, serta plastik kotor yang tidak bisa didaur ulang. Di banyak kota seperti Shibuya dan Yokohama, jenis ini diambil dua kali seminggu.',
      '不燃ごみ (Funengomi / Sampah Tidak Dapat Dibakar) umumnya mencakup peralatan logam kecil (panci kecil, gunting, sendok logam), keramik/gelas pecah (harus dibungkus koran tebal dan ditulis キケン / "Berbahaya" agar petugas tidak terluka), payung rusak, dan elektronik rumah tangga kecil (periksa apakah kota Anda memisahkan 小型家電/elektronik kecil).',
      'Jenis kantong sampah berbeda per wilayah: di Shibuya dan Yokohama warga menggunakan kantong transparan atau semi-transparan (sehingga isi terlihat petugas), sedangkan kota lain seperti Kyoto, Nagoya, atau Sapporo mewajibkan kantong berbayar khusus bertuliskan nama kota yang dibeli di supermarket/konbini.',
    ],
    realLifeContext: 'Pada minggu pertama pindah ke apartemen baru di Jepang, mintalah poster atau buku panduan sampah bahasa Inggris/Jepang (ごみの出し方ガイド) saat melapor di kantor kota/distrik, lalu tempel kalender hari pembuangan di dekat dapur.',
    caseStudy: {
      situation: 'Gelas kaca di dapur apartemen Anda pecah saat dicuci, dan besok adalah jadwal sampah bakar (可燃ごみ).',
      goodAction: 'Jangan buang ke sampah bakar! Bungkus pecahan kaca rapat-rapat dengan beberapa lapis koran/kardus, tempel tulisan 「キケン・われもの」(Berbahaya / Pecah belah), lalu simpan sampai hari jadwal 不燃ごみ (sampah tidak dapat dibakar).',
      why: 'Melindungi keselamatan tangan petugas kebersihan sekaligus mencegah kantong sampah ditolak.',
    },
    dos: [
      'Tiriskan air dari sisa makanan (水切り) sebelum membuangnya ke 可燃ごみ.',
      'Bungkus benda tajam atau keramik pecah dengan kertas tebal dan beri label 「キケン」(berbahaya).',
      'Selalu unduh aplikasi atau panduan resmi pemerintah kota/distrik tempat Anda tinggal.',
    ],
    donts: [
      'Jangan berasumsi aturan pemilahan plastik Tokyo sama persis dengan Yokohama, Osaka, atau Fukuoka.',
      'Jangan mencampur baterai kering atau kaleng semprot gas (spray can) ke dalam sampah bakar karena berisiko memicu kebakaran di truk sampah.',
    ],
    checklist: [
      'Cek jenis kantong wajib di kota Anda (transparan vs kantong resmi berbayar)',
      'Pisahkan wadah dapur minimal untuk 可燃ごみ, 不燃ごみ, dan 資源ごみ',
      'Bungkus benda tajam/pecah dengan koran bertuliskan キケン',
    ],
    relevantVocab: [
      { japanese: '可燃ごみ（燃やすごみ）', kana: 'かねんごみ', romaji: 'kanengomi', meaningId: 'sampah yang dapat dibakar' },
      { japanese: '不燃ごみ（燃やさないごみ）', kana: 'ふねんごみ', romaji: 'funengomi', meaningId: 'sampah yang tidak dapat dibakar' },
      { japanese: '分別', kana: 'ぶんべつ', romaji: 'bunbetsu', meaningId: 'pemilahan sampah' },
      { japanese: '危険（キケン）', kana: 'きけん', romaji: 'kiken', meaningId: 'berbahaya (label untuk benda tajam/pecah)' },
    ],
    interactiveScenario: {
      prompt: 'Anda memecahkan mangkuk keramik di apartemen Distrik Shibuya. Bagaimana cara membuangnya yang paling aman dan sesuai aturan?',
      options: [
        {
          label: 'Membungkus rapat dengan kertas tebal, menulis 「キケン」(berbahaya), lalu membuangnya pada hari jadwal 不燃ごみ',
          isRecommended: true,
          feedback: 'Tepat! Keramik pecah masuk 不燃ごみ dan wajib dibungkus aman agar tidak melukai petugas kebersihan.',
        },
        {
          label: 'Memasukkannya langsung ke kantong plastik tipis bersama sisa makanan (可燃ごみ)',
          isRecommended: false,
          feedback: 'Berbahaya bagi petugas dan melanggar pemilahan karena keramik tidak dapat dibakar.',
        },
      ],
    },
    miniQuiz: [
      {
        question: 'Apakah aturan pemilahan sampah (misalnya kategori kemasan plastik dan jenis kantong) berlaku sama persis di seluruh Jepang?',
        options: [
          'Ya, sama persis di semua kota',
          'Tidak, aturan dapat berbeda menurut pemerintah kota atau distrik masing-masing',
          'Hanya berlaku di Tokyo',
          'Tidak ada pemilahan di apartemen',
        ],
        correctIndex: 1,
        explanation: 'Setiap pemerintah kota/distrik menetapkan klasifikasi, warna kantong, dan jadwal pemilahan sendiri.',
      },
      {
        question: 'Mengapa baterai bekas dan kaleng aerosol (spray) TIDAK boleh dibuang ke 可燃ごみ (sampah bakar)?',
        options: [
          'Karena warnanya mencolok',
          'Karena berisiko meledak atau memicu kebakaran saat dipadatkan di truk/insinerator',
          'Karena harganya mahal',
          'Karena beratnya melebihi 5 kg',
        ],
        correctIndex: 1,
        explanation: 'Kaleng gas bertekanan dan baterai litium/kering sering menjadi pemicu kebakaran truk pengangkut sampah jika tercampur.',
      },
    ],
    references: [REFS.yokohamaWaste, REFS.shibuyaWaste],
  },
  {
    id: 'culture-waste-recyclables',
    section: 'waste',
    title: 'Sampah Daur Ulang (資源ごみ): Botol PET, Kaleng, Kaca & Cara Membersihkan',
    subtitle: 'Langkah 3 tahap menyiapkan botol PET, kaleng minuman, botol kaca, kertas, dan kemasan plastik.',
    learningObjective: 'Menerapkan tata cara membilas, melepas tutup/label botol PET, dan memilah kaleng, botol kaca, serta kertas daur ulang.',
    japaneseTerm: '資源ごみ（ペットボトル・缶・びん）',
    reading: 'shigengomi (pettobotoru · kan · bin)',
    regionNotice: 'Aturan khusus tutup/label botol PET dan apakah wadah plastik bertanda プラ masuk daur ulang atau sampah bakar berbeda antar kota. Contoh berikut merujuk panduan resmi Kota Yokohama dan Distrik Shibuya.',
    factDistinctionNote: 'Standar kebersihan kemasan (bilas, keringkan, pisahkan tutup & label) merupakan kunci agar bahan layak didaur ulang di fasilitas kota.',
    summary: 'Panduan langkah demi langkah membersihkan dan memilah botol PET, kaleng (缶), botol kaca (びん), dan kardus/kertas bekas.',
    explanation: [
      '資源ごみ (Shigengomi / Sampah Sumber Daya) adalah material yang dikumpulkan terpisah untuk didaur ulang menjadi bahan baku baru. Komponen utamanya meliputi: ペットボトル (botol PET bertanda segitiga angka 1 / PET), 缶 (kaleng minuman/makanan aluminium & baja), びん (botol kaca), 古紙 (kertas koran, majalah, kardus), dan di banyak kota termasuk プラスチック製容器包装 (kemasan plastik bertanda プラ).',
      'Untuk botol PET (ペットボトル), hampir seluruh kota termasuk Yokohama dan Shibuya menerapkan 3 langkah wajib: (1) Lepas tutup plastik (キャップ) dan kupas label plastiknya (ラベル) — di Yokohama dan Shibuya tutup & label dimasukkan ke kategori kemasan plastik (プラ) atau sampah bakar sesuai aturan kota, bukan dibiarkan menempel; (2) Bilas bagian dalam dengan sedikit air bersih hingga tidak ada sisa minuman; (3) Injak/pipihkan botol agar hemat ruang.',
      'Untuk kaleng (缶 / kan) dan botol kaca (びん / bin): kosongkan dan bilas bagian dalamnya secara ringan agar tidak mengundang semut atau bau di lokasi pengumpulan. Tutup logam botol kaca dilepas (masuk logam/tidak dapat dibakar). Perlu dicatat: botol kosmetik, botol kaca tahan panas, atau pecahan gelas TIDAK masuk daur ulang botol minuman.',
      'Untuk kardus (段ボール) dan kertas bekas (古紙): lipat rata dan ikat kuat dengan tali kertas/rafia (ひも) menjadi bundel rapi. Jangan membuang kertas saat hujan deras jika kota Anda meminta penundaan agar serat kertas tidak rusak.',
    ],
    realLifeContext: 'Biasakan langsung membilas botol PET atau kaleng minuman di wastafel dapur begitu habis diminum—hanya butuh 5 detik dan membuat tempat sampah apartemen bebas bau serta bebas serangga.',
    caseStudy: {
      situation: 'Anda baru menghabiskan sebotol teh hijau kemasan PET di apartemen di Yokohama.',
      goodAction: 'Lepas tutup dan kelupas labelnya (masukkan ke wadah kemasan plastik/プラ), bilas dalam botol dengan air, pipihkan, lalu simpan untuk hari pengumpulan ペットボトル.',
      why: 'Tutup, label, dan badan botol PET terbuat dari jenis resin plastik berbeda sehingga perlu dipisahkan untuk proses daur ulang murni.',
    },
    dos: [
      'Selalu lepas tutup dan label botol PET sebelum membilas dan memipihkannya.',
      'Bilas ringan kaleng minuman, botol kaca, dan nampan makanan plastik bertanda プラ.',
      'Lipat rata kardus dan ikat rapi dengan tali pada hari pengumpulan kertas (古紙).',
    ],
    donts: [
      'Jangan memasukkan puntung rokok atau sampah kecil ke dalam botol/kaleng kosong.',
      'Jangan membuang botol yang masih terisi penuh cairan ke kantong daur ulang.',
    ],
    checklist: [
      'Cek simbol daur ulang pada kemasan: PET, プラ, アルミ/スチール (kaleng), 紙 (kertas)',
      'Botol PET: Lepas tutup & label → Bilas → Pipihkan',
      'Kardus: Lipat rata → Ikat menyilang dengan tali',
    ],
    relevantVocab: [
      { japanese: '資源ごみ', kana: 'しげんごみ', romaji: 'shigengomi', meaningId: 'sampah daur ulang / sumber daya' },
      { japanese: 'ペットボトル', kana: 'ペットボトル', romaji: 'pettobotoru', meaningId: 'botol plastik PET' },
      { japanese: '缶・びん', kana: 'かん・びん', romaji: 'kan · bin', meaningId: 'kaleng / botol kaca' },
      { japanese: '段ボール', kana: 'だんぼーる', romaji: 'danbōru', meaningId: 'kardus bekas' },
    ],
    interactiveScenario: {
      prompt: 'Anda tinggal di Yokohama dan ingin mendaur ulang botol PET kosong bekas minuman teh. Urutan persiapan yang benar adalah:',
      options: [
        {
          label: 'Lepas tutup & label (ke wadah kemasan plastik), bilas botolnya, lalu pipihkan untuk jadwal botol PET',
          isRecommended: true,
          feedback: 'Benar! Memisahkan tutup dan label serta membilas bagian dalam adalah standar resmi Kota Yokohama dan sebagian besar kota di Jepang.',
        },
        {
          label: 'Langsung buang botol lengkap dengan tutup, label, dan sisa minuman ke kantong sampah bakar',
          isRecommended: false,
          feedback: 'Kurang tepat; botol PET yang terisi cairan dan masih berlabel tidak dapat diproses sebagai daur ulang murni.',
        },
      ],
    },
    miniQuiz: [
      {
        question: 'Tiga langkah utama menyiapkan botol PET sebelum dibuang sebagai 資源ごみ di Yokohama dan Shibuya adalah:',
        options: [
          'Diisi air penuh, ditutup rapat, dan dibekukan',
          'Lepas tutup & label, bilas bagian dalam, lalu pipihkan',
          'Gunting menjadi potongan kecil lalu campur ke kaca',
          'Cukup buang langsung dengan tutup terpasang',
        ],
        correctIndex: 1,
        explanation: 'Tutup dan label memiliki jenis plastik berbeda dari badan botol PET sehingga harus dilepas, dibilas, dan dipipihkan.',
      },
      {
        question: 'Bagaimana cara membuang kardus bekas (段ボール) untuk daur ulang?',
        options: [
          'Dibiarkan berbentuk kotak utuh di trotoar',
          'Dilipat rata dan diikat rapi menggunakan tali',
          'Direndam air dulu',
          'Dimasukkan ke kantong botol kaca',
        ],
        correctIndex: 1,
        explanation: 'Kardus dilipat pipih dan diikat dengan tali (ひも) agar rapi dan mudah diangkut truk daur ulang.',
      },
    ],
    references: [REFS.yokohamaWaste, REFS.shibuyaWaste],
  },
  {
    id: 'culture-waste-sodai',
    section: 'waste',
    title: 'Sampah Besar (粗大ごみ), Jadwal & Lokasi Pembuangan Resmi',
    subtitle: 'Prosedur reservasi dan stiker berbayar untuk furnitur/koper, serta aturan waktu di titik kumpul.',
    learningObjective: 'Mengetahui cara membuang barang berukuran besar (粗大ごみ) secara legal serta mematuhi jadwal dan titik kumpul sampah.',
    japaneseTerm: '粗大ごみ・集積所',
    reading: 'sodaigomi · shūsekijo',
    regionNotice: 'Definisi ukuran 粗大ごみ dan tarif stikernya berbeda per kota: misalnya Shibuya menetapkan barang dengan sisi terpanjang >30 cm (kecuali pengecualian), sedangkan Yokohama membedakan ≥30 cm untuk logam dan ≥50 cm untuk plastik/kayu.',
    factDistinctionNote: 'Pembuangan ilegal sampah besar (不法投棄 / fuhō tōki) adalah pelanggaran hukum di Jepang yang dapat dikenai denda.',
    summary: 'Jangan pernah menaruh meja, kasur, atau koper rusak begitu saja di pinggir jalan; pelajari prosedur reservasi 粗大ごみ dan etika titik kumpul.',
    explanation: [
      '粗大ごみ (Sodaigomi / Sampah Berukuran Besar) mencakup furnitur, kasur/futon, koper rusak, sepeda, microwave, meja, atau kursi. Batas ukuran tepatnya bergantung pada pemerintah daerah (misalnya sisi terpanjang di atas 30 cm di Shibuya; atau ≥30 cm untuk logam dan ≥50 cm untuk plastik/kayu di Yokohama).',
      'Sampah besar TIDAK BOLEH ditaruh begitu saja di tempat sampah harian. Anda wajib mengikuti 4 langkah: (1) Mendaftar reservasi terlebih dahulu ke Pusat Penerimaan Sodaigomi kota/distrik (via telepon atau situs web resmi) untuk mendapatkan jadwal dan rincian biaya; (2) Membeli stiker khusus pengolahan sampah besar (粗大ごみ処理券) di konbini atau supermarket dalam kota yang sama; (3) Menulis nomor registrasi/nama pada stiker lalu menempelkannya di tempat terlihat pada barang; (4) Menempatkan barang di lokasi yang disepakati pada pagi hari tanggal pengambilan (biasanya sebelum pukul 08.00).',
      'Catatan khusus barang elektronik besar rumah tangga: 4 jenis peralatan listrik — AC, TV, Kulkas/Freezer, dan Mesin Cuci — diatur oleh Home Appliance Recycling Law nasional dan tidak diambil sebagai sodaigomi biasa; harus dikembalikan lewat toko elektronik atau layanan daur ulang resmi.',
      'Untuk sampah harian, buanglah hanya di titik kumpul yang ditetapkan apartemen/lingkungan Anda (ごみ集積所) pada pagi hari jadwal pengambilan (umumnya sebelum pukul 08.00 pagi). Jangan menaruhnya malam sebelumnya kecuali apartemen Anda memiliki ruang sampah tertutup khusus 24 jam (ゴミ置き場), karena burung gagak (カラス) atau kucing liar dapat merobek kantong.',
    ],
    realLifeContext: 'Menjelang kepulangan ke Indonesia atau pindah apartemen, urus reservasi 粗大ごみ minimal 2–4 minggu sebelumnya—terutama di bulan Maret–April saat musim pindahan di Jepang karena slot pengambilan sangat cepat penuh!',
    caseStudy: {
      situation: 'Anda akan pindah apartemen akhir bulan Maret dan ingin membuang meja belajar serta koper rusak.',
      goodAction: 'Pesan slot 粗大ごみ melalui situs resmi kota 3 minggu sebelumnya, beli stiker 粗大ごみ処理券 di konbini setempat, tempelkan nomor reservasi, dan keluarkan pada pagi tanggal penjemputan.',
      why: 'Maret adalah puncak musim pindahan Jepang sehingga jadwal penjemputan sering penuh berminggu-minggu sebelumnya.',
    },
    dos: [
      'Lakukan reservasi 粗大ごみ jauh hari sebelum pindah rumah (minimal 2–3 minggu sebelumnya).',
      'Beli stiker 粗大ごみ di konbini dalam wilayah kota/distrik yang SAMA dengan tempat tinggal Anda.',
      'Tutup jaring anti-gagak (カラスよけネット) kembali dengan rapi setelah menaruh sampah di titik kumpul terbuka.',
    ],
    donts: [
      'Jangan meninggalkan koper, kasur, atau furnitur rusak di titik sampah biasa tanpa reservasi dan stiker.',
      'Jangan membuang sampah malam sebelumnya di titik terbuka karena rawan dirobek burung gagak.',
    ],
    checklist: [
      'Cek apakah barang termasuk 粗大ごみ atau 4 elektronik khusus (AC/TV/Kulkas/Mesin Cuci)',
      'Reservasi online/telepon → Beli stiker di konbini setempat → Tempel → Keluarkan pagi hari-H',
      'Buang sampah harian hanya pada hari & jam yang tertera di kalender kota',
    ],
    relevantVocab: [
      { japanese: '粗大ごみ', kana: 'そだいごみ', romaji: 'sodaigomi', meaningId: 'sampah berukuran besar' },
      { japanese: '処理券', kana: 'しょりけん', romaji: 'shoriken', meaningId: 'stiker biaya pengolahan sampah besar' },
      { japanese: '集積所', kana: 'しゅうせきじょ', romaji: 'shūsekijo', meaningId: 'titik pengumpulan sampah' },
      { japanese: '不法投棄', kana: 'ふほうとうき', romaji: 'fuhō tōki', meaningId: 'pembuangan sampah ilegal' },
    ],
    interactiveScenario: {
      prompt: 'Koper besar Anda (tinggi 70 cm) patah rodanya dan ingin dibuang. Apa prosedur yang sah di Shibuya atau Yokohama?',
      options: [
        {
          label: 'Mendaftar reservasi 粗大ごみ ke pemerintah kota, membeli stiker resmi di konbini setempat, menempelkannya, lalu mengeluarkan pada pagi hari jadwal',
          isRecommended: true,
          feedback: 'Tepat! Prosedur reservasi + stiker resmi adalah cara sah dan mudah untuk membuang koper atau furnitur besar.',
        },
        {
          label: 'Meletakkan koper di samping tempat sampah biasa pada malam hari agar ikut terangkut pagi harinya',
          isRecommended: false,
          feedback: 'Truk sampah harian tidak akan mengangkutnya, dan tindakan tersebut termasuk pembuangan ilegal.',
        },
      ],
    },
    miniQuiz: [
      {
        question: 'Di mana stiker pengolahan sampah besar (粗大ごみ処理券) umumnya dibeli setelah melakukan reservasi?',
        options: [
          'Di stasiun Shinkansen',
          'Di konbini atau supermarket dalam kota/distrik yang sama',
          'Tidak perlu membeli stiker',
          'Hanya di bandara',
        ],
        correctIndex: 1,
        explanation: 'Stiker resmi dijual di konbini dan toko yang ditunjuk di dalam wilayah pemerintah kota/distrik tempat tinggal Anda.',
      },
      {
        question: 'Empat peralatan rumah tangga mana yang diatur hukum daur ulang khusus nasional (bukan 粗大ごみ biasa)?',
        options: [
          'Payung, bantal, selimut, gelas',
          'AC, TV, Kulkas/Freezer, dan Mesin Cuci',
          'Buku, majalah, koran, kardus',
          'Koper, meja kayu, kursi plastik, rak sepatu',
        ],
        correctIndex: 1,
        explanation: 'AC, TV, kulkas/freezer, dan mesin cuci diatur oleh Home Appliance Recycling Law dan diproses melalui jalur khusus.',
      },
    ],
    references: [REFS.shibuyaWaste, REFS.yokohamaWaste],
  },
  {
    id: 'culture-waste-mistakes',
    section: 'waste',
    title: 'Kesalahan Pemilahan Sampah yang Sering Dilakukan Pendatang Baru',
    subtitle: 'Mengapa kantong sampah bisa ditempeli stiker penolakan (警告シール) dan cara menghindarinya.',
    learningObjective: 'Mengidentifikasi 6 kesalahan pemilahan sampah paling umum oleh pendatang baru beserta solusi praktisnya.',
    japaneseTerm: 'ごみ出しの注意点',
    reading: 'gomidashi no chūiten',
    regionNotice: 'Jenis stiker penolakan dan aturan spesifik baterai/kemasan plastik berbeda antar pemerintah daerah; pastikan selalu merujuk panduan kota Anda.',
    factDistinctionNote: 'Rangkuman kendala lapangan yang paling sering dicatat panduan penduduk asing pemerintah kota (Yokohama/Shibuya/MOFA).',
    summary: 'Menghindari 6 kesalahan klasik: salah hari, kantong hitam tak tembus pandang, lupa lepas label PET, mencampur baterai, dan salah titik kumpul.',
    explanation: [
      'Jika kantong sampah melanggar aturan pemilahan, petugas kebersihan Jepang tidak akan mengangkutnya dan menempelkan stiker pemberitahuan (違反シール / stiker penolakan) yang menjelaskan alasannya. Jika hal ini terjadi pada kantong Anda, ambil kembali kantong tersebut, pilah ulang dengan benar, lalu keluarkan pada jadwal berikutnya.',
      'Enam kesalahan yang paling sering dilakukan pendatang baru: (1) Menggunakan kantong hitam pekat di kota yang mewajibkan kantong transparan/resmi sehingga petugas tidak bisa memverifikasi isi; (2) Membuang sampah melewati jam batas pagi (mis. pukul 08.30 padahal batas pukul 08.00) sehingga kantong tertinggal seharian; (3) Membuang semua plastik ke satu kantong tanpa memisahkan botol PET dan kemasan plastik kotor.',
      'Kesalahan klasik lainnya: (4) Membuang baterai bekas, powerbank (baterai lithium-ion), atau kaleng gas portabel ke sampah biasa—padahal baterai lithium-ion yang tergencet di truk sampah merupakan penyebab utama kebakaran fasilitas sampah Jepang (buanglah ke kotak daur ulang JBRC di toko elektronik/supermarket atau jadwal khusus kota); (5) Membuang sampah di titik kumpul milik gedung tetangga, bukan titik kumpul apartemen sendiri; (6) Mengeluarkan 粗大ごみ tanpa stiker.',
      'Solusi terbaik bagi pemula: pasang aplikasi panduan sampah resmi kota Anda (banyak kota menyediakan versi bahasa Inggris/Indonesia seperti aplikasi "San-a-ru" atau "MI-O" di Yokohama) yang memiliki fitur pengingat jadwal dan kamus pencarian nama benda.',
    ],
    realLifeContext: 'Jika ragu apakah suatu benda seperti teflon bekas, payung patah, atau powerbank masuk kategori mana, cek kamus pemilahan (ごみ分別辞典) di situs resmi kota Anda sebelum membuangnya.',
    caseStudy: {
      situation: 'Powerbank lama Anda menggembung dan rusak; Anda hendak membuangnya agar tidak berbahaya di kamar.',
      goodAction: 'Jangan buang ke sampah bakar maupun non-bakar! Isolasi terminalnya dengan selotip, lalu bawa ke kotak pengumpulan baterai isi ulang di toko elektronik/kantor kota sesuai panduan pemerintah daerah.',
      why: 'Baterai lithium-ion sangat mudah terbakar jika tertekan mesin pemadat truk sampah.',
    },
    dos: [
      'Keluarkan sampah sebelum pukul 08.00 pagi pada hari yang tepat (atau sesuai aturan khusus apartemen).',
      'Gunakan kamus pemilahan resmi kota saat ragu terhadap barang tidak biasa (payung, baterai, kabel).',
      'Segera ambil kembali dan pilah ulang jika kantong Anda diberi stiker penolakan.',
    ],
    donts: [
      'Jangan pernah membuang powerbank atau baterai lithium-ion ke kantong sampah harian.',
      'Jangan menggunakan kantong hitam buram di wilayah yang mewajibkan kantong transparan.',
      'Jangan menaruh sampah di lokasi pembuangan milik gedung/RT lain.',
    ],
    checklist: [
      'Unduh/bookmark kamus pemilahan sampah (分別辞典) kota Anda',
      'Pisahkan baterai kering & baterai lithium-ion di kotak terpisah',
      'Pasang pengingat di ponsel untuk jadwal pagi 可燃ごみ dan 資源ごみ',
    ],
    relevantVocab: [
      { japanese: '分別辞典', kana: 'ぶんべつじてん', romaji: 'bunbetsu jiten', meaningId: 'kamus pemilahan sampah' },
      { japanese: '乾電池', kana: 'かんでんち', romaji: 'kandenchi', meaningId: 'baterai kering' },
      { japanese: 'モバイルバッテリー', kana: 'モバイルバッテリー', romaji: 'mobairu batterī', meaningId: 'powerbank (baterai lithium)' },
      { japanese: '回収日', kana: 'かいしゅうび', romaji: 'kaishūbi', meaningId: 'hari pengambilan sampah' },
    ],
    interactiveScenario: {
      prompt: 'Anda menemukan powerbank (baterai lithium-ion) lama yang sudah rusak di laci kamar. Ke mana seharusnya benda ini dibuang?',
      options: [
        {
          label: 'Mengikuti jalur pengumpulan baterai isi ulang resmi kota / kotak daur ulang toko elektronik (bukan ke kantong sampah bakar/non-bakar biasa)',
          isRecommended: true,
          feedback: 'Tepat! Ini mencegah risiko kebakaran berbahaya di truk dan fasilitas pengolahan sampah.',
        },
        {
          label: 'Memasukkannya ke kantong 可燃ごみ (sampah bakar) agar cepat hilang',
          isRecommended: false,
          feedback: 'Sangat berbahaya—baterai lithium-ion yang tertekan di truk sampah sering menyebabkan kebakaran.',
        },
      ],
    },
    miniQuiz: [
      {
        question: 'Apa yang sebaiknya dilakukan jika kantong sampah Anda ditinggalkan petugas dengan stiker penolakan (警告シール)?',
        options: [
          'Membiarkannya di pinggir jalan sampai minggu depan',
          'Mengambilnya kembali, membaca alasan pada stiker, memilah ulang dengan benar, lalu membuangnya pada jadwal berikutnya',
          'Memindahkannya ke depan gedung sebelah',
          'Merobek stikernya saja',
        ],
        correctIndex: 1,
        explanation: 'Mengambil kembali dan memilah ulang adalah bentuk tanggung jawab penghuni agar lingkungan tetap bersih.',
      },
      {
        question: 'Mengapa banyak kota di Jepang (seperti Yokohama dan Shibuya) mewajibkan kantong transparan atau semi-transparan?',
        options: [
          'Agar lebih murah diproduksi',
          'Agar petugas dapat memeriksa pemilahan dan menghindari benda berbahaya seperti kaca pecah atau kaleng gas',
          'Karena kantong hitam tidak dijual di Jepang',
          'Untuk memamerkan isi belanjaan',
        ],
        correctIndex: 1,
        explanation: 'Transparansi memungkinkan verifikasi pemilahan sekaligus menjaga keselamatan petugas kebersihan.',
      },
    ],
    references: [REFS.yokohamaWaste, REFS.shibuyaWaste, REFS.mofaLiving],
  },

  // =========================================================================
  // D. TRANSPORTATION (3 Articles)
  // =========================================================================
  {
    id: 'culture-public-transit',
    section: 'transportation',
    title: 'Sistem Kereta Jepang (JR, Swasta, Subway) & Etika Transportasi Umum',
    subtitle: 'Memahami operator kereta di Jepang serta norma ketenangan, ransel, kursi prioritas, dan gerbong khusus wanita.',
    learningObjective: 'Mengenali struktur jaringan rel Jepang (JR vs swasta vs subway) dan menerapkan seluruh etiket utama di dalam kereta dan bus.',
    japaneseTerm: '電車・公共交通マナー',
    reading: 'densha · kōkyō kōtsū manā',
    factDistinctionNote: 'Etika ketenangan kereta (mode senyap, tidak menelepon, antre dua baris) dipraktikkan sangat luas secara nasional; jadwal gerbong khusus wanita berbeda antar operator.',
    summary: 'Panduan lengkap menggunakan kereta listrik dan bus di Jepang dengan tertib, nyaman, dan menghormati sesama penumpang.',
    explanation: [
      'Jaringan rel di kota-kota besar Jepang tidak hanya dikelola satu perusahaan. Ada JR Group (Japan Railways, misalnya JR East dengan jalur Yamanote di Tokyo atau JR West di Kansai), kereta bawah tanah kota/metro (seperti Tokyo Metro, Toei Subway, Osaka Metro), serta jalur kereta swasta (私鉄 / shitetsu seperti Tokyu, Odakyu, Keio, Hankyu, Kintetsu). Karena operatornya berbeda, terkadang Anda perlu melewati gerbang tiket (改札) saat berpindah antar-operator.',
      'Di peron, antrelah rapi di samping tanda pintu pada lantai dan selalu beri jalan kepada penumpang yang TURUN terlebih dahulu sebelum Anda naik. Saat kereta penuh, lepas tas ransel dari punggung lalu peluk di depan dada atau letakkan di rak atas agar tidak mengenai penumpang lain.',
      'Atur ponsel ke mode senyap (マナーモード / manā mōdo) dan hindari berbicara melalui panggilan telepon di dalam gerbong kereta atau bus. Di sekitar kursi prioritas (優先席 / yūsenseki — untuk lansia, ibu hamil, penyandang disabilitas, dan penumpang dengan tanda Help Mark merah), utamakan memberi tempat duduk dan hindari aktivitas mengganggu.',
      'Pada jam sibuk pagi (dan sebagian malam hari), banyak jalur komuter menyediakan Gerbong Khusus Wanita (女性専用車両 / josei senyō sharyō) bertanda merah muda di lantai peron dan kaca kereta. Perhatikan jam berlakunya agar tidak keliru masuk.',
    ],
    realLifeContext: 'Saat jam berangkat kerja (07.30–09.00) di Tokyo atau Osaka, siapkan kartu IC sebelum tiba di gerbang, peluk tas ransel di depan dada, dan hindari berdiri menghalangi pintu jika stasiun tujuan Anda masih jauh.',
    caseStudy: {
      situation: 'Anda berada di kereta Yamanote yang padat pada jam pulang kantor sambil membawa ransel besar, lalu ponsel Anda berdering menerima panggilan suara.',
      goodAction: 'Lepas ransel dan pegang di depan tubuh (atau taruh di rak atas), tolak panggilan suara atau kirim pesan teks singkat bahwa Anda sedang di kereta, dan telepon balik setelah turun di peron.',
      why: 'Menjaga ruang gerak bersama dan ketenangan suara di gerbong adalah etika paling dihargai oleh komuter Jepang.',
    },
    dos: [
      'Aktifkan mode senyap (マナーモード) sebelum naik kereta atau bus.',
      'Berikan jalan penumpang turun sebelum melangkah masuk gerbong.',
      'Pegang ransel di depan dada atau letakkan di rak bagasi atas saat kereta ramai.',
      'Berikan kursi prioritas (優先席) kepada penumpang yang membutuhkan.',
    ],
    donts: [
      'Jangan menelepon dengan suara keras di dalam gerbong kereta komuter.',
      'Jangan makan makanan beraroma menyengat di kereta komuter (berbeda dengan Shinkansen/kereta jarak jauh bermeja yang memperbolehkan makan ekiben).',
      'Jangan melangkah melewati garis kuning pengaman peron sebelum kereta berhenti total.',
    ],
    checklist: [
      'Aktifkan マナーモード (silent mode) saat naik kereta',
      'Cek tanda 女性専用車両 (gerbong khusus wanita) di jam sibuk',
      'Pegang ransel di depan dada ketika gerbong padat',
    ],
    relevantVocab: [
      { japanese: '優先席', kana: 'ゆうせんせき', romaji: 'yūsenseki', meaningId: 'kursi prioritas' },
      { japanese: 'マナーモード', kana: 'マナーモード', romaji: 'manā mōdo', meaningId: 'mode senyap ponsel' },
      { japanese: '女性専用車両', kana: 'じょせいせんようしゃりょう', romaji: 'josei senyō sharyō', meaningId: 'gerbong khusus wanita' },
      { japanese: '私鉄', kana: 'してつ', romaji: 'shitetsu', meaningId: 'jalur kereta swasta' },
    ],
    interactiveScenario: {
      prompt: 'Anda naik kereta komuter lokal di Tokyo pada jam sibuk sambil menggendong ransel cukup penuh. Apa kebiasaan yang paling sopan?',
      options: [
        {
          label: 'Menurunkan ransel ke depan dada atau meletakkannya di rak atas agar tidak mengenai penumpang di belakang',
          isRecommended: true,
          feedback: 'Tepat! Ini salah satu kampanye etika utama seluruh operator kereta di Jepang.',
        },
        {
          label: 'Tetap menggendong ransel di punggung sambil berdiri tepat di tengah pintu keluar',
          isRecommended: false,
          feedback: 'Ransel di punggung mudah menyenggol orang lain dan menghalangi arus naik-turun di pintu.',
        },
      ],
    },
    miniQuiz: [
      {
        question: 'Apa arti istilah マナーモード (manā mōdo) yang sering diumumkan di kereta Jepang?',
        options: [
          'Mode hemat baterai',
          'Mode senyap/getar ponsel dan tidak menerima panggilan suara di dalam gerbong',
          'Mode pesawat terbang',
          'Mode terang layar',
        ],
        correctIndex: 1,
        explanation: 'マナーモード meminta penumpang menyenyapkan dering ponsel dan menahan diri dari panggilan suara di gerbong.',
      },
      {
        question: 'Apakah penumpang boleh makan bento (ekiben) di dalam kereta?',
        options: [
          'Boleh di seluruh kereta komuter yang penuh sesak',
          'Umumnya tidak dilakukan di kereta komuter lokal, namun wajar di kereta jarak jauh seperti Shinkansen atau Limited Express bermeja',
          'Dilarang keras di Shinkansen',
          'Hanya boleh makan mi instan',
        ],
        correctIndex: 1,
        explanation: 'Di kereta jarak jauh seperti Shinkansen makan ekiben adalah tradisi populer, sedangkan di kereta komuter perkotaan sebaiknya dihindari.',
      },
    ],
    references: [REFS.jntoTrainBus, REFS.jntoCustoms],
  },
  {
    id: 'culture-tickets-ic-cards',
    section: 'transportation',
    title: 'Kartu IC (Suica/PASMO/ICOCA), Membeli Tiket & Membaca Papan Stasiun',
    subtitle: 'Cara isi ulang kartu IC, membeli tiket kertas di mesin, dan membaca jenis layanan kereta (Local vs Rapid).',
    learningObjective: 'Menggunakan kartu IC dan mesin tiket stasiun secara mandiri serta membedakan jenis kereta Local, Rapid, dan Express.',
    japaneseTerm: 'ICカード・切符の買い方',
    reading: 'aishī kādo · kippu no kaikata',
    regionNotice: 'Nama kartu IC mengikuti wilayah penerbitnya (Suica/PASMO di Kanto, ICOCA di Kansai, TOICA di Chubu, Kitaca di Hokkaido, SUGOCA di Kyushu), namun sebagian besar kartu IC utama saling kompatibel secara nasional untuk kereta, bus, dan konbini.',
    factDistinctionNote: 'Informasi didasarkan pada panduan resmi transportasi JNTO; ketersediaan kartu fisik tertentu dapat berubah dan tersedia versi digital (Mobile Suica/PASMO/ICOCA di iOS/Android yang kompatibel).',
    summary: 'Langkah praktis memakai kartu IC, mengisi saldo (チャージ), membeli tiket kertas, dan membaca papan peron agar tidak salah naik kereta ekspres.',
    explanation: [
      'Kartu IC isi ulang (seperti Suica, PASMO, dan ICOCA) adalah cara termudah naik transportasi umum di Jepang. Anda cukup menempelkan kartu di sensor biru bertuliskan IC pada gerbang masuk dan gerbang keluar—tarif otomatis terpotong secara presisi. Saldo kartu IC juga dapat dipakai belanja di konbini, mesin minuman otomatis, dan loker koin.',
      'Jika menggunakan tiket kertas (切符 / kippu) dari mesin tiket (券売機): pilih tombol bahasa "English" di pojok layar, lihat peta tarif di atas mesin untuk mencari nominal yen ke stasiun tujuan, masukkan uang, ambil tiket, dan masukkan ke slot gerbang tiket. Jika saldo kurang saat tiba di tujuan, gunakan mesin kuning penyesuaian tarif (精算機 / seisanki / Fare Adjustment Machine) sebelum keluar gerbang.',
      'Kunci penting membaca papan informasi stasiun Jepang: satu rel yang sama sering dilalui beberapa jenis layanan kereta dengan kecepatan berhenti berbeda! Kenali tiga jenis utama: (1) 各駅停車 / 普通 (Local — berhenti di SEMUA stasiun, paling aman bagi pemula); (2) 快速 (Rapid — melewati beberapa stasiun kecil); (3) 急行 / 特急 (Express / Limited Express — hanya berhenti di stasiun besar; sebagian 特急 membutuhkan tiket tambahan 特急券).',
      'Perhatikan juga kode stasiun (Station Numbering, misalnya JY01 untuk Tokyo atau G09 untuk Ginza) dan warna jalur di papan petunjuk—sangat membantu bahkan ketika Anda belum hafal seluruh kanji nama stasiun.',
    ],
    realLifeContext: 'Jika Anda ingin turun di stasiun kecil di jalur Chuo atau Tokyu, selalu cek papan LED peron apakah kereta yang datang adalah 各駅停車 (Local) atau 快速 (Rapid) agar tidak terlewat jauh!',
    caseStudy: {
      situation: 'Anda membeli tiket kertas ¥200 tetapi baru sadar tarif ke stasiun tujuan ternyata ¥240 sehingga gerbang keluar tertutup.',
      goodAction: 'Jangan panik! Dekati mesin kuning bertuliskan 「のりこし精算機」(Fare Adjustment) di dekat gerbang dalam, masukkan tiket Anda, bayar selisih ¥40, lalu gunakan tiket keluar yang dicetak mesin.',
      why: 'Mesin penyesuaian tarif memang dirancang untuk situasi salah hitung tarif maupun saldo IC kurang.',
    },
    dos: [
      'Gunakan kartu IC (fisik atau mobile) untuk menghindari antre membeli tiket kertas tiap perjalanan.',
      'Pastikan saldo mencukupi (チャージ / charge) sebelum masuk gerbang pada jam sibuk.',
      'Cek apakah kereta adalah Local (各駅停車) atau Rapid/Express (快速/急行) di papan peron.',
    ],
    donts: [
      'Jangan lupa mengambil kembali tiket kertas setelah memasukkannya di gerbang masuk (tiket keluar di sisi ujung gerbang!).',
      'Jangan menempelkan dua kartu IC sekaligus di dalam dompet saat melewati gerbang karena sensor dapat gagal baca.',
    ],
    checklist: [
      'Kenali tombol bahasa English dan tombol Charge (チャージ) pada mesin tiket',
      'Pahami beda 各駅停車 (Local) vs 快速 (Rapid) vs 特急 (Limited Express)',
      'Ketahui lokasi mesin 精算機 (Fare Adjustment) jika saldo kurang di tujuan',
    ],
    relevantVocab: [
      { japanese: 'チャージ', kana: 'チャージ', romaji: 'chāji', meaningId: 'isi ulang saldo kartu IC' },
      { japanese: '精算機', kana: 'せいさんき', romaji: 'seisanki', meaningId: 'mesin penyesuaian tarif / kurang bayar' },
      { japanese: '各駅停車', kana: 'かくえきていしゃ', romaji: 'kakueki teisha', meaningId: 'kereta lokal (berhenti di semua stasiun)' },
      { japanese: '快速・急行', kana: 'かいそく・きゅうこう', romaji: 'kaisoku · kyūkō', meaningId: 'kereta cepat / ekspres' },
    ],
    interactiveScenario: {
      prompt: 'Stasiun tujuan Anda adalah stasiun kecil lokal, tetapi kereta yang baru tiba di peron bertanda 「特急」(Limited Express). Apa yang harus dilakukan?',
      options: [
        {
          label: 'Menunggu kereta berikutnya yang berhenti di stasiun tujuan (mis. 各駅停車 / Local) atau mengecek daftar perhentian di layar peron',
          isRecommended: true,
          feedback: 'Tepat! Kereta 特急 hanya berhenti di stasiun besar dan sering kali memerlukan tiket suplemen khusus.',
        },
        {
          label: 'Langsung naik saja karena semua kereta di peron itu pasti berhenti di setiap stasiun',
          isRecommended: false,
          feedback: 'Tidak selalu; satu peron bisa melayani kereta lokal sekaligus ekspres yang melompati stasiun kecil.',
        },
      ],
    },
    miniQuiz: [
      {
        question: 'Apa fungsi mesin bertuliskan 精算機 (Seisanki / Fare Adjustment) sebelum gerbang keluar stasiun?',
        options: [
          'Membeli makanan ringan',
          'Membayar selisih kekurangan tarif tiket atau mengisi saldo kartu IC yang kurang sebelum keluar gerbang',
          'Menukar mata uang asing',
          'Mencetak paspor',
        ],
        correctIndex: 1,
        explanation: 'Mesin 精算機 memungkinkan penumpang melunasi selisih tarif atau mengisi saldo IC sebelum keluar dari gerbang tiket.',
      },
      {
        question: 'Jenis kereta mana yang berhenti di setiap stasiun sepanjang jalur?',
        options: ['特急 (Limited Express)', '新幹線 (Shinkansen)', '各駅停車 / 普通 (Local)', '快速 (Rapid)'],
        correctIndex: 2,
        explanation: '各駅停車 (kakueki teisha) atau 普通 (futsū) berhenti di semua stasiun.',
      },
    ],
    references: [REFS.jntoTrainBus],
  },
  {
    id: 'culture-shinkansen-transfer',
    section: 'transportation',
    title: 'Shinkansen & Strategi Pindah Jalur (Norikae) di Stasiun Besar',
    subtitle: 'Memahami tiket dasar vs tiket ekspres Shinkansen, aturan bagasi besar, dan navigasi stasiun raksasa.',
    learningObjective: 'Membedakan komponen tiket Shinkansen, memesan kursi/bagasi besar, serta melakukan transit (のりかえ) dengan tenang.',
    japaneseTerm: '新幹線・乗り換え',
    reading: 'shinkansen · norikae',
    regionNotice: 'Aturan reservasi bagasi berukuran ekstra besar (total panjang+lebar+tinggi 161–250 cm) berlaku khusus pada jalur Tokaido, Sanyo, Kyushu, dan Nishi-Kyushu Shinkansen.',
    factDistinctionNote: 'Fakta operasional bersumber dari panduan resmi transportasi & JR Pass JNTO.',
    summary: 'Cara naik Shinkansen tanpa bingung (gerbong kursi bebas vs terpesan, bagasi besar) serta tips membaca papan transit di stasiun tersibuk seperti Shinjuku dan Tokyo.',
    explanation: [
      'Shinkansen adalah jaringan kereta berkecepatan tinggi Jepang yang menghubungkan kota besar seperti Tokyo, Nagoya, Kyoto, Osaka, Hiroshima, Sendai, hingga Hakodate dengan ketepatan waktu luar biasa. Untuk naik Shinkansen, penumpang memerlukan dua komponen tarif: Tiket Dasar (乗車券 / jōshaken) dan Tiket Ekspres Shinkansen (特急券 / tokkyūken) — keduanya bisa dicetak dalam satu tiket gabungan atau dua lembar yang dimasukkan BERSAMAAN ke gerbang Shinkansen.',
      'Di dalam rangkaian Shinkansen terdapat gerbong Kursi Tidak Terpesan (自由席 / jiyūseki — siapa cepat dia dapat, sedikit lebih hemat) dan Kursi Terpesan (指定席 / shiteiseki — nomor kursi pasti; wajib pada periode puncak seperti Golden Week, Obon, Tahun Baru, dan pada layanan tertentu seperti Nozomi di musim puncak atau Hayabusa/Komachi).',
      'Penting untuk pelancong dengan koper besar di jalur Tokaido–Sanyo–Kyushu Shinkansen: koper dengan total dimensi (panjang+lebar+tinggi) antara 161 cm hingga 250 cm WAJIB memesan kursi khusus area bagasi besar (特大荷物スペースつき座席) sebelumnya (tanpa biaya tambahan jika dipesan lebih awal, namun dikenai biaya ¥1.000 jika dibawa tanpa reservasi).',
      'Saat melakukan pindah jalur (乗り換え / norikae) di stasiun besar seperti Shinjuku, Shibuya, atau Umeda: ikuti kode warna jalur dan papan panah bertuliskan nama jalur (mis. 山手線 / Yamanote Line) alih-alih keluar stasiun dulu. Jika Anda berpindah antar-operator (mis. JR ke Tokyo Metro), cari gerbang khusus bertanda 乗り換え改札 (Transfer Gate) atau keluar lewat gerbang biasa lalu masuk ke gerbang operator tujuan.',
    ],
    realLifeContext: 'Saat merencanakan transit di stasiun raksasa seperti Shinjuku atau Tokyo untuk pertama kali, sisakan waktu minimal 10–15 menit antar-kereta dan perhatikan nomor peron (番線 / bansen) sebelum berlari.',
    caseStudy: {
      situation: 'Anda naik Tokaido Shinkansen dari Tokyo ke Kyoto membawa koper besar berukuran total 180 cm.',
      goodAction: 'Saat membeli tiket di loket Midori-no-Madoguchi atau mesin/aplikasi SmartEX, pilih kursi berfasilitas ruang bagasi besar (特大荷物スペースつき座席) agar koper aman diletakkan di belakang baris kursi terakhir tanpa denda.',
      why: 'Rak atas Shinkansen hanya muat untuk koper ukuran kabin/menengah (≤160 cm); aturan reservasi bagasi besar diberlakukan untuk keselamatan lorong gerbong.',
    },
    dos: [
      'Masukkan dua lembar tiket Shinkansen (乗車券 + 特急券) secara bersamaan ke slot gerbang Shinkansen jika dicetak terpisah.',
      'Pesan kursi khusus bagasi besar jika total dimensi koper melebihi 160 cm di jalur Tokaido/Sanyo/Kyushu.',
      'Ikuti warna jalur, nomor peron (番線), dan papan 乗り換え saat transit di stasiun besar.',
    ],
    donts: [
      'Jangan duduk di gerbong 指定席 (kursi terpesan) jika Anda hanya membeli tiket 自由席 (kursi bebas).',
      'Jangan meninggalkan sampah kotak bento di kursi Shinkansen—buang ke tempat sampah terpilah di ujung sambungan gerbong atau peron.',
    ],
    checklist: [
      'Cek apakah kursi Anda 自由席 (bebas) atau 指定席 (terpesan) dan nomor gerbongnya (号車)',
      'Ukur koper bila >160 cm sebelum naik Tokaido/Sanyo/Kyushu Shinkansen',
      'Periksa nomor peron (〜番線) dan pintu keluar tujuan di aplikasi navigasi',
    ],
    relevantVocab: [
      { japanese: '自由席・指定席', kana: 'じゆうせき・していせき', romaji: 'jiyūseki · shiteiseki', meaningId: 'kursi tidak terpesan / kursi terpesan' },
      { japanese: '号車', kana: 'ごうしゃ', romaji: 'gōsha', meaningId: 'nomor gerbong kereta' },
      { japanese: '番線', kana: 'ばんせん', romaji: 'bansen', meaningId: 'nomor peron / jalur' },
      { japanese: '乗り換え', kana: 'のりかえ', romaji: 'norikae', meaningId: 'pindah jalur / transit' },
    ],
    interactiveScenario: {
      prompt: 'Anda membeli tiket Shinkansen 自由席 (kursi tidak terpesan) dari Tokyo ke Shin-Osaka. Di gerbong mana Anda harus antre di peron?',
      options: [
        {
          label: 'Antre di nomor gerbong yang ditandai 「自由席」(Non-Reserved) pada papan LED peron',
          isRecommended: true,
          feedback: 'Tepat! Tanda lantai dan layar LED peron selalu menunjukkan secara jelas nomor gerbong mana yang berstatus 自由席.',
        },
        {
          label: 'Masuk ke gerbong mana saja termasuk Green Car atau 指定席',
          isRecommended: false,
          feedback: 'Gerbong Green Car dan 指定席 memerlukan tiket khusus dan nomor kursi masing-masing.',
        },
      ],
    },
    miniQuiz: [
      {
        question: 'Apa perbedaan utama gerbong 自由席 (jiyūseki) dan 指定席 (shiteiseki) di Shinkansen?',
        options: [
          '自由席 adalah kursi tanpa nomor (siapa cepat dia dapat), sedangkan 指定席 adalah kursi bernomor yang sudah dipesan',
          '自由席 khusus untuk bagasi',
          '指定席 hanya untuk warga Jepang',
          'Keduanya berarti kereta berhenti di semua stasiun',
        ],
        correctIndex: 0,
        explanation: '自由席 = non-reserved seating, sedangkan 指定席 = reserved seating dengan nomor gerbong dan kursi tetap.',
      },
      {
        question: 'Pada papan stasiun Jepang, tanda 「3番線」 (san-bansen) menunjukkan:',
        options: ['Harga tiket ¥300', 'Peron / jalur nomor 3', 'Waktu tempuh 3 menit', 'Pintu keluar nomor 3'],
        correctIndex: 1,
        explanation: '番線 (bansen) adalah nomor peron/rel tempat kereta berhenti.',
      },
    ],
    references: [REFS.jntoJrPass, REFS.jntoTrainBus],
  },
];
