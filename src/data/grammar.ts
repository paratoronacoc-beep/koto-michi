import type { GrammarPoint } from '../types';

export const GRAMMAR_POINTS: GrammarPoint[] = [
  {
    id: 'g-desu',
    unit: 1,
    title: 'Kalimat Dasar: A は B です',
    pattern: '[Topik] は [Keterangan] です。',
    romajiPattern: '[Topik] wa [Keterangan] desu.',
    summaryId: 'Pola paling mendasar untuk menyatakan identitas, profesi, asal, atau sifat secara sopan.',
    explanationId: [
      'Partikel は (ditulis "ha", dibaca "wa") menandai topik yang sedang dibicarakan.',
      'Kata です (desu) menutup kalimat dengan nada sopan (mirip "adalah", meski tidak selalu perlu diterjemahkan).',
      'Untuk menyangkal ("bukan"), ubah です menjadi じゃありません (percakapan sopan) atau ではありません (lebih formal).',
    ],
    formalityNote: 'Bentuk sopan standar (Teineigo) — aman dipakai dengan hampir semua orang.',
    examples: [
      { japanese: 'わたしは がくせいです。', kana: 'わたしは がくせいです。', romaji: 'Watashi wa gakusei desu.', meaningId: 'Saya adalah mahasiswa/pelajar.' },
      { japanese: 'やまださんは いしゃじゃありません。', kana: 'やまださんは いしゃじゃありません。', romaji: 'Yamada-san wa isha ja arimasen.', meaningId: 'Yamada-san bukan dokter.' },
    ],
    checkQuestion: {
      prompt: 'Bagaimana cara mengatakan "Saya bukan guru" secara sopan?',
      options: [
        'わたしは せんせい じゃありません。',
        'わたしを せんせい です。',
        'わたしは せんせい ですか。',
        'わたしに せんせい です。',
      ],
      correctIndex: 0,
      explanation: 'Pola penyangkalan sopan untuk kata benda adalah [Topik] は [Benda] じゃありません.',
    },
  },
  {
    id: 'g-ka',
    unit: 1,
    title: 'Membuat Kalimat Tanya dengan か',
    pattern: '[Kalimat Sopan] + か。',
    romajiPattern: '... desu ka / ... masu ka.',
    summaryId: 'Cukup tambahkan partikel か di akhir kalimat sopan tanpa mengubah urutan kata.',
    explanationId: [
      'Dalam bahasa Jepang, kalimat tanya tidak membalik subjek dan predikat seperti bahasa Inggris.',
      'Pada penulisan resmi bahasa Jepang, tanda tanya (?) bahkan opsional karena か sudah menandakan pertanyaan; intonasi naik ringan di akhir.',
    ],
    formalityNote: 'Tambahkan か pada kalimat berakhiran です atau ます.',
    examples: [
      { japanese: 'インドネシアじんですか。', kana: 'インドネシアじんですか。', romaji: 'Indoneshia-jin desu ka.', meaningId: 'Apakah Anda orang Indonesia?' },
      { japanese: 'これは いくらですか。', kana: 'これは いくらですか。', romaji: 'Kore wa ikura desu ka.', meaningId: 'Ini harganya berapa?' },
    ],
    checkQuestion: {
      prompt: 'Kalimat mana yang benar untuk bertanya "Apakah ini kopi?"',
      options: [
        'これは コーヒーですか。',
        'か これは コーヒーです。',
        'これは か コーヒーです。',
        'コーヒーは これじゃありません。',
      ],
      correctIndex: 0,
      explanation: 'Partikel tanya か selalu ditempatkan di paling akhir kalimat.',
    },
  },
  {
    id: 'g-no',
    unit: 1,
    title: 'Partikel の (Kepemilikan & Keterangan Benda)',
    pattern: '[Pemilik/Kategori] の [Benda]',
    romajiPattern: 'A no B',
    summaryId: 'Menghubungkan dua kata benda: A menerangkan B (kebalikan urutan bahasa Indonesia!).',
    explanationId: [
      'Dalam bahasa Indonesia kita berkata "buku saya" (inti di depan). Dalam bahasa Jepang, kata yang menerangkan selalu di DEPAN: わたしの ほん (saya + の + buku).',
      'Juga dipakai untuk menyatakan asal/institusi: にほんごの せんせい (guru bahasa Jepang), ジャカルタの だいがく (universitas di Jakarta).',
    ],
    formalityNote: 'Berlaku di semua tingkat kesopanan (formal maupun santai).',
    examples: [
      { japanese: 'これは わたしの かばんです。', kana: 'これは わたしの かばんです。', romaji: 'Kore wa watashi no kaban desu.', meaningId: 'Ini adalah tas saya.' },
      { japanese: 'にほんごの ほんを よみます。', kana: 'にほんごの ほんを よみます。', romaji: 'Nihongo no hon o yomimasu.', meaningId: 'Saya membaca buku bahasa Jepang.' },
    ],
    checkQuestion: {
      prompt: 'Urutan yang benar untuk "buku bahasa Jepang" adalah:',
      options: [
        'ほんの にほんご',
        'にほんごの ほん',
        'にほんごは ほん',
        'にほんごを ほん',
      ],
      correctIndex: 1,
      explanation: 'Kata penerang (にほんご) berada di depan partikel の, diikuti benda inti (ほん).',
    },
  },
  {
    id: 'g-wo-verb',
    unit: 2,
    title: 'Urutan Kalimat SOV & Partikel Objek を',
    pattern: '[Subjek] は [Objek] を [Kata Kerja ます]。',
    romajiPattern: '[Subjek] wa [Objek] o [Verb-masu].',
    summaryId: 'Kata kerja bahasa Jepang SELALU berada di akhir kalimat; objek langsung ditandai dengan を (dibaca "o").',
    explanationId: [
      'Jika bahasa Indonesia memakai urutan Subjek–Predikat–Objek ("Saya minum kopi"), bahasa Jepang memakai Subjek–Objek–Predikat ("Saya kopi minum").',
      'Partikel を ditulis dengan hiragana "wo" tetapi selalu dibaca "o".',
    ],
    formalityNote: 'Akhiran 〜ます adalah bentuk sopan kini/akan datang; 〜ません (tidak); 〜ました (sudah/lampau).',
    examples: [
      { japanese: 'わたしは コーヒーを のみます。', kana: 'わたしは コーヒーを のみます。', romaji: 'Watashi wa kōhī o nomimasu.', meaningId: 'Saya minum kopi.' },
      { japanese: 'きのう すしを たべました。', kana: 'きのう すしを たべました。', romaji: 'Kinō sushi o tabemashita.', meaningId: 'Kemarin saya makan sushi.' },
    ],
    checkQuestion: {
      prompt: 'Lengkapi kalimat "Saya membaca buku": わたしは ほん ___ よみます。',
      options: ['は', 'の', 'を', 'か'],
      correctIndex: 2,
      explanation: 'ほん (buku) adalah objek langsung dari よみます (membaca), sehingga memakai partikel を.',
    },
  },
  {
    id: 'g-ni-de',
    unit: 2,
    title: 'Perbedaan Partikel Lokasi に dan で',
    pattern: '[Tempat] で [Aksi]  vs  [Waktu/Tujuan] に [Aksi]',
    romajiPattern: 'de (tempat aksi) vs ni (titik waktu / tujuan / keberadaan)',
    summaryId: 'Gunakan で untuk tempat terjadinya aktivitas; gunakan に untuk waktu spesifik, tujuan, atau keberadaan.',
    explanationId: [
      'Partikel で menandai tempat suatu tindakan dilakukan (makan di restoran, belajar di perpustakaan) atau alat/transportasi (naik kereta = でんしゃで).',
      'Partikel に menandai jam/hari spesifik (ろくじに = pada pukul 6), tujuan pergi (えきに いきます), atau keberadaan benda/orang (あります / います).',
    ],
    formalityNote: 'Pemahaman に vs で adalah kunci terpenting tata bahasa level A1.',
    examples: [
      { japanese: 'としょかんで べんきょうします。', kana: 'としょかんで べんきょうします。', romaji: 'Toshokan de benkyō shimasu.', meaningId: 'Saya belajar di perpustakaan.' },
      { japanese: 'しちじに おきます。', kana: 'しちじに おきます。', romaji: 'Shichiji ni okimasu.', meaningId: 'Saya bangun pada pukul 7.' },
    ],
    checkQuestion: {
      prompt: 'Partikel mana yang tepat untuk "Saya membeli kopi di konbini": コンビニ ___ コーヒーを かいます。',
      options: ['で', 'に', 'の', 'を'],
      correctIndex: 0,
      explanation: 'Karena "membeli" adalah aktivitas yang dilakukan di lokasi tersebut, digunakan partikel で.',
    },
  },
  {
    id: 'g-kudasai',
    unit: 3,
    title: 'Meminta dengan Sopan: 〜を ください & 〜てください',
    pattern: '[Benda] を ください  /  [Kata Kerja bentuk-て] ください',
    romajiPattern: '... o kudasai / ... te kudasai',
    summaryId: 'Ungkapan penting untuk memesan barang atau meminta bantuan/instruksi secara sopan.',
    explanationId: [
      'Gunakan [Benda] を ください saat memesan makanan atau meminta barang (mis. おみずを ください).',
      'Gunakan [Bentuk-て] + ください untuk meminta seseorang melakukan sesuatu dengan sopan (mis. もう いちど いってください = tolong ucapkan sekali lagi; ゆっくり はなしてください = tolong bicara pelan-pelan).',
    ],
    formalityNote: 'Sopan untuk layanan umum & situasi belajar; kepada atasan di kantor gunakan bentuk lebih halus seperti 〜ていただけますか.',
    examples: [
      { japanese: 'ゆっくり はなしてください。', kana: 'ゆっくり はなしてください。', romaji: 'Yukkuri hanashite kudasai.', meaningId: 'Tolong bicara pelan-pelan.' },
      { japanese: 'ここに なまえを かいてください。', kana: 'ここに なまえを かいてください。', romaji: 'Koko ni namae o kaite kudasai.', meaningId: 'Tolong tulis nama di sini.' },
    ],
    checkQuestion: {
      prompt: 'Apa ungkapan yang tepat untuk meminta lawan bicara mengulangi ucapannya?',
      options: [
        'もう いちど いってください。',
        'もう いちど たべてください。',
        'おみずを ください。',
        'さようなら。',
      ],
      correctIndex: 0,
      explanation: 'もう いちど (sekali lagi) + いってください (tolong katakan).',
    },
  },
];
