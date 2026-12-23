import type { KanaItem, SoundRule } from '../types';

const BASIC_COUNTERPARTS: Record<string, string> = {
  ア: 'あ', イ: 'い', ウ: 'う', エ: 'え', オ: 'お',
  カ: 'か', キ: 'き', ク: 'く', ケ: 'け', コ: 'こ',
  サ: 'さ', シ: 'し', ス: 'す', セ: 'せ', ソ: 'そ',
  タ: 'た', チ: 'ち', ツ: 'つ', テ: 'て', ト: 'と',
  ナ: 'な', ニ: 'に', ヌ: 'ぬ', ネ: 'ね', ノ: 'の',
  ハ: 'は', ヒ: 'ひ', フ: 'ふ', ヘ: 'へ', ホ: 'ほ',
  マ: 'ま', ミ: 'み', ム: 'む', メ: 'め', モ: 'も',
  ヤ: 'や', ユ: 'ゆ', ヨ: 'よ',
  ラ: 'ら', リ: 'り', ル: 'る', レ: 'れ', ロ: 'ろ',
  ワ: 'わ', ヲ: 'を', ン: 'ん',
};

const ROW_SOUND_GROUP: Record<string, string> = {
  a: 'a', ka: 'k', sa: 's', ta: 't', na: 'n',
  ha: 'h', ma: 'm', ya: 'y', ra: 'r', wa: 'w',
};

