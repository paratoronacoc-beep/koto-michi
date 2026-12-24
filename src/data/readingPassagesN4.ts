import type { ReadingPassage } from '../types';

export const N4_READING_PASSAGES: ReadingPassage[] = [
  // N4 Passage 1 — Workplace Email (Schedule Change)
  {
    id: 'read-n4-01',
    level: 5,
    jlptLevel: 'N4',
    title: 'N4 #1 — Email Kantor: Perubahan Jadwal Rapat',
    japaneseTitle: '会議の 時間 変更に ついて',
    topic: 'Dunia Kerja',
    genre: 'email',
    estimatedMinutes: 5,
    introId: 'Email bisnis tingkat JLPT N4 yang memadukan sopan santun email Jepang, pola 〜ため / 〜ことになります, dan konfirmasi kehadiran.',
    sentences: [
      {
        id: 'n4-01-s1',
        segments: [
          { text: '営業部', furigana: 'えいぎょうぶ', vocabId: 'g-n4-01-1' },
          { text: 'の みなさま、お疲れ様です。総務の 山田です。' },
        ],
        romaji: 'Eigyoubu no minasama, otsukaresama desu. Soumu no Yamada desu.',
        translationId: 'Rekan-rekan Divisi Penjualan sekalian, terima kasih atas kerja kerasnya. Saya Yamada dari Bagian Umum.',
      },
      {
        id: 'n4-01-s2',
        segments: [
          { text: 'あしたの 午前十時から ' },
          { text: '予定', furigana: 'よてい', vocabId: 'g-n4-01-2' },
          { text: 'していた 会議ですが、部長の 出張が 急に 決まった ため、午後二時に ' },
          { text: '変更', furigana: 'へんこう', vocabId: 'g-n4-01-3' },
          { text: 'に なりました。' },
        ],
        romaji: 'Ashita no gozen juuji kara yotei shite ita kaigi desu ga, buchou no shucchou ga kyuu ni kimatta tame, gogo niji ni henkou ni narimashita.',
        translationId: 'Mengenai rapat yang dijadwalkan besok pukul 10.00 pagi, karena perjalanan dinas kepala divisi diputuskan secara mendadak, jadwalnya diubah menjadi pukul 14.00 siang.',
        grammarNoteId: '〜ため menyatakan penyebab formal; 〜になりました menyatakan perubahan/keputusan yang telah ditetapkan.',
      },
      {
        id: 'n4-01-s3',
        segments: [
          { text: '場所も 三階の 会議室Aから、五階の 会議室Cに 変わりますので、お間違えの ない ように お願いいたします。' },
        ],
        romaji: 'Basho mo sangai no kaigishitsu A kara, gokai no kaigishitsu C ni kawarimasu node, omachigae no nai you ni onegai itashimasu.',
        translationId: 'Lokasinya juga berpindah dari Ruang Rapat A lantai 3 ke Ruang Rapat C lantai 5, jadi harap berhati-hati agar tidak keliru.',
      },
      {
        id: 'n4-01-s4',
        segments: [
          { text: 'もし 午後二時の ' },
          { text: '出席', furigana: 'しゅっせき', vocabId: 'g-n4-01-4' },
          { text: 'が 難しい 方は、きょうの 夕方五時までに メールで ご連絡 ください。' },
        ],
        romaji: 'Moshi gogo niji no shusseki ga muzukashii kata wa, kyou no yuugata goji made ni meeru de gorenraku kudasai.',
        translationId: 'Apabila ada yang kesulitan hadir pukul 14.00, harap menghubungi melalui email paling lambat hari ini pukul 17.00.',
      },
    ],
    glossary: [
      { id: 'g-n4-01-1', word: '営業部', reading: 'えいぎょうぶ', romaji: 'eigyoubu', meaningId: 'divisi penjualan / sales', example: '営業部の会議があります。' },
      { id: 'g-n4-01-2', word: '予定', reading: 'よてい', romaji: 'yotei', meaningId: 'jadwal / rencana', example: '十時から予定していた会議です。' },
      { id: 'g-n4-01-3', word: '変更', reading: 'へんこう', romaji: 'henkou', meaningId: 'perubahan', example: '時間が変更になりました。' },
      { id: 'g-n4-01-4', word: '出席', reading: 'しゅっせき', romaji: 'shusseki', meaningId: 'kehadiran', example: '会議に出席します。' },
    ],
    questions: [
      {
        id: 'q-n4-01-1',
        type: 'reason-purpose',
        promptId: 'Mengapa jadwal rapat diubah?',
        options: ['Karena Ruang Rapat A sedang direnovasi', 'Karena perjalanan dinas kepala divisi diputuskan mendadak', 'Karena banyak staf cuti', 'Karena dokumen rapat belum selesai'],
        correctIndex: 1,
        explanationId: 'Email menyatakan 「部長の出張が急に決まったため」 (karena perjalanan dinas kepala divisi diputuskan mendadak).',
        skillTag: 'reason-purpose',
      },
      {
        id: 'q-n4-01-2',
        type: 'specific-info',
        promptId: 'Di mana dan pukul berapa rapat akan dilaksanakan setelah diubah?',
        options: ['Lantai 3 Ruang A pukul 10.00', 'Lantai 5 Ruang C pukul 14.00', 'Lantai 5 Ruang A pukul 17.00', 'Lantai 3 Ruang C pukul 14.00'],
        correctIndex: 1,
        explanationId: 'Waktu diubah menjadi 午後二時 (14.00) dan tempat pindah ke 五階の会議室C (Ruang Rapat C lantai 5).',
        skillTag: 'specific-info',
      },
      {
        id: 'q-n4-01-3',
        type: 'correct-statement',
        promptId: 'Apa yang harus dilakukan karyawan yang TIDAK bisa hadir pada pukul 14.00?',
        options: ['Datang saja pukul 10.00 pagi', 'Menghubungi via email sebelum hari ini pukul 17.00', 'Menunggu email susulan besok', 'Langsung menemui kepala divisi'],
        correctIndex: 1,
        explanationId: 'Kalimat terakhir: 「きょうの夕方五時までにメールでご連絡ください。」',
        skillTag: 'correct-statement',
      },
    ],
  },

  // N4 Passage 2 — Apartment Notice (Waste Sorting Rules)
  {
    id: 'read-n4-02',
    level: 5,
    jlptLevel: 'N4',
    title: 'N4 #2 — Pengumuman Apartemen: Pemilahan Sampah',
    japaneseTitle: 'ごみ出しの ルールと お願い',
    topic: 'Kehidupan Harian & Budaya',
    genre: 'notice',
    estimatedMinutes: 5,
    introId: 'Pengumuman pengelola apartemen tentang aturan gomi bunbetsu, botol PET, dan jam pembuangan sampah.',
    sentences: [
      {
        id: 'n4-02-s1',
        segments: [
          { text: '最近、ごみ置き場に ' },
          { text: '分別', furigana: 'ぶんべつ', vocabId: 'g-n4-02-1' },
          { text: 'されていない ごみが 増えて います。' },
        ],
        romaji: 'Saikin, gomiokiba ni bunbetsu sarete inai gomi ga fuete imasu.',
        translationId: 'Akhir-akhir ini, sampah yang belum dipilah di tempat pembuangan sampah semakin bertambah.',
        grammarNoteId: '分別されていない memakai bentuk pasif negatif ("yang tidak dipilah").',
      },
      {
        id: 'n4-02-s2',
        segments: [
          { text: '燃えるごみは 月曜日と 木曜日の 朝八時までに 出して ください。前の 日の 夜に 出してはいけません。' },
        ],
        romaji: 'Moeru gomi wa getsuyoubi to mokuyoubi no asa hachiji made ni dashite kudasai. Mae no hi no yoru ni dashite wa ikemasen.',
        translationId: 'Sampah yang dapat dibakar harap dibuang paling lambat pukul 08.00 pagi hari Senin dan Kamis. Tidak boleh membuangnya malam sebelumnya.',
      },
      {
        id: 'n4-02-s3',
        segments: [
          { text: 'ペットボトルは 中を 水で 洗ってから、キャップと ラベルを ' },
          { text: '外して', furigana: 'はずして', vocabId: 'g-n4-02-2' },
          { text: ' ' },
          { text: '資源ごみ', furigana: 'しげんごみ', vocabId: 'g-n4-02-3' },
          { text: 'の 日（水曜日）に 出しましょう。' },
        ],
        romaji: 'Pettobotoru wa naka o mizu de aratte kara, kyappu to raberu o hazushite shigengomi no hi (suiyoubi) ni dashimashou.',
        translationId: 'Untuk botol PET, setelah mencuci bagian dalamnya dengan air, lepaskan tutup dan labelnya lalu buang pada hari sampah daur ulang (Rabu).',
      },
      {
        id: 'n4-02-s4',
        segments: [
          { text: 'ルールを 守らないと、市が ごみを 集めて くれません。みなさんの ご協力を お願いします。' },
        ],
        romaji: 'Ruuru o mamoranai to, shi ga gomi o atsumete kuremasen. Minasan no gokyouryoku o onegai shimasu.',
        translationId: 'Jika aturan tidak dipatuhi, pihak kota tidak akan mengangkut sampahnya. Mohon kerja sama Anda semua.',
      },
    ],
    glossary: [
      { id: 'g-n4-02-1', word: '分別', reading: 'ぶんべつ', romaji: 'bunbetsu', meaningId: 'pemilahan (sampah)', example: 'ごみを正しく分別します。' },
      { id: 'g-n4-02-2', word: '外す', reading: 'はずす', romaji: 'hazusu', meaningId: 'melepaskan / mencopot', example: 'ラベルを外して捨てます。' },
      { id: 'g-n4-02-3', word: '資源ごみ', reading: 'しげんごみ', romaji: 'shigengomi', meaningId: 'sampah daur ulang', example: '水曜日は資源ごみの日です。' },
    ],
    questions: [
      {
        id: 'q-n4-02-1',
        type: 'correct-statement',
        promptId: 'Cara manakah yang BENAR menurut pengumuman apartemen ini?',
        options: ['Membuang sampah bakar pada Minggu malam agar tidak lupa', 'Mencuci botol PET, melepas tutup dan label, lalu membuangnya hari Rabu', 'Mencampur botol PET dengan sampah bakar hari Kamis', 'Membuang sampah bakar pukul 10.00 pagi hari Senin'],
        correctIndex: 1,
        explanationId: 'Pengumuman menjelaskan botol PET dicuci, dilepas tutup dan labelnya, lalu dibuang hari Rabu (資源ごみ).',
        skillTag: 'correct-statement',
      },
      {
        id: 'q-n4-02-2',
        type: 'reason-purpose',
        promptId: 'Apa akibatnya jika aturan pemilahan tidak dipatuhi?',
        options: ['Pengelola akan membayar denda', 'Pihak kota tidak akan mengangkut sampah tersebut', 'Jadwal pindah ke hari Jumat', 'Listrik gedung dipadamkan'],
        correctIndex: 1,
        explanationId: 'Kalimat keempat: 「ルールを守らないと、市がごみを集めてくれません。」',
        skillTag: 'reason-purpose',
      },
    ],
  },

  // N4 Passage 3 — Everyday Explanation (Train Etiquette)
  {
    id: 'read-n4-03',
    level: 5,
    jlptLevel: 'N4',
    title: 'N4 #3 — Penjelasan Budaya: Etika di Kereta Jepang',
    japaneseTitle: '日本の 電車での マナー',
    topic: 'Transportasi & Budaya',
    genre: 'essay',
    estimatedMinutes: 5,
    introId: 'Teks penjelasan kehidupan sehari-hari N4 tentang alasan aturan sopan santun di kereta Jepang menggunakan pola 〜ようにする dan 〜ほうがいい.',
    sentences: [
      {
        id: 'n4-03-s1',
        segments: [
          { text: '日本の 電車は とても 静かだと よく 言われます。' },
        ],
        romaji: 'Nihon no densha wa totemo shizuka da to yoku iwaremasu.',
        translationId: 'Kereta di Jepang sering dikatakan sangat tenang.',
      },
      {
        id: 'n4-03-s2',
        segments: [
          { text: '電車に 乗る ときは、ほかの 人の ' },
          { text: '迷惑', furigana: 'めいわく', vocabId: 'g-n4-03-1' },
          { text: 'に ならない ように、携帯電話を マナーモードに して、通話は しない ように します。' },
        ],
        romaji: 'Densha ni noru toki wa, hoka no hito no meiwaku ni naranai you ni, keitaidenwa o manaamoodo ni shite, tsuuwa wa shinai you ni shimasu.',
        translationId: 'Saat naik kereta, agar tidak mengganggu orang lain, ponsel diatur ke mode senyap dan diusahakan tidak menelepon.',
        grammarNoteId: '〜ないように ("agar tidak...") + 〜ないようにします ("berusaha untuk tidak...").',
      },
      {
        id: 'n4-03-s3',
        segments: [
          { text: 'また、' },
          { text: '優先席', furigana: 'ゆうせんせき', vocabId: 'g-n4-03-2' },
          { text: 'の 近くでは、お年寄りや 体の 不自由な 人に 席を 譲る ことが 大切です。' },
        ],
        romaji: 'Mata, yuusenseki no chikaku de wa, otoshiyori ya karada no fujiyuu na hito ni seki o yuzuru koto ga taisetsu desu.',
        translationId: 'Selain itu, di dekat kursi prioritas, memberikan tempat duduk kepada lansia atau penyandang disabilitas sangat penting.',
      },
      {
        id: 'n4-03-s4',
        segments: [
          { text: '電車が 混んでいる ときは、大きい リュックを 前に 抱えた ほうが いいです。' },
        ],
        romaji: 'Densha ga konde iru toki wa, ookii ryukku o mae ni kakaeta hou ga ii desu.',
        translationId: 'Ketika kereta padat, sebaiknya tas ransel besar dipeluk di depan tubuh.',
      },
    ],
    glossary: [
      { id: 'g-n4-03-1', word: '迷惑', reading: 'めいわく', romaji: 'meiwaku', meaningId: 'gangguan / ketidaknyamanan', example: 'ほかの人の迷惑にならないようにします。' },
      { id: 'g-n4-03-2', word: '優先席', reading: 'ゆうせんせき', romaji: 'yuusenseki', meaningId: 'kursi prioritas', example: '優先席で席を譲ります。' },
    ],
    questions: [
      {
        id: 'q-n4-03-1',
        type: 'specific-info',
        promptId: 'Apa saran penulis ketika membawa ransel besar saat kereta padat (混んでいるとき)?',
        options: ['Meletakkannya di kursi kosong', 'Memeluk atau memindahkannya ke depan tubuh', 'Tetap menggendongnya di punggung', 'Menitipkannya ke masinis'],
        correctIndex: 1,
        explanationId: 'Kalimat keempat: 「大きいリュックを前に抱えたほうがいいです。」',
        skillTag: 'specific-info',
      },
      {
        id: 'q-n4-03-2',
        type: 'vocab-context',
        promptId: 'Apa makna kata 「優先席 (ゆうせんせき)」 dalam konteks bacaan?',
        options: ['Kursi khusus reservasi berbayar', 'Kursi prioritas bagi lansia dan yang membutuhkan', 'Kursi dekat pintu masinis', 'Area berdiri tanpa kursi'],
        correctIndex: 1,
        explanationId: 'Kalimat ketiga menjelaskan konteksnya: memberikan tempat duduk kepada lansia atau penyandang disabilitas.',
        skillTag: 'vocab-context',
      },
    ],
  },

  // N4 Passage 4 — Personal Message (Hokkaido Travel Plan)
  {
    id: 'read-n4-04',
    level: 5,
    jlptLevel: 'N4',
    title: 'N4 #4 — Pesan Perjalanan: Rencana ke Hokkaido',
    japaneseTitle: '北海道 旅行の 計画',
    topic: 'Perjalanan',
    genre: 'message',
    estimatedMinutes: 5,
    introId: 'Pesan pribadi N4 menggunakan bentuk pengandaian 〜たら, 〜つもりです, dan perbandingan opsi penginapan.',
    sentences: [
      {
        id: 'n4-04-s1',
        segments: [
          { text: 'ケンジさん、来月の 北海道 旅行の ホテルを 調べましたよ。' },
        ],
        romaji: 'Kenji-san, raigetsu no Hokkaidou ryokou no hoteru o shirabemashita yo.',
        translationId: 'Kenji, saya sudah mencari informasi hotel untuk perjalanan Hokkaido bulan depan lho.',
      },
      {
        id: 'n4-04-s2',
        segments: [
          { text: '札幌駅の 近くの ホテルは 便利ですが、' },
          { text: '温泉', furigana: 'おんせん', vocabId: 'g-n4-04-1' },
          { text: 'が ありません。' },
        ],
        romaji: 'Sapporo-eki no chikaku no hoteru wa benri desu ga, onsen ga arimasen.',
        translationId: 'Hotel dekat Stasiun Sapporo memang praktis, tetapi tidak memiliki onsen.',
      },
      {
        id: 'n4-04-s3',
        segments: [
          { text: 'バスで 四十分 ぐらい かかりますが、山の 近くの ' },
          { text: '旅館', furigana: 'りょかん', vocabId: 'g-n4-04-2' },
          { text: 'なら、きれいな 温泉に 入る ことが できます。' },
        ],
        romaji: 'Basu de yonjuppun gurai kakarimasu ga, yama no chikaku no ryokan nara, kirei na onsen ni hairu koto ga dekimasu.',
        translationId: 'Memang butuh sekitar 40 menit naik bus, tetapi kalau memilih ryokan dekat gunung, kita bisa berendam di onsen yang indah.',
        grammarNoteId: '〜なら ("kalau memilih...") + 〜ことができます (bisa melakukan).',
      },
      {
        id: 'n4-04-s4',
        segments: [
          { text: 'わたしは 一泊目は ホテルに 泊まって、二泊目は 旅館に 泊まる つもりですが、どう 思いますか。よければ 今週中に ' },
          { text: '予約', furigana: 'よやく', vocabId: 'g-n4-04-3' },
          { text: 'しましょう。' },
        ],
        romaji: 'Watashi wa ippakume wa hoteru ni tomatte, nihakume wa ryokan ni tomaru tsumori desu ga, dou omoimasu ka. Yokereba konshuuchuu ni yoyaku shimashou.',
        translationId: 'Saya berencana menginap malam pertama di hotel dan malam kedua di ryokan, bagaimana menurutmu? Kalau setuju, mari kita pesan dalam minggu ini.',
      },
    ],
    glossary: [
      { id: 'g-n4-04-1', word: '温泉', reading: 'おんせん', romaji: 'onsen', meaningId: 'pemandian air panas alami', example: '旅館で温泉に入ります。' },
      { id: 'g-n4-04-2', word: '旅館', reading: 'りょかん', romaji: 'ryokan', meaningId: 'penginapan tradisional Jepang', example: '山の近くの旅館に泊まります。' },
      { id: 'g-n4-04-3', word: '予約', reading: 'よやく', romaji: 'yoyaku', meaningId: 'reservasi / pemesanan', example: '今週中にホテルを予約します。' },
    ],
    questions: [
      {
        id: 'q-n4-04-1',
        type: 'specific-info',
        promptId: 'Apa usulan rencana menginap dari penulis?',
        options: ['Dua malam penuh di hotel dekat stasiun', 'Malam pertama di hotel, malam kedua di ryokan', 'Dua malam di ryokan dekat gunung', 'Pulang pergi tanpa menginap'],
        correctIndex: 1,
        explanationId: 'Kalimat keempat: 「一泊目はホテルに泊まって、二泊目は旅館に泊まるつもりです」.',
        skillTag: 'specific-info',
      },
      {
        id: 'q-n4-04-2',
        type: 'true-false',
        promptId: 'Benar atau salah: Hotel dekat Stasiun Sapporo memiliki fasilitas onsen alami.',
        options: ['Benar — lengkap dengan onsen', 'Salah — hotel dekat stasiun praktis tetapi tidak memiliki onsen'],
        correctIndex: 1,
        explanationId: 'Kalimat kedua menegaskan 「札幌駅の近くのホテルは便利ですが、温泉がありません。」',
        skillTag: 'true-false',
      },
    ],
  },

  // N4 Passage 5 — Information Retrieval (International Student Consultation)
  {
    id: 'read-n4-05',
    level: 5,
    jlptLevel: 'N4',
    title: 'N4 #5 — Pengumuman Konsultasi Karier Mahasiswa Asing',
    japaneseTitle: '留学生のための 就職 相談会',
    topic: 'Kampus & Karier',
    genre: 'schedule',
    estimatedMinutes: 5,
    introId: 'Soal pencarian informasi N4: memeriksa jadwal konsultasi kerja (就職相談会), syarat berkas, dan batas waktu pendaftaran.',
    sentences: [
      {
        id: 'n4-05-s1',
        segments: [
          { text: '日本の 会社で 働きたい 留学生を 対象に、' },
          { text: '就職', furigana: 'しゅうしょく', vocabId: 'g-n4-05-1' },
          { text: ' 相談会を 開きます。' },
        ],
        romaji: 'Nihon no kaisha de hatarakitai ryuugakusei o taishou ni, shuushoku soudankai o hirakimasu.',
        translationId: 'Kami mengadakan sesi konsultasi pencarian kerja bagi mahasiswa asing yang ingin bekerja di perusahaan Jepang.',
      },
      {
        id: 'n4-05-s2',
        segments: [
          { text: '日時：11月15日（土）13:00〜16:00。場所：学生会館 二階 ホール。参加費：無料。' },
        ],
        romaji: 'Nichiji: Juuichigatsu juugonichi (Do) 13:00-16:00. Basho: Gakusei Kaikan nikai hooru. Sankahi: Muryou.',
        translationId: 'Waktu: Sabtu, 15 November 13.00–16.00. Tempat: Aula Lt. 2 Gedung Mahasiswa. Biaya: Gratis.',
      },
      {
        id: 'n4-05-s3',
        segments: [
          { text: '内容：①' },
          { text: '履歴書', furigana: 'りれきしょ', vocabId: 'g-n4-05-2' },
          { text: 'の 書き方 ②面接の 練習 ③先輩社員の 体験談。' },
        ],
        romaji: 'Naiyou: 1. Rirekisho no kakikata, 2. Mensetsu no renshuu, 3. Senpai shain no taikendan.',
        translationId: 'Materi: 1) Cara menulis CV Jepang (rirekisho), 2) Latihan wawancara, 3) Pengalaman karyawan senior.',
      },
      {
        id: 'n4-05-s4',
        segments: [
          { text: '面接の 練習を 希望する 人は、11月10日までに 大学の ウェブサイトから 申し込んで ください。当日は 学生証を 忘れずに 持って 来て ください。' },
        ],
        romaji: 'Mensetsu no renshuu o kibou suru hito wa, juuichigatsu tooka made ni daigaku no webusaito kara moushikonde kudasai. Toujitsu wa gakuseishou o wasurezu ni motte kite kudasai.',
        translationId: 'Bagi yang menginginkan latihan wawancara, harap mendaftar melalui situs web universitas paling lambat 10 November. Pada hari H, jangan lupa membawa kartu mahasiswa.',
      },
    ],
    glossary: [
      { id: 'g-n4-05-1', word: '就職', reading: 'しゅうしょく', romaji: 'shuushoku', meaningId: 'mendapat / mencari pekerjaan tetap', example: '卒業後に日本で就職したいです。' },
      { id: 'g-n4-05-2', word: '履歴書', reading: 'りれきしょ', romaji: 'rirekisho', meaningId: 'CV / daftar riwayat hidup standar Jepang', example: '履歴書の書き方を習いました。' },
    ],
    questions: [
      {
        id: 'q-n4-05-1',
        type: 'specific-info',
        promptId: 'Kapan batas pendaftaran jika ingin ikut sesi latihan wawancara?',
        options: ['15 November pukul 13.00', '10 November melalui situs web universitas', 'Tidak perlu mendaftar sebelumnya', 'Langsung datang membawa biaya 500 yen'],
        correctIndex: 1,
        explanationId: 'Pengumuman menyatakan 「面接の練習を希望する人は、11月10日までに大学のウェブサイトから申し込んでください。」',
        skillTag: 'info-retrieval',
      },
      {
        id: 'q-n4-05-2',
        type: 'specific-info',
        promptId: 'Apa yang wajib dibawa pada hari pelaksanaan acara (当日)?',
        options: ['Paspor asli', 'Kartu mahasiswa (学生証)', 'Uang tunai 1.000 yen', 'Surat izin kerja'],
        correctIndex: 1,
        explanationId: 'Kalimat terakhir: 「当日は学生証を忘れずに持って来てください。」',
        skillTag: 'specific-info',
      },
    ],
  },

  // N4 Passage 6 — Essay (Cooking for Yourself in Japan)
  {
    id: 'read-n4-06',
    level: 5,
    jlptLevel: 'N4',
    title: 'N4 #6 — Esai Pendek: Sejak Mulai Memasak Sendiri',
    japaneseTitle: '自分で 料理を 始めてから',
    topic: 'Kehidupan Harian',
    genre: 'essay',
    estimatedMinutes: 5,
    introId: 'Esai N4 bergaya refleksi personal yang membandingkan kebiasaan dulu dan sekarang dengan pola 〜てから, 〜ようになった, dan 〜すぎる.',
    sentences: [
      {
        id: 'n4-06-s1',
        segments: [
          { text: '日本に 来た ばかりの ころは、毎日 コンビニの お弁当ばかり 食べて いました。' },
        ],
        romaji: 'Nihon ni kita bakari no koro wa, mainichi konbini no obentou bakari tabete imashita.',
        translationId: 'Ketika baru saja tiba di Jepang, setiap hari saya melulu makan bento dari konbini.',
        grammarNoteId: '〜たばかり ("baru saja") + 〜ばかり ("melulu / hanya itu saja").',
      },
      {
        id: 'n4-06-s2',
        segments: [
          { text: 'とても 便利でしたが、野菜が 足りなくて、食費も 高く なって しまいました。' },
        ],
        romaji: 'Totemo benri deshita ga, yasai ga tarinakute, shokuhi mo takaku natte shimaimashita.',
        translationId: 'Memang sangat praktis, tetapi kekurangan sayur dan biaya makan pun terlanjur membengkak.',
        grammarNoteId: '〜てしまいました menyatakan hasil yang tidak diinginkan / penyesalan.',
      },
      {
        id: 'n4-06-s3',
        segments: [
          { text: 'そこで、三か月 前から 休みの 日に まとめて 料理を 作る ように しました。' },
        ],
        romaji: 'Soko de, sankagetsu mae kara yasumi no hi ni matomete ryouri o tsukuru you ni shimashita.',
        translationId: 'Oleh sebab itu, sejak tiga bulan lalu saya membiasakan diri memasak sekaligus pada hari libur.',
      },
      {
        id: 'n4-06-s4',
        segments: [
          { text: '今では 簡単な 和食も 作れる ように なり、体の ' },
          { text: '調子', furigana: 'ちょうし', vocabId: 'g-n4-06-1' },
          { text: 'も 前より ずっと いいです。' },
        ],
        romaji: 'Ima de wa kantan na washoku mo tsukureru you ni nari, karada no choushi mo mae yori zutto ii desu.',
        translationId: 'Sekarang saya bahkan sudah bisa memasak masakan Jepang sederhana, dan kondisi tubuh pun jauh lebih baik dari sebelumnya.',
      },
    ],
    glossary: [
      { id: 'g-n4-06-1', word: '調子', reading: 'ちょうし', romaji: 'choushi', meaningId: 'kondisi / keadaan tubuh atau mesin', example: '最近、体の調子がいいです。' },
    ],
    questions: [
      {
        id: 'q-n4-06-1',
        type: 'reason-purpose',
        promptId: 'Mengapa penulis memutuskan mulai memasak sendiri?',
        options: ['Karena konbini di dekat rumah tutup', 'Karena makan bento konbini terus membuat kurang sayur dan biaya makan mahal', 'Karena ingin menjadi koki restoran', 'Karena dilarang dokter makan nasi'],
        correctIndex: 1,
        explanationId: 'Kalimat kedua menjelaskan dua alasannya: 野菜が足りなくて (kurang sayur) dan 食費も高くなってしまいました (biaya makan jadi mahal).',
        skillTag: 'reason-purpose',
      },
      {
        id: 'q-n4-06-2',
        type: 'main-idea',
        promptId: 'Perubahan positif apa yang dirasakan penulis saat ini?',
        options: ['Waktu tidurnya berkurang drastis', 'Sudah bisa memasak masakan Jepang sederhana dan kondisi tubuh jauh lebih baik', 'Tidak pernah lagi berbelanja di supermarket', 'Berhenti kuliah untuk fokus memasak'],
        correctIndex: 1,
        explanationId: 'Kalimat terakhir: 「簡単な和食も作れるようになり、体の調子も前よりずっといいです。」',
        skillTag: 'main-idea',
      },
    ],
  },

  // N4 Passage 7 — Workplace Reflection (Internship & Ho-Ren-So)
  {
    id: 'read-n4-07',
    level: 5,
    jlptLevel: 'N4',
    title: 'N4 #7 — Pengalaman Magang: Pentingnya Hō-Ren-Sō',
    japaneseTitle: 'インターンシップで 学んだ こと',
    topic: 'Budaya Kerja',
    genre: 'essay',
    estimatedMinutes: 5,
    introId: 'Bacaan N4 tentang budaya komunikasi kerja Jepang (報連相) dan perbedaan gaya komunikasi saat menghadapi masalah.',
    sentences: [
      {
        id: 'n4-07-s1',
        segments: [
          { text: '夏休みに 二週間、日本の IT会社で インターンシップを ' },
          { text: '経験', furigana: 'けいけん', vocabId: 'g-n4-07-1' },
          { text: 'しました。' },
        ],
        romaji: 'Natsuyasumi ni nishuukan, Nihon no IT-gaisha de intaanshippu o keiken shimashita.',
        translationId: 'Pada liburan musim panas saya menjalani pengalaman magang dua minggu di sebuah perusahaan IT Jepang.',
      },
      {
        id: 'n4-07-s2',
        segments: [
          { text: '一番 印象に 残った のは、「' },
          { text: '報連相', furigana: 'ほうれんそう', vocabId: 'g-n4-07-2' },
          { text: '（報告・連絡・相談）」の 大切さです。' },
        ],
        romaji: 'Ichiban inshou ni nokotta no wa, "Hou-Ren-Sou (houkoku, renraku, soudan)" no taisetsusa desu.',
        translationId: 'Hal yang paling berkesan adalah pentingnya Hō-Ren-Sō (melapor, menginformasikan, berkonsultasi).',
      },
      {
        id: 'n4-07-s3',
        segments: [
          { text: '初めの ころ、分からない ことが あっても 自分で 解決しようと して、時間ばかり かかって しまいました。' },
        ],
        romaji: 'Hajime no koro, wakaranai koto ga atte mo jibun de kaiketsu shiyou to shite, jikan bakari kakatte shimaimashita.',
        translationId: 'Pada awalnya, meski ada hal yang tidak dimengerti, saya berusaha menyelesaikannya sendiri sehingga hanya menghabiskan banyak waktu.',
      },
      {
        id: 'n4-07-s4',
        segments: [
          { text: '先輩に「困った ときは、遅く なる 前に 早めに 相談して いいんですよ」と 言われて、とても 安心しました。' },
        ],
        romaji: 'Senpai ni "Komatta toki wa, osoku naru mae ni hayame ni soudan shite iin desu yo" to iwarete, totemo anshin shimashita.',
        translationId: 'Ketika senior berkata "Kalau kesulitan, tidak apa-apa berkonsultasi lebih awal sebelum terlambat", saya merasa sangat lega.',
        grammarNoteId: '言われて adalah bentuk pasif-te dari 言う ("ketika diberitahu oleh senior").',
      },
    ],
    glossary: [
      { id: 'g-n4-07-1', word: '経験', reading: 'けいけん', romaji: 'keiken', meaningId: 'pengalaman', example: '日本で働く経験ができました。' },
      { id: 'g-n4-07-2', word: '報連相', reading: 'ほうれんそう', romaji: 'hourensou', meaningId: 'Hō-Ren-Sō (lapor, info, konsultasi)', example: '職場では報連相が大切です。' },
    ],
    questions: [
      {
        id: 'q-n4-07-1',
        type: 'specific-info',
        promptId: 'Kesulitan apa yang dialami penulis pada awal magang?',
        options: ['Tidak bisa berbahasa Inggris', 'Mencoba menyelesaikan masalah sendiri terlalu lama tanpa berkonsultasi', 'Selalu datang terlambat ke kantor', 'Tidak diberikan tugas apa pun'],
        correctIndex: 1,
        explanationId: 'Kalimat ketiga: 「自分で解決しようとして、時間ばかりかかってしまいました。」',
        skillTag: 'specific-info',
      },
      {
        id: 'q-n4-07-2',
        type: 'vocab-context',
        promptId: 'Apa pesan senior kepada penulis saat mengalami kesulitan kerja?',
        options: ['Selesaikan diam-diam sampai malam', 'Berkonsultasi lebih awal sebelum terlambat (早めに相談する)', 'Jangan pernah bertanya kepada atasan', 'Tunggu sampai masa magang berakhir'],
        correctIndex: 1,
        explanationId: 'Senior berkata: 「困ったときは、遅くなる前に早めに相談していいんですよ」.',
        skillTag: 'main-idea',
      },
    ],
  },

  // N4 Passage 8 — Health & Clinic Experience
  {
    id: 'read-n4-08',
    level: 5,
    jlptLevel: 'N4',
    title: 'N4 #8 — Pertama Kali ke Klinik di Jepang',
    japaneseTitle: 'はじめて 日本の 病院へ 行った 日',
    topic: 'Kesehatan',
    genre: 'diary',
    estimatedMinutes: 5,
    introId: 'Kisah nyata kehidupan di Jepang saat sakit flu: membawa kartu asuransi (保険証), konsultasi dokter, dan menebus resep di apotek (薬局).',
    sentences: [
      {
        id: 'n4-08-s1',
        segments: [
          { text: 'きのうの 朝から ' },
          { text: '熱', furigana: 'ねつ', vocabId: 'g-n4-08-1' },
          { text: 'が 出て のども 痛かったので、近くの 病院へ 行きました。' },
        ],
        romaji: 'Kinou no asa kara netsu ga dete nodo mo itakatta node, chikaku no byouin e ikimashita.',
        translationId: 'Karena sejak kemarin pagi demam dan tenggorokan juga sakit, saya pergi ke klinik dekat rumah.',
      },
      {
        id: 'n4-08-s2',
        segments: [
          { text: '受付で ' },
          { text: '保険証', furigana: 'ほけんしょう', vocabId: 'g-n4-08-2' },
          { text: 'を 見せて、症状を 書いた 紙を 渡しました。' },
        ],
        romaji: 'Uketsuke de hokenshou o misete, shoujou o kaita kami o watashimashita.',
        translationId: 'Di resepsionis saya menunjukkan kartu asuransi kesehatan dan menyerahkan formulir berisi gejala sakit.',
      },
      {
        id: 'n4-08-s3',
        segments: [
          { text: '先生は やさしい 日本語で 説明して くださったので、よく 分かりました。' },
        ],
        romaji: 'Sensei wa yasashii Nihongo de setsumei shite kudasatta node, yoku wakarimashita.',
        translationId: 'Karena dokter menjelaskan dengan bahasa Jepang yang mudah dipahami, saya mengerti dengan baik.',
        grammarNoteId: '〜てくださった adalah bentuk hormat dari 〜てくれた ("berkenan melakukan untuk saya").',
      },
      {
        id: 'n4-08-s4',
        segments: [
          { text: '帰りに 隣の ' },
          { text: '薬局', furigana: 'やっきょく', vocabId: 'g-n4-08-3' },
          { text: 'で 薬を もらいました。「三日間、食後に 飲んで ください」と 言われました。' },
        ],
        romaji: 'Kaeri ni tonari no yakkyoku de kusuri o moraimashita. "Mikkakan, shokugo ni nonde kudasai" to iwaremashita.',
        translationId: 'Saat pulang saya mengambil obat di apotek sebelah. Saya diberi tahu: "Tolong minum setelah makan selama tiga hari."',
      },
    ],
    glossary: [
      { id: 'g-n4-08-1', word: '熱', reading: 'ねつ', romaji: 'netsu', meaningId: 'demam / suhu panas', example: '朝から熱が出ました。' },
      { id: 'g-n4-08-2', word: '保険証', reading: 'ほけんしょう', romaji: 'hokenshou', meaningId: 'kartu asuransi kesehatan', example: '病院へ行くとき保険証を持って行きます。' },
      { id: 'g-n4-08-3', word: '薬局', reading: 'やっきょく', romaji: 'yakkyoku', meaningId: 'apotek', example: '薬局で薬をもらいます。' },
    ],
    questions: [
      {
        id: 'q-n4-08-1',
        type: 'time-sequence',
        promptId: 'Kapan dan berapa lama obat tersebut harus diminum?',
        options: ['Sebelum makan selama seminggu', 'Setelah makan (食後) selama tiga hari', 'Hanya sebelum tidur selama dua hari', 'Setiap dua jam sekali'],
        correctIndex: 1,
        explanationId: 'Kalimat terakhir: 「三日間、食後に飲んでください」 (selama 3 hari, diminum setelah makan).',
        skillTag: 'time-sequence',
      },
      {
        id: 'q-n4-08-2',
        type: 'specific-info',
        promptId: 'Di mana penulis mengambil obatnya?',
        options: ['Di supermarket stasiun', 'Di apotek sebelah klinik (隣の薬局)', 'Di kantin universitas', 'Di kantor pos'],
        correctIndex: 1,
        explanationId: 'Di Jepang, resep klinik umumnya ditebus terpisah di apotek terdekat (隣の薬局).',
        skillTag: 'specific-info',
      },
    ],
  },

  // N4 Passage 9 — Disaster Preparedness Notice (Info Retrieval)
  {
    id: 'read-n4-09',
    level: 5,
    jlptLevel: 'N4',
    title: 'N4 #9 — Pengumuman Latihan Siaga Bencana Wilayah',
    japaneseTitle: 'ちいきの 防災 訓練の お知らせ',
    topic: 'Keselamatan & Bencana',
    genre: 'notice',
    estimatedMinutes: 5,
    introId: 'Pengumuman resmi tingkat kota tentang latihan kesiapsiagaan gempa bumi (防災訓練) — melatih pemahaman kosakata darurat penting di Jepang.',
    sentences: [
      {
        id: 'n4-09-s1',
        segments: [
          { text: '大きな ' },
          { text: '地震', furigana: 'じしん', vocabId: 'g-n4-09-1' },
          { text: 'に 備えて、今月の 22日（日）午前九時半から 中学校の グラウンドで ' },
          { text: '防災訓練', furigana: 'ぼうさいくんれん', vocabId: 'g-n4-09-2' },
          { text: 'を 行います。' },
        ],
        romaji: 'Ookina jishin ni sonaete, kongetsu no nijuuninichi (Nichi) gozen kujihan kara chuugakkou no guraundo de bousai kunren o okonaimasu.',
        translationId: 'Sebagai persiapan menghadapi gempa besar, latihan kesiapsiagaan bencana akan diadakan pada Minggu tanggal 22 bulan ini pukul 09.30 di lapangan SMP.',
      },
      {
        id: 'n4-09-s2',
        segments: [
          { text: '訓練では、' },
          { text: '避難所', furigana: 'ひなんじょ', vocabId: 'g-n4-09-3' },
          { text: 'までの 道の 確認や、非常食の 試食などが できます。' },
        ],
        romaji: 'Kunren de wa, hinanjo made no michi no kakunin ya, hijoushoku no shishoku nado ga dekimasu.',
        translationId: 'Dalam latihan ini, peserta dapat memeriksa rute menuju tempat evakuasi serta mencicipi makanan darurat.',
      },
      {
        id: 'n4-09-s3',
        segments: [
          { text: '外国人の 住民の 方も ぜひ 参加して ください。英語と やさしい 日本語の 案内も 用意して あります。' },
        ],
        romaji: 'Gaikokujin no juumin no kata mo zehi sanka shite kudasai. Eigo to yasashii Nihongo no annai mo youi shite arimasu.',
        translationId: 'Warga asing pun sangat diharapkan ikut serta. Panduan berbahasa Inggris dan bahasa Jepang sederhana juga sudah disiapkan.',
        grammarNoteId: '〜てあります menyatakan sesuatu telah disiapkan sebelumnya demi tujuan tertentu.',
      },
      {
        id: 'n4-09-s4',
        segments: [
          { text: '強い 雨の 場合は、中学校の 体育館で 行います。動きやすい 服と 靴で お越し ください。' },
        ],
        romaji: 'Tsuyoi ame no baai wa, chuugakkou no taiikukan de okonaimasu. Ugokiyasui fuku to kutsu de okoshi kudasai.',
        translationId: 'Apabila hujan deras, kegiatan dilaksanakan di gedung olahraga SMP. Harap datang mengenakan pakaian dan sepatu yang nyaman untuk bergerak.',
      },
    ],
    glossary: [
      { id: 'g-n4-09-1', word: '地震', reading: 'じしん', romaji: 'jishin', meaningId: 'gempa bumi', example: '大きな地震に備えます。' },
      { id: 'g-n4-09-2', word: '防災訓練', reading: 'ぼうさいくんれん', romaji: 'bousai kunren', meaningId: 'latihan kesiapsiagaan bencana', example: '地域の防災訓練に参加します。' },
      { id: 'g-n4-09-3', word: '避難所', reading: 'ひなんじょ', romaji: 'hinanjo', meaningId: 'tempat evakuasi / pengungsian', example: '近くの避難所を確認します。' },
    ],
    questions: [
      {
        id: 'q-n4-09-1',
        type: 'specific-info',
        promptId: 'Apa yang terjadi jika turun hujan deras pada hari latihan?',
        options: ['Acara dibatalkan sepenuhnya', 'Lokasi dipindahkan ke gedung olahraga SMP (体育館)', 'Acara diundur ke bulan depan', 'Hanya warga lokal yang boleh datang'],
        correctIndex: 1,
        explanationId: 'Kalimat keempat: 「強い雨の場合は、中学校の体育館で行います。」',
        skillTag: 'info-retrieval',
      },
      {
        id: 'q-n4-09-2',
        type: 'true-false',
        promptId: 'Benar atau salah: Warga asing tidak bisa ikut karena hanya ada panduan bahasa Jepang tingkat lanjut.',
        options: ['Benar — tidak ada panduan untuk warga asing', 'Salah — warga asing diundang dan tersedia panduan bahasa Inggris serta bahasa Jepang sederhana'],
        correctIndex: 1,
        explanationId: 'Kalimat ketiga: 「英語とやさしい日本語の案内も用意してあります。」',
        skillTag: 'true-false',
      },
    ],
  },

  // N4 Passage 10 — Study Methods Letter (Habit & Reading)
  {
    id: 'read-n4-10',
    level: 5,
    jlptLevel: 'N4',
    title: 'N4 #10 — Surat Sahabat: Cara Menjaga Kebiasaan Belajar',
    japaneseTitle: '日本語の 勉強 習慣',
    topic: 'Pendidikan & Motivasi',
    genre: 'letter',
    estimatedMinutes: 5,
    introId: 'Bacaan penutup tingkat N4 tentang metode konsistensi belajar bahasa Jepang menggunakan pola 〜続ける, 〜なくてもいい, dan 〜ようにしている.',
    sentences: [
      {
        id: 'n4-10-s1',
        segments: [
          { text: 'アディさん、お久しぶりです。JLPTの 準備は 順調ですか。' },
        ],
        romaji: 'Adi-san, ohisashiburi desu. JLPT no junbi wa junchou desu ka.',
        translationId: 'Adi, lama tidak berjumpa. Apakah persiapan JLPT berjalan lancar?',
      },
      {
        id: 'n4-10-s2',
        segments: [
          { text: 'わたしも 前は 漢字が なかなか 覚えられなくて、やめそうに なった ことが あります。' },
        ],
        romaji: 'Watashi mo mae wa kanji ga nakanaka oboerarenakute, yamesou ni natta koto ga arimasu.',
        translationId: 'Dulu saya juga kesulitan menghafal kanji hingga sempat hampir menyerah.',
        grammarNoteId: 'なかなか〜ない ("tidak kunjung...") + 〜そうになる ("hampir...").',
      },
      {
        id: 'n4-10-s3',
        segments: [
          { text: 'でも、一度に たくさん 覚えようと しなくても いいと 気づいてから、毎日 十五分だけ ' },
          { text: '続ける', furigana: 'つづける', vocabId: 'g-n4-10-1' },
          { text: ' ように しました。' },
        ],
        romaji: 'Demo, ichido ni takusan oboeyou to shinakute mo ii to kizuite kara, mainichi juugofun dake tsuzukeru you ni shimashita.',
        translationId: 'Namun, setelah menyadari bahwa kita tidak harus menghafal banyak sekaligus, saya membiasakan diri terus belajar cukup 15 menit setiap hari.',
      },
      {
        id: 'n4-10-s4',
        segments: [
          { text: '分からない 言葉が あっても すぐ 辞書を 見ずに、まず 文の 流れから 意味を ' },
          { text: '考える', furigana: 'かんがえる', vocabId: 'g-n4-10-2' },
          { text: ' と、読む 力が 伸びますよ。お互い がんばりましょう。' },
        ],
        romaji: 'Wakaranai kotoba ga atte mo sugu jisho o mizu ni, mazu bun no nagare kara imi o kangaeru to, yomu chikara ga nobimasu yo. Otagai ganbarimashou.',
        translationId: 'Meski ada kata yang belum diketahui, kalau tanpa langsung membuka kamus kita menebak maknanya dulu dari alur kalimat, kemampuan membaca akan meningkat lho. Mari kita sama-sama berjuang!',
      },
    ],
    glossary: [
      { id: 'g-n4-10-1', word: '続ける', reading: 'つづける', romaji: 'tsuzukeru', meaningId: 'melanjutkan / konsisten meneruskan', example: '毎日十五分続けるようにしています。' },
      { id: 'g-n4-10-2', word: '考える', reading: 'かんがえる', romaji: 'kangaeru', meaningId: 'berpikir / menimbang', example: '文の流れから意味を考えます。' },
    ],
    questions: [
      {
        id: 'q-n4-10-1',
        type: 'main-idea',
        promptId: 'Strategi belajar apa yang paling disarankan penulis dalam surat ini?',
        options: ['Menghafal 200 kanji dalam satu malam', 'Belajar konsisten 15 menit sehari dan memahami konteks bacaan sebelum membuka kamus', 'Berhenti belajar kanji sampai lulus N5', 'Selalu menerjemahkan setiap kata sebelum membaca kalimat'],
        correctIndex: 1,
        explanationId: 'Penulis menyarankan konsistensi 15 menit setiap hari dan menebak makna dari alur kalimat terlebih dahulu.',
        skillTag: 'main-idea',
      },
      {
        id: 'q-n4-10-2',
        type: 'correct-statement',
        promptId: 'Apa pengalaman penulis sebelumnya saat belajar kanji?',
        options: ['Langsung menguasai semua kanji N4 dalam seminggu', 'Sempat hampir menyerah karena kanji sulit dihafal', 'Tidak pernah belajar untuk JLPT', 'Selalu belajar 5 jam tanpa henti'],
        correctIndex: 1,
        explanationId: 'Kalimat kedua: 「前は漢字がなかなか覚えられなくて、やめそうになったことがあります。」',
        skillTag: 'correct-statement',
      },
    ],
  },
];
