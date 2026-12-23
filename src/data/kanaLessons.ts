import type { KanaItem, KanaScript } from '../types';
import {
  HIRAGANA_BASIC,
  HIRAGANA_DAKUTEN_ONLY,
  HIRAGANA_HANDAKUTEN,
  HIRAGANA_SPECIAL,
  HIRAGANA_VOICED_YOUON,
  HIRAGANA_YOUON_BASIC,
} from './hiragana';
import {
  KATAKANA_BASIC,
  KATAKANA_DAKUTEN_ONLY,
  KATAKANA_HANDAKUTEN,
  KATAKANA_SPECIAL,
  KATAKANA_VOICED_YOUON,
  KATAKANA_YOUON_BASIC,
} from './katakana';

export interface KanaLessonCheckQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanationId: string;
}

export interface KanaTransformPair {
  baseChar: string;
  baseRomaji: string;
  modifiedChar: string;
  modifiedRomaji: string;
  mark: '゛' | '゜';
  note?: string;
}

export interface ThreeWayCompareRow {
  vowel: string;
  basicChar: string;
  basicRomaji: string;
  dakutenChar: string;
  dakutenRomaji: string;
  handakutenChar: string;
  handakutenRomaji: string;
}

export interface SmallVsNormalContrast {
  normalKana: string;
  normalRomaji: string;
  normalMora: string;
  smallKana: string;
  smallRomaji: string;
  smallMora: string;
  noteId: string;
}

export interface KanaLesson {
  id: string;
  lessonNumber: number;
  script: KanaScript;
  title: string;
  japaneseSubtitle: string;
  categoryLabel: string;
  isOptional?: boolean;
  objectiveId: string;
  explanationParagraphs: string[];
  keyHighlights?: string[];
  callout?: {
    tone: 'indigo' | 'amber' | 'vermilion' | 'matcha';
    title: string;
    body: string;
  };
  transformPairs?: KanaTransformPair[];
  threeWayRows?: ThreeWayCompareRow[];
  smallVsNormal?: SmallVsNormalContrast[];
  featuredItems: KanaItem[];
  rareItems?: KanaItem[];
  checks: KanaLessonCheckQuestion[];
  suggestedQuizMode?: string;
}