const RAW_KATAKANA_BASIC: KanaItem[] = [
  // Unit 1: Vokal (ア-オ)
  {
    id: 'k-a', char: 'ア', romaji: 'a', script: 'katakana', group: 'basic', row: 'a', rowLabel: 'Vokal (ア–オ)', unitOrder: 1,
    pronunciationId: 'Sama dengan ひらがな あ ("a" pendek dan jelas).',
    mnemonicId: 'Seperti kapak tajam (axe) menghadap ke kanan.',
    exampleWord: { japanese: 'アイスクリーム', kana: 'アイスクリーム', romaji: 'aisukurīmu', meaningId: 'es krim' },
    confusableWith: ['マ', 'ヤ'],
  },
  {
    id: 'k-i', char: 'イ', romaji: 'i', script: 'katakana', group: 'basic', row: 'a', rowLabel: 'Vokal (ア–オ)', unitOrder: 1,
    pronunciationId: 'Sama dengan い ("i").',
    mnemonicId: 'Mirip penyangga lukisan (easel) dengan dua garis miring dan tegak.',
    exampleWord: { japanese: 'インドネシア', kana: 'インドネシア', romaji: 'Indoneshia', meaningId: 'Indonesia' },
    confusableWith: ['ト'],
  },
  {
    id: 'k-u', char: 'ウ', romaji: 'u', script: 'katakana', group: 'basic', row: 'a', rowLabel: 'Vokal (ア–オ)', unitOrder: 1,
    pronunciationId: 'Sama dengan う ("u" dengan bibir rileks).',
    mnemonicId: 'Mirip Katakana ワ tetapi punya satu garis pendek di atas puncak (seperti atap u-kiran).',
    exampleWord: { japanese: 'ウイルス', kana: 'ウイルス', romaji: 'uirusu', meaningId: 'virus' },
    confusableWith: ['ワ', 'フ', 'ラ'],
  },
  {
    id: 'k-e', char: 'エ', romaji: 'e', script: 'katakana', group: 'basic', row: 'a', rowLabel: 'Vokal (ア–オ)', unitOrder: 1,
    pronunciationId: 'Sama dengan え ("e" tegas).',
    mnemonicId: 'Persis huruf kapital "I" lebar seperti pintu lift (elevator).',
    exampleWord: { japanese: 'エレベーター', kana: 'エレベーター', romaji: 'erebētā', meaningId: 'lift / elevator' },
    confusableWith: ['ユ', 'ヨ'],
  },
  {
    id: 'k-o', char: 'オ', romaji: 'o', script: 'katakana', group: 'basic', row: 'a', rowLabel: 'Vokal (ア–オ)', unitOrder: 1,
    pronunciationId: 'Sama dengan お ("o").',
    mnemonicId: 'Seperti penyanyi opera yang membentangkan tangan dengan kaki miring ke kiri.',
    exampleWord: { japanese: 'オレンジ', kana: 'オレンジ', romaji: 'orenji', meaningId: 'jeruk' },
    confusableWith: ['ホ'],
  },

  // Unit 2: Baris K (カ-コ)
  {
    id: 'k-ka', char: 'カ', romaji: 'ka', script: 'katakana', group: 'basic', row: 'ka', rowLabel: 'Baris K (カ–コ)', unitOrder: 2,
    pronunciationId: 'Sama dengan か ("ka").',
    mnemonicId: 'Hampir persis Hiragana か, tetapi bersudut tegas dan tanpa titik di kanan.',
    exampleWord: { japanese: 'カメラ', kana: 'カメラ', romaji: 'kamera', meaningId: 'kamera' },
    confusableWith: ['ク', 'ワ'],
  },
  {
    id: 'k-ki', char: 'キ', romaji: 'ki', script: 'katakana', group: 'basic', row: 'ka', rowLabel: 'Baris K (カ–コ)', unitOrder: 2,
    pronunciationId: 'Sama dengan き ("ki").',
    mnemonicId: 'Bagian atas dari Hiragana き — seperti gerigi kunci (key).',
    exampleWord: { japanese: 'キロ', kana: 'キロ', romaji: 'kiro', meaningId: 'kilo / kilometer' },
    confusableWith: ['チ', 'モ'],
  },
  {
    id: 'k-ku', char: 'ク', romaji: 'ku', script: 'katakana', group: 'basic', row: 'ka', rowLabel: 'Baris K (カ–コ)', unitOrder: 2,
    pronunciationId: 'Sama dengan く ("ku").',
    mnemonicId: 'Seperti angka 7 melengkung yang punya garis pendek di sisi kiri atas.',
    exampleWord: { japanese: 'クラス', kana: 'クラス', romaji: 'kurasu', meaningId: 'kelas' },
    confusableWith: ['ケ', 'タ', 'ワ'],
  },
  {
    id: 'k-ke', char: 'ケ', romaji: 'ke', script: 'katakana', group: 'basic', row: 'ka', rowLabel: 'Baris K (カ–コ)', unitOrder: 2,
    pronunciationId: 'Sama dengan け ("ke").',
    mnemonicId: 'Mirip huruf "K" yang diputar miring ke kiri.',
    exampleWord: { japanese: 'ケーキ', kana: 'ケーキ', romaji: 'kēki', meaningId: 'kue (cake)' },
    confusableWith: ['ク', 'タ'],
  },
  {
    id: 'k-ko', char: 'コ', romaji: 'ko', script: 'katakana', group: 'basic', row: 'ka', rowLabel: 'Baris K (カ–コ)', unitOrder: 2,
    pronunciationId: 'Sama dengan こ ("ko").',
    mnemonicId: 'Seperti dua sudut kotak (corner) yang terbuka ke kiri.',
    exampleWord: { japanese: 'コーヒー', kana: 'コーヒー', romaji: 'kōhī', meaningId: 'kopi' },
    confusableWith: ['ユ', 'ヨ'],
  },

  // Unit 3: Baris S (サ-ソ)
  {
    id: 'k-sa', char: 'サ', romaji: 'sa', script: 'katakana', group: 'basic', row: 'sa', rowLabel: 'Baris S (サ–ソ)', unitOrder: 3,
    pronunciationId: 'Sama dengan さ ("sa").',
    mnemonicId: 'Seperti pelana (saddle) dengan dua tiang vertikal; tiang kanan melengkung panjang.',
    exampleWord: { japanese: 'サラダ', kana: 'サラダ', romaji: 'sarada', meaningId: 'salad' },
    confusableWith: ['セ'],
  },
  {
    id: 'k-shi', char: 'シ', romaji: 'shi', script: 'katakana', group: 'basic', row: 'sa', rowLabel: 'Baris S (サ–ソ)', unitOrder: 3,
    pronunciationId: 'Sama dengan し ("syi").',
    mnemonicId: 'HATI-HATI: Dua titik kiri tersusun VERTIKAL (atas-bawah), garis panjang ditarik dari BAWAH ke ATAS-KANAN.',
    exampleWord: { japanese: 'シャツ', kana: 'シャツ', romaji: 'shatsu', meaningId: 'kemeja' },
    confusableWith: ['ツ', 'ソ', 'ン'],
    notesId: 'Kunci membedakan シ vs ツ: pada シ (shi), kedua titik berjajar vertikal di kiri dan garis ke-3 menyapu ke atas.',
  },
  {
    id: 'k-su', char: 'ス', romaji: 'su', script: 'katakana', group: 'basic', row: 'sa', rowLabel: 'Baris S (サ–ソ)', unitOrder: 3,
    pronunciationId: 'Sama dengan す ("su").',
    mnemonicId: 'Seperti peselancar (surfer) meluncur cepat ke kiri dengan kaki menendang ke kanan.',
    exampleWord: { japanese: 'スマートフォン', kana: 'スマートフォン', romaji: 'sumātofon', meaningId: 'ponsel pintar (smartphone)' },
    confusableWith: ['ヌ', 'フ'],
  },
  {
    id: 'k-se', char: 'セ', romaji: 'se', script: 'katakana', group: 'basic', row: 'sa', rowLabel: 'Baris S (サ–ソ)', unitOrder: 3,
    pronunciationId: 'Sama dengan せ ("se").',
    mnemonicId: 'Versi bersudut tajam dari Hiragana せ (hanya 2 goresan).',
    exampleWord: { japanese: 'セーター', kana: 'セーター', romaji: 'sētā', meaningId: 'sweter' },
    confusableWith: ['ヒ'],
  },
  {
    id: 'k-so', char: 'ソ', romaji: 'so', script: 'katakana', group: 'basic', row: 'sa', rowLabel: 'Baris S (サ–ソ)', unitOrder: 3,
    pronunciationId: 'Sama dengan そ ("so").',
    mnemonicId: 'HATI-HATI: Satu titik turun di kiri atas, garis ke-2 ditarik dari ATAS ke BAWAH-KIRI (seperti ツ tanpa satu titik).',
    exampleWord: { japanese: 'ソファ', kana: 'ソファ', romaji: 'sofa', meaningId: 'sofa' },
    confusableWith: ['ン', 'ツ', 'シ'],
    notesId: 'Bandingkan ソ (goresan ke-2 dari atas ke bawah) vs ン (goresan ke-2 dari bawah ke atas).',
  },

  // Unit 4: Baris T (タ-ト)
  {
    id: 'k-ta', char: 'タ', romaji: 'ta', script: 'katakana', group: 'basic', row: 'ta', rowLabel: 'Baris T (タ–ト)', unitOrder: 4,
    pronunciationId: 'Sama dengan た ("ta").',
    mnemonicId: 'Mirip ク yang ditambah satu garis kecil di tengah (seperti label harga / tag).',
    exampleWord: { japanese: 'タクシー', kana: 'タクシー', romaji: 'takushī', meaningId: 'taksi' },
    confusableWith: ['ク', 'ヌ'],
  },
  {
    id: 'k-chi', char: 'チ', romaji: 'chi', script: 'katakana', group: 'basic', row: 'ta', rowLabel: 'Baris T (タ–ト)', unitOrder: 4,
    pronunciationId: 'Sama dengan ち ("ci").',
    mnemonicId: 'Seperti pemimpin sorak (cheerleader) merentangkan tangan dengan topi miring.',
    exampleWord: { japanese: 'チケット', kana: 'チケット', romaji: 'chiketto', meaningId: 'tiket' },
    confusableWith: ['テ', 'キ'],
  },
  {
    id: 'k-tsu', char: 'ツ', romaji: 'tsu', script: 'katakana', group: 'basic', row: 'ta', rowLabel: 'Baris T (タ–ト)', unitOrder: 4,
    pronunciationId: 'Sama dengan つ ("tsu").',
    mnemonicId: 'HATI-HATI: Dua titik atas berjajar HORIZONTAL (kiri-kanan), garis ke-3 turun dari ATAS ke BAWAH-KIRI.',
    exampleWord: { japanese: 'ツアー', kana: 'ツアー', romaji: 'tsuā', meaningId: 'tur wisata' },
    confusableWith: ['シ', 'ソ', 'ン'],
    notesId: 'Versi kecilnya (ッ) berfungsi sebagai sokuon (jeda konsonan ganda) seperti チケット (chiketto).',
  },
  {
    id: 'k-te', char: 'テ', romaji: 'te', script: 'katakana', group: 'basic', row: 'ta', rowLabel: 'Baris T (タ–ト)', unitOrder: 4,
    pronunciationId: 'Sama dengan て ("te").',
    mnemonicId: 'Dua garis horizontal dengan satu kaki melengkung seperti tiang telepon (te-lephone).',
    exampleWord: { japanese: 'テレビ', kana: 'テレビ', romaji: 'terebi', meaningId: 'televisi' },
    confusableWith: ['チ', 'ラ'],
  },
  {
    id: 'k-to', char: 'ト', romaji: 'to', script: 'katakana', group: 'basic', row: 'ta', rowLabel: 'Baris T (タ–ト)', unitOrder: 4,
    pronunciationId: 'Sama dengan と ("to").',
    mnemonicId: 'Seperti tiang totem tegak dengan satu cabang kecil mengarah ke kanan bawah.',
    exampleWord: { japanese: 'トイレ', kana: 'トイレ', romaji: 'toire', meaningId: 'toilet' },
    confusableWith: ['イ'],
  },

  // Unit 5: Baris N (ナ-ノ)
  {
    id: 'k-na', char: 'ナ', romaji: 'na', script: 'katakana', group: 'basic', row: 'na', rowLabel: 'Baris N (ナ–ノ)', unitOrder: 5,
    pronunciationId: 'Sama dengan な ("na").',
    mnemonicId: 'Tanda silang rapi dengan kaki melengkung ke kiri (mirip pisau / knife).',
    exampleWord: { japanese: 'ナイフ', kana: 'ナイフ', romaji: 'naifu', meaningId: 'pisau' },
    confusableWith: ['メ', 'チ'],
  },
  {
    id: 'k-ni', char: 'ニ', romaji: 'ni', script: 'katakana', group: 'basic', row: 'na', rowLabel: 'Baris N (ナ–ノ)', unitOrder: 5,
    pronunciationId: 'Sama dengan に ("ni").',
    mnemonicId: 'Persis kanji angka dua (二 = ni): dua garis datar, garis bawah lebih panjang.',
    exampleWord: { japanese: 'ニュース', kana: 'ニュース', romaji: 'nyūsu', meaningId: 'berita (news)' },
    confusableWith: ['ミ', 'コ'],
  },
  {
    id: 'k-nu', char: 'ヌ', romaji: 'nu', script: 'katakana', group: 'basic', row: 'na', rowLabel: 'Baris N (ナ–ノ)', unitOrder: 5,
    pronunciationId: 'Sama dengan ぬ ("nu").',
    mnemonicId: 'Seperti ス yang bagian bawahnya ditembus garis silang.',
    exampleWord: { japanese: 'ヌードル', kana: 'ヌードル', romaji: 'nūdoru', meaningId: 'mi (noodle)' },
    confusableWith: ['ス', 'タ'],
  },
  {
    id: 'k-ne', char: 'ネ', romaji: 'ne', script: 'katakana', group: 'basic', row: 'na', rowLabel: 'Baris N (ナ–ノ)', unitOrder: 5,
    pronunciationId: 'Sama dengan ね ("ne").',
    mnemonicId: 'Bentuknya seperti sarang (nest) di cabang pohon dengan 4 goresan.',
    exampleWord: { japanese: 'ネクタイ', kana: 'ネクタイ', romaji: 'nekutai', meaningId: 'dasi' },
    confusableWith: ['ホ'],
  },
  {
    id: 'k-no', char: 'ノ', romaji: 'no', script: 'katakana', group: 'basic', row: 'na', rowLabel: 'Baris N (ナ–ノ)', unitOrder: 5,
    pronunciationId: 'Sama dengan の ("no").',
    mnemonicId: 'Satu garis miring sederhana — seperti garis diagonal pada tanda "No".',
    exampleWord: { japanese: 'ノート', kana: 'ノート', romaji: 'nōto', meaningId: 'buku catatan (notebook)' },
    confusableWith: ['メ', 'ソ'],
  },

  // Unit 6: Baris H (ハ-ホ)
  {
    id: 'k-ha', char: 'ハ', romaji: 'ha', script: 'katakana', group: 'basic', row: 'ha', rowLabel: 'Baris H (ハ–ホ)', unitOrder: 6,
    pronunciationId: 'Sama dengan は ("ha").',
    mnemonicId: 'Dua garis miring terbuka ke bawah seperti tenda atau kanji delapan (八 = hachi).',
    exampleWord: { japanese: 'ハンバーガー', kana: 'ハンバーガー', romaji: 'hanbāgā', meaningId: 'hamburger' },
  },
  {
    id: 'k-hi', char: 'ヒ', romaji: 'hi', script: 'katakana', group: 'basic', row: 'ha', rowLabel: 'Baris H (ハ–ホ)', unitOrder: 6,
    pronunciationId: 'Sama dengan ひ ("hi").',
    mnemonicId: 'Seperti hak sepatu (heel) dengan satu garis pendek di kiri atas.',
    exampleWord: { japanese: 'ヒント', kana: 'ヒント', romaji: 'hinto', meaningId: 'petunjuk (hint)' },
    confusableWith: ['セ', 'レ'],
  },
  {
    id: 'k-fu', char: 'フ', romaji: 'fu', script: 'katakana', group: 'basic', row: 'ha', rowLabel: 'Baris H (ハ–ホ)', unitOrder: 6,
    pronunciationId: 'Sama dengan ふ ("fu/hu" lembut lewat kedua bibir).',
    mnemonicId: 'Satu goresan menyudut kanan lalu turun melengkung seperti angka 7.',
    exampleWord: { japanese: 'フォーク', kana: 'フォーク', romaji: 'fōku', meaningId: 'garpu (fork)' },
    confusableWith: ['ワ', 'ウ', 'ラ'],
  },
  {
    id: 'k-he', char: 'ヘ', romaji: 'he', script: 'katakana', group: 'basic', row: 'ha', rowLabel: 'Baris H (ハ–ホ)', unitOrder: 6,
    pronunciationId: 'Sama dengan へ ("he").',
    mnemonicId: 'Hampir identik dengan Hiragana へ, hanya sedikit lebih tajam sudutnya.',
    exampleWord: { japanese: 'ヘルメット', kana: 'ヘルメット', romaji: 'herumetto', meaningId: 'helm' },
  },
  {
    id: 'k-ho', char: 'ホ', romaji: 'ho', script: 'katakana', group: 'basic', row: 'ha', rowLabel: 'Baris H (ハ–ホ)', unitOrder: 6,
    pronunciationId: 'Sama dengan ほ ("ho").',
    mnemonicId: 'Tanda salib dengan dua kaki kecil di kiri dan kanan seperti pohon natal (ho-ly tree).',
    exampleWord: { japanese: 'ホテル', kana: 'ホテル', romaji: 'hoteru', meaningId: 'hotel' },
    confusableWith: ['オ'],
  },

  // Unit 7: Baris M (マ-モ)
  {
    id: 'k-ma', char: 'マ', romaji: 'ma', script: 'katakana', group: 'basic', row: 'ma', rowLabel: 'Baris M (マ–モ)', unitOrder: 7,
    pronunciationId: 'Sama dengan ま ("ma").',
    mnemonicId: 'Garis siku miring ke kiri bawah lalu ditutup satu titik/garis pendek (mirip ア tanpa tiang panjang).',
    exampleWord: { japanese: 'マンション', kana: 'マンション', romaji: 'manshon', meaningId: 'apartemen beton modern' },
    confusableWith: ['ア', 'ム'],
  },
  {
    id: 'k-mi', char: 'ミ', romaji: 'mi', script: 'katakana', group: 'basic', row: 'ma', rowLabel: 'Baris M (マ–モ)', unitOrder: 7,
    pronunciationId: 'Sama dengan み ("mi").',
    mnemonicId: 'Tiga garis miring sejajar seperti tiga kumis kucing (mi-aw).',
    exampleWord: { japanese: 'ミルク', kana: 'ミルク', romaji: 'miruku', meaningId: 'susu (milk)' },
    confusableWith: ['ニ', 'シ'],
  },
  {
    id: 'k-mu', char: 'ム', romaji: 'mu', script: 'katakana', group: 'basic', row: 'ma', rowLabel: 'Baris M (マ–モ)', unitOrder: 7,
    pronunciationId: 'Sama dengan む ("mu").',
    mnemonicId: 'Berbentuk segitiga terbuka ke kanan atas seperti moncong sapi "muu".',
    exampleWord: { japanese: 'ゲーム', kana: 'ゲーム', romaji: 'gēmu', meaningId: 'gim / permainan' },
    confusableWith: ['マ'],
  },
  {
    id: 'k-me', char: 'メ', romaji: 'me', script: 'katakana', group: 'basic', row: 'ma', rowLabel: 'Baris M (マ–モ)', unitOrder: 7,
    pronunciationId: 'Sama dengan め ("me").',
    mnemonicId: 'Garis miring panjang disilang garis pendek (mirip tanda silang / me-nyilang).',
    exampleWord: { japanese: 'メニュー', kana: 'メニュー', romaji: 'menyū', meaningId: 'menu' },
    confusableWith: ['ナ', 'ノ'],
  },
  {
    id: 'k-mo', char: 'モ', romaji: 'mo', script: 'katakana', group: 'basic', row: 'ma', rowLabel: 'Baris M (マ–モ)', unitOrder: 7,
    pronunciationId: 'Sama dengan も ("mo").',
    mnemonicId: 'Versi kotak bersudut dari Hiragana も (dua garis datar + satu sudut L di tengah).',
    exampleWord: { japanese: 'メモ', kana: 'メモ', romaji: 'memo', meaningId: 'catatan singkat (memo)' },
    confusableWith: ['キ'],
  },

  // Unit 8: Baris Y (ヤ・ユ・ヨ)
  {
    id: 'k-ya', char: 'ヤ', romaji: 'ya', script: 'katakana', group: 'basic', row: 'ya', rowLabel: 'Baris Y (ヤ–ヨ)', unitOrder: 8,
    pronunciationId: 'Sama dengan や ("ya").',
    mnemonicId: 'Versi bersudut tajam dari Hiragana や tanpa titik tambahan.',
    exampleWord: { japanese: 'シャツ', kana: 'シャツ', romaji: 'shatsu', meaningId: 'kemeja (memakai ャ kecil)' },
    confusableWith: ['ア'],
  },
  {
    id: 'k-yu', char: 'ユ', romaji: 'yu', script: 'katakana', group: 'basic', row: 'ya', rowLabel: 'Baris Y (ヤ–ヨ)', unitOrder: 8,
    pronunciationId: 'Sama dengan ゆ ("yu").',
    mnemonicId: 'Seperti コ dengan garis bawah yang memanjang melewati sisi kanan (mirip periskop U-boat).',
    exampleWord: { japanese: 'ユニーク', kana: 'ユニーク', romaji: 'yunīku', meaningId: 'unik' },
    confusableWith: ['コ', 'ヨ'],
  },
  {
    id: 'k-yo', char: 'ヨ', romaji: 'yo', script: 'katakana', group: 'basic', row: 'ya', rowLabel: 'Baris Y (ヤ–ヨ)', unitOrder: 8,
    pronunciationId: 'Sama dengan よ ("yo").',
    mnemonicId: 'Seperti huruf E yang terbalik menghadap ke kiri (3 garis datar tertutup di kanan).',
    exampleWord: { japanese: 'ヨーグルト', kana: 'ヨーグルト', romaji: 'yōguruto', meaningId: 'yogurt' },
    confusableWith: ['コ', 'ユ'],
  },

  // Unit 9: Baris R (ラ-ロ)
  {
    id: 'k-ra', char: 'ラ', romaji: 'ra', script: 'katakana', group: 'basic', row: 'ra', rowLabel: 'Baris R (ラ–ロ)', unitOrder: 9,
    pronunciationId: 'Sama dengan ら ("ra/la" ringan).',
    mnemonicId: 'Seperti フ yang memakai topi garis datar di atasnya.',
    exampleWord: { japanese: 'ラーメン', kana: 'ラーメン', romaji: 'rāmen', meaningId: 'ramen' },
    confusableWith: ['フ', 'テ', 'ウ'],
  },
  {
    id: 'k-ri', char: 'リ', romaji: 'ri', script: 'katakana', group: 'basic', row: 'ra', rowLabel: 'Baris R (ラ–ロ)', unitOrder: 9,
    pronunciationId: 'Sama dengan り ("ri/li" ringan).',
    mnemonicId: 'Hampir sama dengan Hiragana り, tetapi lebih lurus dan kaku.',
    exampleWord: { japanese: 'リサイクル', kana: 'リサイクル', romaji: 'risaikuru', meaningId: 'daur ulang (recycle)' },
    confusableWith: ['ソ', 'ン'],
  },
  {
    id: 'k-ru', char: 'ル', romaji: 'ru', script: 'katakana', group: 'basic', row: 'ra', rowLabel: 'Baris R (ラ–ロ)', unitOrder: 9,
    pronunciationId: 'Sama dengan る ("ru/lu" ringan).',
    mnemonicId: 'Dua kaki terpisah: garis kiri melengkung ke kiri, garis kanan membentuk sudut L ke atas (roots).',
    exampleWord: { japanese: 'ルール', kana: 'ルール', romaji: 'rūru', meaningId: 'aturan (rule)' },
    confusableWith: ['レ'],
  },
  {
    id: 'k-re', char: 'レ', romaji: 're', script: 'katakana', group: 'basic', row: 'ra', rowLabel: 'Baris R (ラ–ロ)', unitOrder: 9,
    pronunciationId: 'Sama dengan れ ("re/le" ringan).',
    mnemonicId: 'Hanya sisi kanan dari ル — seperti tanda centang tajam (ready!).',
    exampleWord: { japanese: 'レストラン', kana: 'レストラン', romaji: 'resutoran', meaningId: 'restoran' },
    confusableWith: ['ル', 'ヒ'],
  },
  {
    id: 'k-ro', char: 'ロ', romaji: 'ro', script: 'katakana', group: 'basic', row: 'ra', rowLabel: 'Baris R (ラ–ロ)', unitOrder: 9,
    pronunciationId: 'Sama dengan ろ ("ro/lo" ringan).',
    mnemonicId: 'Kotak persegi sempurna (3 goresan) seperti layar kepala robot.',
    exampleWord: { japanese: 'ロボット', kana: 'ロボット', romaji: 'robotto', meaningId: 'robot' },
    confusableWith: ['コ'],
  },

  // Unit 10: Baris W & N (ワ・ヲ・ン)
  {
    id: 'k-wa', char: 'ワ', romaji: 'wa', script: 'katakana', group: 'basic', row: 'wa', rowLabel: 'Baris W & N (ワ–ン)', unitOrder: 10,
    pronunciationId: 'Sama dengan わ ("wa").',
    mnemonicId: 'Seperti ウ tanpa garis kecil di puncaknya — seperti gelas anggur (wine).',
    exampleWord: { japanese: 'ワイン', kana: 'ワイン', romaji: 'wain', meaningId: 'anggur (wine)' },
    confusableWith: ['ウ', 'フ', 'ク'],
  },
  {
    id: 'k-wo', char: 'ヲ', romaji: 'o', script: 'katakana', group: 'basic', row: 'wa', rowLabel: 'Baris W & N (ワ–ン)', unitOrder: 10,
    pronunciationId: 'Diucapkan "o" (sangat jarang muncul di teks modern kecuali gaya tipografi atau telegram lama).',
    mnemonicId: 'Mirip ラ ditambah satu garis datar di tengah.',
    exampleWord: { japanese: 'ヲタク', kana: 'ヲタク', romaji: 'otaku', meaningId: 'penggemar fanatik (gaya penulisan slang)' },
  },
  {
    id: 'k-n', char: 'ン', romaji: 'n', script: 'katakana', group: 'basic', row: 'wa', rowLabel: 'Baris W & N (ワ–ン)', unitOrder: 10,
    pronunciationId: 'Sama dengan ん (konsonan nasal 1 ketukan penuh).',
    mnemonicId: 'HATI-HATI: Satu titik datar di kiri atas, garis ke-2 menyapu dari BAWAH ke ATAS-KANAN (seperti シ dengan satu titik).',
    exampleWord: { japanese: 'コンピューター', kana: 'コンピューター', romaji: 'konpyūtā', meaningId: 'komputer' },
    confusableWith: ['ソ', 'シ', 'ツ'],
    notesId: 'Ingat pasangan arah goresan: シ & ン menyapu ke ATAS (horizontal); ツ & ソ menyapu ke BAWAH (vertikal).',
  },
];

