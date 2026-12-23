import type { KanaItem, SoundRule } from '../types';

export const KATAKANA_BASIC: KanaItem[] = [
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
    mnemonicId: 'HATI-HATI: Dua titik kiri tersusun VERTIKAL (atas-bawah), garis panjang ditarik dari BAWAH ke ATAS-KANAN (seperti wajah tersenyum miring).',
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

export const KATAKANA_DAKUTEN: KanaItem[] = [
  { id: 'k-ga', char: 'ガ', romaji: 'ga', script: 'katakana', group: 'dakuten', row: 'ga', rowLabel: 'Baris G (ガ–ゴ)', unitOrder: 11, pronunciationId: 'カ + dakuten → "ga".', mnemonicId: 'カ + ゛ → ga.', exampleWord: { japanese: 'ガス', kana: 'ガス', romaji: 'gasu', meaningId: 'gas' } },
  { id: 'k-gi', char: 'ギ', romaji: 'gi', script: 'katakana', group: 'dakuten', row: 'ga', rowLabel: 'Baris G (ガ–ゴ)', unitOrder: 11, pronunciationId: 'キ + dakuten → "gi".', mnemonicId: 'キ + ゛ → gi.', exampleWord: { japanese: 'ギター', kana: 'ギター', romaji: 'gitā', meaningId: 'gitar' } },
  { id: 'k-gu', char: 'グ', romaji: 'gu', script: 'katakana', group: 'dakuten', row: 'ga', rowLabel: 'Baris G (ガ–ゴ)', unitOrder: 11, pronunciationId: 'ク + dakuten → "gu".', mnemonicId: 'ク + ゛ → gu.', exampleWord: { japanese: 'グループ', kana: 'グループ', romaji: 'gurūpu', meaningId: 'grup / kelompok' } },
  { id: 'k-ge', char: 'ゲ', romaji: 'ge', script: 'katakana', group: 'dakuten', row: 'ga', rowLabel: 'Baris G (ガ–ゴ)', unitOrder: 11, pronunciationId: 'ケ + dakuten → "ge".', mnemonicId: 'ケ + ゛ → ge.', exampleWord: { japanese: 'ゲーム', kana: 'ゲーム', romaji: 'gēmu', meaningId: 'gim / game' } },
  { id: 'k-go', char: 'ゴ', romaji: 'go', script: 'katakana', group: 'dakuten', row: 'ga', rowLabel: 'Baris G (ガ–ゴ)', unitOrder: 11, pronunciationId: 'コ + dakuten → "go".', mnemonicId: 'コ + ゛ → go.', exampleWord: { japanese: 'ゴミ', kana: 'ゴミ', romaji: 'gomi', meaningId: 'sampah (sering ditulis ごみ / ゴミ)' } },

  { id: 'k-za', char: 'ザ', romaji: 'za', script: 'katakana', group: 'dakuten', row: 'za', rowLabel: 'Baris Z (ザ–ゾ)', unitOrder: 12, pronunciationId: 'サ + dakuten → "za".', mnemonicId: 'サ + ゛ → za.', exampleWord: { japanese: 'デザイン', kana: 'デザイン', romaji: 'dezain', meaningId: 'desain' } },
  { id: 'k-ji', char: 'ジ', romaji: 'ji', script: 'katakana', group: 'dakuten', row: 'za', rowLabel: 'Baris Z (ザ–ゾ)', unitOrder: 12, pronunciationId: 'シ + dakuten → "ji".', mnemonicId: 'シ + ゛ → ji.', exampleWord: { japanese: 'ジュース', kana: 'ジュース', romaji: 'jūsu', meaningId: 'jus' } },
  { id: 'k-zu', char: 'ズ', romaji: 'zu', script: 'katakana', group: 'dakuten', row: 'za', rowLabel: 'Baris Z (ザ–ゾ)', unitOrder: 12, pronunciationId: 'ス + dakuten → "zu".', mnemonicId: 'ス + ゛ → zu.', exampleWord: { japanese: 'チーズ', kana: 'チーズ', romaji: 'chīzu', meaningId: 'keju' } },
  { id: 'k-ze', char: 'ゼ', romaji: 'ze', script: 'katakana', group: 'dakuten', row: 'za', rowLabel: 'Baris Z (ザ–ゾ)', unitOrder: 12, pronunciationId: 'セ + dakuten → "ze".', mnemonicId: 'セ + ゛ → ze.', exampleWord: { japanese: 'ゼロ', kana: 'ゼロ', romaji: 'zero', meaningId: 'nol' } },
  { id: 'k-zo', char: 'ゾ', romaji: 'zo', script: 'katakana', group: 'dakuten', row: 'za', rowLabel: 'Baris Z (ザ–ゾ)', unitOrder: 12, pronunciationId: 'ソ + dakuten → "zo".', mnemonicId: 'ソ + ゛ → zo.', exampleWord: { japanese: 'ゾーン', kana: 'ゾーン', romaji: 'zōn', meaningId: 'zona' } },

  { id: 'k-da', char: 'ダ', romaji: 'da', script: 'katakana', group: 'dakuten', row: 'da', rowLabel: 'Baris D (ダ–ド)', unitOrder: 13, pronunciationId: 'タ + dakuten → "da".', mnemonicId: 'タ + ゛ → da.', exampleWord: { japanese: 'ダンス', kana: 'ダンス', romaji: 'dansu', meaningId: 'tari / dansa' } },
  { id: 'k-di', char: 'ヂ', romaji: 'ji (di)', script: 'katakana', group: 'dakuten', row: 'da', rowLabel: 'Baris D (ダ–ド)', unitOrder: 13, pronunciationId: 'チ + dakuten → "ji" (sangat jarang dipakai).', mnemonicId: 'チ + ゛ → ヂ.', exampleWord: { japanese: 'ハナヂ', kana: 'ハナヂ', romaji: 'hanaji', meaningId: 'mimisan (penulisan katakana)' } },
  { id: 'k-du', char: 'ヅ', romaji: 'zu (du)', script: 'katakana', group: 'dakuten', row: 'da', rowLabel: 'Baris D (ダ–ド)', unitOrder: 13, pronunciationId: 'ツ + dakuten → "zu" (jarang dipakai).', mnemonicId: 'ツ + ゛ → ヅ.', exampleWord: { japanese: 'カンヅメ', kana: 'カンヅメ', romaji: 'kanzume', meaningId: 'makanan kaleng' } },
  { id: 'k-de', char: 'デ', romaji: 'de', script: 'katakana', group: 'dakuten', row: 'da', rowLabel: 'Baris D (ダ–ド)', unitOrder: 13, pronunciationId: 'テ + dakuten → "de".', mnemonicId: 'テ + ゛ → de.', exampleWord: { japanese: 'デパート', kana: 'デパート', romaji: 'depāto', meaningId: 'department store' } },
  { id: 'k-do', char: 'ド', romaji: 'do', script: 'katakana', group: 'dakuten', row: 'da', rowLabel: 'Baris D (ダ–ド)', unitOrder: 13, pronunciationId: 'ト + dakuten → "do".', mnemonicId: 'ト + ゛ → do.', exampleWord: { japanese: 'ドア', kana: 'ドア', romaji: 'doa', meaningId: 'pintu' } },

  { id: 'k-ba', char: 'バ', romaji: 'ba', script: 'katakana', group: 'dakuten', row: 'ba', rowLabel: 'Baris B (バ–ボ)', unitOrder: 14, pronunciationId: 'ハ + dakuten → "ba".', mnemonicId: 'ハ + ゛ → ba.', exampleWord: { japanese: 'バス', kana: 'バス', romaji: 'basu', meaningId: 'bus' } },
  { id: 'k-bi', char: 'ビ', romaji: 'bi', script: 'katakana', group: 'dakuten', row: 'ba', rowLabel: 'Baris B (バ–ボ)', unitOrder: 14, pronunciationId: 'ヒ + dakuten → "bi".', mnemonicId: 'ヒ + ゛ → bi.', exampleWord: { japanese: 'ビル', kana: 'ビル', romaji: 'biru', meaningId: 'gedung (building)' } },
  { id: 'k-bu', char: 'ブ', romaji: 'bu', script: 'katakana', group: 'dakuten', row: 'ba', rowLabel: 'Baris B (バ–ボ)', unitOrder: 14, pronunciationId: 'フ + dakuten → "bu".', mnemonicId: 'フ + ゛ → bu.', exampleWord: { japanese: 'ブログ', kana: 'ブログ', romaji: 'burogu', meaningId: 'blog' } },
  { id: 'k-be', char: 'ベ', romaji: 'be', script: 'katakana', group: 'dakuten', row: 'ba', rowLabel: 'Baris B (バ–ボ)', unitOrder: 14, pronunciationId: 'ヘ + dakuten → "be".', mnemonicId: 'ヘ + ゛ → be.', exampleWord: { japanese: 'ベッド', kana: 'ベッド', romaji: 'beddo', meaningId: 'tempat tidur' } },
  { id: 'k-bo', char: 'ボ', romaji: 'bo', script: 'katakana', group: 'dakuten', row: 'ba', rowLabel: 'Baris B (バ–ボ)', unitOrder: 14, pronunciationId: 'ホ + dakuten → "bo".', mnemonicId: 'ホ + ゛ → bo.', exampleWord: { japanese: 'ボタン', kana: 'ボタン', romaji: 'botan', meaningId: 'tombol / kancing' } },

  { id: 'k-pa', char: 'パ', romaji: 'pa', script: 'katakana', group: 'handakuten', row: 'pa', rowLabel: 'Baris P (パ–ポ)', unitOrder: 15, pronunciationId: 'ハ + handakuten → "pa".', mnemonicId: 'ハ + ゜ → pa.', exampleWord: { japanese: 'パソコン', kana: 'パソコン', romaji: 'pasokon', meaningId: 'komputer pribadi / laptop' } },
  { id: 'k-pi', char: 'ピ', romaji: 'pi', script: 'katakana', group: 'handakuten', row: 'pa', rowLabel: 'Baris P (パ–ポ)', unitOrder: 15, pronunciationId: 'ヒ + handakuten → "pi".', mnemonicId: 'ヒ + ゜ → pi.', exampleWord: { japanese: 'ピザ', kana: 'ピザ', romaji: 'piza', meaningId: 'piza' } },
  { id: 'k-pu', char: 'プ', romaji: 'pu', script: 'katakana', group: 'handakuten', row: 'pa', rowLabel: 'Baris P (パ–ポ)', unitOrder: 15, pronunciationId: 'フ + handakuten → "pu".', mnemonicId: 'フ + ゜ → pu.', exampleWord: { japanese: 'プレゼント', kana: 'プレゼント', romaji: 'purezento', meaningId: 'hadiah' } },
  { id: 'k-pe', char: 'ペ', romaji: 'pe', script: 'katakana', group: 'handakuten', row: 'pa', rowLabel: 'Baris P (パ–ポ)', unitOrder: 15, pronunciationId: 'ヘ + handakuten → "pe".', mnemonicId: 'ヘ + ゜ → pe.', exampleWord: { japanese: 'ペットボトル', kana: 'ペットボトル', romaji: 'pettobotoru', meaningId: 'botol plastik PET' } },
  { id: 'k-po', char: 'ポ', romaji: 'po', script: 'katakana', group: 'handakuten', row: 'pa', rowLabel: 'Baris P (パ–ポ)', unitOrder: 15, pronunciationId: 'ホ + handakuten → "po".', mnemonicId: 'ホ + ゜ → po.', exampleWord: { japanese: 'ポスト', kana: 'ポスト', romaji: 'posuto', meaningId: 'kotak pos' } },
];

export const KATAKANA_YOUON: KanaItem[] = [
  { id: 'k-kya', char: 'キャ', romaji: 'kya', script: 'katakana', group: 'youon', row: 'youon', rowLabel: 'Youon Standar', unitOrder: 16, pronunciationId: 'キ + ャ kecil → "kya".', mnemonicId: 'Sering pada kata serapan bahasa Inggris.', exampleWord: { japanese: 'キャンプ', kana: 'キャンプ', romaji: 'kyanpu', meaningId: 'berkemah (camp)' } },
  { id: 'k-kyu', char: 'キュ', romaji: 'kyu', script: 'katakana', group: 'youon', row: 'youon', rowLabel: 'Youon Standar', unitOrder: 16, pronunciationId: 'キ + ュ kecil → "kyu".', mnemonicId: '1 ketukan cepat: kyu.', exampleWord: { japanese: 'バーベキュー', kana: 'バーベキュー', romaji: 'bābekyū', meaningId: 'barbeku' } },
  { id: 'k-kyo', char: 'キョ', romaji: 'kyo', script: 'katakana', group: 'youon', row: 'youon', rowLabel: 'Youon Standar', unitOrder: 16, pronunciationId: 'キ + ョ kecil → "kyo".', mnemonicId: '1 ketukan cepat: kyo.', exampleWord: { japanese: 'トウキョウ', kana: 'トウキョウ', romaji: 'Tōkyō', meaningId: 'Tokyo' } },

  { id: 'k-sha', char: 'シャ', romaji: 'sha', script: 'katakana', group: 'youon', row: 'youon', rowLabel: 'Youon Standar', unitOrder: 16, pronunciationId: 'シ + ャ kecil → "sya".', mnemonicId: 'Ingat シャツ (kemeja) dan シャワー (pancuran).', exampleWord: { japanese: 'シャワー', kana: 'シャワー', romaji: 'shawā', meaningId: 'shower / pancuran' } },
  { id: 'k-shu', char: 'シュ', romaji: 'shu', script: 'katakana', group: 'youon', row: 'youon', rowLabel: 'Youon Standar', unitOrder: 16, pronunciationId: 'シ + ュ kecil → "syu".', mnemonicId: 'Ingat ティッシュ (tisu).', exampleWord: { japanese: 'ティッシュ', kana: 'ティッシュ', romaji: 'tisshu', meaningId: 'tisu' } },
  { id: 'k-sho', char: 'ショ', romaji: 'sho', script: 'katakana', group: 'youon', row: 'youon', rowLabel: 'Youon Standar', unitOrder: 16, pronunciationId: 'シ + ョ kecil → "syo".', mnemonicId: 'Ingat ショッピング (belanja).', exampleWord: { japanese: 'ショッピング', kana: 'ショッピング', romaji: 'shoppingu', meaningId: 'berbelanja' } },

  { id: 'k-cha', char: 'チャ', romaji: 'cha', script: 'katakana', group: 'youon', row: 'youon', rowLabel: 'Youon Standar', unitOrder: 16, pronunciationId: 'チ + ャ kecil → "ca".', mnemonicId: 'Ingat チャージ (isi saldo kartu IC).', exampleWord: { japanese: 'チャージ', kana: 'チャージ', romaji: 'chāji', meaningId: 'isi ulang saldo' } },
  { id: 'k-chu', char: 'チュ', romaji: 'chu', script: 'katakana', group: 'youon', row: 'youon', rowLabel: 'Youon Standar', unitOrder: 16, pronunciationId: 'チ + ュ kecil → "cu".', mnemonicId: 'Ingat チューブ (tabung/tube).', exampleWord: { japanese: 'チューブ', kana: 'チューブ', romaji: 'chūbu', meaningId: 'tabung / tube' } },
  { id: 'k-cho', char: 'チョ', romaji: 'cho', script: 'katakana', group: 'youon', row: 'youon', rowLabel: 'Youon Standar', unitOrder: 16, pronunciationId: 'チ + ョ kecil → "co".', mnemonicId: 'Ingat チョコレート (cokelat).', exampleWord: { japanese: 'チョコレート', kana: 'チョコレート', romaji: 'chokorēto', meaningId: 'cokelat' } },

  { id: 'k-nyu', char: 'ニュ', romaji: 'nyu', script: 'katakana', group: 'youon', row: 'youon', rowLabel: 'Youon Standar', unitOrder: 16, pronunciationId: 'ニ + ュ kecil → "nyu".', mnemonicId: 'Ingat ニュース (berita) & メニュー (menu).', exampleWord: { japanese: 'ニュース', kana: 'ニュース', romaji: 'nyūsu', meaningId: 'berita' } },
  { id: 'k-pyu', char: 'ピュ', romaji: 'pyu', script: 'katakana', group: 'youon', row: 'youon', rowLabel: 'Youon Standar', unitOrder: 16, pronunciationId: 'ピ + ュ kecil → "pyu".', mnemonicId: 'Ingat コンピューター (komputer).', exampleWord: { japanese: 'コンピューター', kana: 'コンピューター', romaji: 'konpyūtā', meaningId: 'komputer' } },
  { id: 'k-ju', char: 'ジュ', romaji: 'ju', script: 'katakana', group: 'youon', row: 'youon', rowLabel: 'Youon Standar', unitOrder: 16, pronunciationId: 'ジ + ュ kecil → "ju".', mnemonicId: 'Ingat ジュース (jus).', exampleWord: { japanese: 'ジュース', kana: 'ジュース', romaji: 'jūsu', meaningId: 'jus' } },

  { id: 'k-ja', char: 'ジャ', romaji: 'ja', script: 'katakana', group: 'youon', row: 'youon', rowLabel: 'Youon Standar', unitOrder: 16, pronunciationId: 'ジ + ャ kecil → "ja".', mnemonicId: 'Ingat ジャカルタ (Jakarta).', exampleWord: { japanese: 'ジャカルタ', kana: 'ジャカルタ', romaji: 'Jakaruta', meaningId: 'Jakarta' } },
  { id: 'k-jo', char: 'ジョ', romaji: 'jo', script: 'katakana', group: 'youon', row: 'youon', rowLabel: 'Youon Standar', unitOrder: 16, pronunciationId: 'ジ + ョ kecil → "jo".', mnemonicId: 'Ingat ジョギング (joging).', exampleWord: { japanese: 'ジョギング', kana: 'ジョギング', romaji: 'jogingu', meaningId: 'joging' } },
  { id: 'k-ryu', char: 'リュ', romaji: 'ryu', script: 'katakana', group: 'youon', row: 'youon', rowLabel: 'Youon Standar', unitOrder: 16, pronunciationId: 'リ + ュ kecil → "ryu".', mnemonicId: 'Ingat リュック (tas ransel).', exampleWord: { japanese: 'リュック', kana: 'リュック', romaji: 'ryukku', meaningId: 'tas ransel' } },

  // Kombinasi Serapan Asing Khusus Katakana
  { id: 'k-fa', char: 'ファ', romaji: 'fa', script: 'katakana', group: 'youon', row: 'youon', rowLabel: 'Serapan Asing', unitOrder: 17, pronunciationId: 'フ + ァ kecil → bunyi "fa".', mnemonicId: 'Khusus Katakana untuk menulis bunyi F + vokal asing.', exampleWord: { japanese: 'ファイル', kana: 'ファイル', romaji: 'fairu', meaningId: 'berkas / file' } },
  { id: 'k-fi', char: 'フィ', romaji: 'fi', script: 'katakana', group: 'youon', row: 'youon', rowLabel: 'Serapan Asing', unitOrder: 17, pronunciationId: 'フ + ィ kecil → "fi".', mnemonicId: 'Ingat オフィス (kantor / office).', exampleWord: { japanese: 'オフィス', kana: 'オフィス', romaji: 'ofisu', meaningId: 'kantor' } },
  { id: 'k-fe', char: 'フェ', romaji: 'fe', script: 'katakana', group: 'youon', row: 'youon', rowLabel: 'Serapan Asing', unitOrder: 17, pronunciationId: 'フ + ェ kecil → "fe".', mnemonicId: 'Ingat カフェ (kafe).', exampleWord: { japanese: 'カフェ', kana: 'カフェ', romaji: 'kafe', meaningId: 'kafe' } },
  { id: 'k-fo', char: 'フォ', romaji: 'fo', script: 'katakana', group: 'youon', row: 'youon', rowLabel: 'Serapan Asing', unitOrder: 17, pronunciationId: 'フ + ォ kecil → "fo".', mnemonicId: 'Ingat スマートフォン (smartphone).', exampleWord: { japanese: 'スマートフォン', kana: 'スマートフォン', romaji: 'sumātofon', meaningId: 'ponsel pintar' } },
  { id: 'k-ti', char: 'ティ', romaji: 'ti', script: 'katakana', group: 'youon', row: 'youon', rowLabel: 'Serapan Asing', unitOrder: 17, pronunciationId: 'テ + ィ kecil → "ti" (karena チ dibaca "ci").', mnemonicId: 'Ingat パーティー (pesta / party).', exampleWord: { japanese: 'パーティー', kana: 'パーティー', romaji: 'pātī', meaningId: 'pesta' } },
  { id: 'k-wi', char: 'ウィ', romaji: 'wi', script: 'katakana', group: 'youon', row: 'youon', rowLabel: 'Serapan Asing', unitOrder: 17, pronunciationId: 'ウ + ィ kecil → "wi".', mnemonicId: 'Ingat ウィルス / ウィンドウ.', exampleWord: { japanese: 'ウィンドウ', kana: 'ウィンドウ', romaji: 'windō', meaningId: 'jendela (komputer/toko)' } },
];

export const ALL_KATAKANA: KanaItem[] = [
  ...KATAKANA_BASIC,
  ...KATAKANA_DAKUTEN,
  ...KATAKANA_YOUON,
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
    contextId: 'Dalam percakapan sehari-hari dan kantor, sering juga digunakan singkatan パソコン (pasokon = personal computer).',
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
    contextId: 'Dalam percakapan sehari-hari hampir selalu disingkat menjadi スマホ (sumaho).',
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
      'Kelompok "MENDATAR / NAIK" — シ (shi) dan ン (n): titiknya cenderung mendatar/sejajar vertikal di kiri, dan garis panjangnya ditarik dari BAWAH ke ATAS-KANAN.',
      'Kelompok "TEGAK / TURUN" — ツ (tsu) dan ソ (so): titiknya berjajar horizontal di atas, dan garis panjangnya ditarik dari ATAS ke BAWAH-KIRI.',
      'Trik visual cepat: sejajarkan sisi kiri シ dan ン — semua awal goresannya lurus di kiri. Sejajarkan bagian atas ツ dan ソ — semua awal goresannya lurus di atas!',
    ],
    examples: [
      { japanese: 'シャツ vs ツアー', romaji: 'shatsu vs tsuā', meaningId: 'kemeja vs tur', noteId: 'Perhatikan シ (naik) vs ツ (turun).' },
      { japanese: 'ソファ vs ワイン', romaji: 'sofa vs wain', meaningId: 'sofa vs anggur', noteId: 'Perhatikan ソ (turun) vs ン (naik).' },
    ],
  },
];
