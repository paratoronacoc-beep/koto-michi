import type { CultureTopic } from '../../types';
import { REFS } from './refs';

// 9 Articles: 3 Disaster Preparedness + 6 Workplace Culture (preserving V1 IDs)
export const DISASTER_AND_WORKPLACE_TOPICS: CultureTopic[] = [
  // =========================================================================
  // E. DISASTER PREPAREDNESS (3 Articles)
  // =========================================================================
  {
    id: 'culture-disaster-onsen',
    section: 'disaster',
    title: 'Gempa Bumi, Peringatan Dini (EEW) & Prosedur Keselamatan Dasar',
    subtitle: 'Memahami skala intensitas Shindo, bunyi alarm 緊急地震速報, dan tindakan 3 detik pertama saat guncangan.',
    learningObjective: 'Mengetahui cara merespons Peringatan Dini Gempa Bumi (JMA) secara tenang dan aman sesuai panduan resmi Tokyo Bousai.',
    japaneseTerm: '地震・緊急地震速報',
    reading: 'jishin · kinkyū jishin sokuhō',
    factDistinctionNote: 'Seluruh prosedur keselamatan merujuk langsung pada Japan Meteorological Agency (JMA) dan panduan resmi Disaster Preparedness Tokyo (Tokyo Bousai).',
    summary: 'Apa arti alarm gempa di ponsel, perbedaan skala Shindo vs Magnitudo, dan langkah keselamatan saat di dalam gedung, jalan, atau kereta.',
    explanation: [
      'Jepang terletak di pertemuan beberapa lempeng tektonik sehingga gempa ringan cukup sering terjadi. Badan Meteorologi Jepang (JMA) mengoperasikan sistem Peringatan Dini Gempa Bumi (緊急地震速報 / Earthquake Early Warning) yang mengirim alarm keras ke ponsel dan TV beberapa detik sebelum gelombang getaran kuat tiba.',
      'Di Jepang, berita gempa selalu menekankan skala 震度 (Shindo — intensitas guncangan lokal dari 0 sampai 7, dengan 5-lemah/5-kuat dan 6-lemah/6-kuat), bukan hanya Magnitudo (energi di pusat gempa). Shindo 1–3 umumnya terasa ringan; Shindo 5 ke atas dapat menjatuhkan barang dari rak dan menghentikan kereta serta lift.',
      'Langkah keselamatan resmi saat gempa terjadi (Tokyo Bousai & JMA): (1) Lindungi kepala dan leher segera—berlindung di bawah meja kokoh dan pegang kakinya, jauhkan diri dari lemari tinggi, jendela kaca, dan lampu gantung; (2) JANGAN panik berlari keluar saat guncangan kuat masih berlangsung karena risiko tertimpa kaca atau genteng; (3) Setelah guncangan mereda, matikan api kompor/sumber panas jika aman dijangkau, buka pintu keluar agar tidak macet bila rangka berubah, dan pakai alas kaki tertutup karena lantai mungkin penuh pecahan kaca.',
      'Jika berada di dalam lift, tekan semua tombol lantai dan keluar di lantai pertama yang berhenti. Jika berada di kereta, pegang pegangan erat-erat dan ikuti instruksi petugas kereta; jangan membuka pintu darurat sendiri kecuali diperintahkan petugas.',
    ],
    realLifeContext: 'Pasang aplikasi resmi "Safety Tips" (dikembangkan atas supervisi Japan Tourism Agency) sejak hari pertama tiba di Jepang agar menerima notifikasi EEW, tsunami, dan instruksi evakuasi dalam bahasa Inggris/Indonesia.',
    caseStudy: {
      situation: 'Ponsel Anda berbunyi alarm 緊急地震速報 saat berada di kamar apartemen lantai 4 dan ruangan mulai berguncang kuat.',
      goodAction: 'Segera merunduk di bawah meja yang kokoh sambil melindungi kepala dengan bantal/tangan, jauh dari jendela kaca dan rak buku. Setelah guncangan berhenti, buka pintu masuk agar jalur keluar terbuka, pakai sepatu, lalu cek informasi resmi JMA/Safety Tips.',
      why: 'Sebagian besar cedera gempa di dalam ruangan berasal dari benda jatuh dan kaca pecah, bukan dari bangunan modern Jepang yang berstandar tahan gempa.',
    },
    dos: [
      'Lindungi kepala terlebih dahulu di bawah meja kokoh atau menjauh dari rak/kaca (Drop, Cover, Hold On).',
      'Buka pintu ruangan setelah guncangan reda untuk mengamankan jalur keluar.',
      'Pasang aplikasi resmi Safety Tips dan kenali skala Shindo (震度).',
    ],
    donts: [
      'Jangan langsung berlari keluar gedung saat guncangan kuat berlangsung.',
      'Jangan menggunakan lift selama atau sesaat setelah gempa kuat.',
      'Jangan berjalan tanpa alas kaki di ruangan yang mungkin memiliki pecahan kaca.',
    ],
    checklist: [
      'Instal aplikasi resmi Safety Tips (JNTO/JTA)',
      'Amankan lemari/rak tinggi di apartemen dan hindari menaruh benda berat di atas tempat tidur',
      'Siapkan sepatu atau sandal tebal di dekat tempat tidur',
    ],
    relevantVocab: [
      { japanese: '地震', kana: 'じしん', romaji: 'jishin', meaningId: 'gempa bumi' },
      { japanese: '緊急地震速報', kana: 'きんきゅうじしんそくほう', romaji: 'kinkyū jishin sokuhō', meaningId: 'peringatan dini gempa bumi (EEW)' },
      { japanese: '震度', kana: 'しんど', romaji: 'shindo', meaningId: 'skala intensitas guncangan lokal (0–7)' },
      { japanese: '余震', kana: 'よしん', romaji: 'yoshin', meaningId: 'gempa susulan' },
    ],
    interactiveScenario: {
      prompt: 'Anda sedang memasak di apartemen ketika gempa kuat mengguncang tiba-tiba. Menurut panduan keselamatan resmi Tokyo Bousai, prioritas pertama saat guncangan berlangsung adalah:',
      options: [
        {
          label: 'Menjauh dari kompor/panci panas dan melindungi kepala di tempat aman; matikan kompor segera setelah guncangan mereda (kompor gas modern Jepang juga umumnya memutus gas otomatis)',
          isRecommended: true,
          feedback: 'Benar! Berusaha mematikan panci mendidih saat guncangan kuat justru sering menyebabkan luka bakar berat.',
        },
        {
          label: 'Langsung berlari menuruni lift ke lantai dasar sambil membawa panci',
          isRecommended: false,
          feedback: 'Lift berisiko macet dan berlari saat guncangan kuat meningkatkan risiko jatuh atau tertimpa benda.',
        },
      ],
    },
    miniQuiz: [
      {
        question: 'Apa yang diukur oleh skala 震度 (Shindo) dalam laporan gempa resmi JMA?',
        options: [
          'Kedalaman laut',
          'Tingkat intensitas guncangan yang dirasakan di lokasi tertentu (skala 0–7)',
          'Kecepatan angin topan',
          'Jarak ke Tokyo',
        ],
        correctIndex: 1,
        explanation: 'Shindo menunjukkan seberapa kuat guncangan di tiap wilayah, berbeda dari Magnitudo yang mengukur energi di episentrum.',
      },
      {
        question: 'Mengapa disarankan membuka pintu ruangan setelah guncangan kuat mereda?',
        options: [
          'Agar angin masuk',
          'Agar pintu tidak macet terjepit bila gempa susulan mengubah rangka bangunan, sehingga jalur evakuasi tetap terbuka',
          'Untuk mendengar berita tetangga',
          'Agar AC bekerja lebih cepat',
        ],
        correctIndex: 1,
        explanation: 'Membuka pintu mengamankan akses keluar apabila bingkai pintu berubah bentuk akibat gempa.',
      },
    ],
    references: [REFS.jmaEarthquake, REFS.tokyoBousai, REFS.safetyTips],
  },
  {
    id: 'culture-tsunami-evacuation',
    section: 'disaster',
    title: 'Peringatan Tsunami, Rute Evakuasi (避難場所) & Peta Bahaya (Hazard Map)',
    subtitle: 'Tiga tingkat peringatan tsunami JMA, aturan evakuasi ke tempat tinggi, dan cara membaca rambu evakuasi.',
    learningObjective: 'Membedakan Tsunami Advisory, Warning, dan Major Warning dari JMA serta mengetahui lokasi evakuasi terdekat.',
    japaneseTerm: '津波警報・避難場所',
    reading: 'tsunami keihō · hinan basho',
    regionNotice: 'Peta bahaya banjir, longsor, dan tsunami (ハザードマップ / Hazard Map) serta lokasi titik evakuasi (避難場所) berbeda untuk setiap kota dan distrik—wajib diperiksa pada situs pemerintah kota tempat tinggal Anda.',
    factDistinctionNote: 'Tingkat peringatan dan instruksi keselamatan tsunami mengacu langsung pada publikasi resmi Japan Meteorological Agency (JMA).',
    summary: 'Ketika berada di wilayah pesisir saat gempa kuat atau muncul peringatan tsunami, evakuasi cepat ke tempat tinggi adalah prioritas mutlak.',
    explanation: [
      'Setelah gempa besar di laut atau pesisir, JMA mengeluarkan peringatan tsunami dalam sekitar 2–3 menit dalam tiga tingkatan: (1) 津波注意報 (Tsunami Advisory, perkiraan hingga 1 m — segera jauhi pantai dan muara sungai); (2) 津波警報 (Tsunami Warning, perkiraan hingga 3 m — segera evakuasi ke daratan tinggi atau gedung evakuasi); (3) 大津波警報 (Major Tsunami Warning, perkiraan >3 m hingga >10 m — ancaman jiwa sangat tinggi, evakuasi secepat mungkin ke tempat tertinggi).',
      'Aturan emas keselamatan tsunami dari JMA: JANGAN menunggu melihat gelombang atau pergi ke pantai untuk menonton! Gelombang tsunami dapat datang lebih cepat dari perkiraan, datang berulang kali (gelombang kedua atau ketiga sering kali lebih tinggi dari yang pertama), dan sangat berbahaya meski tingginya hanya puluhan sentimeter karena arusnya amat kuat.',
      'Jangan pernah kembali ke area pesisir sebelum JMA secara resmi mencabut seluruh peringatan/imbauan tsunami (津波警報・注意報の解除).',
      'Kenali dua istilah evakuasi penting di Jepang: 避難場所 (Hinan Basho — area terbuka aman sementara seperti taman luas/lapangan sekolah dari api/runtuhan/tsunami) dan 避難所 (Hinanjo — tempat penampungan sementara seperti aula sekolah untuk bermalam jika rumah tidak aman ditinggali). Rambu hijau bergambar orang berlari menunjukkan arah evakuasi resmi.',
    ],
    realLifeContext: 'Jika Anda berwisata ke kota pantai seperti Kamakura, Enoshima, Okinawa, atau Sendai, perhatikan rambu biru/hijau ketinggian di atas permukaan laut (海抜 / kaibatsu) dan arah bukit/gedung evakuasi tsunami (津波避難ビル).',
    caseStudy: {
      situation: 'Anda sedang berwisata di pesisir Kamakura dan merasakan gempa kuat berkepanjangan, sementara sirene kota berbunyi mengumumkan 津波警報 (Tsunami Warning).',
      goodAction: 'Segera tinggalkan pantai dengan berjalan kaki menuju bukit/dataran tinggi atau Gedung Evakuasi Tsunami (津波避難ビル) mengikuti rambu hijau, dan tunggu hingga peringatan resmi dicabut oleh JMA.',
      why: 'Tsunami dapat tiba dalam hitungan menit setelah gempa dekat pesisir; evakuasi berjalan kaki menghindari kemacetan kendaraan.',
    },
    dos: [
      'Evakuasi segera ke daratan tinggi atau gedung evakuasi tsunami begitu merasakan gempa kuat di pesisir atau mendengar peringatan tsunami.',
      'Cek Hazard Map (ハザードマップ) distrik/kota Anda sejak minggu pertama tinggal.',
      'Tunggu pengumuman resmi pencabutan peringatan dari JMA sebelum turun dari lokasi evakuasi.',
    ],
    donts: [
      'Jangan pernah mendekati pantai atau sungai untuk melihat kondisi air setelah gempa.',
      'Jangan langsung kembali setelah gelombang pertama surut—gelombang berikutnya bisa jauh lebih besar.',
      'Jangan mengandalkan mobil pribadi untuk evakuasi tsunami jika rute bisa macet dan menghalangi kendaraan darurat.',
    ],
    checklist: [
      'Cari lokasi 避難場所 (titik evakuasi) dan 避難所 (shelter) terdekat dari rumah & kampus/kantor',
      'Kenali rambu hijau orang berlari & tanda 津波避難ビル di daerah pesisir',
      'Pahami 3 tingkat peringatan JMA: 注意報, 警報, dan 大津波警報',
    ],
    relevantVocab: [
      { japanese: '津波警報', kana: 'つなみけいほう', romaji: 'tsunami keihō', meaningId: 'peringatan tsunami' },
      { japanese: '避難所', kana: 'ひなんじょ', romaji: 'hinanjo', meaningId: 'posko / tempat penampungan sementara' },
      { japanese: 'ハザードマップ', kana: 'ハザードマップ', romaji: 'hazādo mappu', meaningId: 'peta risiko bahaya wilayah' },
      { japanese: '海抜', kana: 'かいばつ', romaji: 'kaibatsu', meaningId: 'ketinggian di atas permukaan laut' },
    ],
    interactiveScenario: {
      prompt: 'Gelombang tsunami pertama telah surut di kota pantai, namun peringatan 津波警報 dari JMA belum dicabut. Bolehkah Anda kembali ke penginapan dekat pantai untuk mengambil koper?',
      options: [
        {
          label: 'TIDAK boleh. Tetap berada di tempat tinggi sampai peringatan tsunami resmi dicabut seluruhnya oleh JMA',
          isRecommended: true,
          feedback: 'Benar! Menurut JMA, tsunami datang dalam rangkaian gelombang berulang dan gelombang selanjutnya bisa jauh lebih besar.',
        },
        {
          label: 'Boleh sebentar saja karena air terlihat sudah surut',
          isRecommended: false,
          feedback: 'Sangat berbahaya! Air yang surut sering kali mendahului gelombang tsunami susulan yang jauh lebih dahsyat.',
        },
      ],
    },
    miniQuiz: [
      {
        question: 'Kapan seseorang diizinkan kembali ke area pantai setelah terjadi peringatan tsunami di Jepang?',
        options: [
          'Begitu gelombang pertama selesai',
          'Setelah 10 menit tidak ada getaran',
          'Hanya setelah JMA secara resmi mencabut seluruh peringatan/imbauan tsunami',
          'Begitu langit terlihat cerah',
        ],
        correctIndex: 2,
        explanation: 'JMA menegaskan tsunami menyerang berulang kali sehingga warga harus bertahan di tempat aman sampai seluruh peringatan resmi dicabut.',
      },
      {
        question: 'Apa perbedaan 避難場所 (Hinan Basho) dan 避難所 (Hinanjo)?',
        options: [
          'Hinan Basho adalah area aman segera dari bahaya (kebakaran/tsunami), sedangkan Hinanjo adalah tempat penampungan tinggal sementara jika rumah rusak',
          'Keduanya adalah stasiun kereta',
          'Hinanjo khusus wisatawan asing',
          'Tidak ada perbedaan sama sekali',
        ],
        correctIndex: 0,
        explanation: 'Memahami keduanya membantu Anda memilih tempat berlindung segera vs tempat menginap sementara bila bencana besar terjadi.',
      },
    ],
    references: [REFS.jmaTsunami, REFS.tokyoBousai, REFS.safetyTips],
  },
  {
    id: 'culture-disaster-kit-help',
    section: 'disaster',
    title: 'Tas Siaga Bencana (Disaster Kit), Nomor Darurat & Mencari Bantuan',
    subtitle: 'Isi tas darurat 3 hari (Tokyo Bousai), beda nomor 110 vs 119, layanan pesan darurat 171, dan bantuan medis.',
    learningObjective: 'Menyiapkan perlengkapan siaga bencana dasar di rumah dan mengetahui nomor layanan darurat resmi di Jepang.',
    japaneseTerm: '防災グッズ・緊急連絡',
    reading: 'bōsai guzzu · kinkyū renraku',
    factDistinctionNote: 'Nomor darurat 110 (Polisi), 119 (Pemadam & Ambulans), 171 (Pesan Suara Bencana NTT), serta Japan Visitor Hotline (+81-50-3816-2787) adalah layanan resmi nasional yang diverifikasi dari JNTO & Tokyo Bousai.',
    summary: 'Daftar isi tas siaga bencana praktis untuk penghuni apartemen serta prosedur menghubungi polisi, ambulans, atau layanan bantuan multibahasa.',
    explanation: [
      'Menurut panduan resmi Tokyo Bousai, setiap rumah tangga di Jepang dianjurkan memiliki persediaan kebutuhan dasar minimal untuk 3 hari (dan idealnya 7 hari untuk stok rumah) karena bantuan logistik skala besar setelah bencana besar membutuhkan waktu untuk menjangkau seluruh area. Gunakan prinsip "Rolling Stock" (membeli ekstra makanan/air yang biasa dimakan lalu memutar stoknya rutin agar tidak kedaluwarsa).',
      'Isi minimal Tas Siaga Bencana (非常持出袋 / hijō mochidasubukuro): air minum (sekitar 3 liter per orang per hari), makanan tahan lama siap makan (biskuit/kaleng/nasi instan), senter + baterai cadangan, powerbank terisi penuh, peluit darurat, masker & tisu basah, salinan paspor/Zairyū kādo/kartu asuransi, sedikit uang tunai koin ¥10 dan ¥100 (untuk telepon umum saat sinyal seluler padat), obat pribadi, dan jas hujan.',
      'Hafalkan nomor darurat nasional Jepang (GRATIS dari telepon mana pun): 110 untuk Polisi (kejahatan/kecelakaan lalu lintas), 119 untuk Pemadam Kebakaran dan Ambulans Darurat (sakit parah/cedera berat/kebakaran). Saat menelepon 119, sebutkan dengan jelas 「きゅうきゅうしゃ おねがいします」(Tolong ambulans) atau 「かじです」(Kebakaran) serta alamat/patokan lokasi.',
      'Untuk layanan non-darurat/bantuan bahasa: #7119 (di Tokyo, Osaka, dan beberapa prefektur) membantu konsultasi apakah perlu ambulans atau klinik; Japan Visitor Hotline JNTO (+81-50-3816-2787, 24 jam multibahasa) membantu wisatawan/pendatang dalam keadaan darurat medis atau bencana. Layanan NTT Disaster Emergency Message Dial 171 memungkinkan keluarga saling meninggalkan pesan suara ketika jaringan telepon biasa macet pascagempa.',
    ],
    realLifeContext: 'Simpan foto paspor, Zairyū kādo, kartu asuransi kesehatan, alamat apartemen dalam kanji, dan nomor KBRI Tokyo / KJRI Osaka di ponsel sekaligus satu salinan cetak di dalam tas darurat Anda.',
    caseStudy: {
      situation: 'Teman Anda jatuh dari tangga di apartemen dan tidak sadarkan diri. Anda perlu bantuan medis segera.',
      goodAction: 'Hubungi 119 segera (bukan 110), katakan 「きゅうきゅうしゃ おねがいします」(Tolong ambulans), sebutkan alamat apartemen yang sudah Anda catat di dekat pintu, dan bila perlu minta layanan penerjemah.',
      why: 'Di Jepang layanan ambulans berada di bawah dinas pemadam kebakaran (119) dan gratis untuk kasus darurat medis.',
    },
    dos: [
      'Hafalkan 110 (Polisi) dan 119 (Ambulans / Pemadam Kebakaran).',
      'Siapkan tas darurat ringan berisi air, senter, powerbank, koin, masker, dan fotokopi identitas.',
      'Catat alamat tempat tinggal lengkap dalam bahasa Jepang di catatan ponsel atau di dekat pintu.',
    ],
    donts: [
      'Jangan menelepon 119 hanya untuk flu ringan atau sekadar menanyakan arah klinik (kunjungi klinik lokal atau gunakan layanan konsultasi medis).',
      'Jangan mengandalkan 100% pembayaran nontunai saat bencana karena pemadaman listrik dapat melumpuhkan mesin kasir/ATM.',
    ],
    checklist: [
      'Simpan nomor 110, 119, 171, dan Japan Visitor Hotline (050-3816-2787)',
      'Siapkan stok air minum 3 hari & powerbank di apartemen',
      'Simpan uang tunai kecil dan salinan identitas di tas siaga',
    ],
    relevantVocab: [
      { japanese: '救急車', kana: 'きゅうきゅうしゃ', romaji: 'kyūkyūsha', meaningId: 'mobil ambulans' },
      { japanese: '火事', kana: 'かじ', romaji: 'kaji', meaningId: 'kebakaran' },
      { japanese: '防災グッズ', kana: 'ぼうさいグッズ', romaji: 'bōsai guzzu', meaningId: 'perlengkapan siaga bencana' },
      { japanese: '非常口', kana: 'ひじょうぐち', romaji: 'hijōguchi', meaningId: 'pintu keluar darurat' },
    ],
    interactiveScenario: {
      prompt: 'Terjadi kebakaran kecil di gedung dekat tempat Anda tinggal dan ada warga terluka. Nomor darurat mana yang harus dihubungi di Jepang?',
      options: [
        {
          label: '119 (Pemadam Kebakaran dan Ambulans)',
          isRecommended: true,
          feedback: 'Tepat! 119 menangani sekaligus pemadam kebakaran dan ambulans darurat di seluruh Jepang.',
        },
        {
          label: '110 (Polisi) saja',
          isRecommended: false,
          feedback: '110 adalah nomor khusus Kepolisian (kejahatan/lalu lintas); kebakaran dan medis darurat ditangani nomor 119.',
        },
      ],
    },
    miniQuiz: [
      {
        question: 'Nomor darurat resmi di Jepang untuk memanggil Ambulans dan Pemadam Kebakaran adalah:',
        options: ['911', '110', '119', '171'],
        correctIndex: 2,
        explanation: '119 untuk Pemadam Kebakaran & Ambulans; 110 untuk Polisi; 171 untuk layanan pesan suara darurat bencana.',
      },
      {
        question: 'Mengapa disarankan menyimpan koin ¥10/¥100 dan uang tunai kecil dalam tas siaga bencana di Jepang?',
        options: [
          'Untuk membeli suvenir',
          'Karena saat listrik padam atau jaringan seluler macet pascabencana, uang tunai dan telepon umum koin tetap dapat digunakan',
          'Karena kartu IC tidak berlaku di malam hari',
          'Agar tas lebih berat',
        ],
        correctIndex: 1,
        explanation: 'Saat pemadaman listrik besar, ATM dan sistem pembayaran elektronik dapat terganggu, sehingga uang tunai kecil sangat vital.',
      },
    ],
    references: [REFS.jntoEmergencies, REFS.tokyoBousai, REFS.safetyTips],
  },

  // =========================================================================
  // F. WORKPLACE CULTURE (6 Articles)
  // =========================================================================
  {
    id: 'culture-workplace-basics',
    section: 'workplace',
    title: 'Pengantar Dunia Kerja Jepang: Aisatsu Kantor, Ketepatan Waktu & Hierarki',
    subtitle: 'Hari pertama masuk perusahaan, salam wajib kantor, disiplin 5–10 menit lebih awal, dan relasi senpai–kōhai.',
    learningObjective: 'Menerapkan etika hari pertama bekerja di Jepang, salam kerja harian, disiplin waktu, dan memahami relasi senior–junior secara proporsional.',
    japaneseTerm: '職場のマナー・挨拶',
    reading: 'shokuba no manā · aisatsu',
    factDistinctionNote: 'PENTING: Budaya kerja di Jepang TIDAK seragam! Perusahaan tradisional besar (大企業), manufaktur, startup teknologi, perusahaan asing (外資系), serta generasi muda memiliki tingkat formalitas yang sangat beragam.',
    summary: 'Fondasi memasuki lingkungan kerja Jepang: salam aisatsu kantor, standar ketepatan waktu, struktur organisasi, dan cara bersikap sopan kepada senior dan rekan.',
    explanation: [
      'Memasuki perusahaan Jepang untuk pertama kali (baik sebagai karyawan baru maupun peserta magang) dimulai dari tiga hal yang paling diperhatikan: salam (挨拶 / aisatsu), ketepatan waktu (時間厳守 / jikan genshu), dan sikap mau belajar.',
      'Salam kantor yang dipakai setiap hari berbeda dengan sapaan di jalanan: pagi hari saat datang ucapkan 「おはようございます」(termasuk saat masuk shift siang di beberapa tempat kerja); saat berpapasan di koridor, membuka percakapan internal, atau mengapresiasi rekan gunakan 「お疲れ様です」(otsukaresama desu); saat pulang lebih dulu ketika rekan masih bekerja ucapkan 「お先に失礼します」(osaki ni shitsurei shimasu), dan rekan akan membalas 「お疲れ様でした」.',
      'Ketepatan waktu di dunia kerja Jepang berarti siap mulai bekerja atau rapat 5–10 menit sebelum jadwal (5分前行動), bukan baru tiba di pintu gedung tepat pada jam mulai. Jika kereta terlambat, segera kirim kabar (連絡) sebelum jam masuk dan ambil surat keterangan keterlambatan kereta (遅延証明書 / chien shōmeisho) dari petugas stasiun atau situs resmi operator kereta.',
      'Banyak perusahaan Jepang menghargai hierarki organisasi dan relasi senior–junior (先輩 / senpai dan 後輩 / kōhai). Senior bertugas membimbing pekerjaan, sementara junior menghormati pengalaman senior dan aktif mencatat arahan. Meski demikian, di perusahaan startup modern, tim IT, atau perusahaan multinasional di Jepang, komunikasi sering kali jauh lebih datar (flat), santai dalam berpakaian, dan terbuka terhadap diskusi lintas jabatan.',
    ],
    realLifeContext: 'Pada minggu pertama kerja atau magang, selalu bawa buku catatan kecil (メモ帳) dan pulpen ketika diberi penjelasan oleh senpai—mencatat secara langsung menunjukkan keseriusan dan mencegah pertanyaan berulang untuk hal yang sama.',
    caseStudy: {
      situation: 'Kereta menuju kantor Anda di Tokyo berhenti mendadak karena gangguan sinyal sehingga Anda diperkirakan terlambat 15 menit.',
      goodAction: 'Begitu mengetahui potensi keterlambatan, segera kirim pesan/telepon ke atasan (menyebutkan alasan dan perkiraan jam tiba), lalu ambil 遅延証明書 (surat keterlambatan kereta) di gerbang keluar stasiun.',
      why: 'Mengabari lebih awal (連絡) dan membawa bukti resmi kereta menunjukkan profesionalisme dan menjaga kepercayaan tim.',
    },
    dos: [
      'Tiba 5–10 menit lebih awal sebelum jam kerja dan rapat dimulai.',
      'Ucapkan おはようございます, お疲れ様です, dan お先に失礼します dengan jelas dan ramah.',
      'Selalu bawa buku catatan saat menerima arahan dari atasan atau senior.',
    ],
    donts: [
      'Jangan diam saja hingga terlambat tiba tanpa memberi kabar sebelumnya.',
      'Jangan langsung menggeneralisasi semua perusahaan Jepang kaku—amati budaya khusus di tim Anda (tradisional vs modern/startup).',
    ],
    checklist: [
      'Biasakan 5分前行動 (siap 5 menit sebelum jadwal)',
      'Kuasai 3 salam inti kantor: おはようございます, お疲れ様です, お先に失礼します',
      'Ketahui cara mengambil 遅延証明書 jika kereta terlambat',
    ],
    relevantVocab: [
      { japanese: 'お疲れ様です', kana: 'おつかれさまです', romaji: 'otsukaresama desu', meaningId: 'salam kerja / terima kasih atas kerja kerasnya' },
      { japanese: 'お先に失礼します', kana: 'おさきにしつれいします', romaji: 'osaki ni shitsurei shimasu', meaningId: 'permisi saya pulang duluan' },
      { japanese: '時間厳守', kana: 'じかんげんしゅ', romaji: 'jikan genshu', meaningId: 'ketepatan waktu ketat' },
      { japanese: '遅延証明書', kana: 'ちえんしょうめいしょ', romaji: 'chien shōmeisho', meaningId: 'surat keterangan keterlambatan kereta' },
    ],
    interactiveScenario: {
      prompt: 'Pekerjaan Anda hari ini selesai pukul 18.00 dan Anda hendak pulang, sementara beberapa rekan satu tim masih duduk bekerja. Salam apa yang tepat diucapkan?',
      options: [
        {
          label: '「お先に失礼します」(Osaki ni shitsurei shimasu — Permisi, saya pulang lebih dulu)',
          isRecommended: true,
          feedback: 'Tepat! Ini ungkapan standar yang sopan di kantor Jepang, dan rekan Anda akan membalas 「お疲れ様でした」.',
        },
        {
          label: 'Langsung pergi diam-diam tanpa menyapa siapa pun',
          isRecommended: false,
          feedback: 'Pamitan singkat menunjukkan kesopanan tim dan memberi tahu rekan bahwa Anda sudah selesai bertugas.',
        },
      ],
    },
    miniQuiz: [
      {
        question: 'Apa yang harus Anda lakukan jika kereta mengalami gangguan dan Anda akan terlambat tiba di kantor?',
        options: [
          'Tunggu sampai tiba di kantor baru menjelaskan',
          'Segera hubungi atasan/tim sebelum jam masuk dengan estimasi waktu tiba, dan ambil 遅延証明書 di stasiun',
          'Langsung pulang ke rumah',
          'Tidak perlu memberi tahu siapa pun',
        ],
        correctIndex: 1,
        explanation: 'Komunikasi proaktif (連絡) sebelum jam masuk serta bukti 遅延証明書 adalah standar profesional di Jepang.',
      },
      {
        question: 'Apakah seluruh perusahaan di Jepang memiliki budaya hierarki kaku dan gaya berpakaian jas formal yang sama?',
        options: [
          'Ya, 100% perusahaan Jepang identik',
          'Tidak—budaya kerja bervariasi luas tergantung industri, ukuran perusahaan, perusahaan lokal vs asing, dan generasi',
          'Hanya perusahaan IT yang memakai salam',
          'Tidak ada perusahaan tradisional lagi',
        ],
        correctIndex: 1,
        explanation: 'Menghindari stereotip penting: perusahaan tradisional, manufaktur, startup, dan perusahaan multinasional memiliki praktik yang sangat berbeda.',
      },
    ],
    references: [REFS.jassoJobGuide, REFS.jfIrodori],
  },
  {
    id: 'culture-horenso',
    section: 'workplace',
    title: '報連相 (Hō-Ren-Sō): Melapor, Mengabari, Konsultasi & Meminta Bantuan',
    subtitle: 'Kerangka komunikasi tim paling terkenal di tempat kerja Jepang untuk mencegah masalah kecil membesar.',
    learningObjective: 'Membedakan fungsi 報告 (Hōkoku), 連絡 (Renraku), dan 相談 (Sōdan) serta mempraktikkannya saat menghadapi kendala kerja.',
    japaneseTerm: '報連相（報告・連絡・相談）',
    reading: 'hōrensō (hōkoku · renraku · sōdan)',
    factDistinctionNote: 'Hō-Ren-Sō adalah praktik komunikasi yang sangat luas diajarkan dalam pelatihan karyawan baru Jepang; formatnya bervariasi (lisan, Slack/Teams, atau email) sesuai gaya tiap perusahaan.',
    summary: 'Mengapa menyampaikan kesimpulan terlebih dahulu dan melaporkan masalah sejak dini (bukan menyembunyikannya) membangun kepercayaan kuat dengan atasan Jepang.',
    explanation: [
      '報連相 (Hō-Ren-Sō) adalah akronim tiga pilar komunikasi di dunia kerja Jepang: (1) 報告 (Hōkoku — Melaporkan): melaporkan progres, penyelesaian tugas, atau kesalahan kepada pemberi tugas/atasan; (2) 連絡 (Renraku — Menginformasikan): membagikan fakta, informasi baru, atau perubahan jadwal kepada seluruh pihak terkait secara objektif; (3) 相談 (Sōdan — Berdiskusi/Berkonsultasi): meminta saran atau arahan ketika menemui kebuntuan atau harus mengambil keputusan penting.',
      'Prinsip utama dalam 報告 (Hōkoku) adalah "kesimpulan dulu, baru detail" (結論から先に話す) serta melaporkan berita buruk SECEPAT MUNGKIN (悪い報告ほど早く). Menyembunyikan kesalahan hingga dekat tenggat waktu dianggap jauh lebih merugikan daripada segera melapor agar tim bisa bersama-sama mencari solusi.',
      'Dalam 相談 (Sōdan) dan meminta bantuan: hindari hanya datang dengan tangan kosong dan berkata 「わかりません」(Saya tidak tahu). Siapkan terlebih dahulu: (a) Apa yang sudah Anda coba, (b) Di titik mana kendalanya, dan (c) Satu atau dua opsi solusi sementara, lalu tanyakan 「今、少しよろしいでしょうか。〇〇について相談したいことがあります」(Apakah ada waktu sebentar? Ada yang ingin saya konsultasikan).',
      'Keseimbangan juga penting: di perusahaan modern, atasan tidak selalu mengharapkan laporan untuk setiap hal sepele setiap 5 menit—sepakati sejak awal frekuensi pelaporan (mis. update harian di Slack, rapat mingguan, atau saat progres mencapai 30% dan 80%).',
    ],
    realLifeContext: 'Ketika Anda diberi tugas menyusun laporan untuk Jumat, tunjukkan draf kerangka (20–30% jadi) pada hari Selasa melalui 相談 singkat agar jika ada arah yang meleset, Anda tidak perlu mengulang dari nol pada hari Kamis malam.',
    caseStudy: {
      situation: 'Anda menemukan salah hitung pada data presentasi yang akan dikirim ke klien besok pagi, padahal sudah pukul 17.30.',
      goodAction: 'Lakukan 報告 & 相談 segera ke atasan hari itu juga: sebutkan fakta kesalahan, dampaknya, dan perkiraan waktu perbaikan (mis. butuh 30 menit untuk verifikasi ulang) agar keputusan cepat diambil.',
      why: 'Melaporkan masalah sejak dini memungkinkan atasan membantu pengecekan atau mengatur jadwal klien sebelum terjadi kerusakan reputasi.',
    },
    dos: [
      'Sampaikan kesimpulan/inti laporan lebih dahulu, baru penjelasan fakta pendukung.',
      'Laporkan kendala, kesalahan, atau potensi keterlambatan tenggat sesegera mungkin.',
      'Saat berkonsultasi (相談), bawa ringkasan masalah dan opsi usulan Anda sendiri.',
    ],
    donts: [
      'Jangan menyembunyikan kesalahan kerja dengan harapan bisa ditutup-tutupi sendiri hingga menit terakhir.',
      'Jangan mencampurkan fakta objektif dan asumsi pribadi tanpa menjelaskan mana yang merupakan fakta.',
    ],
    checklist: [
      '報告 (Hōkoku): laporkan progres & hasil ke pemberi tugas (kesimpulan dulu)',
      '連絡 (Renraku): kabari fakta/perubahan jadwal secara ringkas ke pihak terkait',
      '相談 (Sōdan): ajukan pertanyaan beserta usaha/opsi yang sudah Anda pikirkan',
    ],
    relevantVocab: [
      { japanese: '報告', kana: 'ほうこく', romaji: 'hōkoku', meaningId: 'melaporkan (hasil/progres/kendala)' },
      { japanese: '連絡', kana: 'れんらく', romaji: 'renraku', meaningId: 'mengabari / berbagi informasi fakta' },
      { japanese: '相談', kana: 'そうだん', romaji: 'sōdan', meaningId: 'berkonsultasi / meminta arahan' },
      { japanese: '結論', kana: 'けつろん', romaji: 'ketsuron', meaningId: 'kesimpulan utama' },
    ],
    interactiveScenario: {
      prompt: 'Anda mengalami kebuntuan teknis selama 2 jam pada tugas yang tenggatnya besok sore. Anda sudah mencoba dua pendekatan tapi masih ragu memilih antara Opsi A dan Opsi B. Langkah Hō-Ren-Sō mana yang tepat?',
      options: [
        {
          label: 'Melakukan 相談 (Sōdan) sekarang: jelaskan progres Anda, perlihatkan Opsi A dan Opsi B beserta kelebihan/kekurangannya, lalu minta masukan senior/atasan',
          isRecommended: true,
          feedback: 'Tepat sekali! Konsultasi dini dengan membawa analisis singkat menghemat waktu tim dan menunjukkan inisiatif profesional.',
        },
        {
          label: 'Diam saja sampai besok sore lalu baru melapor bahwa tugasnya tidak selesai',
          isRecommended: false,
          feedback: 'Menunda laporan hingga tenggat terlewat adalah hal yang paling ingin dicegah oleh prinsip Hō-Ren-Sō.',
        },
      ],
    },
    miniQuiz: [
      {
        question: 'Apa kepanjangan dan arti ketiga huruf dalam 報連相 (Hō-Ren-Sō)?',
        options: [
          'Hōkoku (melapor), Renraku (menginformasikan), Sōdan (berkonsultasi)',
          'Hōmon (berkunjung), Renshū (latihan), Sōji (membersihkan)',
          'Hōritsu (hukum), Renkyū (libur), Sōko (gudang)',
          'Hōsō (siaran), Renga (bata), Sōda (soda)',
        ],
        correctIndex: 0,
        explanation: '報 = 報告 (melapor), 連 = 連絡 (mengabari/menghubungi), 相 = 相談 (berkonsultasi).',
      },
      {
        question: 'Kapan waktu terbaik melaporkan kesalahan atau potensi keterlambatan tugas kepada atasan?',
        options: [
          'Seminggu setelah tenggat lewat',
          'Sesegera mungkin begitu disadari, disertai fakta dan usulan langkah perbaikan',
          'Tidak perlu dilaporkan jika tidak ditanya',
          'Hanya saat acara makan malam kantor',
        ],
        correctIndex: 1,
        explanation: 'Prinsip kerja Jepang menekankan 悪い報告ほど早く (semakin buruk beritanya, semakin cepat harus dilaporkan).',
      },
    ],
    references: [REFS.jassoJobGuide, REFS.mhlwLabor],
  },
  {
    id: 'culture-meetings-email',
    section: 'workplace',
    title: 'Keigo di Kantor, Etika Rapat & Menulis Email Bisnis Jepang',
    subtitle: 'Struktur email bisnis (pembuka, isi, penutup), etiket rapat tatap muka/online, dan frasa keigo praktis.',
    learningObjective: 'Menyusun struktur email kerja Jepang yang rapi, menerapkan etiket rapat, serta menggunakan frasa keigo kantor yang paling esensial.',
    japaneseTerm: 'ビジネスメール・会議マナー',
    reading: 'bijinesu mēru · kaigi manā',
    factDistinctionNote: 'Komunikasi internal melalui Slack/Teams di perusahaan teknologi Jepang sering kali jauh lebih ringkas dibandingkan email eksternal kepada klien yang tetap menjaga struktur formal.',
    summary: 'Template praktis struktur email bisnis Jepang, sopan santun rapat, dan 5 ungkapan Keigo inti yang langsung bisa dipakai pemula.',
    explanation: [
      'Email bisnis Jepang kepada pihak eksternal atau klien memiliki struktur yang sangat teratur: (1) Subjek spesifik dan jelas (mis. 【ご確認】会議日程のご連絡); (2) Nama perusahaan, divisi, dan nama penerima diikuti 様 (sama); (3) Salam pembuka 「いつもお世話になっております」(Terima kasih atas dukungan Anda selama ini — untuk internal kantor cukup 「お疲れ様です」); (4) Perkenalan diri singkat 「〇〇株式会社の〇〇です」; (5) Isi ringkas memakai poin bernomor; (6) Penutup 「よろしくお願いいたします」 dan tanda tangan (署名) lengkap.',
      'Untuk rapat (会議 / kaigi): baca materi terlebih dahulu, hadir 5 menit lebih awal, siapkan catatan, dan hindari memotong pembicaraan secara kasar. Pada rapat tatap muka formal, terdapat tradisi tata duduk 上座 (kamiza — kursi kehormatan terjauh dari pintu untuk tamu/atasan) dan 下座 (shimoza — kursi terdekat dari pintu untuk tuan rumah/junior), meski di kantor modern sering lebih fleksibel.',
      'Lima frasa Keigo kantor yang sangat berguna bagi pemula: (1) 承知しました / かしこまりました (Baik, dimengerti — pengganti わかりました kepada atasan/klien); (2) ご確認いただけますでしょうか (Bolehkah mohon diperiksa?); (3) 申し訳ありません (Mohon maaf sebesar-besarnya); (4) 恐れ入りますが… (Maaf merepotkan, namun… — pembuka sopan sebelum meminta tolong); (5) よろしくお願いいたします (Mohon kerja samanya).',
      'Saat menerima email penting atau file dari atasan/rekan, biasakan membalas singkat (mis. 「承知しました。ありがとうございます」) dalam hari yang sama agar pengirim tahu pesan sudah diterima dan dibaca.',
    ],
    realLifeContext: 'Sebelum mengirim email kerja keluar perusahaan, lakukan pemeriksaan 3 detik: (1) Apakah ejaan nama penerima & akhiran 様 sudah benar? (2) Apakah file lampiran (添付ファイル) benar-benar sudah terpasang? (3) Apakah subjek mencerminkan isi email?',
    caseStudy: {
      situation: 'Anda ingin mengirim email kepada rekan satu divisi (Tanaka-san) untuk meminta pengecekan draf presentasi rapat besok.',
      goodAction: 'Gunakan subjek 「【確認依頼】明日の会議資料について」, awali 「田中さん、お疲れ様です。〇〇です。」, lampirkan file, tulis tenggat konfirmasi yang diharapkan, dan tutup dengan 「よろしくお願いいたします。」.',
      why: 'Struktur email internal yang jelas, sopan, dan langsung ke inti memudahkan rekan memprioritaskan tanggapan.',
    },
    dos: [
      'Gunakan 「お疲れ様です」 untuk pembuka email internal dan 「いつもお世話になっております」 untuk klien eksternal.',
      'Gunakan poin-poin ringkas dan subjek yang spesifik dalam email bisnis.',
      'Balas email atau pesan kerja secara tepat waktu untuk mengonfirmasi penerimaan.',
    ],
    donts: [
      'Jangan menulis subjek email kosong atau sekadar "こんにちは" untuk email bisnis.',
      'Jangan menjawab atasan/klien dengan 「了解です」(ryōkai desu — terasa terlalu santai ke atasan); gunakan 「承知しました」.',
    ],
    checklist: [
      'Gunakan 承知しました (bukan 了解) kepada atasan dan klien',
      'Periksa nama penerima, subjek, dan file lampiran sebelum klik Kirim',
      'Kenali konsep 上座 (kursi tamu) dan 下座 (kursi dekat pintu) pada rapat resmi',
    ],
    relevantVocab: [
      { japanese: '承知しました', kana: 'しょうちしました', romaji: 'shōchi shimashita', meaningId: 'baik, dimengerti (sopan ke atasan/klien)' },
      { japanese: 'お世話になっております', kana: 'おせわになっております', romaji: 'osewa ni natte orimasu', meaningId: 'salam pembuka email bisnis eksternal' },
      { japanese: '上座・下座', kana: 'かみざ・しもざ', romaji: 'kamiza · shimoza', meaningId: 'posisi duduk kehormatan / dekat pintu' },
      { japanese: '添付', kana: 'てんぷ', romaji: 'tenpu', meaningId: 'lampiran file' },
    ],
    interactiveScenario: {
      prompt: 'Atasan Anda mengirim instruksi tugas lewat email kantor. Mana respons singkat yang paling profesional dalam bahasa bisnis Jepang?',
      options: [
        {
          label: '「お疲れ様です。承知しました。本日中に対応いたします。」',
          isRecommended: true,
          feedback: 'Sangat baik! 承知しました adalah bentuk sopan yang tepat kepada atasan, disertai kejelasan waktu tindak lanjut.',
        },
        {
          label: '「わかった！あとでやるよ。」',
          isRecommended: false,
          feedback: 'Ini bahasa kasual (tameguchi) yang tidak sesuai untuk komunikasi profesional dengan atasan.',
        },
      ],
    },
    miniQuiz: [
      {
        question: 'Frasa pembuka email mana yang lazim dipakai saat mengirim email bisnis kepada klien atau perusahaan eksternal di Jepang?',
        options: [
          'おやすみなさい',
          'いつもお世話になっております (Itsumo osewa ni natte orimasu)',
          'いただきます',
          'またあした',
        ],
        correctIndex: 1,
        explanation: 'いつもお世話になっております adalah salam pembuka bisnis standar kepada pihak eksternal, sedangkan お疲れ様です untuk internal perusahaan.',
      },
      {
        question: 'Untuk mengonfirmasi instruksi kepada atasan atau klien, ungkapan mana yang lebih tepat dan sopan?',
        options: ['承知しました (Shōchi shimashita)', 'わかった (Wakatta)', 'オッケー (Okkē)', '了解だよ (Ryōkai da yo)'],
        correctIndex: 0,
        explanation: '承知しました (atau かしこまりました kepada klien) adalah bentuk keigo bisnis yang tepat.',
      },
    ],
    references: [REFS.jassoJobGuide, REFS.jfIrodori],
  },
  {
    id: 'culture-teamwork-nomikai',
    section: 'workplace',
    title: 'Teamwork, Nomikai, Keselamatan Kerja & Ragam Budaya Perusahaan',
    subtitle: 'Kerja sama tim (和), etika acara sosial kantor (nomikai) termasuk bagi non-alkohol, budaya K3 (5S), dan perbedaan antar-industri.',
    learningObjective: 'Memahami prinsip kerja tim dan keselamatan kerja 5S, berpartisipasi nyaman di nomikai (tanpa harus minum alkohol), serta menghindari stereotip budaya kerja.',
    japaneseTerm: 'チームワーク・飲み会・5S',
    reading: 'chīmuwāku · nomikai · go-esu',
    factDistinctionNote: 'Variasi sangat besar: banyak perusahaan Jepang modern kini membatasi nomikai wajib, sangat menghormati pilihan non-alkohol (termasuk muslim/kesehatan), dan mengadopsi kerja hibrida/fleksibel.',
    summary: 'Mengenal kolaborasi tim Jepang, budaya keselamatan kerja 5S di industri/manufaktur, cara sopan mengikuti nomikai tanpa alkohol, dan keragaman lingkungan kerja modern.',
    explanation: [
      'Kerja tim (チームワーク) di banyak perusahaan Jepang menekankan keselarasan tujuan bersama, saling menutup celah ketika rekan sibuk, serta pengambilan keputusan berbasis kesepakatan awal (根回し / nemawashi — berdiskusi dan menyelaraskan masukan sebelum rapat final agar keputusan berjalan mulus).',
      'Di sektor manufaktur, konstruksi, perhotelan, dan logistik Jepang, keselamatan kerja (労働安全) sangat diprioritaskan melalui praktik 5S: 整理 (Seiri / pilah), 整頓 (Seiton / tata rapi), 清掃 (Seisō / resik), 清潔 (Seiketsu / rawat standar), dan 躾 (Shitsuke / disiplin), ditambah aktivitas KY (Kiken Yochi / prediksi bahaya sebelum bekerja) dan slogan 「ご安全に！」(Go-anzen ni — Tetap aman!).',
      'Nomikai (飲み会 — acara makan dan minum bersama rekan kerja, seperti penyambutan 歓迎会 atau akhir tahun 忘年会) bertujuan mencairkan suasana di luar jam kerja. Hal penting bagi pekerja Indonesia/muslim: Anda TIDAK WAJIB minum alkohol! Di Jepang modern, memesan minuman non-alkohol seperti ウーロン茶 (teh oolong), ジンジャーエール (ginger ale), atau jus sambil tetap ikut bersulang 「乾杯！」(Kanpai!) sepenuhnya diterima; Anda cukup berkata sopan 「お酒は飲めません」(Saya tidak minum alkohol) atau menjelaskan alasan agama/kesehatan sejak awal.',
      'Ingatlah selalu: tidak ada satu wajah tunggal "budaya kerja Jepang". Perusahaan rintisan IT di Shibuya, pabrik otomotif di Aichi, hotel di Hokkaido, dan kantor cabang perusahaan global memiliki jam kerja, gaya berpakaian, bahasa rapat, dan budaya sosial yang sangat berbeda menurut industri, ukuran perusahaan, jabatan, dan generasi.',
    ],
    realLifeContext: 'Jika diundang makan malam kantor (nomikai) dan Anda tidak makan daging babi atau tidak minum alkohol, sampaikan dengan sopan kepada panitia (幹事 / kanji) beberapa hari sebelumnya agar mereka dapat memilih restoran atau menu yang nyaman bagi Anda.',
    caseStudy: {
      situation: 'Anda diundang ke acara penyambutan karyawan baru (歓迎会) di izakaya, namun Anda muslim dan tidak mengonsumsi alkohol maupun daging babi.',
      goodAction: 'Sampaikan lebih awal kepada panitia (幹事) dengan ramah bahwa Anda sangat senang hadir untuk berkenalan, namun hanya mengonsumsi makanan halal/seafood tanpa babi dan minuman non-alkohol seperti teh oolong.',
      why: 'Panitia Jepang sangat menghargai informasi sejak dini agar semua peserta merasa nyaman dan dihormati.',
    },
    dos: [
      'Komunikasikan pantangan makanan atau preferensi non-alkohol dengan sopan kepada panitia acara sejak awal.',
      'Terapkan disiplin kebersihan dan keselamatan kerja (5S) di meja kerja maupun area produksi.',
      'Amati dan sesuaikan diri dengan norma spesifik tim Anda (hindari menggeneralisasi semua perusahaan sama).',
    ],
    donts: [
      'Jangan memaksakan diri minum alkohol jika tidak minum—katakan dengan jelas dan sopan.',
      'Jangan meremehkan prosedur keselamatan (APD, pemeriksaan mesin, jalur aman) di lingkungan industri.',
    ],
    checklist: [
      'Pahami 5S (Seiri, Seiton, Seisō, Seiketsu, Shitsuke) untuk ketertiban & keselamatan kerja',
      'Hafalkan frasa sopan: 「お酒は飲めません」(Saya tidak minum alkohol)',
      'Sampaikan kebutuhan diet kepada panitia (幹事) sebelum acara kantor',
    ],
    relevantVocab: [
      { japanese: '飲み会', kana: 'のみかい', romaji: 'nomikai', meaningId: 'acara kumpul makan/minum kantor' },
      { japanese: '幹事', kana: 'かんじ', romaji: 'kanji', meaningId: 'panitia / koordinator acara' },
      { japanese: '安全第一', kana: 'あんぜんだいいち', romaji: 'anzen daiichi', meaningId: 'keselamatan nomor satu' },
      { japanese: '歓迎会', kana: 'かんげいかい', romaji: 'kangeikai', meaningId: 'acara penyambutan anggota baru' },
    ],
    interactiveScenario: {
      prompt: 'Dalam acara penyambutan tim (歓迎会), seorang rekan menawarkan menuang bir ke gelas Anda, padahal Anda tidak minum alkohol. Bagaimana respons yang tepat dan sopan?',
      options: [
        {
          label: 'Menolak dengan senyum sopan: 「ありがとうございます。私はお酒が飲めないので、ウーロン茶をいただきます。」',
          isRecommended: true,
          feedback: 'Sangat sopan dan jelas! Anda tetap menghargai keramahan rekan sambil menjaga batasan pribadi.',
        },
        {
          label: 'Menerima saja meski bertentangan dengan prinsip/kesehatan Anda',
          isRecommended: false,
          feedback: 'Di Jepang modern, pemaksaan minum alkohol (アルハラ) dilarang dan pilihan non-alkohol dihormati.',
        },
      ],
    },
    miniQuiz: [
      {
        question: 'Apa kepanjangan 5S yang terkenal dalam manajemen keselamatan dan kerapian tempat kerja Jepang?',
        options: [
          'Seiri, Seiton, Seisō, Seiketsu, Shitsuke',
          'Sushi, Soba, Sashimi, Sake, Senbei',
          'Sakura, Sumo, Shinkansen, Shinto, Samurai',
          'Shigoto, Shūmatsu, Shiken, Shumi, Shusshin',
        ],
        correctIndex: 0,
        explanation: '5S (整理・整頓・清掃・清潔・躾) adalah metode penataan dan keselamatan kerja standar di industri Jepang.',
      },
      {
        question: 'Jika tidak minum alkohol saat diundang nomikai kantor di Jepang, apakah Anda tetap bisa berpartisipasi?',
        options: [
          'Tidak boleh hadir sama sekali',
          'Ya, sangat wajar memesan minuman non-alkohol (seperti teh oolong/jus) dan menyampaikannya secara sopan',
          'Wajib minum minimal 1 gelas',
          'Harus membayar dua kali lipat',
        ],
        correctIndex: 1,
        explanation: 'Minuman non-alkohol (ソフトドリンク) selalu tersedia di izakaya/restoran Jepang dan diterima sepenuhnya.',
      },
    ],
    references: [REFS.jassoJobGuide, REFS.mhlwLabor],
  },
  {
    id: 'culture-shukatsu',
    section: 'workplace',
    title: 'Shūkatsu (Job Hunting), Rirekisho, Shokumukeirekisho, Wawancara & Magang',
    subtitle: 'Alur rekrutmen lulusan baru & berpengalaman, perbedaan dokumen lamaran, etika wawancara, dan magang di Jepang.',
    learningObjective: 'Memahami tahapan Shūkatsu menurut panduan resmi JASSO, beda Rirekisho vs Shokumukeirekisho, serta etiket wawancara dan magang.',
    japaneseTerm: '就活・履歴書・面接',
    reading: 'shūkatsu · rirekisho · mensetsu',
    factDistinctionNote: 'Alur Shūkatsu (就職活動) yang ketat dengan jadwal tahunan terutama berlaku untuk rekrutmen lulusan baru (新卒採用). Rekrutmen profesional berpengalaman (中途採用) dan startup IT berlangsung sepanjang tahun dengan format lebih fleksibel.',
    summary: 'Panduan resmi tahapan melamar kerja di Jepang berdasarkan JASSO Job Hunting Guide: dokumen lamaran, seleksi wawancara, hingga etika internship.',
    explanation: [
      'Di Jepang terdapat dua jalur rekrutmen utama: 新卒採用 (Shinsotsu Saiyō — rekrutmen serentak lulusan baru yang dimulai 1–1,5 tahun sebelum kelulusan untuk mulai kerja serentak 1 April) dan 中途採用 (Chūto Saiyō — rekrutmen berpengalaman/mid-career sepanjang tahun). Menurut JASSO Job Hunting Guide, tahapan umum meliputi: riset industri & analisis diri (自己分析), sesi pengenalan perusahaan (会社説明会), pengiriman Entry Sheet / CV, tes kemampuan (SPI / tes teknis), beberapa putaran wawancara (面接), hingga tawaran resmi (内定 / naitei).',
      'Kenali dua dokumen lamaran utama di Jepang: (1) 履歴書 (Rirekisho) — format CV standar berisi data pribadi, foto formal latar polos, riwayat pendidikan/kerja kronologis, sertifikasi (seperti JLPT), serta motivasi melamar (志望動機); (2) 職務経歴書 (Shokumukeirekisho) — ringkasan detail pengalaman kerja, proyek, tanggung jawab, dan pencapaian terukur (umumnya wajib untuk jalur berpengalaman/mid-career, sedangkan lulusan baru memakai Entry Sheet).',
      'Etika wawancara kerja Jepang: masuk setelah mengetuk pintu 3 kali (di ruang tatap muka), ucapkan 「失礼します」(shitsurei shimasu), duduk setelah dipersilakan 「どうぞお掛けください」, jaga kontak mata yang sopan, dan jawab pertanyaan secara terstruktur (terutama alasan memilih Jepang, alasan memilih perusahaan tersebut, dan kontribusi yang bisa diberikan). Pada wawancara online, cek pencahayaan, kamera sejajar mata, latar rapi, dan mikrofon 10 menit sebelumnya.',
      'Saat mengikuti magang (インターンシップ): perlakukan magang seperti pekerjaan sungguhan—jaga kerahasiaan data perusahaan (守秘義務), tepat waktu, aktif bertanya di waktu yang tepat, dan kirim ucapan terima kasih (お礼メール) setelah program selesai.',
    ],
    realLifeContext: 'Bagi mahasiswa di Jepang yang berencana bekerja setelah lulus, JASSO menyarankan mulai menyiapkan analisis diri, sertifikasi JLPT (umumnya N2/N1 untuk banyak peran non-teknis, atau N3/Bahasa Inggris untuk beberapa peran teknik/IT), dan magang sejak tahun ketiga kuliah.',
    caseStudy: {
      situation: 'Anda melamar posisi Software Engineer berpengalaman 3 tahun (中途採用) ke perusahaan Jepang di Tokyo.',
      goodAction: 'Siapkan 履歴書 (data diri & riwayat ringkas) DAN 職務経歴書 (rincian proyek, teknologi, peran, dan dampak terukur Anda) serta portofolio yang rapi.',
      why: 'Untuk pelamar berpengalaman, 職務経歴書 adalah dokumen utama yang dinilai tim perekrut untuk melihat kesiapan kontribusi langsung.',
    },
    dos: [
      'Bedakan dokumen 履歴書 (profil standar) dan 職務経歴書 (riwayat pengalaman kerja mendalam).',
      'Pelajari visi, produk, dan bisnis perusahaan sebelum wawancara (企業研究).',
      'Jaga kerahasiaan informasi internal selama mengikuti magang (インターンシップ).',
    ],
    donts: [
      'Jangan menulis alasan melamar yang terlalu umum tanpa kaitan nyata dengan perusahaan tujuan.',
      'Jangan lupa mengecek status izin kerja / perubahan visa (在留資格変更) setelah menerima 内定.',
    ],
    checklist: [
      'Siapkan 履歴書 dengan data konsisten tanpa salah ketik',
      'Buat 職務経歴書 jika melamar jalur berpengalaman (中途採用)',
      'Latih perkenalan diri 1 menit (自己PR) dan motivasi melamar (志望動機)',
    ],
    relevantVocab: [
      { japanese: '就職活動（就活）', kana: 'しゅうしょくかつどう', romaji: 'shūshoku katsudō (shūkatsu)', meaningId: 'aktivitas mencari kerja di Jepang' },
      { japanese: '履歴書', kana: 'りれきしょ', romaji: 'rirekisho', meaningId: 'daftar riwayat hidup format standar Jepang' },
      { japanese: '職務経歴書', kana: 'しょくむけいれきしょ', romaji: 'shokumukeirekisho', meaningId: 'ringkasan detail pengalaman kerja/proyek' },
      { japanese: '内定', kana: 'ないてい', romaji: 'naitei', meaningId: 'tawaran kerja resmi (job offer)' },
    ],
    interactiveScenario: {
      prompt: 'Anda sudah memiliki pengalaman kerja 2 tahun di Indonesia dan ingin melamar jalur berpengalaman (中途採用) ke perusahaan di Jepang. Dokumen lamaran apa yang umumnya diminta?',
      options: [
        {
          label: '履歴書 (Rirekisho) untuk profil standar DAN 職務経歴書 (Shokumukeirekisho) untuk rincian pengalaman kerja dan proyek',
          isRecommended: true,
          feedback: 'Benar! Kedua dokumen saling melengkapi dalam rekrutmen profesional di Jepang.',
        },
        {
          label: 'Cukup mengirim foto ijazah tanpa penjelasan pengalaman kerja',
          isRecommended: false,
          feedback: 'Perusahaan Jepang membutuhkan rincian riwayat dan tanggung jawab proyek melalui Rirekisho dan Shokumukeirekisho.',
        },
      ],
    },
    miniQuiz: [
      {
        question: 'Apa perbedaan utama antara 履歴書 (Rirekisho) dan 職務経歴書 (Shokumukeirekisho)?',
        options: [
          'Rirekisho adalah profil standar/kronologis singkat, sedangkan Shokumukeirekisho merinci pengalaman kerja, keahlian, dan capaian proyek',
          'Keduanya hanya untuk mahasiswa baru',
          'Shokumukeirekisho adalah surat izin tinggal',
          'Rirekisho hanya untuk kerja paruh waktu',
        ],
        correctIndex: 0,
        explanation: 'Rirekisho memuat profil ringkas standar, sedangkan Shokumukeirekisho memaparkan rekam jejak profesional secara mendalam.',
      },
      {
        question: 'Istilah 内定 (naitei) dalam proses rekrutmen Jepang berarti:',
        options: ['Gagal tes tulis', 'Tawaran penerimaan kerja resmi dari perusahaan', 'Masa cuti tahunan', 'Surat pengunduran diri'],
        correctIndex: 1,
        explanation: '内定 (naitei) adalah tawaran kerja resmi yang menjadi dasar pengurusan izin tinggal kerja (visa).',
      },
    ],
    references: [REFS.jassoJobGuide],
  },
  {
    id: 'culture-labor-rights',
    section: 'workplace',
    title: 'Peraturan Ketenagakerjaan Dasar, Lembur, Cuti & Work-Life Balance',
    subtitle: 'Hak hukum pekerja asing di Jepang menurut MHLW: perlakuan setara, upah lembur, cuti berbayar, dan keseimbangan hidup.',
    learningObjective: 'Mengetahui hak-hak dasar ketenagakerjaan berdasarkan Labor Standards Act Jepang (MHLW) dan memahami perkembangan work-life balance modern.',
    japaneseTerm: '労働基準法・ワークライフバランス',
    reading: 'rōdō kijunhō · wāku raifu baransu',
    factDistinctionNote: 'Seluruh pasal hukum ketenagakerjaan di bawah ini merupakan ketentuan resmi pemerintah Jepang (Ministry of Health, Labour and Welfare / MHLW) yang berlaku sama bagi pekerja Jepang maupun pekerja asing.',
    summary: 'Pekerja asing di Jepang dilindungi oleh hukum ketenagakerjaan yang sama dengan warga lokal—pelajari standar jam kerja, tarif lembur resmi, hak cuti tahunan, dan tempat melapor jika terjadi pelanggaran.',
    explanation: [
      'Banyak pendatang baru mengira hukum ketenagakerjaan Jepang tidak melindungi pekerja asing. Faktanya, Pasal 3 Undang-Undang Standar Ketenagakerjaan Jepang (労働基準法 / Labor Standards Act) secara tegas melarang diskriminasi upah, jam kerja, atau kondisi kerja berdasarkan kewarganegaraan, keyakinan, atau status sosial. Perusahaan wajib memberikan dokumen syarat kerja tertulis (労働条件通知書) mengenai gaji, jam kerja, lokasi, dan ketentuan lembur saat merekrut.',
      'Standar jam kerja hukum di Jepang adalah 8 jam per hari dan 40 jam per minggu, dengan minimal 1 hari libur per minggu. Berdasarkan Pasal 37 MHLW, jika perusahaan meminta kerja melebihi jam standar (dengan perjanjian resmi 36 Agreement), pekerja WAJIB dibayar upah tambahan minimal: +25% untuk lembur biasa (dan +50% untuk lembur melebihi 60 jam dalam sebulan), +35% untuk kerja pada hari libur resmi (法定休日), serta tambahan +25% untuk jam kerja larut malam (pukul 22.00–05.00).',
      'Berdasarkan Pasal 39, pekerja (termasuk karyawan kontrak maupun paruh waktu sesuai proporsi) yang telah bekerja terus-menerus selama 6 bulan dengan tingkat kehadiran minimal 80% berhak atas Cuti Tahunan Berbayar (有給休暇 / yūkyū kyūka) — mulai dari 10 hari untuk pekerja penuh waktu, dan meningkat tiap tahun. Selain itu, pemberi kerja wajib memberikan pemberitahuan minimal 30 hari sebelumnya (atau tunjangan setara 30 hari upah) sebelum melakukan pemutusan hubungan kerja tanpa kesalahan berat, serta wajib melunasi upah tersisa dalam 7 hari jika diminta saat berhenti bekerja (Pasal 23).',
      'Dari sisi budaya kerja, Reformasi Gaya Kerja (働き方改革 / Hatarakikata Kaikaku) sejak 2019 telah mendorong banyak perusahaan Jepang memangkas lembur ekstrem, mewajibkan pengambilan minimal 5 hari cuti berbayar per tahun, dan membuka jam kerja fleksibel (フレックスタイム) atau kerja jarak jauh. Jika menghadapi masalah gaji tidak dibayar atau pelanggaran kontrak, pekerja asing dapat berkonsultasi GRATIS dalam berbagai bahasa di Labor Standards Inspection Office (労働基準監督署) atau layanan konsultasi pekerja asing MHLW.',
    ],
    realLifeContext: 'Sebelum menandatangani kontrak kerja di Jepang, baca cermat 労働条件通知書 (Notice of Employment Terms): periksa gaji pokok (基本給), apakah ada sistem lembur tetap (みなし残業 / fixed overtime), jaminan asuransi sosial (社会保険), dan jumlah hari libur tahunan.',
    caseStudy: {
      situation: 'Anda telah bekerja penuh waktu selama 7 bulan di perusahaan Jepang dengan kehadiran 98% dan ingin mengambil 2 hari cuti berbayar (有給休暇) untuk urusan keluarga.',
      goodAction: 'Ajukan permohonan cuti jauh-jauh hari melalui sistem kantor/atasan agar koordinasi tugas tim berjalan lancar. Hak cuti tahunan Anda dilindungi oleh Pasal 39 Labor Standards Act.',
      why: 'Mengambil cuti tahunan adalah hak hukum resmi sekaligus bagian dari reformasi keseimbangan kerja–hidup di Jepang modern.',
    },
    dos: [
      'Minta dan simpan salinan tertulis dokumen syarat kerja (労働条件通知書) serta slip gaji bulanan (給与明細).',
      'Catat jam kerja dan lembur Anda secara akurat.',
      'Ketahui hak cuti berbayar (有給休暇) dan layanan konsultasi resmi MHLW bila muncul sengketa kerja.',
    ],
    donts: [
      'Jangan menandatangani dokumen kerja yang belum Anda pahami tanpa meminta penjelasan atau waktu membaca.',
      'Jangan menerima praktik "service zangyō" (lembur tanpa dicatat/tanpa bayaran) atau penahanan paspor/Zairyū kādo oleh perusahaan (tindakan ilegal di Jepang).',
    ],
    checklist: [
      'Simpan 労働条件通知書 (syarat kerja tertulis) dan slip gaji bulanan',
      'Pahami batas standar 8 jam/hari · 40 jam/minggu dan tarif lembur +25% / +35%',
      'Catat keberadaan layanan konsultasi pekerja asing MHLW & Labor Standards Inspection Office',
    ],
    relevantVocab: [
      { japanese: '労働基準法', kana: 'ろうどうきじゅんほう', romaji: 'rōdō kijunhō', meaningId: 'UU Standar Ketenagakerjaan Jepang' },
      { japanese: '労働条件通知書', kana: 'ろうどうじょうけんつうちしょ', romaji: 'rōdō jōken tsūchisho', meaningId: 'surat pemberitahuan syarat kerja tertulis' },
      { japanese: '有給休暇', kana: 'ゆうきゅうきゅうか', romaji: 'yūkyū kyūka', meaningId: 'cuti tahunan berbayar' },
      { japanese: '給与明細', kana: 'きゅうよめいさい', romaji: 'kyūyo meisai', meaningId: 'slip rincian gaji' },
    ],
    interactiveScenario: {
      prompt: 'Anda bekerja penuh waktu dan diminta lembur 2 jam melewati standar 8 jam/hari (bukan hari libur/malam). Menurut Pasal 37 Labor Standards Act (MHLW), minimal tambahan upah lembur yang wajib dibayarkan adalah:',
      options: [
        {
          label: 'Minimal +25% di atas tarif upah per jam standar',
          isRecommended: true,
          feedback: 'Benar! Pasal 37 menetapkan minimal +25% untuk lembur biasa, +35% untuk hari libur resmi, dan +25% tambahan untuk kerja malam 22.00–05.00.',
        },
        {
          label: '0% karena lembur di Jepang dianggap sukarela bagi pekerja asing',
          isRecommended: false,
          feedback: 'Salah! Hukum ketenagakerjaan Jepang melindungi pekerja asing secara setara dengan pekerja lokal dan mewajibkan pembayaran upah lembur.',
        },
      ],
    },
    miniQuiz: [
      {
        question: 'Berdasarkan Pasal 39 Labor Standards Act (MHLW), kapan seorang pekerja penuh waktu mulai berhak memperoleh cuti tahunan berbayar (有給休暇)?',
        options: [
          'Setelah bekerja 6 bulan terus-menerus dengan kehadiran minimal 80%',
          'Hanya setelah 5 tahun bekerja',
          'Tidak berlaku bagi pekerja asing',
          'Hanya untuk manajer',
        ],
        correctIndex: 0,
        explanation: 'Pasal 39 memberikan hak 10 hari cuti berbayar awal bagi pekerja penuh waktu setelah 6 bulan kerja dengan kehadiran ≥80%.',
      },
      {
        question: 'Apakah perusahaan di Jepang diperbolehkan menahan paspor atau Zairyū kādo pekerja asing?',
        options: [
          'Boleh untuk keamanan',
          'TIDAK boleh—paspor dan Zairyū kādo wajib dipegang sendiri oleh pekerja; penahanan dokumen pribadi melanggar hukum',
          'Boleh selama masa percobaan',
          'Hanya boleh di pabrik',
        ],
        correctIndex: 1,
        explanation: 'Hukum Jepang mewajibkan penduduk asing membawa sendiri Zairyū kādo dan melarang pemberi kerja menahan paspor maupun kartu izin tinggal.',
      },
    ],
    references: [REFS.mhlwLabor, REFS.mhlwTokyoSpec, REFS.jassoJobGuide],
  },
];