export const KATAKANA_BASIC: KanaItem[] = RAW_KATAKANA_BASIC.map((item) => ({
  ...item,
  modification: 'none',
  soundGroup: item.char === 'ン' ? 'n-mora' : (ROW_SOUND_GROUP[item.row] ?? item.row),
  level: 'beginner',
  counterpart: BASIC_COUNTERPARTS[item.char],
}));

// =========================================================================
// PHASE 2 — KATAKANA DAKUTEN (20 Karakter: Baris G, Z, D, B)
// =========================================================================
export const KATAKANA_DAKUTEN_ONLY: KanaItem[] = [
  { id: 'k-ga', char: 'ガ', romaji: 'ga', script: 'katakana', group: 'dakuten', row: 'ga', rowLabel: 'Baris G (ガ–ゴ)', unitOrder: 11, baseCharacter: 'カ', baseRomaji: 'ka', modification: 'dakuten', soundGroup: 'g', level: 'beginner', counterpart: 'が', pronunciationId: 'カ + dakuten (゛) → "ga".', mnemonicId: 'カ (ka) + ゛ di kanan atas → ga.', exampleWord: { japanese: 'ガス', kana: 'ガス', romaji: 'gasu', meaningId: 'gas' }, confusableWith: ['カ'] },
  { id: 'k-gi', char: 'ギ', romaji: 'gi', script: 'katakana', group: 'dakuten', row: 'ga', rowLabel: 'Baris G (ガ–ゴ)', unitOrder: 11, baseCharacter: 'キ', baseRomaji: 'ki', modification: 'dakuten', soundGroup: 'g', level: 'beginner', counterpart: 'ぎ', pronunciationId: 'キ + dakuten (゛) → "gi".', mnemonicId: 'キ (ki) + ゛ → gi.', exampleWord: { japanese: 'ギター', kana: 'ギター', romaji: 'gitā', meaningId: 'gitar' }, confusableWith: ['キ'] },
  { id: 'k-gu', char: 'グ', romaji: 'gu', script: 'katakana', group: 'dakuten', row: 'ga', rowLabel: 'Baris G (ガ–ゴ)', unitOrder: 11, baseCharacter: 'ク', baseRomaji: 'ku', modification: 'dakuten', soundGroup: 'g', level: 'beginner', counterpart: 'ぐ', pronunciationId: 'ク + dakuten (゛) → "gu".', mnemonicId: 'ク (ku) + ゛ → gu.', exampleWord: { japanese: 'グループ', kana: 'グループ', romaji: 'gurūpu', meaningId: 'grup / kelompok' }, confusableWith: ['ク', 'ダ'] },
  { id: 'k-ge', char: 'ゲ', romaji: 'ge', script: 'katakana', group: 'dakuten', row: 'ga', rowLabel: 'Baris G (ガ–ゴ)', unitOrder: 11, baseCharacter: 'ケ', baseRomaji: 'ke', modification: 'dakuten', soundGroup: 'g', level: 'beginner', counterpart: 'げ', pronunciationId: 'ケ + dakuten (゛) → "ge".', mnemonicId: 'ケ (ke) + ゛ → ge.', exampleWord: { japanese: 'ゲーム', kana: 'ゲーム', romaji: 'gēmu', meaningId: 'gim / game' }, confusableWith: ['ケ'] },
  { id: 'k-go', char: 'ゴ', romaji: 'go', script: 'katakana', group: 'dakuten', row: 'ga', rowLabel: 'Baris G (ガ–ゴ)', unitOrder: 11, baseCharacter: 'コ', baseRomaji: 'ko', modification: 'dakuten', soundGroup: 'g', level: 'beginner', counterpart: 'ご', pronunciationId: 'コ + dakuten (゛) → "go".', mnemonicId: 'コ (ko) + ゛ → go.', exampleWord: { japanese: 'ゴミ', kana: 'ゴミ', romaji: 'gomi', meaningId: 'sampah (sering ditulis ごみ / ゴミ)' }, confusableWith: ['コ'] },

  { id: 'k-za', char: 'ザ', romaji: 'za', script: 'katakana', group: 'dakuten', row: 'za', rowLabel: 'Baris Z (ザ–ゾ)', unitOrder: 12, baseCharacter: 'サ', baseRomaji: 'sa', modification: 'dakuten', soundGroup: 'z', level: 'beginner', counterpart: 'ざ', pronunciationId: 'サ + dakuten (゛) → "za".', mnemonicId: 'サ (sa) + ゛ → za.', exampleWord: { japanese: 'デザイン', kana: 'デザイン', romaji: 'dezain', meaningId: 'desain' }, confusableWith: ['サ'] },
  { id: 'k-ji', char: 'ジ', romaji: 'ji', script: 'katakana', group: 'dakuten', row: 'za', rowLabel: 'Baris Z (ザ–ゾ)', unitOrder: 12, baseCharacter: 'シ', baseRomaji: 'shi', modification: 'dakuten', soundGroup: 'z', level: 'beginner', counterpart: 'じ', pronunciationId: 'シ + dakuten (゛) → "ji". Standar utama bunyi "ji" pada Katakana.', mnemonicId: 'シ (shi) + ゛ → ji (bedakan dari ヅ yang titiknya sejajar atas).', exampleWord: { japanese: 'ジュース', kana: 'ジュース', romaji: 'jūsu', meaningId: 'jus' }, confusableWith: ['シ', 'ヅ', 'ヂ'] },
  { id: 'k-zu', char: 'ズ', romaji: 'zu', script: 'katakana', group: 'dakuten', row: 'za', rowLabel: 'Baris Z (ザ–ゾ)', unitOrder: 12, baseCharacter: 'ス', baseRomaji: 'su', modification: 'dakuten', soundGroup: 'z', level: 'beginner', counterpart: 'ず', pronunciationId: 'ス + dakuten (゛) → "zu". Standar utama bunyi "zu" pada Katakana.', mnemonicId: 'ス (su) + ゛ → zu.', exampleWord: { japanese: 'チーズ', kana: 'チーズ', romaji: 'chīzu', meaningId: 'keju' }, confusableWith: ['ス', 'ヅ'] },
  { id: 'k-ze', char: 'ゼ', romaji: 'ze', script: 'katakana', group: 'dakuten', row: 'za', rowLabel: 'Baris Z (ザ–ゾ)', unitOrder: 12, baseCharacter: 'セ', baseRomaji: 'se', modification: 'dakuten', soundGroup: 'z', level: 'beginner', counterpart: 'ぜ', pronunciationId: 'セ + dakuten (゛) → "ze".', mnemonicId: 'セ (se) + ゛ → ze.', exampleWord: { japanese: 'ゼロ', kana: 'ゼロ', romaji: 'zero', meaningId: 'nol' }, confusableWith: ['セ'] },
  { id: 'k-zo', char: 'ゾ', romaji: 'zo', script: 'katakana', group: 'dakuten', row: 'za', rowLabel: 'Baris Z (ザ–ゾ)', unitOrder: 12, baseCharacter: 'ソ', baseRomaji: 'so', modification: 'dakuten', soundGroup: 'z', level: 'beginner', counterpart: 'ぞ', pronunciationId: 'ソ + dakuten (゛) → "zo".', mnemonicId: 'ソ (so) + ゛ → zo.', exampleWord: { japanese: 'ゾーン', kana: 'ゾーン', romaji: 'zōn', meaningId: 'zona' }, confusableWith: ['ソ'] },

  { id: 'k-da', char: 'ダ', romaji: 'da', script: 'katakana', group: 'dakuten', row: 'da', rowLabel: 'Baris D (ダ–ド)', unitOrder: 13, baseCharacter: 'タ', baseRomaji: 'ta', modification: 'dakuten', soundGroup: 'd', level: 'beginner', counterpart: 'だ', pronunciationId: 'タ + dakuten (゛) → "da".', mnemonicId: 'タ (ta) + ゛ → da.', exampleWord: { japanese: 'ダンス', kana: 'ダンス', romaji: 'dansu', meaningId: 'tari / dansa' }, confusableWith: ['タ', 'グ'] },
  { id: 'k-di', char: 'ヂ', romaji: 'ji (di)', script: 'katakana', group: 'dakuten', row: 'da', rowLabel: 'Baris D (ダ–ド)', unitOrder: 13, baseCharacter: 'チ', baseRomaji: 'chi', modification: 'dakuten', soundGroup: 'd', level: 'intermediate', counterpart: 'ぢ', pronunciationId: 'チ + dakuten (゛) → dalam romanisasi Hepburn ditulis "ji" dan bunyinya umumnya sama dengan ジ dalam bahasa modern.', mnemonicId: 'チ (chi) + ゛ → ヂ (jarang muncul dalam kata serapan, umumnya pada transliterasi kata asli berhuruf ぢ).', exampleWord: { japanese: 'チヂム', kana: 'チヂム', romaji: 'chijimu', meaningId: 'menyusut (gaya katakana dari ちぢむ)' }, confusableWith: ['チ', 'ジ'], notesId: 'Dalam kata serapan asing untuk bunyi "ji", hampir selalu dipakai ジ (mis. ジュース), bukan ヂ.' },
  { id: 'k-du', char: 'ヅ', romaji: 'zu (du)', script: 'katakana', group: 'dakuten', row: 'da', rowLabel: 'Baris D (ダ–ド)', unitOrder: 13, baseCharacter: 'ツ', baseRomaji: 'tsu', modification: 'dakuten', soundGroup: 'd', level: 'intermediate', counterpart: 'づ', pronunciationId: 'ツ + dakuten (゛) → dalam romanisasi Hepburn ditulis "zu" dan bunyinya umumnya sama dengan ズ.', mnemonicId: 'ツ (tsu) + ゛ → ヅ (perhatikan dua titik atas mendatar seperti ツ).', exampleWord: { japanese: 'カンヅメ', kana: 'カンヅメ', romaji: 'kanzume', meaningId: 'makanan kaleng (dari かんづめ)' }, confusableWith: ['ツ', 'ズ', 'ジ'], notesId: 'Muncul saat kata asli Jepang berhuruf づ ditulis dengan Katakana; tidak boleh dipertukarkan sembarangan dengan ズ.' },
  { id: 'k-de', char: 'デ', romaji: 'de', script: 'katakana', group: 'dakuten', row: 'da', rowLabel: 'Baris D (ダ–ド)', unitOrder: 13, baseCharacter: 'テ', baseRomaji: 'te', modification: 'dakuten', soundGroup: 'd', level: 'beginner', counterpart: 'で', pronunciationId: 'テ + dakuten (゛) → "de".', mnemonicId: 'テ (te) + ゛ → de.', exampleWord: { japanese: 'デパート', kana: 'デパート', romaji: 'depāto', meaningId: 'department store' }, confusableWith: ['テ'] },
  { id: 'k-do', char: 'ド', romaji: 'do', script: 'katakana', group: 'dakuten', row: 'da', rowLabel: 'Baris D (ダ–ド)', unitOrder: 13, baseCharacter: 'ト', baseRomaji: 'to', modification: 'dakuten', soundGroup: 'd', level: 'beginner', counterpart: 'ど', pronunciationId: 'ト + dakuten (゛) → "do".', mnemonicId: 'ト (to) + ゛ → do.', exampleWord: { japanese: 'ドア', kana: 'ドア', romaji: 'doa', meaningId: 'pintu' }, confusableWith: ['ト'] },

  { id: 'k-ba', char: 'バ', romaji: 'ba', script: 'katakana', group: 'dakuten', row: 'ba', rowLabel: 'Baris B (バ–ボ)', unitOrder: 14, baseCharacter: 'ハ', baseRomaji: 'ha', modification: 'dakuten', soundGroup: 'b', level: 'beginner', counterpart: 'ば', pronunciationId: 'ハ + dakuten (゛) → "ba". Bandingkan: ハ (ha) — バ (ba) — パ (pa).', mnemonicId: 'ハ (ha) + ゛ → ba.', exampleWord: { japanese: 'バス', kana: 'バス', romaji: 'basu', meaningId: 'bus' }, confusableWith: ['ハ', 'パ'] },
  { id: 'k-bi', char: 'ビ', romaji: 'bi', script: 'katakana', group: 'dakuten', row: 'ba', rowLabel: 'Baris B (バ–ボ)', unitOrder: 14, baseCharacter: 'ヒ', baseRomaji: 'hi', modification: 'dakuten', soundGroup: 'b', level: 'beginner', counterpart: 'び', pronunciationId: 'ヒ + dakuten (゛) → "bi". Bandingkan: ヒ (hi) — ビ (bi) — ピ (pi).', mnemonicId: 'ヒ (hi) + ゛ → bi.', exampleWord: { japanese: 'ビル', kana: 'ビル', romaji: 'biru', meaningId: 'gedung (building)' }, confusableWith: ['ヒ', 'ピ'] },
  { id: 'k-bu', char: 'ブ', romaji: 'bu', script: 'katakana', group: 'dakuten', row: 'ba', rowLabel: 'Baris B (バ–ボ)', unitOrder: 14, baseCharacter: 'フ', baseRomaji: 'fu', modification: 'dakuten', soundGroup: 'b', level: 'beginner', counterpart: 'ぶ', pronunciationId: 'フ + dakuten (゛) → "bu". Bandingkan: フ (fu) — ブ (bu) — プ (pu).', mnemonicId: 'フ (fu) + ゛ → bu.', exampleWord: { japanese: 'ブログ', kana: 'ブログ', romaji: 'burogu', meaningId: 'blog' }, confusableWith: ['フ', 'プ'] },
  { id: 'k-be', char: 'ベ', romaji: 'be', script: 'katakana', group: 'dakuten', row: 'ba', rowLabel: 'Baris B (バ–ボ)', unitOrder: 14, baseCharacter: 'ヘ', baseRomaji: 'he', modification: 'dakuten', soundGroup: 'b', level: 'beginner', counterpart: 'べ', pronunciationId: 'ヘ + dakuten (゛) → "be". Bandingkan: ヘ (he) — ベ (be) — ペ (pe).', mnemonicId: 'ヘ (he) + ゛ → be.', exampleWord: { japanese: 'ベッド', kana: 'ベッド', romaji: 'beddo', meaningId: 'tempat tidur' }, confusableWith: ['ヘ', 'ペ'] },
  { id: 'k-bo', char: 'ボ', romaji: 'bo', script: 'katakana', group: 'dakuten', row: 'ba', rowLabel: 'Baris B (バ–ボ)', unitOrder: 14, baseCharacter: 'ホ', baseRomaji: 'ho', modification: 'dakuten', soundGroup: 'b', level: 'beginner', counterpart: 'ぼ', pronunciationId: 'ホ + dakuten (゛) → "bo". Bandingkan: ホ (ho) — ボ (bo) — ポ (po).', mnemonicId: 'ホ (ho) + ゛ → bo.', exampleWord: { japanese: 'ボタン', kana: 'ボタン', romaji: 'botan', meaningId: 'tombol / kancing' }, confusableWith: ['ホ', 'ポ'] },
];