function buildLessonsForScript(script: KanaScript): KanaLesson[] {
  const isH = script === 'hiragana';
  const prefix = isH ? 'h-lesson' : 'k-lesson';
  const scriptName = isH ? 'Hiragana' : 'Katakana';
  const basic = isH ? HIRAGANA_BASIC : KATAKANA_BASIC;
  const dakuten = isH ? HIRAGANA_DAKUTEN_ONLY : KATAKANA_DAKUTEN_ONLY;
  const handakuten = isH ? HIRAGANA_HANDAKUTEN : KATAKANA_HANDAKUTEN;
  const youonBasic = isH ? HIRAGANA_YOUON_BASIC : KATAKANA_YOUON_BASIC;
  const voicedYouon = isH ? HIRAGANA_VOICED_YOUON : KATAKANA_VOICED_YOUON;
  const special = isH ? HIRAGANA_SPECIAL : KATAKANA_SPECIAL;

  const byRow = (list: KanaItem[], row: string) => list.filter((i) => i.row === row);
  const gRow = byRow(dakuten, 'ga');
  const zRow = byRow(dakuten, 'za');
  const dRow = byRow(dakuten, 'da');
  const bRow = byRow(dakuten, 'ba');
  const pRow = handakuten;
  const standardVoicedYouon = voicedYouon.filter((i) => !i.isRare);
  const rareVoicedYouon = voicedYouon.filter((i) => i.isRare);

  const toPairs = (items: KanaItem[], mark: '゛' | '゜'): KanaTransformPair[] =>
    items.map((item) => ({
      baseChar: item.baseCharacter ?? '',
      baseRomaji: item.baseRomaji ?? '',
      modifiedChar: item.char,
      modifiedRomaji: item.romaji,
      mark,
      note: item.notesId,
    }));

  const threeWayH: ThreeWayCompareRow[] = [0, 1, 2, 3, 4].map((idx) => {
    const hBasic = byRow(basic, 'ha')[idx];
    const hDak = bRow[idx];
    const hHand = pRow[idx];
    return {
      vowel: ['A', 'I', 'U', 'E', 'O'][idx],
      basicChar: hBasic.char,
      basicRomaji: hBasic.romaji,
      dakutenChar: hDak.char,
      dakutenRomaji: hDak.romaji,
      handakutenChar: hHand.char,
      handakutenRomaji: hHand.romaji,
    };
  });

  const smallVsNormal: SmallVsNormalContrast[] = isH
    ? [
        {
          normalKana: 'きや',
          normalRomaji: 'ki-ya',
          normalMora: '2 ketukan',
          smallKana: 'きゃ',
          smallRomaji: 'kya',
          smallMora: '1 ketukan',
          noteId: 'や besar dibaca terpisah (ki-ya), sedangkan ゃ kecil melebur ke dalam き menjadi satu bunyi "kya".',
        },
        {
          normalKana: 'しゆ',
          normalRomaji: 'shi-yu',
          normalMora: '2 ketukan',
          smallKana: 'しゅ',
          smallRomaji: 'shu',
          smallMora: '1 ketukan',
          noteId: 'Perhatikan ukuran ゅ kecil: しゅみ (shumi = hobi) hanya 2 ketukan (shu-mi), bukan shi-yu-mi.',
        },
        {
          normalKana: 'ぎや',
          normalRomaji: 'gi-ya',
          normalMora: '2 ketukan',
          smallKana: 'ぎゃ',
          smallRomaji: 'gya',
          smallMora: '1 ketukan',
          noteId: 'Dakuten ぎ + ゃ kecil melebur menjadi "gya" (mis. ぎゃく = sebaliknya).',
        },
        {
          normalKana: 'ぴゆ',
          normalRomaji: 'pi-yu',
          normalMora: '2 ketukan',
          smallKana: 'ぴゅ',
          smallRomaji: 'pyu',
          smallMora: '1 ketukan',
          noteId: 'Handakuten ぴ + ゅ kecil melebur menjadi "pyu". Jangan campuradukkan ukuran kecil dengan ukuran penuh!',
        },
      ]
    : [
        {
          normalKana: 'キヤ',
          normalRomaji: 'ki-ya',
          normalMora: '2 ketukan',
          smallKana: 'キャ',
          smallRomaji: 'kya',
          smallMora: '1 ketukan',
          noteId: 'Contoh nyata: キャンプ (kyanpu = berkemah) memakai ャ kecil, bukan キヤンプ.',
        },
        {
          normalKana: 'シユ',
          normalRomaji: 'shi-yu',
          normalMora: '2 ketukan',
          smallKana: 'シュ',
          smallRomaji: 'shu',
          smallMora: '1 ketukan',
          noteId: 'Contoh nyata: ティッシュ (tisshu = tisu) memakai ュ kecil agar menjadi satu bunyi "syu".',
        },
        {
          normalKana: 'ギヤ',
          normalRomaji: 'gi-ya',
          normalMora: '2 ketukan',
          smallKana: 'ギャ',
          smallRomaji: 'gya',
          smallMora: '1 ketukan',
          noteId: 'Bandingkan ギヤ (giya = gir / gear, 2 ketukan) dengan ギャ (gya, 1 ketukan pada ギャラリー = galeri)!',
        },
        {
          normalKana: 'ピユ',
          normalRomaji: 'pi-yu',
          normalMora: '2 ketukan',
          smallKana: 'ピュ',
          smallRomaji: 'pyu',
          smallMora: '1 ketukan',
          noteId: 'Contoh nyata: コンピューター (konpyūtā = komputer) memakai ピュ kecil.',
        },
      ];

  return [
    // LESSON 1 — Introduction to Dakuten
    {
      id: `${prefix}-1-intro-dakuten`,
      lessonNumber: 1,
      script,
      title: `Pengantar Dakuten (${scriptName})`,
      japaneseSubtitle: '濁点（だくてん / ゛）のしくみ',
      categoryLabel: 'Fondasi Modifikasi',
      objectiveId: `Memahami apa itu tanda dakuten (゛), bentuk serta letaknya di kanan atas huruf, dan empat baris ${scriptName} yang dapat menerima dakuten.`,
      explanationParagraphs: [
        `Dakuten (濁点) — sering disebut tenten (点々) — adalah dua goresan pendek miring (゛) yang diletakkan di sudut kanan atas karakter ${scriptName} tertentu.`,
        'Secara fonetik, dakuten mengubah konsonan tidak bersuara (seion, pita suara tidak bergetar) menjadi konsonan bersuara (dakuon, pita suara bergetar): K → G, S → Z, T → D, dan H → B.',
        `Tidak semua dari 46 karakter dasar bisa diberi dakuten! Hanya 4 baris yang secara sistematis menerima tanda ゛: baris K (${isH ? 'か–こ' : 'カ–コ'}), baris S (${isH ? 'さ–そ' : 'サ–ソ'}), baris T (${isH ? 'た–と' : 'タ–ト'}), dan baris H (${isH ? 'は–ほ' : 'ハ–ホ'}). Total ada 20 karakter dakuten.`,
      ],
      keyHighlights: [
        `Baris K → Baris G: ${isH ? 'か → が (ka → ga)' : 'カ → ガ (ka → ga)'}`,
        `Baris S → Baris Z: ${isH ? 'さ → ざ (sa → za)' : 'サ → ザ (sa → za)'}`,
        `Baris T → Baris D: ${isH ? 'た → だ (ta → da)' : 'タ → ダ (ta → da)'}`,
        `Baris H → Baris B: ${isH ? 'は → ば (ha → ba)' : 'ハ → バ (ha → ba)'}`,
      ],
      callout: {
        tone: 'indigo',
        title: 'Cara menulis tanda dakuten (゛)',
        body: 'Tulis seluruh karakter dasarnya terlebih dahulu, lalu tambahkan dua goresan pendek di kanan atas secara berurutan dari kiri ke kanan (mirip tanda petik miring).',
      },
      transformPairs: [
        { baseChar: isH ? 'か' : 'カ', baseRomaji: 'ka', modifiedChar: isH ? 'が' : 'ガ', modifiedRomaji: 'ga', mark: '゛' },
        { baseChar: isH ? 'さ' : 'サ', baseRomaji: 'sa', modifiedChar: isH ? 'ざ' : 'ザ', modifiedRomaji: 'za', mark: '゛' },
        { baseChar: isH ? 'た' : 'タ', baseRomaji: 'ta', modifiedChar: isH ? 'だ' : 'ダ', modifiedRomaji: 'da', mark: '゛' },
        { baseChar: isH ? 'は' : 'ハ', baseRomaji: 'ha', modifiedChar: isH ? 'ば' : 'バ', modifiedRomaji: 'ba', mark: '゛' },
      ],
      featuredItems: [gRow[0], zRow[0], dRow[0], bRow[0]],
      checks: [
        {
          id: `${prefix}-c1-1`,
          prompt: `Baris dasar mana sajakah yang dapat diberi tanda dakuten (゛)?`,
          options: [
            'Baris K, S, T, dan H',
            'Baris A, M, Y, dan R',
            'Semua 46 karakter dasar',
            'Hanya baris H saja',
          ],
          correctIndex: 0,
          explanationId:
            'Hanya 4 baris (K→G, S→Z, T→D, H→B) yang secara baku membentuk 20 karakter dakuten (4 × 5 = 20).',
        },
        {
          id: `${prefix}-c1-2`,
          prompt: `Karakter apa yang terbentuk ketika ${isH ? 'か' : 'カ'} diberi dakuten (゛)?`,
          options: isH ? ['が (ga)', 'ぱ (pa)', 'ざ (za)', 'だ (da)'] : ['ガ (ga)', 'パ (pa)', 'ザ (za)', 'ダ (da)'],
          correctIndex: 0,
          explanationId: `${isH ? 'か (ka) + ゛ menjadi が (ga)' : 'カ (ka) + ゛ menjadi ガ (ga)'}. Baris K berubah menjadi baris G.`,
        },
      ],
      suggestedQuizMode: 'basic-to-modified',
    },

    // LESSON 2 — G-row
    {
      id: `${prefix}-2-g-row`,
      lessonNumber: 2,
      script,
      title: `Baris G (${isH ? 'が ぎ ぐ げ ご' : 'ガ ギ グ ゲ ゴ'})`,
      japaneseSubtitle: isH ? 'が行（が・ぎ・ぐ・げ・ご）' : 'ガ行（ガ・ギ・グ・ゲ・ゴ）',
      categoryLabel: 'Dakuten 1/4',
      objectiveId: `Menguasai perubahan bunyi baris K menjadi baris G pada semua lima vokal (a, i, u, e, o) beserta contoh kata hariannya.`,
      explanationParagraphs: [
        `Baris G adalah dakuten paling teratur: seluruh konsonan "k" pada baris K (${isH ? 'か き く け こ' : 'カ キ ク ケ コ'}) berubah langsung menjadi "g" (${isH ? 'が ぎ ぐ げ ご' : 'ガ ギ グ ゲ ゴ'}).`,
        'Tidak ada pengecualian pembacaan pada baris G, sehingga ini adalah latihan terbaik untuk membiasakan mata melihat tanda ゛ di kanan atas huruf.',
      ],
      transformPairs: toPairs(gRow, '゛'),
      featuredItems: gRow,
      checks: [
        {
          id: `${prefix}-c2-1`,
          prompt: `Manakah pasangan yang benar saat ${isH ? 'き (ki)' : 'キ (ki)'} diberi dakuten?`,
          options: isH ? ['ぎ (gi)', 'じ (ji)', 'び (bi)', 'ぴ (pi)'] : ['ギ (gi)', 'ジ (ji)', 'ビ (bi)', 'ピ (pi)'],
          correctIndex: 0,
          explanationId: `${isH ? 'き + ゛ = ぎ (gi), seperti pada kata ぎんこう (bank).' : 'キ + ゛ = ギ (gi), seperti pada kata ギター (gitar).'}`,
        },
      ],
      suggestedQuizMode: 'dakuten-id',
    },

    // LESSON 3 — Z-row
    {
      id: `${prefix}-3-z-row`,
      lessonNumber: 3,
      script,
      title: `Baris Z (${isH ? 'ざ じ ず ぜ ぞ' : 'ザ ジ ズ ゼ ゾ'})`,
      japaneseSubtitle: isH ? 'ざ行（ざ・じ・ず・ぜ・ぞ）' : 'ザ行（ザ・ジ・ズ・ゼ・ゾ）',
      categoryLabel: 'Dakuten 2/4',
      objectiveId: `Menguasai baris Z dan memahami mengapa ${isH ? 'し + ゛' : 'シ + ゛'} dibaca "ji" (bukan "zi").`,
      explanationParagraphs: [
        `Baris S (${isH ? 'さ し す せ そ' : 'サ シ ス セ ソ'}) dengan tambahan dakuten (゛) berubah menjadi baris Z (${isH ? 'ざ じ ず ぜ ぞ' : 'ザ ジ ズ ゼ ゾ'}).`,
        `Perhatikan khusus huruf kedua: karena karakter dasarnya adalah ${isH ? 'し (shi)' : 'シ (shi)'}, bentuk dakuten-nya ${isH ? 'じ' : 'ジ'} dibaca "ji" (bukan "zi").`,
        isH
          ? 'Karakter じ dan ず merupakan ejaan baku utama yang paling sering digunakan untuk bunyi "ji" dan "zu" dalam kosakata sehari-hari (mis. じかん, ちず, みず).'
          : 'Hati-hati membedakan bentuk ジ (shi + ゛, dua titik menyusun vertikal di kiri & garis menyapu naik) dengan ヅ (tsu + ゛, dua titik sejajar di atas & garis turun)!',
      ],
      callout: {
        tone: 'amber',
        title: isH ? 'Fokus Penting: じ (ji) adalah ejaan utama' : 'Trik Anti Tertukar: ジ vs ヅ',
        body: isH
          ? 'Hampir semua kata berbunyi "ji" (じかん = waktu, じしょ = kamus) dan "zu" (みず = air, ちず = peta) menggunakan じ dan ず dari baris Z.'
          : 'Sama seperti シ vs ツ: pada ジ kedua titik kecil di kiri bertumpuk ke bawah dan sapuan utama mengarah ke ATAS-KANAN, sedangkan ヅ titiknya sejajar di atas dan sapuan utama turun ke BAWAH-KIRI.',
      },
      transformPairs: toPairs(zRow, '゛'),
      featuredItems: zRow,
      checks: [
        {
          id: `${prefix}-c3-1`,
          prompt: `Bagaimana pembacaan karakter ${isH ? 'じ' : 'ジ'} (${isH ? 'し' : 'シ'} + dakuten)?`,
          options: ['ji', 'zi', 'shi', 'chi'],
          correctIndex: 0,
          explanationId: `${isH ? 'し (shi) + ゛ menjadi じ yang dibaca "ji" dalam romanisasi Hepburn.' : 'シ (shi) + ゛ menjadi ジ yang dibaca "ji", mis. ジュース (jūsu = jus).'}`,
        },
      ],
      suggestedQuizMode: 'dakuten-id',
    },

    // LESSON 4 — D-row + Special Deep-Dive on ぢ / づ
    {
      id: `${prefix}-4-d-row`,
      lessonNumber: 4,
      script,
      title: `Baris D (${isH ? 'だ ぢ づ で ど' : 'ダ ヂ ヅ デ ド'}) & Khusus ${isH ? 'ぢ・づ' : 'ヂ・ヅ'}`,
      japaneseSubtitle: isH ? 'だ行（だ・ぢ・づ・で・ど）' : 'ダ行（ダ・ヂ・ヅ・デ・ド）',
      categoryLabel: 'Dakuten 3/4',
      objectiveId: `Menguasai baris D sekaligus memahami aturan resmi penggunaan ${isH ? 'ぢ/づ' : 'ヂ/ヅ'} versus ${isH ? 'じ/ず' : 'ジ/ズ'} dalam romanisasi Hepburn dan ejaan modern.`,
      explanationParagraphs: [
        `Baris T (${isH ? 'た ち つ て と' : 'タ チ ツ テ ト'}) yang diberi dakuten (゛) berubah menjadi baris D: ${isH ? 'だ (da), ぢ (ji), づ (zu), で (de), ど (do)' : 'ダ (da), ヂ (ji), ヅ (zu), デ (de), ド (do)'}.`,
        `Perhatian khusus untuk ${isH ? 'ぢ' : 'ヂ'} dan ${isH ? 'づ' : 'ヅ'}: dalam romanisasi Hepburn keduanya umumnya ditulis "ji" dan "zu", dan dalam pelafalan bahasa Jepang standar modern bunyinya biasanya tidak dibedakan dari ${isH ? 'じ' : 'ジ'} (ji) dan ${isH ? 'ず' : 'ズ'} (zu).`,
        'PENTING: Meski bunyinya sama dalam pelafalan modern, kedua pasangan ini TIDAK dapat saling menggantikan secara sembarangan dalam penulisan! Sesuai kaidah ejaan modern Jepang (Gendai Kanazukai / Badan Urusan Kebudayaan Jepang), ぢ dan づ tetap wajib digunakan pada kata-kata tertentu, terutama:',
      ],
      keyHighlights: [
        'Pengulangan konsonan baris T dalam satu kata: ちぢむ (chijimu = menyusut), つづく (tsuzuku = berlanjut).',
        'Kata majemuk yang kata keduanya jelas diawali ち atau つ (rendaku): はな + ち → はなぢ (hanaji = mimisan), みか + つき → みかづき (mikazuki = bulan sabit), かん + つめ → かんづめ (kanzume = makanan kaleng).',
        'Di luar dua kondisi tersebut, hampir semua kata standar memakai じ dan ず (mis. じかん, みず, ちず, ジュース, チーズ).',
      ],
      callout: {
        tone: 'vermilion',
        title: 'Jangan Campuradukkan Ejaan じ/ぢ dan ず/づ',
        body: 'Menulis "つずく" untuk 続く (tsuzuku) atau "ちじむ" untuk 縮む (chijimu) dianggap keliru secara ejaan baku. Pada keyboard romaji, ketik "di" untuk ぢ dan "du" untuk づ.',
      },
      transformPairs: toPairs(dRow, '゛'),
      featuredItems: dRow,
      checks: [
        {
          id: `${prefix}-c4-1`,
          prompt: 'Apakah じ dan ぢ memiliki romanisasi Hepburn yang sama?',
          options: [
            'Ya, keduanya umumnya ditulis "ji" dalam Hepburn, tetapi ejaannya tidak boleh saling menggantikan sembarangan',
            'Tidak, ぢ selalu dibaca "di" keras seperti kata "dinding"',
            'Ya, dan keduanya bebas ditukar pada semua kata Jepang',
            'Tidak, じ dibaca "zi" dan ぢ dibaca "ci"',
          ],
          correctIndex: 0,
          explanationId:
            'Dalam Hepburn keduanya ditulis "ji" dan bunyi standarnya sama, namun ejaan baku tetap membedakannya (mis. ちぢむ wajib memakai ぢ, sedangkan じかん wajib memakai じ).',
        },
        {
          id: `${prefix}-c4-2`,
          prompt: 'Manakah ejaan Hiragana baku untuk kata "tsuzuku" (berlanjut)?',
          options: ['つづく', 'つずく', 'つづぐ', 'ちづく'],
          correctIndex: 0,
          explanationId: 'Karena berasal dari pengulangan bunyi つ dalam satu kata, ejaan bakunya adalah つづく (memakai づ).',
        },
      ],
      suggestedQuizMode: 'dakuten-id',
    },

    // LESSON 5 — B-row
    {
      id: `${prefix}-5-b-row`,
      lessonNumber: 5,
      script,
      title: `Baris B (${isH ? 'ば び ぶ べ ぼ' : 'バ ビ ブ ベ ボ'})`,
      japaneseSubtitle: isH ? 'ば行（ば・び・ぶ・べ・ぼ）' : 'バ行（バ・ビ・ブ・ベ・ボ）',
      categoryLabel: 'Dakuten 4/4',
      objectiveId: `Menguasai perubahan baris H menjadi baris B menggunakan tanda dakuten (゛), termasuk perubahan khusus ${isH ? 'ふ (fu) → ぶ (bu)' : 'フ (fu) → ブ (bu)'}.`,
      explanationParagraphs: [
        `Baris H (${isH ? 'は ひ ふ へ ほ' : 'ハ ヒ フ ヘ ホ'}) adalah baris istimewa karena bisa menerima DUA jenis tanda berbeda: dakuten (゛) menghasilkan baris B, dan handakuten (゜) menghasilkan baris P (dipelajari di Pelajaran 6).`,
        `Pada pelajaran ini, fokuslah pada tanda dua goresan dakuten (゛): ${isH ? 'は → ば (ba), ひ → び (bi), ふ → ぶ (bu), へ → べ (be), ほ → ぼ (bo)' : 'ハ → バ (ba), ヒ → ビ (bi), フ → ブ (bu), ヘ → ベ (be), ホ → ボ (bo)'}.`,
      ],
      transformPairs: toPairs(bRow, '゛'),
      featuredItems: bRow,
      checks: [
        {
          id: `${prefix}-c5-1`,
          prompt: `Karakter ${isH ? 'ふ (fu)' : 'フ (fu)'} jika diberi dakuten (゛) berubah menjadi bunyi apa?`,
          options: isH ? ['ぶ (bu)', 'ぷ (pu)', 'ヴ (vu)', 'ぐ (gu)'] : ['ブ (bu)', 'プ (pu)', 'ヴ (vu)', 'グ (gu)'],
          correctIndex: 0,
          explanationId: `${isH ? 'ふ (fu) + ゛ = ぶ (bu), seperti pada kata ぶたにく (daging babi) atau てぶくろ (sarung tangan).' : 'フ (fu) + ゛ = ブ (bu), seperti pada kata ブログ (blog).'}`,
        },
      ],
      suggestedQuizMode: 'basic-to-modified',
    },

    // LESSON 6 — Handakuten (゜) — P-row + 3-way H/B/P comparison
    {
      id: `${prefix}-6-handakuten`,
      lessonNumber: 6,
      script,
      title: `Handakuten (半濁点 / ゜) — Baris P (${isH ? 'ぱ ぴ ぷ ぺ ぽ' : 'パ ピ プ ペ ポ'})`,
      japaneseSubtitle: isH ? '半濁点（はんだくてん / ゜）— ぱ行' : '半濁点（ハンダクテン / ゜）— パ行',
      categoryLabel: 'Handakuten',
      objectiveId: `Memahami tanda lingkaran kecil handakuten (゜ / maru) yang khusus diterapkan pada baris H untuk menghasilkan baris P, serta membedakan ketiga bentuk H — B — P secara akurat.`,
      explanationParagraphs: [
        'Handakuten (半濁点) — sering disebut maru (丸, artinya lingkaran) — adalah tanda lingkaran kecil (゜) yang diletakkan di sudut kanan atas karakter.',
        `Berbeda dengan dakuten yang dipakai pada 4 baris, handakuten (゜) HANYA diterapkan pada baris H (${isH ? 'は ひ ふ へ ほ' : 'ハ ヒ フ ヘ ホ'}) dan mengubah seluruh bunyinya menjadi konsonan letup "P" (${isH ? 'ぱ ぴ ぷ ぺ ぽ' : 'パ ピ プ ペ ポ'}).`,
        'Perhatikan tabel perbandingan tiga jalur di bawah ini agar Anda dapat langsung membedakan karakter polos (H), dua goresan dakuten (B), dan lingkaran kecil handakuten (P) pada kelima vokal!',
      ],
      callout: {
        tone: 'matcha',
        title: 'Cara cepat membedakan ゛ vs ゜ saat membaca cepat',
        body: `Dua goresan kecil (゛) = B bersuara (${isH ? 'ば' : 'バ'}). Lingkaran bulat kecil seperti bola/pelampung (゜) = P letup (${isH ? 'ぱ' : 'パ'}, ingat: "P = Pelampung bulat").`,
      },
      transformPairs: toPairs(pRow, '゜'),
      threeWayRows: threeWayH,
      featuredItems: pRow,
      checks: [
        {
          id: `${prefix}-c6-1`,
          prompt: `Karakter ${scriptName} manakah yang menghasilkan bunyi "pa"?`,
          options: isH ? ['ぱ', 'ば', 'は', 'ま'] : ['パ', 'バ', 'ハ', 'マ'],
          correctIndex: 0,
          explanationId: `${isH ? 'ぱ = は + handakuten (゜) berbunyi "pa". Bandingkan: は (ha), ば (ba), ぱ (pa).' : 'パ = ハ + handakuten (゜) berbunyi "pa", mis. パソコン (laptop/PC).'}`,
        },
        {
          id: `${prefix}-c6-2`,
          prompt: 'Baris dasar manakah yang secara baku dapat menerima tanda handakuten (゜)?',
          options: [
            `Hanya baris H (${isH ? 'は・ひ・ふ・へ・ほ' : 'ハ・ヒ・フ・ヘ・ホ'})`,
            'Baris K, S, T, dan H',
            'Baris P dan B',
            'Baris T dan H',
          ],
          correctIndex: 0,
          explanationId: 'Handakuten (゜) hanya berlaku pada 5 karakter baris H untuk membentuk 5 karakter baris P.',
        },
      ],
      suggestedQuizMode: 'handakuten-id',
    },

    // LESSON 7 — Combined Practice (Basic + Dakuten + Handakuten)
    {
      id: `${prefix}-7-combined-practice`,
      lessonNumber: 7,
      script,
      title: `Latihan Gabungan: Dasar + Dakuten + Handakuten`,
      japaneseSubtitle: '清音・濁音・半濁音 の まとめ練習',
      categoryLabel: 'Latihan Terpadu',
      objectiveId: `Menguji kemampuan membedakan karakter dasar, dakuten, dan handakuten secara berdampingan—termasuk karakter yang bentuk dan bunyinya mirip.`,
      explanationParagraphs: [
        `Anda kini telah mengenal seluruh 46 karakter dasar, 20 dakuten, dan 5 handakuten ${scriptName} (total 71 karakter tunggal!).`,
        'Tahap paling penting sebelum melangkah ke Yōon adalah memastikan otak tidak tertukar antara karakter polos, ber-tenten (゛), dan ber-maru (゜) — serta membedakan pasangan mirip.',
        'Kerjakan 4 soal pengenalan cepat di bawah ini, lalu lanjutkan ke Studio Kuis (12 Mode) untuk latihan acak yang langsung tercatat ke FSRS.',
      ],
      keyHighlights: isH
        ? [
            'Kelompok H/B/P: は (ha) — ば (ba) — ぱ (pa) | ほ (ho) — ぼ (bo) — ぽ (po)',
            'Pasangan mirip visual: き/ぎ vs さ/ざ | け/げ vs は/ば | く/ぐ vs へ/べ',
            'Pasangan bunyi khusus: じ vs ぢ (Hepburn: ji) | ず vs づ (Hepburn: zu)',
          ]
        : [
            'Kelompok H/B/P: ハ (ha) — バ (ba) — パ (pa) | ホ (ho) — ボ (bo) — ポ (po)',
            'Pasangan sangat mirip: シ/ジ (naik) vs ツ/ヅ (turun) | ソ/ゾ (turun) vs ン (naik)',
            'Pasangan mirip bentuk: ク/グ vs ダ (punya garis melintang di dalam)',
          ],
      threeWayRows: threeWayH,
      featuredItems: [
        byRow(basic, 'ka')[0],
        gRow[0],
        byRow(basic, 'ha')[0],
        bRow[0],
        pRow[0],
        zRow[1],
        dRow[1],
        zRow[2],
        dRow[2],
        pRow[4],
      ],
      checks: [
        {
          id: `${prefix}-c7-1`,
          prompt: `Manakah urutan pembacaan yang tepat untuk: ${isH ? 'は ・ ば ・ ぱ' : 'ハ ・ バ ・ パ'}?`,
          options: ['ha · ba · pa', 'ha · pa · ba', 'ba · ha · pa', 'pa · ba · ha'],
          correctIndex: 0,
          explanationId: 'Polos = ha, dakuten (゛) = ba, handakuten (゜) = pa.',
        },
        {
          id: `${prefix}-c7-2`,
          prompt: `Karakter dasar apa yang membentuk ${isH ? 'ぽ (po)' : 'ポ (po)'}?`,
          options: isH ? ['ほ (ho)', 'ぼ (bo)', 'は (ha)', 'ま (ma)'] : ['ホ (ho)', 'ボ (bo)', 'ハ (ha)', 'モ (mo)'],
          correctIndex: 0,
          explanationId: `${isH ? 'ぽ berasal dari karakter dasar ほ (ho) ditambah handakuten (゜).' : 'ポ berasal dari karakter dasar ホ (ho) ditambah handakuten (゜).'}`,
        },
        {
          id: `${prefix}-c7-3`,
          prompt: isH
            ? 'Manakah cara baca yang benar untuk kata 「ぎんこう」?'
            : 'Manakah cara baca yang benar untuk kata 「デパート」?',
          options: isH
            ? ['ginkō (bank)', 'kinkō', 'zinkō', 'binkō']
            : ['depāto (department store)', 'tebāto', 'debāto', 'tepāto'],
          correctIndex: 0,
          explanationId: isH
            ? 'ぎ (gi) + ん (n) + こ (ko) + う (panjang) → ginkō (bank).'
            : 'デ (de, dakuten dari テ) + パ (pa, handakuten dari ハ) + ー + ト (to) → depāto.',
        },
        {
          id: `${prefix}-c7-4`,
          prompt: isH
            ? 'Manakah pasangan yang keduanya bertanda dakuten (゛)?'
            : 'Manakah pasangan yang keduanya bertanda dakuten (゛)?',
          options: isH
            ? ['ざ dan で', 'ぱ dan ば', 'ぷ dan ぶ', 'か dan が']
            : ['ザ dan デ', 'パ dan バ', 'プ dan ブ', 'カ dan ガ'],
          correctIndex: 0,
          explanationId: `${isH ? 'ざ (za) dan で (de) sama-sama bertanda ゛. Sementara ぱ/ぷ bertanda handakuten (゜) dan か polos.' : 'ザ (za) dan デ (de) sama-sama bertanda ゛. Sementara パ/プ bertanda handakuten (゜) dan カ polos.'}`,
        },
      ],
      suggestedQuizMode: 'mixed-kana',
    },

    // LESSON 8 — Yōon + Dakuten/Handakuten Yōon + Rare D-row + Small vs Normal
    {
      id: `${prefix}-8-youon`,
      lessonNumber: 8,
      script,
      title: `Kombinasi Yōon, Dakuten Yōon & Handakuten Yōon`,
      japaneseSubtitle: isH ? '拗音（きゃ・ぎゃ・じゃ・びゃ・ぴゃ）' : '拗音（キャ・ギャ・ジャ・ビャ・ピャ）',
      categoryLabel: 'Kombinasi Yōon',
      objectiveId: `Menguasai kombinasi Yōon dasar maupun bersuara (ぎゃ/じゃ/びゃ/ぴゃ atau ギャ/ジャ/ビャ/ピャ), memahami perbedaan ukuran kecil vs normal, serta mengenal bentuk D-row langka.`,
      explanationParagraphs: [
        `Yōon (拗音) terbentuk ketika karakter bervokal "i" (seperti ${isH ? 'き・し・ち・に・ひ・み・り' : 'キ・シ・チ・ニ・ヒ・ミ・リ'} maupun versi dakuten/handakuten ${isH ? 'ぎ・じ・び・ぴ' : 'ギ・ジ・ビ・ピ'}) diikuti karakter kecil ${isH ? 'ゃ・ゅ・ょ' : 'ャ・ュ・ョ'}.`,
        `Fungsi ukuran kecil pada ${isH ? 'ゃ・ゅ・ょ' : 'ャ・ュ・ョ'} adalah melebur dua huruf menjadi SATU ketukan bunyi (1 mora). Jangan pernah mencampuradukkan dua karakter berukuran normal (2 ketukan) dengan satu kombinasi yōon (1 ketukan)!`,
        `Khusus untuk baris D (${isH ? 'ぢゃ・ぢゅ・ぢょ' : 'ヂャ・ヂュ・ヂョ'}): bentuk ini sangat langka dalam bahasa Jepang modern dan pelafalannya sama dengan ${isH ? 'じゃ・じゅ・じょ' : 'ジャ・ジュ・ジョ'}. Kami tetap memperkenalkannya di bagian terpisah agar Anda dapat mengenalinya saat menjumpai ejaan lama atau nama khusus.`,
      ],
      callout: {
        tone: 'indigo',
        title: '1 Ketukan (Kecil) vs 2 Ketukan (Normal) Mengubah Arti Kata!',
        body: isH
          ? 'Contoh klasik: びょういん (byōin = rumah sakit, memakai ょ kecil) vs びよういん (biyōin = salon kecantikan, memakai よ normal). Dengarkan perbedaannya pada tabel kontras di bawah!'
          : 'Contoh nyata: ギャ (gya, 1 ketukan pada ギャラリー = galeri) vs ギヤ (giya, 2 ketukan = gir/gear), dan ピュ pada コンピューター (komputer).',
      },
      smallVsNormal,
      featuredItems: [...standardVoicedYouon, ...youonBasic.slice(0, 9)],
      rareItems: rareVoicedYouon,
      checks: [
        {
          id: `${prefix}-c8-1`,
          prompt: `Manakah perbedaan yang tepat antara ${isH ? 'きや' : 'キヤ'} dan ${isH ? 'きゃ' : 'キャ'}?`,
          options: [
            `${isH ? 'きや' : 'キヤ'} dibaca "ki-ya" (2 ketukan); ${isH ? 'きゃ' : 'キャ'} dibaca "kya" (1 ketukan)`,
            'Keduanya dibaca sama persis, hanya gaya tulisan berbeda',
            `${isH ? 'きゃ' : 'キャ'} dibaca lebih panjang daripada ${isH ? 'きや' : 'キヤ'}`,
            `${isH ? 'きや' : 'キヤ'} adalah bentuk dakuten dari ${isH ? 'きゃ' : 'キャ'}`,
          ],
          correctIndex: 0,
          explanationId: `Ukuran kecil pada ${isH ? 'ゃ' : 'ャ'} menandakan peleburan konsonan menjadi 1 ketukan tunggal ("kya").`,
        },
        {
          id: `${prefix}-c8-2`,
          prompt: isH
            ? 'Manakah bentuk Katakana dari ぎゅ (gyu)?'
            : 'Manakah bentuk Hiragana dari ピュ (pyu)?',
          options: isH
            ? ['ギュ', 'キュ', 'ジュ', 'ビュ']
            : ['ぴゅ', 'びゅ', 'ひゅ', 'きゅ'],
          correctIndex: 0,
          explanationId: isH
            ? 'ぎゅ (Hiragana: ぎ + ゅ kecil) berpadanan tepat dengan ギュ (Katakana: ギ + ュ kecil).'
            : 'ピュ (Katakana: ピ + ュ kecil) berpadanan tepat dengan ぴゅ (Hiragana: ぴ + ゅ kecil).',
        },
      ],
      suggestedQuizMode: 'small-kana',
    },

    // LESSON 9 — Advanced & Special Kana (Explicitly Optional!)
    {
      id: `${prefix}-9-advanced-special`,
      lessonNumber: 9,
      script,
      title: isH
        ? 'Kana Lanjutan & Bunyi Khusus (Opsional)'
        : 'Kana Lanjutan & Kombinasi Kata Serapan Katakana (Opsional)',
      japaneseSubtitle: isH ? '促音・長音・ん・特殊な仮名（発展）' : '外来語の拡張カタカナ（発展・任意）',
      categoryLabel: 'Lanjutan · Opsional',
      isOptional: true,
      objectiveId: isH
        ? 'Memahami fungsi っ (sokuon), vokal panjang, konsonan nasal ん, serta mengenal karakter langka ゔ sebagai pengetahuan tambahan.'
        : 'Memahami ッ (sokuon), ー (chōonpu), ン, 15 kombinasi bunyi asing (ファ–ヴォ), serta karakter ヴ untuk membaca kata serapan modern.',
      explanationParagraphs: isH
        ? [
            'Materi ini bersifat OPSIONAL dan tidak menjadi syarat menyelesaikan modul Hiragana dasar. Pelajari setelah Anda nyaman dengan 46 dasar, dakuten, handakuten, dan yōon.',
            '1) Sokuon (っ kecil): menahan 1 ketukan penuh tepat sebelum konsonan berikutnya (mis. きって = prangko vs きて = datanglah).',
            '2) Vokal panjang & ん: memanjangkan vokal (mis. おばあさん = nenek vs おばさん = bibi) dan memberi 1 ketukan penuh pada konsonan nasal ん (にほんご = ni-ho-n-go).',
            '3) Karakter ゔ (う + dakuten): bentuk padanan Hiragana dari ヴ untuk bunyi "v". Penggunaannya dalam Hiragana sangat tidak umum (biasanya hanya muncul pada gaya komik atau transliterasi khusus); bentuk Katakana ヴ jauh lebih lazim.',
          ]
        : [
            'Materi ini bersifat OPSIONAL dan tidak menjadi syarat menyelesaikan modul Katakana dasar, tetapi sangat berguna untuk membaca menu, teknologi, dan nama tempat modern di Jepang.',
            '1) Tanda khusus: ッ kecil (sokuon / jeda konsonan seperti チケット), ー (chōonpu / pemanjang vokal seperti コーヒー), dan ン (konsonan nasal 1 ketukan).',
            '2) Kombinasi bunyi asing (ファ・フィ・フェ・フォ・ウィ・ウェ・ウォ・ティ・ディ・チェ・ジェ・ヴァ・ヴィ・ヴェ・ヴォ): PENTING — ini adalah penulisan kombinasi huruf dasar + vokal kecil (ァ ィ ゥ ェ ォ) untuk merepresentasikan bunyi asing pada kata serapan, BUKAN karakter dasar tambahan di luar 46 huruf.',
            '3) Karakter ヴ (ウ + dakuten): digunakan untuk mendekati bunyi "v" pada kata serapan (mis. ヴァイオリン = biola, ヴィーガン = vegan), meskipun dalam percakapan sehari-hari banyak kata serapan tetap ditulis dengan baris B (mis. バイオリン).',
          ],
      callout: {
        tone: 'amber',
        title: 'Status Materi: Pengetahuan Lanjutan (Opsional)',
        body: isH
          ? 'Anda tidak perlu menghafal ゔ untuk lulus modul Hiragana dasar. Fokus utama tetap pada 46 dasar, 20 dakuten, 5 handakuten, dan Yōon.'
          : 'Kombinasi seperti ファ, ティ, ディ, チェ, dan ヴァ/ヴィ/ヴェ/ヴォ adalah gabungan penulisan untuk kata serapan modern, bukan penambahan jumlah aksara dasar Katakana.',
      },
      featuredItems: special,
      checks: [
        {
          id: `${prefix}-c9-1`,
          prompt: isH
            ? 'Bagaimana fungsi huruf っ kecil dalam kata 「きって」(kitte = prangko)?'
            : 'Bagaimana cara membaca kombinasi 「ティ」 pada kata 「パーティー」?',
          options: isH
            ? [
                'Menahan 1 ketukan pada konsonan "t" berikutnya (kit-te), bukan dibaca "tsu"',
                'Dibaca "tsu" dengan suara pelan (kitsute)',
                'Memanjangkan vokal "i" sebelumnya',
                'Menandakan huruf dakuten',
              ]
            : [
                '"ti" (テ + ィ kecil → pātī = pesta)',
                '"chi" (sama seperti チ)',
                '"te-i" (2 ketukan terpisah)',
                '"di" (sama seperti ディ)',
              ],
          correctIndex: 0,
          explanationId: isH
            ? 'っ kecil (sokuon) menciptakan jeda konsonan ganda 1 ketukan — membedakan きって (prangko) dari きて (datanglah).'
            : 'Karena チ dibaca "ci", Katakana memakai kombinasi テ + ィ kecil untuk merepresentasikan bunyi asing "ti" (mis. パーティー, ティッシュ).',
        },
      ],
      suggestedQuizMode: 'reading-practice',
    },
  ];
}

export const HIRAGANA_LESSONS: KanaLesson[] = buildLessonsForScript('hiragana');
export const KATAKANA_LESSONS: KanaLesson[] = buildLessonsForScript('katakana');

export function getKanaLessons(script: KanaScript): KanaLesson[] {
  return script === 'hiragana' ? HIRAGANA_LESSONS : KATAKANA_LESSONS;
}