// =========================================================================
// PHASE 3 — KATAKANA HANDAKUTEN (5 Karakter: Baris P)
// =========================================================================
export const KATAKANA_HANDAKUTEN: KanaItem[] = [
  { id: 'k-pa', char: 'パ', romaji: 'pa', script: 'katakana', group: 'handakuten', row: 'pa', rowLabel: 'Baris P (パ–ポ)', unitOrder: 15, baseCharacter: 'ハ', baseRomaji: 'ha', modification: 'handakuten', soundGroup: 'p', level: 'beginner', counterpart: 'ぱ', pronunciationId: 'ハ + handakuten (゜) → "pa". Bandingkan: ハ (ha) — バ (ba) — パ (pa).', mnemonicId: 'ハ (ha) + lingkaran kecil ゜ → pa.', exampleWord: { japanese: 'パソコン', kana: 'パソコン', romaji: 'pasokon', meaningId: 'komputer pribadi / laptop' }, confusableWith: ['ハ', 'バ'] },
  { id: 'k-pi', char: 'ピ', romaji: 'pi', script: 'katakana', group: 'handakuten', row: 'pa', rowLabel: 'Baris P (パ–ポ)', unitOrder: 15, baseCharacter: 'ヒ', baseRomaji: 'hi', modification: 'handakuten', soundGroup: 'p', level: 'beginner', counterpart: 'ぴ', pronunciationId: 'ヒ + handakuten (゜) → "pi". Bandingkan: ヒ (hi) — ビ (bi) — ピ (pi).', mnemonicId: 'ヒ (hi) + lingkaran kecil ゜ → pi.', exampleWord: { japanese: 'ピザ', kana: 'ピザ', romaji: 'piza', meaningId: 'piza' }, confusableWith: ['ヒ', 'ビ'] },
  { id: 'k-pu', char: 'プ', romaji: 'pu', script: 'katakana', group: 'handakuten', row: 'pa', rowLabel: 'Baris P (パ–ポ)', unitOrder: 15, baseCharacter: 'フ', baseRomaji: 'fu', modification: 'handakuten', soundGroup: 'p', level: 'beginner', counterpart: 'ぷ', pronunciationId: 'フ + handakuten (゜) → "pu". Bandingkan: フ (fu) — ブ (bu) — プ (pu).', mnemonicId: 'フ (fu) + lingkaran kecil ゜ → pu.', exampleWord: { japanese: 'プレゼント', kana: 'プレゼント', romaji: 'purezento', meaningId: 'hadiah' }, confusableWith: ['フ', 'ブ'] },
  { id: 'k-pe', char: 'ペ', romaji: 'pe', script: 'katakana', group: 'handakuten', row: 'pa', rowLabel: 'Baris P (パ–ポ)', unitOrder: 15, baseCharacter: 'ヘ', baseRomaji: 'he', modification: 'handakuten', soundGroup: 'p', level: 'beginner', counterpart: 'ぺ', pronunciationId: 'ヘ + handakuten (゜) → "pe". Bandingkan: ヘ (he) — ベ (be) — ペ (pe).', mnemonicId: 'ヘ (he) + lingkaran kecil ゜ → pe.', exampleWord: { japanese: 'ペットボトル', kana: 'ペットボトル', romaji: 'pettobotoru', meaningId: 'botol plastik PET' }, confusableWith: ['ヘ', 'ベ'] },
  { id: 'k-po', char: 'ポ', romaji: 'po', script: 'katakana', group: 'handakuten', row: 'pa', rowLabel: 'Baris P (パ–ポ)', unitOrder: 15, baseCharacter: 'ホ', baseRomaji: 'ho', modification: 'handakuten', soundGroup: 'p', level: 'beginner', counterpart: 'ぽ', pronunciationId: 'ホ + handakuten (゜) → "po". Bandingkan: ホ (ho) — ボ (bo) — ポ (po).', mnemonicId: 'ホ (ho) + lingkaran kecil ゜ → po.', exampleWord: { japanese: 'ポスト', kana: 'ポスト', romaji: 'posuto', meaningId: 'kotak pos' }, confusableWith: ['ホ', 'ボ'] },
];

export const KATAKANA_DAKUTEN: KanaItem[] = [
  ...KATAKANA_DAKUTEN_ONLY,
  ...KATAKANA_HANDAKUTEN,
];

// =========================================================================
// PHASE 5 — KATAKANA YŌON (21 Dasar + 12 Voiced/Semi-Voiced + 3 Rare D-Row)
// =========================================================================
export const KATAKANA_YOUON_BASIC: KanaItem[] = [
  { id: 'k-kya', char: 'キャ', romaji: 'kya', script: 'katakana', group: 'youon', row: 'kya', rowLabel: 'Yōon K (キャ–キョ)', unitOrder: 16, baseCharacter: 'キ', baseRomaji: 'ki', modification: 'youon', soundGroup: 'ky', level: 'intermediate', counterpart: 'きゃ', pronunciationId: 'キ + ャ kecil → "kya" (1 ketukan).', mnemonicId: 'Ingat キャンプ (berkemah) & キャベツ (kubis).', exampleWord: { japanese: 'キャンプ', kana: 'キャンプ', romaji: 'kyanpu', meaningId: 'berkemah (camp)' }, confusableWith: ['キヤ', 'ギャ'] },
  { id: 'k-kyu', char: 'キュ', romaji: 'kyu', script: 'katakana', group: 'youon', row: 'kya', rowLabel: 'Yōon K (キャ–キョ)', unitOrder: 16, baseCharacter: 'キ', baseRomaji: 'ki', modification: 'youon', soundGroup: 'ky', level: 'intermediate', counterpart: 'きゅ', pronunciationId: 'キ + ュ kecil → "kyu".', mnemonicId: '1 ketukan cepat: kyu.', exampleWord: { japanese: 'バーベキュー', kana: 'バーベキュー', romaji: 'bābekyū', meaningId: 'barbeku' }, confusableWith: ['キユ', 'ギュ'] },
  { id: 'k-kyo', char: 'キョ', romaji: 'kyo', script: 'katakana', group: 'youon', row: 'kya', rowLabel: 'Yōon K (キャ–キョ)', unitOrder: 16, baseCharacter: 'キ', baseRomaji: 'ki', modification: 'youon', soundGroup: 'ky', level: 'intermediate', counterpart: 'きょ', pronunciationId: 'キ + ョ kecil → "kyo".', mnemonicId: '1 ketukan cepat: kyo.', exampleWord: { japanese: 'トウキョウ', kana: 'トウキョウ', romaji: 'Tōkyō', meaningId: 'Tokyo' }, confusableWith: ['キヨ', 'ギョ'] },

  { id: 'k-sha', char: 'シャ', romaji: 'sha', script: 'katakana', group: 'youon', row: 'sha', rowLabel: 'Yōon S (シャ–ショ)', unitOrder: 16, baseCharacter: 'シ', baseRomaji: 'shi', modification: 'youon', soundGroup: 'sh', level: 'intermediate', counterpart: 'しゃ', pronunciationId: 'シ + ャ kecil → "sya".', mnemonicId: 'Ingat シャツ (kemeja) & シャワー (pancuran).', exampleWord: { japanese: 'シャワー', kana: 'シャワー', romaji: 'shawā', meaningId: 'shower / pancuran' }, confusableWith: ['シヤ', 'ジャ'] },
  { id: 'k-shu', char: 'シュ', romaji: 'shu', script: 'katakana', group: 'youon', row: 'sha', rowLabel: 'Yōon S (シャ–ショ)', unitOrder: 16, baseCharacter: 'シ', baseRomaji: 'shi', modification: 'youon', soundGroup: 'sh', level: 'intermediate', counterpart: 'しゅ', pronunciationId: 'シ + ュ kecil → "syu".', mnemonicId: 'Ingat ティッシュ (tisu) & シューズ (sepatu).', exampleWord: { japanese: 'ティッシュ', kana: 'ティッシュ', romaji: 'tisshu', meaningId: 'tisu' }, confusableWith: ['シユ', 'ジュ'] },
  { id: 'k-sho', char: 'ショ', romaji: 'sho', script: 'katakana', group: 'youon', row: 'sha', rowLabel: 'Yōon S (シャ–ショ)', unitOrder: 16, baseCharacter: 'シ', baseRomaji: 'shi', modification: 'youon', soundGroup: 'sh', level: 'intermediate', counterpart: 'しょ', pronunciationId: 'シ + ョ kecil → "syo".', mnemonicId: 'Ingat ショッピング (belanja) & マンション (apartemen).', exampleWord: { japanese: 'ショッピング', kana: 'ショッピング', romaji: 'shoppingu', meaningId: 'berbelanja' }, confusableWith: ['シヨ', 'ジョ'] },

  { id: 'k-cha', char: 'チャ', romaji: 'cha', script: 'katakana', group: 'youon', row: 'cha', rowLabel: 'Yōon T (チャ–チョ)', unitOrder: 16, baseCharacter: 'チ', baseRomaji: 'chi', modification: 'youon', soundGroup: 'ch', level: 'intermediate', counterpart: 'ちゃ', pronunciationId: 'チ + ャ kecil → "ca".', mnemonicId: 'Ingat チャージ (isi saldo kartu IC).', exampleWord: { japanese: 'チャージ', kana: 'チャージ', romaji: 'chāji', meaningId: 'isi ulang saldo' } },
  { id: 'k-chu', char: 'チュ', romaji: 'chu', script: 'katakana', group: 'youon', row: 'cha', rowLabel: 'Yōon T (チャ–チョ)', unitOrder: 16, baseCharacter: 'チ', baseRomaji: 'chi', modification: 'youon', soundGroup: 'ch', level: 'intermediate', counterpart: 'ちゅ', pronunciationId: 'チ + ュ kecil → "cu".', mnemonicId: 'Ingat チューブ (tabung/tube).', exampleWord: { japanese: 'チューブ', kana: 'チューブ', romaji: 'chūbu', meaningId: 'tabung / tube' } },
  { id: 'k-cho', char: 'チョ', romaji: 'cho', script: 'katakana', group: 'youon', row: 'cha', rowLabel: 'Yōon T (チャ–チョ)', unitOrder: 16, baseCharacter: 'チ', baseRomaji: 'chi', modification: 'youon', soundGroup: 'ch', level: 'intermediate', counterpart: 'ちょ', pronunciationId: 'チ + ョ kecil → "co".', mnemonicId: 'Ingat チョコレート (cokelat).', exampleWord: { japanese: 'チョコレート', kana: 'チョコレート', romaji: 'chokorēto', meaningId: 'cokelat' } },

  { id: 'k-nya', char: 'ニャ', romaji: 'nya', script: 'katakana', group: 'youon', row: 'nya', rowLabel: 'Yōon N (ニャ–ニョ)', unitOrder: 16, baseCharacter: 'ニ', baseRomaji: 'ni', modification: 'youon', soundGroup: 'ny', level: 'intermediate', counterpart: 'にゃ', pronunciationId: 'ニ + ャ kecil → "nya".', mnemonicId: '1 ketukan cepat: nya.', exampleWord: { japanese: 'ケニア（ケニャ）', kana: 'ケニャ', romaji: 'Kennya', meaningId: 'onomatope / bunyi nya' } },
  { id: 'k-nyu', char: 'ニュ', romaji: 'nyu', script: 'katakana', group: 'youon', row: 'nya', rowLabel: 'Yōon N (ニャ–ニョ)', unitOrder: 16, baseCharacter: 'ニ', baseRomaji: 'ni', modification: 'youon', soundGroup: 'ny', level: 'intermediate', counterpart: 'にゅ', pronunciationId: 'ニ + ュ kecil → "nyu".', mnemonicId: 'Ingat ニュース (berita) & メニュー (menu).', exampleWord: { japanese: 'ニュース', kana: 'ニュース', romaji: 'nyūsu', meaningId: 'berita' } },
  { id: 'k-nyo', char: 'ニョ', romaji: 'nyo', script: 'katakana', group: 'youon', row: 'nya', rowLabel: 'Yōon N (ニャ–ニョ)', unitOrder: 16, baseCharacter: 'ニ', baseRomaji: 'ni', modification: 'youon', soundGroup: 'ny', level: 'intermediate', counterpart: 'にょ', pronunciationId: 'ニ + ョ kecil → "nyo".', mnemonicId: '1 ketukan: nyo (ニョッキ = gnocchi).', exampleWord: { japanese: 'ニョッキ', kana: 'ニョッキ', romaji: 'nyokki', meaningId: 'gnocchi (pasta kentang)' } },

  { id: 'k-hya', char: 'ヒャ', romaji: 'hya', script: 'katakana', group: 'youon', row: 'hya', rowLabel: 'Yōon H (ヒャ–ヒョ)', unitOrder: 16, baseCharacter: 'ヒ', baseRomaji: 'hi', modification: 'youon', soundGroup: 'hy', level: 'intermediate', counterpart: 'ひゃ', pronunciationId: 'ヒ + ャ kecil → "hya".', mnemonicId: '1 ketukan: hya.', exampleWord: { japanese: 'ヒャッホー', kana: 'ヒャッホー', romaji: 'hyahhō', meaningId: 'seruan gembira (yahoo!)' } },
  { id: 'k-hyu', char: 'ヒュ', romaji: 'hyu', script: 'katakana', group: 'youon', row: 'hya', rowLabel: 'Yōon H (ヒャ–ヒョ)', unitOrder: 16, baseCharacter: 'ヒ', baseRomaji: 'hi', modification: 'youon', soundGroup: 'hy', level: 'intermediate', counterpart: 'ひゅ', pronunciationId: 'ヒ + ュ kecil → "hyu".', mnemonicId: 'Ingat ヒューマン (human / manusia).', exampleWord: { japanese: 'ヒューマン', kana: 'ヒューマン', romaji: 'hyūman', meaningId: 'manusia (human)' } },
  { id: 'k-hyo', char: 'ヒョ', romaji: 'hyo', script: 'katakana', group: 'youon', row: 'hya', rowLabel: 'Yōon H (ヒャ–ヒョ)', unitOrder: 16, baseCharacter: 'ヒ', baseRomaji: 'hi', modification: 'youon', soundGroup: 'hy', level: 'intermediate', counterpart: 'ひょ', pronunciationId: 'ヒ + ョ kecil → "hyo".', mnemonicId: 'Ingat ヒョウ (macan tutul).', exampleWord: { japanese: 'ヒョウ', kana: 'ヒョウ', romaji: 'hyō', meaningId: 'macan tutul' } },

  { id: 'k-mya', char: 'ミャ', romaji: 'mya', script: 'katakana', group: 'youon', row: 'mya', rowLabel: 'Yōon M (ミャ–ミョ)', unitOrder: 16, baseCharacter: 'ミ', baseRomaji: 'mi', modification: 'youon', soundGroup: 'my', level: 'intermediate', counterpart: 'みゃ', pronunciationId: 'ミ + ャ kecil → "mya".', mnemonicId: 'Ingat ミャンマー (Myanmar).', exampleWord: { japanese: 'ミャンマー', kana: 'ミャンマー', romaji: 'Myanmā', meaningId: 'Myanmar' } },
  { id: 'k-myu', char: 'ミュ', romaji: 'myu', script: 'katakana', group: 'youon', row: 'mya', rowLabel: 'Yōon M (ミャ–ミョ)', unitOrder: 16, baseCharacter: 'ミ', baseRomaji: 'mi', modification: 'youon', soundGroup: 'my', level: 'intermediate', counterpart: 'みゅ', pronunciationId: 'ミ + ュ kecil → "myu".', mnemonicId: 'Ingat ミュージック (musik) & ミュージアム (museum).', exampleWord: { japanese: 'ミュージック', kana: 'ミュージック', romaji: 'myūjikku', meaningId: 'musik' } },
  { id: 'k-myo', char: 'ミョ', romaji: 'myo', script: 'katakana', group: 'youon', row: 'mya', rowLabel: 'Yōon M (ミャ–ミョ)', unitOrder: 16, baseCharacter: 'ミ', baseRomaji: 'mi', modification: 'youon', soundGroup: 'my', level: 'intermediate', counterpart: 'みょ', pronunciationId: 'ミ + ョ kecil → "myo".', mnemonicId: '1 ketukan: myo.', exampleWord: { japanese: 'ミョウガ', kana: 'ミョウガ', romaji: 'myōga', meaningId: 'jahe Jepang (myoga)' } },

  { id: 'k-rya', char: 'リャ', romaji: 'rya', script: 'katakana', group: 'youon', row: 'rya', rowLabel: 'Yōon R (リャ–リョ)', unitOrder: 16, baseCharacter: 'リ', baseRomaji: 'ri', modification: 'youon', soundGroup: 'ry', level: 'intermediate', counterpart: 'りゃ', pronunciationId: 'リ + ャ kecil → "rya".', mnemonicId: '1 ketukan ringan: rya.', exampleWord: { japanese: 'リャマ', kana: 'リャマ', romaji: 'ryama', meaningId: 'hewan llama' } },
  { id: 'k-ryu', char: 'リュ', romaji: 'ryu', script: 'katakana', group: 'youon', row: 'rya', rowLabel: 'Yōon R (リャ–リョ)', unitOrder: 16, baseCharacter: 'リ', baseRomaji: 'ri', modification: 'youon', soundGroup: 'ry', level: 'intermediate', counterpart: 'りゅ', pronunciationId: 'リ + ュ kecil → "ryu".', mnemonicId: 'Ingat リュック (tas ransel).', exampleWord: { japanese: 'リュック', kana: 'リュック', romaji: 'ryukku', meaningId: 'tas ransel' } },
  { id: 'k-ryo', char: 'リョ', romaji: 'ryo', script: 'katakana', group: 'youon', row: 'rya', rowLabel: 'Yōon R (リャ–リョ)', unitOrder: 16, baseCharacter: 'リ', baseRomaji: 'ri', modification: 'youon', soundGroup: 'ry', level: 'intermediate', counterpart: 'りょ', pronunciationId: 'リ + ョ kecil → "ryo".', mnemonicId: '1 ketukan: ryo.', exampleWord: { japanese: 'リョコウ', kana: 'リョコウ', romaji: 'ryokō', meaningId: 'perjalanan (gaya katakana)' } },
];

export const KATAKANA_VOICED_YOUON: KanaItem[] = [
  // Dakuten Yōon (9)
  { id: 'k-gya', char: 'ギャ', romaji: 'gya', script: 'katakana', group: 'voiced-youon', row: 'gya', rowLabel: 'Dakuten Yōon G (ギャ–ギョ)', unitOrder: 17, baseCharacter: 'ギ', baseRomaji: 'gi', modification: 'dakuten-youon', soundGroup: 'gy', level: 'intermediate', counterpart: 'ぎゃ', pronunciationId: 'ギ + ャ kecil → "gya".', mnemonicId: 'Ingat ギャラリー (galeri).', exampleWord: { japanese: 'ギャラリー', kana: 'ギャラリー', romaji: 'gyararī', meaningId: 'galeri seni' }, confusableWith: ['ギヤ', 'キャ'] },
  { id: 'k-gyu', char: 'ギュ', romaji: 'gyu', script: 'katakana', group: 'voiced-youon', row: 'gya', rowLabel: 'Dakuten Yōon G (ギャ–ギョ)', unitOrder: 17, baseCharacter: 'ギ', baseRomaji: 'gi', modification: 'dakuten-youon', soundGroup: 'gy', level: 'intermediate', counterpart: 'ぎゅ', pronunciationId: 'ギ + ュ kecil → "gyu".', mnemonicId: 'Ingat フィギュア (figur / patung mini).', exampleWord: { japanese: 'フィギュア', kana: 'フィギュア', romaji: 'figyua', meaningId: 'figur koleksi' }, confusableWith: ['キュ'] },
  { id: 'k-gyo', char: 'ギョ', romaji: 'gyo', script: 'katakana', group: 'voiced-youon', row: 'gya', rowLabel: 'Dakuten Yōon G (ギャ–ギョ)', unitOrder: 17, baseCharacter: 'ギ', baseRomaji: 'gi', modification: 'dakuten-youon', soundGroup: 'gy', level: 'intermediate', counterpart: 'ぎょ', pronunciationId: 'ギ + ョ kecil → "gyo".', mnemonicId: 'Ingat ギョーザ (gyoza).', exampleWord: { japanese: 'ギョーザ', kana: 'ギョーザ', romaji: 'gyōza', meaningId: 'pangsit gyoza' }, confusableWith: ['キョ'] },

  { id: 'k-ja', char: 'ジャ', romaji: 'ja', script: 'katakana', group: 'voiced-youon', row: 'ja', rowLabel: 'Dakuten Yōon J (ジャ–ジョ)', unitOrder: 17, baseCharacter: 'ジ', baseRomaji: 'ji', modification: 'dakuten-youon', soundGroup: 'j', level: 'intermediate', counterpart: 'じゃ', pronunciationId: 'ジ + ャ kecil → "ja".', mnemonicId: 'Ingat ジャカルタ (Jakarta) & ジャケット (jaket).', exampleWord: { japanese: 'ジャカルタ', kana: 'ジャカルタ', romaji: 'Jakaruta', meaningId: 'Jakarta' }, confusableWith: ['シャ', 'ヂャ'] },
  { id: 'k-ju', char: 'ジュ', romaji: 'ju', script: 'katakana', group: 'voiced-youon', row: 'ja', rowLabel: 'Dakuten Yōon J (ジャ–ジョ)', unitOrder: 17, baseCharacter: 'ジ', baseRomaji: 'ji', modification: 'dakuten-youon', soundGroup: 'j', level: 'intermediate', counterpart: 'じゅ', pronunciationId: 'ジ + ュ kecil → "ju".', mnemonicId: 'Ingat ジュース (jus) & スケジュール (jadwal).', exampleWord: { japanese: 'ジュース', kana: 'ジュース', romaji: 'jūsu', meaningId: 'jus' }, confusableWith: ['シュ', 'ヂュ'] },
  { id: 'k-jo', char: 'ジョ', romaji: 'jo', script: 'katakana', group: 'voiced-youon', row: 'ja', rowLabel: 'Dakuten Yōon J (ジャ–ジョ)', unitOrder: 17, baseCharacter: 'ジ', baseRomaji: 'ji', modification: 'dakuten-youon', soundGroup: 'j', level: 'intermediate', counterpart: 'じょ', pronunciationId: 'ジ + ョ kecil → "jo".', mnemonicId: 'Ingat ジョギング (joging).', exampleWord: { japanese: 'ジョギング', kana: 'ジョギング', romaji: 'jogingu', meaningId: 'joging' }, confusableWith: ['ショ', 'ヂョ'] },

  { id: 'k-bya', char: 'ビャ', romaji: 'bya', script: 'katakana', group: 'voiced-youon', row: 'bya', rowLabel: 'Dakuten Yōon B (ビャ–ビョ)', unitOrder: 17, baseCharacter: 'ビ', baseRomaji: 'bi', modification: 'dakuten-youon', soundGroup: 'by', level: 'intermediate', counterpart: 'びゃ', pronunciationId: 'ビ + ャ kecil → "bya".', mnemonicId: '1 ketukan: bya.', exampleWord: { japanese: 'ビャクダン', kana: 'ビャクダン', romaji: 'byakudan', meaningId: 'kayu cendana' }, confusableWith: ['ヒャ', 'ピャ'] },
  { id: 'k-byu', char: 'ビュ', romaji: 'byu', script: 'katakana', group: 'voiced-youon', row: 'bya', rowLabel: 'Dakuten Yōon B (ビャ–ビョ)', unitOrder: 17, baseCharacter: 'ビ', baseRomaji: 'bi', modification: 'dakuten-youon', soundGroup: 'by', level: 'intermediate', counterpart: 'びゅ', pronunciationId: 'ビ + ュ kecil → "byu".', mnemonicId: 'Ingat レビュー (ulasan / review) & インタビュー (wawancara).', exampleWord: { japanese: 'インタビュー', kana: 'インタビュー', romaji: 'intabyū', meaningId: 'wawancara (interview)' }, confusableWith: ['ヒュ', 'ピュ'] },
  { id: 'k-byo', char: 'ビョ', romaji: 'byo', script: 'katakana', group: 'voiced-youon', row: 'bya', rowLabel: 'Dakuten Yōon B (ビャ–ビョ)', unitOrder: 17, baseCharacter: 'ビ', baseRomaji: 'bi', modification: 'dakuten-youon', soundGroup: 'by', level: 'intermediate', counterpart: 'びょ', pronunciationId: 'ビ + ョ kecil → "byo".', mnemonicId: '1 ketukan: byo.', exampleWord: { japanese: 'ビョウイン', kana: 'ビョウイン', romaji: 'byōin', meaningId: 'rumah sakit (gaya katakana)' }, confusableWith: ['ヒョ', 'ピョ'] },

  // Handakuten Yōon (3)
  { id: 'k-pya', char: 'ピャ', romaji: 'pya', script: 'katakana', group: 'voiced-youon', row: 'pya', rowLabel: 'Handakuten Yōon P (ピャ–ピョ)', unitOrder: 17, baseCharacter: 'ピ', baseRomaji: 'pi', modification: 'handakuten-youon', soundGroup: 'py', level: 'intermediate', counterpart: 'ぴゃ', pronunciationId: 'ピ + ャ kecil → "pya".', mnemonicId: '1 ketukan: pya.', exampleWord: { japanese: 'ピャー', kana: 'ピャー', romaji: 'pyā', meaningId: 'onomatope suara cepat' }, confusableWith: ['ヒャ', 'ビャ'] },
  { id: 'k-pyu', char: 'ピュ', romaji: 'pyu', script: 'katakana', group: 'voiced-youon', row: 'pya', rowLabel: 'Handakuten Yōon P (ピャ–ピョ)', unitOrder: 17, baseCharacter: 'ピ', baseRomaji: 'pi', modification: 'handakuten-youon', soundGroup: 'py', level: 'intermediate', counterpart: 'ぴゅ', pronunciationId: 'ピ + ュ kecil → "pyu" (bandingkan ピュ vs ピユ).', mnemonicId: 'Ingat コンピューター (komputer) & ピュア (murni / pure).', exampleWord: { japanese: 'コンピューター', kana: 'コンピューター', romaji: 'konpyūtā', meaningId: 'komputer' }, confusableWith: ['ピユ', 'ビュ'] },
  { id: 'k-pyo', char: 'ピョ', romaji: 'pyo', script: 'katakana', group: 'voiced-youon', row: 'pya', rowLabel: 'Handakuten Yōon P (ピャ–ピョ)', unitOrder: 17, baseCharacter: 'ピ', baseRomaji: 'pi', modification: 'handakuten-youon', soundGroup: 'py', level: 'intermediate', counterpart: 'ぴょ', pronunciationId: 'ピ + ョ kecil → "pyo".', mnemonicId: 'Ingat ピョンピョン (suara melompat-lompat).', exampleWord: { japanese: 'ピョンピョン', kana: 'ピョンピョン', romaji: 'pyonpyon', meaningId: 'melompat-lompat (onomatope)' }, confusableWith: ['ヒョ', 'ビョ'] },

  // Rare D-row Yōon (3)
  { id: 'k-dya', char: 'ヂャ', romaji: 'ja (dya)', script: 'katakana', group: 'voiced-youon', row: 'dya', rowLabel: 'Yōon D Langka (ヂャ–ヂョ)', unitOrder: 18, baseCharacter: 'ヂ', baseRomaji: 'ji (di)', modification: 'dakuten-youon', soundGroup: 'dy', level: 'advanced', counterpart: 'ぢゃ', isRare: true, isAdvanced: true, pronunciationId: 'Bentuk sangat langka: bunyi sama dengan ジャ ("ja").', mnemonicId: 'Hanya pengetahuan tambahan; kata serapan modern selalu memakai ジャ.', exampleWord: { japanese: 'ヂャム', kana: 'ヂャム', romaji: 'jamu', meaningId: 'ejaan kuno (standar modern: ジャム)' }, notesId: 'Bentuk langka/tidak umum; untuk kata serapan modern selalu gunakan ジャ.' },
  { id: 'k-dyu', char: 'ヂュ', romaji: 'ju (dyu)', script: 'katakana', group: 'voiced-youon', row: 'dya', rowLabel: 'Yōon D Langka (ヂャ–ヂョ)', unitOrder: 18, baseCharacter: 'ヂ', baseRomaji: 'ji (di)', modification: 'dakuten-youon', soundGroup: 'dy', level: 'advanced', counterpart: 'ぢゅ', isRare: true, isAdvanced: true, pronunciationId: 'Bentuk sangat langka: bunyi sama dengan ジュ ("ju").', mnemonicId: 'Hampir tidak pernah dipakai pada ejaan modern (pakai ジュ atau デュ).', exampleWord: { japanese: 'ヂュース', kana: 'ヂュース', romaji: 'jūsu', meaningId: 'ejaan tidak umum (standar: ジュース)' }, notesId: 'Untuk bunyi "dyu/du" modern (mis. producer) dipakai デュ, sedangkan "ju" memakai ジュ.' },
  { id: 'k-dyo', char: 'ヂョ', romaji: 'jo (dyo)', script: 'katakana', group: 'voiced-youon', row: 'dya', rowLabel: 'Yōon D Langka (ヂャ–ヂョ)', unitOrder: 18, baseCharacter: 'ヂ', baseRomaji: 'ji (di)', modification: 'dakuten-youon', soundGroup: 'dy', level: 'advanced', counterpart: 'ぢょ', isRare: true, isAdvanced: true, pronunciationId: 'Bentuk sangat langka: bunyi sama dengan ジョ ("jo").', mnemonicId: 'Pengetahuan tambahan; standar modern memakai ジョ.', exampleWord: { japanese: 'ヂョー', kana: 'ヂョー', romaji: 'jō', meaningId: 'ejaan tidak umum (standar: ジョー)' }, notesId: 'Tidak umum digunakan dalam Katakana standar modern.' },
];

export const KATAKANA_YOUON: KanaItem[] = [
  ...KATAKANA_YOUON_BASIC,
  ...KATAKANA_VOICED_YOUON,
];

// =========================================================================
// PHASE 6 — ADVANCED & SPECIAL KATAKANA (18: ッ, ー, ヴ + 15 Foreign Combos)
// Opsional / Lanjutan — bukan syarat menyelesaikan modul dasar
// =========================================================================
export const KATAKANA_SPECIAL: KanaItem[] = [
  {
    id: 'k-sokuon', char: 'ッ', romaji: '(jeda konsonan)', script: 'katakana', group: 'special', row: 'special', rowLabel: 'Tanda Khusus Katakana', unitOrder: 19,
    baseCharacter: 'ツ', baseRomaji: 'tsu', modification: 'special', soundGroup: 'sokuon', level: 'intermediate', counterpart: 'っ', isAdvanced: true,
    pronunciationId: 'Sokuon Katakana: menahan 1 ketukan penuh sebelum konsonan berikutnya (チケット = chiketto).',
    mnemonicId: 'Versi kecil dari ツ; sangat sering muncul di kata serapan Inggris.',
    exampleWord: { japanese: 'チケット', kana: 'チケット', romaji: 'chiketto', meaningId: 'tiket' },
    confusableWith: ['ツ'],
  },
  {
    id: 'k-choon', char: 'ー', romaji: '(vokal panjang)', script: 'katakana', group: 'special', row: 'special', rowLabel: 'Tanda Khusus Katakana', unitOrder: 19,
    modification: 'special', soundGroup: 'choon', level: 'intermediate', isAdvanced: true,
    pronunciationId: 'Chōonpu (長音符): memanjangkan bunyi vokal huruf sebelumnya selama 1 ketukan penuh (コーヒー = kōhī).',
    mnemonicId: 'Garis lurus mendatar (menjadi tegak pada teks vertikal).',
    exampleWord: { japanese: 'コーヒー', kana: 'コーヒー', romaji: 'kōhī', meaningId: 'kopi' },
  },
  {
    id: 'k-vu', char: 'ヴ', romaji: 'vu', script: 'katakana', group: 'special', row: 'special', rowLabel: 'Tanda Khusus Katakana (V)', unitOrder: 19,
    baseCharacter: 'ウ', baseRomaji: 'u', modification: 'dakuten', soundGroup: 'v', level: 'advanced', counterpart: 'ゔ', isAdvanced: true,
    pronunciationId: 'ウ + dakuten (゛) → merepresentasikan bunyi "v" pada kata serapan asing (sering juga dilafalkan mendekati "bu").',
    mnemonicId: 'Bukan huruf dasar baru, melainkan cara menulis bunyi V serapan bersama ァ/ィ/ェ/ォ.',
    exampleWord: { japanese: 'ヴィザ', kana: 'ヴィザ', romaji: 'viza', meaningId: 'visa (juga lazim ditulis ビザ)' },
    notesId: 'Banyak kata serapan dengan bunyi V memiliki dua ejaan yang diterima di Jepang: ヴァイオリン atau バイオリン (biola).',
  },

  // 15 Required Foreign Sound Combinations (Kombinasi Kata Serapan)
  { id: 'k-fa', char: 'ファ', romaji: 'fa', script: 'katakana', group: 'special', row: 'foreign', rowLabel: 'Kombinasi Bunyi Asing (F)', unitOrder: 20, baseCharacter: 'フ', baseRomaji: 'fu', modification: 'foreign', soundGroup: 'f', level: 'advanced', isAdvanced: true, pronunciationId: 'フ + ァ kecil → "fa". Kombinasi penulisan serapan, bukan karakter dasar tambahan.', mnemonicId: 'Ingat ファイル (file) & ソファ (sofa).', exampleWord: { japanese: 'ファイル', kana: 'ファイル', romaji: 'fairu', meaningId: 'berkas / file' } },
  { id: 'k-fi', char: 'フィ', romaji: 'fi', script: 'katakana', group: 'special', row: 'foreign', rowLabel: 'Kombinasi Bunyi Asing (F)', unitOrder: 20, baseCharacter: 'フ', baseRomaji: 'fu', modification: 'foreign', soundGroup: 'f', level: 'advanced', isAdvanced: true, pronunciationId: 'フ + ィ kecil → "fi".', mnemonicId: 'Ingat オフィス (kantor / office) & フィルム (film).', exampleWord: { japanese: 'オフィス', kana: 'オフィス', romaji: 'ofisu', meaningId: 'kantor' } },
  { id: 'k-fe', char: 'フェ', romaji: 'fe', script: 'katakana', group: 'special', row: 'foreign', rowLabel: 'Kombinasi Bunyi Asing (F)', unitOrder: 20, baseCharacter: 'フ', baseRomaji: 'fu', modification: 'foreign', soundGroup: 'f', level: 'advanced', isAdvanced: true, pronunciationId: 'フ + ェ kecil → "fe".', mnemonicId: 'Ingat カフェ (kafe).', exampleWord: { japanese: 'カフェ', kana: 'カフェ', romaji: 'kafe', meaningId: 'kafe' } },
  { id: 'k-fo', char: 'フォ', romaji: 'fo', script: 'katakana', group: 'special', row: 'foreign', rowLabel: 'Kombinasi Bunyi Asing (F)', unitOrder: 20, baseCharacter: 'フ', baseRomaji: 'fu', modification: 'foreign', soundGroup: 'f', level: 'advanced', isAdvanced: true, pronunciationId: 'フ + ォ kecil → "fo".', mnemonicId: 'Ingat スマートフォン (smartphone) & フォーク (garpu).', exampleWord: { japanese: 'スマートフォン', kana: 'スマートフォン', romaji: 'sumātofon', meaningId: 'ponsel pintar' } },

  { id: 'k-wi', char: 'ウィ', romaji: 'wi', script: 'katakana', group: 'special', row: 'foreign', rowLabel: 'Kombinasi Bunyi Asing (W)', unitOrder: 20, baseCharacter: 'ウ', baseRomaji: 'u', modification: 'foreign', soundGroup: 'w-ext', level: 'advanced', isAdvanced: true, pronunciationId: 'ウ + ィ kecil → "wi".', mnemonicId: 'Ingat ウィンドウ (window) & ウィルス.', exampleWord: { japanese: 'ウィンドウ', kana: 'ウィンドウ', romaji: 'windō', meaningId: 'jendela (komputer/toko)' } },
  { id: 'k-we', char: 'ウェ', romaji: 'we', script: 'katakana', group: 'special', row: 'foreign', rowLabel: 'Kombinasi Bunyi Asing (W)', unitOrder: 20, baseCharacter: 'ウ', baseRomaji: 'u', modification: 'foreign', soundGroup: 'w-ext', level: 'advanced', isAdvanced: true, pronunciationId: 'ウ + ェ kecil → "we".', mnemonicId: 'Ingat ウェブサイト (website) & ウェイター (pelayan).', exampleWord: { japanese: 'ウェブサイト', kana: 'ウェブサイト', romaji: 'webusaito', meaningId: 'situs web (website)' } },
  { id: 'k-wo-f', char: 'ウォ', romaji: 'wo', script: 'katakana', group: 'special', row: 'foreign', rowLabel: 'Kombinasi Bunyi Asing (W)', unitOrder: 20, baseCharacter: 'ウ', baseRomaji: 'u', modification: 'foreign', soundGroup: 'w-ext', level: 'advanced', isAdvanced: true, pronunciationId: 'ウ + ォ kecil → "wo" (untuk bunyi "wa/wo" seperti water).', mnemonicId: 'Ingat ウォーター (air / water) & ウォーキング (jalan kaki).', exampleWord: { japanese: 'ウォーター', kana: 'ウォーター', romaji: 'wōtā', meaningId: 'air minum kemasan (water)' } },

  { id: 'k-ti', char: 'ティ', romaji: 'ti', script: 'katakana', group: 'special', row: 'foreign', rowLabel: 'Kombinasi Bunyi Asing (T/D/Ch/J)', unitOrder: 20, baseCharacter: 'テ', baseRomaji: 'te', modification: 'foreign', soundGroup: 't-ext', level: 'advanced', isAdvanced: true, pronunciationId: 'テ + ィ kecil → "ti" (karena チ dibaca "ci").', mnemonicId: 'Ingat パーティー (pesta) & ティッシュ (tisu).', exampleWord: { japanese: 'パーティー', kana: 'パーティー', romaji: 'pātī', meaningId: 'pesta' } },
  { id: 'k-di-f', char: 'ディ', romaji: 'di', script: 'katakana', group: 'special', row: 'foreign', rowLabel: 'Kombinasi Bunyi Asing (T/D/Ch/J)', unitOrder: 20, baseCharacter: 'デ', baseRomaji: 'de', modification: 'foreign', soundGroup: 'd-ext', level: 'advanced', isAdvanced: true, pronunciationId: 'デ + ィ kecil → "di" (karena ヂ dibaca "ji").', mnemonicId: 'Ingat ディナー (makan malam) & ディスク (disk).', exampleWord: { japanese: 'ディナー', kana: 'ディナー', romaji: 'dinā', meaningId: 'makan malam (dinner)' } },
  { id: 'k-che', char: 'チェ', romaji: 'che', script: 'katakana', group: 'special', row: 'foreign', rowLabel: 'Kombinasi Bunyi Asing (T/D/Ch/J)', unitOrder: 20, baseCharacter: 'チ', baseRomaji: 'chi', modification: 'foreign', soundGroup: 'ch-ext', level: 'advanced', isAdvanced: true, pronunciationId: 'チ + ェ kecil → "ce" (seperti "cek").', mnemonicId: 'Ingat チェックイン (check-in hotel/bandara).', exampleWord: { japanese: 'チェックイン', kana: 'チェックイン', romaji: 'chekkuin', meaningId: 'check-in' } },
  { id: 'k-je', char: 'ジェ', romaji: 'je', script: 'katakana', group: 'special', row: 'foreign', rowLabel: 'Kombinasi Bunyi Asing (T/D/Ch/J)', unitOrder: 20, baseCharacter: 'ジ', baseRomaji: 'ji', modification: 'foreign', soundGroup: 'j-ext', level: 'advanced', isAdvanced: true, pronunciationId: 'ジ + ェ kecil → "je".', mnemonicId: 'Ingat ジェット (pesawat jet) & プロジェクト (proyek).', exampleWord: { japanese: 'プロジェクト', kana: 'プロジェクト', romaji: 'purojekuto', meaningId: 'proyek (project)' } },

  { id: 'k-va', char: 'ヴァ', romaji: 'va', script: 'katakana', group: 'special', row: 'foreign', rowLabel: 'Kombinasi Bunyi Asing (V)', unitOrder: 20, baseCharacter: 'ヴ', baseRomaji: 'vu', modification: 'foreign', soundGroup: 'v', level: 'advanced', isAdvanced: true, pronunciationId: 'ヴ + ァ kecil → "va" (sering pula ditulis バ pada kata sehari-hari).', mnemonicId: 'Ingat ヴァイオリン (biola).', exampleWord: { japanese: 'ヴァイオリン', kana: 'ヴァイオリン', romaji: 'vaiorin', meaningId: 'biola (violin)' } },
  { id: 'k-vi', char: 'ヴィ', romaji: 'vi', script: 'katakana', group: 'special', row: 'foreign', rowLabel: 'Kombinasi Bunyi Asing (V)', unitOrder: 20, baseCharacter: 'ヴ', baseRomaji: 'vu', modification: 'foreign', soundGroup: 'v', level: 'advanced', isAdvanced: true, pronunciationId: 'ヴ + ィ kecil → "vi".', mnemonicId: 'Ingat ヴィーガン (vegan) & ヴィザ (visa).', exampleWord: { japanese: 'ヴィーガン', kana: 'ヴィーガン', romaji: 'vīgan', meaningId: 'vegan' } },
  { id: 'k-ve', char: 'ヴェ', romaji: 've', script: 'katakana', group: 'special', row: 'foreign', rowLabel: 'Kombinasi Bunyi Asing (V)', unitOrder: 20, baseCharacter: 'ヴ', baseRomaji: 'vu', modification: 'foreign', soundGroup: 'v', level: 'advanced', isAdvanced: true, pronunciationId: 'ヴ + ェ kecil → "ve".', mnemonicId: 'Ingat ヴェネツィア (Venesia) & ヴェルヴェット.', exampleWord: { japanese: 'ヴェネツィア', kana: 'ヴェネツィア', romaji: 'Venetsia', meaningId: 'Venesia (nama kota)' } },
  { id: 'k-vo', char: 'ヴォ', romaji: 'vo', script: 'katakana', group: 'special', row: 'foreign', rowLabel: 'Kombinasi Bunyi Asing (V)', unitOrder: 20, baseCharacter: 'ヴ', baseRomaji: 'vu', modification: 'foreign', soundGroup: 'v', level: 'advanced', isAdvanced: true, pronunciationId: 'ヴ + ォ kecil → "vo".', mnemonicId: 'Ingat ヴォーカル (vokal / penyanyi).', exampleWord: { japanese: 'ヴォーカル', kana: 'ヴォーカル', romaji: 'vōkaru', meaningId: 'vokal (vocal)' } },
];

export const ALL_KATAKANA: KanaItem[] = [
  ...KATAKANA_BASIC,
  ...KATAKANA_DAKUTEN,
  ...KATAKANA_YOUON,
  ...KATAKANA_SPECIAL,
];

export const KATAKANA_LOANWORDS = [
  {
    japanese: 'コーヒー',
    romaji: 'kōhī',
    origin: 'Belanda: koffie / Inggris: coffee',
    meaningId: 'kopi',
    contextId: 'Sangat sering ditemui di kafe, konbini, dan mesin penjual otomatis (jidōhanbaiki). Perhatikan dua tanda vokal panjang ー.',
  },
  {
    japanese: 'テレビ',
    romaji: 'terebi',
    origin: 'Inggris: television (dipendekkan)',
    meaningId: 'televisi',
    contextId: 'Contoh umum kebiasaan bahasa Jepang memendekkan kata serapan panjang menjadi 3–4 ketukan.',
  },
  {
    japanese: 'コンピューター',
    romaji: 'konpyūtā',
    origin: 'Inggris: computer',
    meaningId: 'komputer',
    contextId: 'Memakai Handakuten Yōon ピュ (pyu) dan tanda panjang ー. Dalam percakapan harian sering disingkat パソコン (pasokon).',
  },
  {
    japanese: 'アイスクリーム',
    romaji: 'aisukurīmu',
    origin: 'Inggris: ice cream',
    meaningId: 'es krim',
    contextId: 'Di konbini sering disingkat menjadi アイス (aisu). Jangan keliru dengan es batu yang disebut こおり (kōri).',
  },
  {
    japanese: 'スマートフォン',
    romaji: 'sumātofon',
    origin: 'Inggris: smartphone',
    meaningId: 'ponsel pintar',
    contextId: 'Memakai kombinasi bunyi asing フォ (fo). Sehari-hari hampir selalu disingkat menjadi スマホ (sumaho).',
  },
  {
    japanese: 'コンビニ',
    romaji: 'konbini',
    origin: 'Inggris: convenience store',
    meaningId: 'minimarket 24 jam Jepang',
    contextId: 'Pusat layanan harian di Jepang: beli makanan, cetak dokumen, bayar tagihan, hingga setor/tarik ATM.',
  },
  {
    japanese: 'アルバイト',
    romaji: 'arubaito',
    origin: 'Jerman: Arbeit (pekerjaan)',
    meaningId: 'kerja paruh waktu (part-time)',
    contextId: 'Sering disingkat バイト (baito), sangat lazim bagi mahasiswa dan mahasiswa asing di Jepang.',
  },
  {
    japanese: 'マンション',
    romaji: 'manshon',
    origin: 'Inggris: mansion (pergeseran makna)',
    meaningId: 'apartemen beton bertingkat modern',
    contextId: 'Hati-hati false friend! Di Jepang マンション bukan rumah mewah besar, melainkan gedung apartemen beton (lebih kokoh dari アパート kayu/baja ringan).',
  },
];

export const KATAKANA_SOUND_RULES: SoundRule[] = [
  {
    id: 'rule-choon-bar',
    script: 'katakana',
    title: 'Chōonpu (ー) — Tanda Vokal Panjang Katakana',
    japaneseLabel: '長音符 (ちょうおんぷ)',
    summary: 'Berbeda dengan Hiragana, Katakana menggunakan garis panjang ー untuk memanjangkan vokal huruf tepat di depannya.',
    explanation: [
      'Pada penulisan mendatar (horizontal), ー digambar lurus mendatar. Pada penulisan tegak (vertikal di buku/papan toko), garis ini ikut menjadi tegak.',
      'Setiap ー dihitung 1 ketukan penuh: コーヒー (ko-o-hi-i = 4 ketukan).',
    ],
    examples: [
      { japanese: 'コーヒー', romaji: 'kōhī', meaningId: 'kopi', noteId: 'Vokal "o" dan "i" masing-masing dipanjangkan dengan ー.' },
      { japanese: 'ケーキ', romaji: 'kēki', meaningId: 'kue', noteId: 'ケ + ー dibaca "kē" panjang.' },
      { japanese: 'カード', romaji: 'kādo', meaningId: 'kartu', noteId: 'カ + ー dibaca "kā" panjang.' },
    ],
  },
  {
    id: 'rule-katakana-sokuon',
    script: 'katakana',
    title: 'Sokuon Katakana (ッ Kecil)',
    japaneseLabel: 'カタカナの促音',
    summary: 'Sama seperti っ di Hiragana, ッ kecil menciptakan jeda konsonan ganda sebelum huruf berikutnya.',
    explanation: [
      'Sangat banyak digunakan pada kata serapan Inggris yang berakhiran konsonan t, p, k, d, g (mis. ticket → チケット, bed → ベッド, bag → バッグ).',
    ],
    examples: [
      { japanese: 'チケット', romaji: 'chiketto', meaningId: 'tiket', noteId: 'ッ sebelum ト menggandakan bunyi "t".' },
      { japanese: 'ベッド', romaji: 'beddo', meaningId: 'tempat tidur', noteId: 'ッ sebelum ド menggandakan bunyi "d".' },
      { japanese: 'カップ', romaji: 'kappu', meaningId: 'cangkir', noteId: 'ッ sebelum プ menggandakan bunyi "p".' },
    ],
  },
  {
    id: 'rule-katakana-foreign',
    script: 'katakana',
    title: 'Kombinasi Bunyi Asing (ファ・ティ・ディ・チェ・ヴァ) & ヴ',
    japaneseLabel: '外来語（がいらいご）の拡張音',
    summary: 'Katakana menggabungkan huruf dasar dengan vokal kecil (ァ ィ ゥ ェ ォ) untuk menulis bunyi asing yang tidak ada di 46 huruf dasar.',
    explanation: [
      'Kombinasi seperti ファ (fa), フィ (fi), フェ (fe), フォ (fo), ウィ (wi), ウェ (we), ウォ (wo), ティ (ti), ディ (di), チェ (che), ジェ (je), serta ヴァ/ヴィ/ヴェ/ヴォ adalah penulisan kombinasi untuk kata serapan—bukan karakter dasar tambahan.',
      'Karakter ヴ (ウ + dakuten) dipakai untuk mewakili bunyi "v" asing (mis. ヴィーガン = vegan, ヴァイオリン = biola), meski dalam percakapan sehari-hari banyak penutur melafalkannya mirip baris B.',
    ],
    examples: [
      { japanese: 'スマートフォン', romaji: 'sumātofon', meaningId: 'ponsel pintar', noteId: 'フ + ォ kecil menghasilkan bunyi "fo".' },
      { japanese: 'パーティー', romaji: 'pātī', meaningId: 'pesta', noteId: 'テ + ィ kecil menghasilkan bunyi "ti" (karena チ = ci).' },
      { japanese: 'チェックイン', romaji: 'chekkuin', meaningId: 'check-in', noteId: 'チ + ェ kecil menghasilkan bunyi "ce".' },
      { japanese: 'プロジェクト', romaji: 'purojekuto', meaningId: 'proyek', noteId: 'ジ + ェ kecil menghasilkan bunyi "je".' },
    ],
  },
  {
    id: 'rule-hiragana-vs-katakana',
    script: 'katakana',
    title: 'Kapan Menggunakan Katakana vs Hiragana?',
    japaneseLabel: 'ひらがな と カタカナ の つかいわけ',
    summary: 'Keduanya mewakili bunyi yang persis sama, namun memiliki fungsi penulisan berbeda dalam kalimat Jepang.',
    explanation: [
      'Hiragana digunakan untuk kata asli Jepang, partikel tata bahasa (は, を, に, で), dan akhiran kata kerja/sifat (okurigana).',
      'Katakana digunakan untuk: (1) kata serapan bahasa asing (gairaigo) seperti コーヒー dan コンピューター, (2) nama orang & negara asing seperti インドネシア dan ジャカルタ, (3) onomatope/efek suara, (4) nama ilmiah tumbuhan/hewan, dan (5) penekanan gaya seperti cetak miring dalam bahasa Indonesia.',
    ],
    examples: [
      { japanese: 'インドネシアから きました', romaji: 'Indoneshia kara kimashita', meaningId: 'Saya datang dari Indonesia', noteId: 'Nama negara asing memakai Katakana; partikel & kata kerja memakai Hiragana.' },
      { japanese: 'コンビニで コーヒーを かいます', romaji: 'konbini de kōhī o kaimasu', meaningId: 'Membeli kopi di minimarket', noteId: 'Kata serapan (コンビニ, コーヒー) ditulis dengan Katakana.' },
    ],
  },
  {
    id: 'rule-shi-tsu-so-n',
    script: 'katakana',
    title: 'Trik Anti Tertukar: シ vs ツ dan ソ vs ン',
    japaneseLabel: 'シ・ツ・ソ・ン の 見分け方',
    summary: 'Keempat karakter ini adalah tantangan terbesar pemula Katakana. Rahasianya ada pada posisi titik dan arah goresan!',
    explanation: [
      'Kelompok "MENDATAR / NAIK" — シ (shi) dan ン (n): titiknya cenderung sejajar vertikal di kiri, dan garis panjangnya ditarik dari BAWAH ke ATAS-KANAN.',
      'Kelompok "TEGAK / TURUN" — ツ (tsu) dan ソ (so): titiknya berjajar horizontal di atas, dan garis panjangnya ditarik dari ATAS ke BAWAH-KIRI.',
      'Trik visual cepat: sejajarkan sisi kiri シ dan ン — semua awal goresannya lurus di kiri. Sejajarkan bagian atas ツ dan ソ — semua awal goresannya lurus di atas!',
    ],
    examples: [
      { japanese: 'シャツ vs ツアー', romaji: 'shatsu vs tsuā', meaningId: 'kemeja vs tur', noteId: 'Perhatikan シ (naik) vs ツ (turun).' },
      { japanese: 'ソファ vs ワイン', romaji: 'sofa vs wain', meaningId: 'sofa vs anggur', noteId: 'Perhatikan ソ (turun) vs ン (naik).' },
    ],
  },
];
