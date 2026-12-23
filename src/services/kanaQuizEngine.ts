import type { KanaItem, KanaScript, SrsCardRecord } from '../types';
import {
  ALL_HIRAGANA,
  HIRAGANA_BASIC,
  HIRAGANA_DAKUTEN_ONLY,
  HIRAGANA_HANDAKUTEN,
  HIRAGANA_SPECIAL,
  HIRAGANA_VOICED_YOUON,
  HIRAGANA_YOUON_BASIC,
} from '../data/hiragana';
import {
  ALL_KATAKANA,
  KATAKANA_BASIC,
  KATAKANA_DAKUTEN_ONLY,
  KATAKANA_HANDAKUTEN,
  KATAKANA_SPECIAL,
  KATAKANA_VOICED_YOUON,
  KATAKANA_YOUON_BASIC,
} from '../data/katakana';
import { getTroubleCards } from './srs';

export type QuizMode =
  | 'char-to-romaji'
  | 'romaji-to-char'
  | 'basic-to-modified'
  | 'modified-to-basic'
  | 'dakuten-id'
  | 'handakuten-id'
  | 'listening'
  | 'char-to-audio'
  | 'mixed-kana'
  | 'yoon-recognition'
  | 'small-kana'
  | 'reading-practice'
  | 'flashcard'
  | 'timed'
  | 'trouble-review';

export type ScopeFilter =
  | 'all-standard'
  | 'basic'
  | 'dakuten'
  | 'handakuten'
  | 'youon'
  | 'special'
  | 'learned';

export interface QuizOption {
  label: string;
  sub?: string;
  value: string;
  audioText?: string;
  audioFallbackHint?: string;
}

export interface QuizQuestion {
  id: string;
  item: KanaItem;
  promptType: 'char' | 'romaji' | 'listening' | 'char-to-audio' | 'text' | 'word-read';
  promptMain: string;
  promptSub?: string;
  options: QuizOption[];
  correctValue: string;
  explanationId: string;
  audioToSpeak?: string;
}

export const QUIZ_MODE_LIST: { id: QuizMode; label: string; desc: string; group: 'core12' | 'study' }[] = [
  { id: 'char-to-romaji', label: '1. Kana → Romaji', desc: 'Lihat karakter Jepang, pilih romaji yang tepat.', group: 'core12' },
  { id: 'romaji-to-char', label: '2. Romaji → Kana', desc: 'Lihat romaji, kenali karakter Jepangnya.', group: 'core12' },
  { id: 'basic-to-modified', label: '3. Dasar → Dakuten/Handakuten', desc: 'Tentukan hasil penambahan tanda ゛ atau ゜ pada huruf dasar.', group: 'core12' },
  { id: 'modified-to-basic', label: '4. Modifikasi → Huruf Dasar', desc: 'Kenali huruf dasar pembentuk karakter dakuten atau handakuten.', group: 'core12' },
  { id: 'dakuten-id', label: '5. Identifikasi Dakuten (゛)', desc: 'Latihan khusus baris G, Z, D, B serta aturan じ/ぢ dan ず/づ.', group: 'core12' },
  { id: 'handakuten-id', label: '6. Identifikasi Handakuten (゜)', desc: 'Bedakan baris H polos, baris B (゛), dan baris P (゜).', group: 'core12' },
  { id: 'listening', label: '7. Audio → Karakter', desc: 'Dengarkan pelafalan ja-JP lalu pilih karakter yang sesuai.', group: 'core12' },
  { id: 'char-to-audio', label: '8. Karakter → Audio', desc: 'Lihat karakter lalu pilih tombol audio yang sesuai bunyinya.', group: 'core12' },
  { id: 'mixed-kana', label: '9. Campuran Hiragana + Katakana', desc: 'Uji lintas aksara termasuk padanan ぎゅ ↔ ギュ dan ぱ ↔ パ.', group: 'core12' },
  { id: 'yoon-recognition', label: '10. Pengenalan Yōon', desc: 'Kuasai Yōon dasar, Dakuten Yōon (ぎゃ/じゃ/びゃ), dan Handakuten Yōon (ぴゃ).', group: 'core12' },
  { id: 'small-kana', label: '11. Kana Kecil vs Normal', desc: 'Bedakan きや vs きゃ, しゆ vs しゅ, ぎや vs ぎゃ, ぴゆ vs ぴゅ, dan っ vs つ.', group: 'core12' },
  { id: 'reading-practice', label: '12. Latihan Membaca Kata', desc: 'Baca kata nyata (ちぢむ, つづく, ぎんこう, コンピューター, スマートフォン).', group: 'core12' },
  { id: 'flashcard', label: 'Flashcard FSRS', desc: 'Uji ingatan mandiri dengan penjadwalan FSRS.', group: 'study' },
  { id: 'timed', label: 'Tantangan 60 Detik', desc: 'Uji kecepatan pengenalan selama 60 detik.', group: 'study' },
  { id: 'trouble-review', label: 'Karakter Sering Salah', desc: 'Fokus khusus pada karakter yang pernah keliru di SRS.', group: 'study' },
];

// Deterministic PRNG (Mulberry32) so quiz generation is 100% pure for React 19 ESLint & reproducible in tests
export function seededShuffle<T>(arr: readonly T[], seed: number): T[] {
  const copy = [...arr];
  let s = (seed >>> 0) || 1;
  const nextRand = () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(nextRand() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function dedupeOptions(options: QuizOption[]): QuizOption[] {
  const seenLabels = new Set<string>();
  const seenValues = new Set<string>();
  const out: QuizOption[] = [];
  for (const opt of options) {
    if (seenLabels.has(opt.label) || seenValues.has(opt.value)) continue;
    seenLabels.add(opt.label);
    seenValues.add(opt.value);
    out.push(opt);
  }
  return out;
}

function pickUniqueDistractors(
  target: KanaItem,
  candidates: KanaItem[],
  count: number,
  seed: number,
  keyFn: (item: KanaItem) => string,
): KanaItem[] {
  const targetKey = keyFn(target);
  const shuffled = seededShuffle(candidates, seed);
  const usedKeys = new Set<string>([targetKey]);
  const picked: KanaItem[] = [];

  for (const item of shuffled) {
    const key = keyFn(item);
    if (item.id === target.id || usedKeys.has(key)) continue;
    usedKeys.add(key);
    picked.push(item);
    if (picked.length >= count) break;
  }
  return picked;
}

export function getQuizPool(
  script: KanaScript,
  mode: QuizMode,
  scope: ScopeFilter,
  srsCards: Record<string, SrsCardRecord>,
): KanaItem[] {
  const isH = script === 'hiragana';
  const basic = isH ? HIRAGANA_BASIC : KATAKANA_BASIC;
  const dakuten = isH ? HIRAGANA_DAKUTEN_ONLY : KATAKANA_DAKUTEN_ONLY;
  const handakuten = isH ? HIRAGANA_HANDAKUTEN : KATAKANA_HANDAKUTEN;
  const youonBasic = isH ? HIRAGANA_YOUON_BASIC : KATAKANA_YOUON_BASIC;
  const voicedYouon = (isH ? HIRAGANA_VOICED_YOUON : KATAKANA_VOICED_YOUON).filter((i) => !i.isRare);
  const special = isH ? HIRAGANA_SPECIAL : KATAKANA_SPECIAL;
  const allStandard = [...basic, ...dakuten, ...handakuten, ...youonBasic, ...voicedYouon];
  const allScript = isH ? ALL_HIRAGANA : ALL_KATAKANA;

  // Mode-specific authoritative pools
  if (mode === 'basic-to-modified' || mode === 'modified-to-basic') {
    return [...dakuten, ...handakuten];
  }
  if (mode === 'dakuten-id') {
    return dakuten;
  }
  if (mode === 'handakuten-id') {
    return handakuten;
  }
  if (mode === 'yoon-recognition') {
    return [...youonBasic, ...voicedYouon];
  }
  if (mode === 'mixed-kana') {
    return [
      ...HIRAGANA_BASIC,
      ...HIRAGANA_DAKUTEN_ONLY,
      ...HIRAGANA_HANDAKUTEN,
      ...HIRAGANA_VOICED_YOUON.filter((i) => !i.isRare),
      ...KATAKANA_BASIC,
      ...KATAKANA_DAKUTEN_ONLY,
      ...KATAKANA_HANDAKUTEN,
      ...KATAKANA_VOICED_YOUON.filter((i) => !i.isRare),
    ];
  }
  if (mode === 'trouble-review') {
    const troubleIds = new Set(getTroubleCards(srsCards, 40).map((c) => c.itemId));
    const matched = allScript.filter((i) => troubleIds.has(i.id));
    return matched.length >= 4 ? matched : [...dakuten.slice(0, 10), ...handakuten];
  }

  // Scope filters for general modes (char-to-romaji, romaji-to-char, listening, char-to-audio, reading-practice, flashcard, timed)
  switch (scope) {
    case 'basic':
      return basic;
    case 'dakuten':
      return dakuten;
    case 'handakuten':
      return handakuten;
    case 'youon':
      return [...youonBasic, ...voicedYouon];
    case 'special':
      return special.length >= 4 ? special : [...special, ...voicedYouon.slice(0, 4)];
    case 'learned': {
      const learned = allScript.filter((i) => Boolean(srsCards[i.id]));
      return learned.length >= 4 ? learned : [...basic.slice(0, 15), ...dakuten.slice(0, 5)];
    }
    default:
      return allStandard;
  }
}

// Curated conceptual questions for Dakuten ID (including じ vs ぢ Hepburn accuracy)
interface CuratedConceptQ {
  id: string;
  itemId: string;
  promptMain: string;
  promptSub: string;
  options: { label: string; value: string }[];
  correctValue: string;
  explanationId: string;
}

function getDakutenConceptQuestions(script: KanaScript): CuratedConceptQ[] {
  const isH = script === 'hiragana';
  return [
    {
      id: `${script}-concept-ji-di`,
      itemId: isH ? 'h-di' : 'k-di',
      promptMain: 'Apakah じ dan ぢ mempunyai pembacaan Hepburn yang sama?',
      promptSub: 'Konsep Dakuten Baris Z vs Baris D',
      options: [
        { label: 'Ya, keduanya ditulis "ji" di Hepburn, tetapi ejaannya tidak bebas ditukar', value: 'yes-strict' },
        { label: 'Tidak, ぢ selalu dibaca "di" dalam bahasa Jepang standar', value: 'no-di' },
        { label: 'Ya, dan keduanya boleh saling menggantikan pada semua kata', value: 'yes-free' },
        { label: 'Tidak, じ dibaca "zi" sedangkan ぢ dibaca "ji"', value: 'no-zi' },
      ],
      correctValue: 'yes-strict',
      explanationId:
        'Dalam romanisasi Hepburn dan pelafalan standar modern, じ dan ぢ sama-sama dibaca "ji" (begitu juga ず & づ = "zu"), namun kata tertentu wajib memakai ぢ/づ (mis. ちぢむ, つづく).',
    },
    {
      id: `${script}-concept-tsuzuku`,
      itemId: isH ? 'h-du' : 'k-du',
      promptMain: 'Manakah penulisan Hiragana baku untuk kata "tsuzuku" (berlanjut)?',
      promptSub: 'Aturan Khusus づ vs ず',
      options: [
        { label: 'つづく', value: 'tsuzuku-du' },
        { label: 'つずく', value: 'tsuzuku-zu' },
        { label: 'ちぢむ', value: 'chijimu' },
        { label: 'つづぐ', value: 'tsuzugu' },
      ],
      correctValue: 'tsuzuku-du',
      explanationId:
        'つづく (berlanjut) memakai づ karena merupakan pengulangan bunyi dari baris T (つ) dalam satu kata. Bandingkan dengan ちぢむ (menyusut) yang memakai ぢ.',
    },
  ];
}

// Curated Small vs Normal Kana discrimination bank (Mode 11)
interface SmallKanaDrill {
  id: string;
  itemId: string;
  promptMain: string;
  promptSub: string;
  options: { label: string; value: string }[];
  correctValue: string;
  explanationId: string;
  audioToSpeak: string;
}

function getSmallKanaDrills(script: KanaScript): SmallKanaDrill[] {
  if (script === 'hiragana') {
    return [
      {
        id: 'sk-h-kya',
        itemId: 'h-kya',
        promptMain: 'Manakah penulisan yang dibaca "kya" (1 ketukan, BUKAN "ki-ya")?',
        promptSub: 'Bandingkan ukuran ゃ kecil vs や normal',
        options: [
          { label: 'きゃ', value: 'kya' },
          { label: 'きや', value: 'kiya' },
          { label: 'ぎゃ', value: 'gya' },
          { label: 'ぎや', value: 'giya' },
        ],
        correctValue: 'kya',
        explanationId: 'きゃ memakai ゃ kecil sehingga menyatu menjadi 1 ketukan "kya", sedangkan きや (や normal) dibaca 2 ketukan "ki-ya".',
        audioToSpeak: 'きゃ',
      },
      {
        id: 'sk-h-shu',
        itemId: 'h-shu',
        promptMain: 'Manakah bentuk Yōon 1 ketukan untuk bunyi "shu" (seperti pada しゅみ = hobi)?',
        promptSub: 'Bandingkan しゅ vs しゆ',
        options: [
          { label: 'しゅ', value: 'shu' },
          { label: 'しゆ', value: 'shiyu' },
          { label: 'じゅ', value: 'ju' },
          { label: 'ちゅ', value: 'chu' },
        ],
        correctValue: 'shu',
        explanationId: 'し + ゅ kecil → しゅ (shu, 1 ketukan). Jika memakai ゆ normal (しゆ), bunyinya menjadi 2 ketukan "shi-yu".',
        audioToSpeak: 'しゅ',
      },
      {
        id: 'sk-h-gya',
        itemId: 'h-gya',
        promptMain: 'Bagaimana cara membaca pasangan 「ぎや」 vs 「ぎゃ」?',
        promptSub: 'Dakuten + Kana Normal vs Kana Kecil',
        options: [
          { label: 'ぎや = gi-ya (2 ketukan) · ぎゃ = gya (1 ketukan)', value: 'ok' },
          { label: 'ぎや = gya (1 ketukan) · ぎゃ = gi-ya (2 ketukan)', value: 'flip' },
          { label: 'Keduanya dibaca "gya" secara identik', value: 'same' },
          { label: 'ぎゃ dibaca "kya" tanpa dakuten', value: 'kya' },
        ],
        correctValue: 'ok',
        explanationId: 'ぎや memiliki や ukuran penuh sehingga dibaca 2 ketukan (gi-ya), sedangkan ぎゃ memakai ゃ kecil sehingga melebur menjadi 1 ketukan (gya).',
        audioToSpeak: 'ぎゃ',
      },
      {
        id: 'sk-h-pyu',
        itemId: 'h-pyu',
        promptMain: 'Pilih penulisan yang benar untuk bunyi 1 ketukan "pyu"!',
        promptSub: 'Handakuten Yōon: ぴゅ vs ぴゆ',
        options: [
          { label: 'ぴゅ', value: 'pyu' },
          { label: 'ぴゆ', value: 'piyu' },
          { label: 'びゅ', value: 'byu' },
          { label: 'ひゅ', value: 'hyu' },
        ],
        correctValue: 'pyu',
        explanationId: 'ぴ (handakuten ゜) + ゅ kecil menghasilkan "pyu" (1 ketukan). Jangan tertukar dengan ぴゆ (pi-yu) atau びゅ (byu).',
        audioToSpeak: 'ぴゅ',
      },
      {
        id: 'sk-h-byoin',
        itemId: 'h-byo',
        promptMain: 'Kata manakah yang berarti "rumah sakit" (byōin), BUKAN "salon kecantikan" (biyōin)?',
        promptSub: 'Dampak ukuran ょ kecil vs よ normal pada arti kata',
        options: [
          { label: 'びょういん', value: 'byoin' },
          { label: 'びよういん', value: 'biyoin' },
          { label: 'ぴょういん', value: 'pyoin' },
          { label: 'ひょういん', value: 'hyoin' },
        ],
        correctValue: 'byoin',
        explanationId: 'びょういん (ょ kecil = byōin) berarti rumah sakit, sedangkan びよういん (よ normal = biyōin) berarti salon kecantikan!',
        audioToSpeak: 'びょういん',
      },
      {
        id: 'sk-h-sokuon',
        itemId: 'h-sokuon',
        promptMain: 'Manakah penulisan yang berarti "prangko" (kitte, dengan jeda っ kecil)?',
        promptSub: 'Sokuon っ kecil vs つ normal',
        options: [
          { label: 'きって', value: 'kitte' },
          { label: 'きつて', value: 'kitsute' },
          { label: 'きて', value: 'kite' },
          { label: 'ぎって', value: 'gitte' },
        ],
        correctValue: 'kitte',
        explanationId: 'っ kecil menahan konsonan "t" selama 1 ketukan (kit-te = prangko). Tanpa っ kecil, きて berarti "datanglah"!',
        audioToSpeak: 'きって',
      },
    ];
  }

  return [
    {
      id: 'sk-k-kya',
      itemId: 'k-kya',
      promptMain: 'Manakah penulisan Katakana 1 ketukan untuk bunyi "kya" (seperti キャンプ)?',
      promptSub: 'Bandingkan ャ kecil vs ヤ normal',
      options: [
        { label: 'キャ', value: 'kya' },
        { label: 'キヤ', value: 'kiya' },
        { label: 'ギャ', value: 'gya' },
        { label: 'ギヤ', value: 'giya' },
      ],
      correctValue: 'kya',
      explanationId: 'キャ (ャ kecil) dibaca 1 ketukan "kya", sedangkan キヤ (ヤ penuh) dibaca 2 ketukan "ki-ya".',
      audioToSpeak: 'キャ',
    },
    {
      id: 'sk-k-shu',
      itemId: 'k-shu',
      promptMain: 'Manakah penulisan Katakana yang tepat untuk bunyi "shu" pada ティッシュ (tisu)?',
      promptSub: 'Bandingkan シュ vs シユ',
      options: [
        { label: 'シュ', value: 'shu' },
        { label: 'シユ', value: 'shiyu' },
        { label: 'ジュ', value: 'ju' },
        { label: 'チュ', value: 'chu' },
      ],
      correctValue: 'shu',
      explanationId: 'シ + ュ kecil = シュ (shu). Perhatikan ukuran ュ yang lebih kecil dibanding ユ normal.',
      audioToSpeak: 'シュ',
    },
    {
      id: 'sk-k-gya',
      itemId: 'k-gya',
      promptMain: 'Apa perbedaan antara 「ギヤ」 (gir/gear) dan 「ギャ」 (pada ギャラリー = galeri)?',
      promptSub: 'Dakuten + Katakana Normal vs Kecil',
      options: [
        { label: 'ギヤ = gi-ya (2 ketukan) · ギャ = gya (1 ketukan)', value: 'ok' },
        { label: 'ギヤ = gya (1 ketukan) · ギャ = gi-ya (2 ketukan)', value: 'flip' },
        { label: 'Keduanya selalu dibaca "gya"', value: 'same' },
        { label: 'ギャ memakai tanda handakuten', value: 'hand' },
      ],
      correctValue: 'ok',
      explanationId: 'ギヤ memakai ヤ besar (2 ketukan: gi-ya), sedangkan ギャ memakai ャ kecil (1 ketukan: gya).',
      audioToSpeak: 'ギャ',
    },
    {
      id: 'sk-k-pyu',
      itemId: 'k-pyu',
      promptMain: 'Kombinasi manakah yang digunakan pada kata 「コンピューター」 (komputer)?',
      promptSub: 'Handakuten Yōon: ピュ vs ピユ',
      options: [
        { label: 'ピュ', value: 'pyu' },
        { label: 'ピユ', value: 'piyu' },
        { label: 'ビュ', value: 'byu' },
        { label: 'ヒュ', value: 'hyu' },
      ],
      correctValue: 'pyu',
      explanationId: 'ピ + ュ kecil membentuk ピュ (pyu) pada kata コンピューター (konpyūtā).',
      audioToSpeak: 'コンピューター',
    },
    {
      id: 'sk-k-ti',
      itemId: 'k-ti',
      promptMain: 'Kombinasi huruf kecil manakah yang menghasilkan bunyi "ti" pada 「パーティー」 (pesta)?',
      promptSub: 'Vokal kecil ィ untuk bunyi serapan Katakana',
      options: [
        { label: 'ティ', value: 'ti' },
        { label: 'テイ', value: 'tei' },
        { label: 'ディ', value: 'di' },
        { label: 'チィ', value: 'chii' },
      ],
      correctValue: 'ti',
      explanationId: 'テ + ィ kecil menghasilkan bunyi "ti" (1 ketukan), sedangkan テイ (イ besar) dibaca 2 ketukan "te-i".',
      audioToSpeak: 'パーティー',
    },
    {
      id: 'sk-k-sokuon',
      itemId: 'k-sokuon',
      promptMain: 'Manakah penulisan Katakana yang benar untuk "ticket" (chiketto) dengan ッ kecil?',
      promptSub: 'Sokuon ッ kecil vs ツ normal',
      options: [
        { label: 'チケット', value: 'chiketto' },
        { label: 'チケツト', value: 'chiketsuto' },
        { label: 'チケト', value: 'chiketo' },
        { label: 'ジケット', value: 'jiketto' },
      ],
      correctValue: 'chiketto',
      explanationId: 'ッ kecil menahan konsonan "t" sebelum ト → チケット (chi-ke-t-to).',
      audioToSpeak: 'チケット',
    },
  ];
}

// Curated Reading Practice Bank ensuring coverage of ぢ/づ, dakuten, handakuten, yōon & loanwords
interface ReadingWordItem {
  id: string;
  itemId: string;
  word: string;
  romaji: string;
  meaningId: string;
  noteId: string;
}

const HIRAGANA_READING_WORDS: ReadingWordItem[] = [
  { id: 'rw-h-1', itemId: 'h-di', word: 'ちぢむ', romaji: 'chijimu', meaningId: 'menyusut', noteId: 'Contoh wajib ejaan ぢ (pengulangan konsonan baris T).' },
  { id: 'rw-h-2', itemId: 'h-du', word: 'つづく', romaji: 'tsuzuku', meaningId: 'berlanjut', noteId: 'Contoh wajib ejaan づ (pengulangan konsonan baris T).' },
  { id: 'rw-h-3', itemId: 'h-gi', word: 'ぎんこう', romaji: 'ginkō', meaningId: 'bank', noteId: 'Memakai dakuten ぎ + konsonan nasal ん + vokal panjang こう.' },
  { id: 'rw-h-4', itemId: 'h-byo', word: 'びょういん', romaji: 'byōin', meaningId: 'rumah sakit', noteId: 'Memakai Dakuten Yōon びょ (1 ketukan) + う.' },
  { id: 'rw-h-5', itemId: 'h-pyo', word: 'はっぴょう', romaji: 'happyō', meaningId: 'presentasi / pengumuman', noteId: 'Menggabungkan sokuon っ + Handakuten Yōon ぴょ + う.' },
  { id: 'rw-h-6', itemId: 'h-pa', word: 'たんぽぽ', romaji: 'tanpopo', meaningId: 'bunga dandelion', noteId: 'Memakai handakuten ぽ (po).' },
  { id: 'rw-h-7', itemId: 'h-gyu', word: 'ぎゅうにゅう', romaji: 'gyūnyū', meaningId: 'susu sapi', noteId: 'Dua Yōon sekaligus: ぎゅ (gyu) dan にゅ (nyu).' },
  { id: 'rw-h-8', itemId: 'h-za', word: 'ざっし', romaji: 'zasshi', meaningId: 'majalah', noteId: 'Memakai dakuten ざ + sokuon っ + し.' },
  { id: 'rw-h-9', itemId: 'h-ju', word: 'じゅぎょう', romaji: 'jugyō', meaningId: 'kelas / perkuliahan', noteId: 'Memakai dua Dakuten Yōon: じゅ (ju) dan ぎょ (gyo).' },
  { id: 'rw-h-10', itemId: 'h-sokuon', word: 'きって', romaji: 'kitte', meaningId: 'prangko', noteId: 'っ kecil menahan bunyi "t" selama 1 ketukan.' },
];

const KATAKANA_READING_WORDS: ReadingWordItem[] = [
  { id: 'rw-k-1', itemId: 'k-pyu', word: 'コンピューター', romaji: 'konpyūtā', meaningId: 'komputer', noteId: 'Memakai Handakuten Yōon ピュ (pyu) dan chōonpu ー.' },
  { id: 'rw-k-2', itemId: 'k-fo', word: 'スマートフォン', romaji: 'sumātofon', meaningId: 'ponsel pintar', noteId: 'Memakai kombinasi bunyi asing フォ (fo).' },
  { id: 'rw-k-3', itemId: 'k-fi', word: 'オフィス', romaji: 'ofisu', meaningId: 'kantor', noteId: 'Memakai kombinasi bunyi asing フィ (fi).' },
  { id: 'rw-k-4', itemId: 'k-ti', word: 'パーティー', romaji: 'pātī', meaningId: 'pesta', noteId: 'Memakai handakuten パ (pa) dan kombinasi asing ティ (ti).' },
  { id: 'rw-k-5', itemId: 'k-che', word: 'チェックイン', romaji: 'chekkuin', meaningId: 'check-in', noteId: 'Memakai kombinasi asing チェ (che) dan sokuon ッ.' },
  { id: 'rw-k-6', itemId: 'k-pe', word: 'ペットボトル', romaji: 'pettobotoru', meaningId: 'botol plastik PET', noteId: 'Memakai handakuten ペ (pe), sokuon ッ, dan dakuten ボ (bo).' },
  { id: 'rw-k-7', itemId: 'k-ju', word: 'ジュース', romaji: 'jūsu', meaningId: 'jus', noteId: 'Memakai Dakuten Yōon ジュ (ju) + vokal panjang ー.' },
  { id: 'rw-k-8', itemId: 'k-je', word: 'プロジェクト', romaji: 'purojekuto', meaningId: 'proyek', noteId: 'Memakai handakuten プ (pu) dan kombinasi asing ジェ (je).' },
  { id: 'rw-k-9', itemId: 'k-de', word: 'デパート', romaji: 'depāto', meaningId: 'department store', noteId: 'Memakai dakuten デ (de) dan handakuten パ (pa).' },
  { id: 'rw-k-10', itemId: 'k-va', word: 'ヴァイオリン', romaji: 'vaiorin', meaningId: 'biola', noteId: 'Memakai kombinasi ヴァ (va) dari karakter ヴ.' },
];

export function buildQuizQuestion(
  script: KanaScript,
  mode: QuizMode,
  pool: KanaItem[],
  questionIndex: number,
  seed: number,
): QuizQuestion | null {
  if (pool.length === 0) return null;

  const isH = script === 'hiragana';
  const allBasic = isH ? HIRAGANA_BASIC : KATAKANA_BASIC;
  const allScript = isH ? ALL_HIRAGANA : ALL_KATAKANA;
  const allBoth = [...ALL_HIRAGANA, ...ALL_KATAKANA];
  const deck = seededShuffle(pool, seed + 17);
  const item = deck[questionIndex % deck.length];
  const qSeed = seed * 31 + questionIndex * 97 + 13;

  // MODE 11: Small Kana Recognition (curated contrast drills)
  if (mode === 'small-kana') {
    const drills = seededShuffle(getSmallKanaDrills(script), seed + 71);
    const drill = drills[questionIndex % drills.length];
    const linkedItem = allScript.find((k) => k.id === drill.itemId) ?? item;
    const opts = seededShuffle(drill.options, qSeed);
    return {
      id: `${drill.id}-${questionIndex}`,
      item: linkedItem,
      promptType: 'text',
      promptMain: drill.promptMain,
      promptSub: drill.promptSub,
      options: opts,
      correctValue: drill.correctValue,
      explanationId: drill.explanationId,
      audioToSpeak: drill.audioToSpeak,
    };
  }

  // MODE 12: Reading Practice (curated real words + pool example words)
  if (mode === 'reading-practice') {
    const words = seededShuffle(
      isH ? HIRAGANA_READING_WORDS : KATAKANA_READING_WORDS,
      seed + 43,
    );
    const targetWord = words[questionIndex % words.length];
    const linkedItem = allScript.find((k) => k.id === targetWord.itemId) ?? item;
    const otherWords = seededShuffle(
      words.filter((w) => w.id !== targetWord.id && w.romaji !== targetWord.romaji),
      qSeed,
    ).slice(0, 3);
    const opts = dedupeOptions(
      seededShuffle([targetWord, ...otherWords], qSeed + 5).map((w) => ({
        label: w.romaji,
        sub: w.meaningId,
        value: w.id,
      })),
    );
    return {
      id: `${targetWord.id}-${questionIndex}`,
      item: linkedItem,
      promptType: 'word-read',
      promptMain: targetWord.word,
      promptSub: `Arti: ${targetWord.meaningId}`,
      options: opts,
      correctValue: targetWord.id,
      explanationId: `${targetWord.word} dibaca "${targetWord.romaji}" (${targetWord.meaningId}). ${targetWord.noteId}`,
      audioToSpeak: targetWord.word,
    };
  }

  // MODE 3: Basic → Modified Character ("Karakter apa yang terbentuk ketika か diberi dakuten?")
  if (mode === 'basic-to-modified') {
    const modPool = pool.filter((k) => k.baseCharacter && (k.modification === 'dakuten' || k.modification === 'handakuten'));
    const target = modPool[questionIndex % Math.max(1, modPool.length)] ?? item;
    const isHand = target.modification === 'handakuten';
    const markName = isHand ? 'handakuten (゜)' : 'dakuten (゛)';

    // Realistic distractors: include sibling modification of same base if available (e.g. ば for ぱ), plus same-group peers
    const siblingSameBase = allScript.filter(
      (k) => k.id !== target.id && k.baseCharacter === target.baseCharacter,
    );
    const otherCandidates = [...siblingSameBase, ...modPool, ...allBasic];
    const distractors = pickUniqueDistractors(target, otherCandidates, 3, qSeed, (k) => k.char);
    const options = dedupeOptions(
      seededShuffle([target, ...distractors], qSeed + 3).map((c) => ({
        label: c.char,
        value: c.id,
      })),
    );

    return {
      id: `b2m-${target.id}-${questionIndex}`,
      item: target,
      promptType: 'text',
      promptMain: `Karakter apa yang terbentuk ketika ${target.baseCharacter} (${target.baseRomaji}) diberi ${markName}?`,
      promptSub: 'Transformasi Karakter Dasar → Modifikasi',
      options,
      correctValue: target.id,
      explanationId: `${target.baseCharacter} (${target.baseRomaji}) + ${markName} membentuk ${target.char} (${target.romaji}). Contoh: ${target.exampleWord.kana} (${target.exampleWord.meaningId}).`,
      audioToSpeak: target.char,
    };
  }

  // MODE 4: Modified Character → Basic Character ("Karakter dasar apa yang membentuk ぱ?")
  if (mode === 'modified-to-basic') {
    const modPool = pool.filter((k) => k.baseCharacter && (k.modification === 'dakuten' || k.modification === 'handakuten'));
    const target = modPool[questionIndex % Math.max(1, modPool.length)] ?? item;
    const baseItem = allBasic.find((b) => b.char === target.baseCharacter) ?? allBasic[0];
    const distractors = pickUniqueDistractors(baseItem, allBasic, 3, qSeed, (k) => k.char);
    const options = dedupeOptions(
      seededShuffle([baseItem, ...distractors], qSeed + 7).map((c) => ({
        label: c.char,
        sub: c.romaji,
        value: c.id,
      })),
    );

    return {
      id: `m2b-${target.id}-${questionIndex}`,
      item: target,
      promptType: 'text',
      promptMain: `Karakter dasar apa yang membentuk ${target.char} (${target.romaji})?`,
      promptSub: 'Identifikasi Karakter Dasar (Tanpa Tanda)',
      options,
      correctValue: baseItem.id,
      explanationId: `${target.char} (${target.romaji}) berasal dari karakter dasar ${baseItem.char} (${baseItem.romaji}) yang diberi ${
        target.modification === 'handakuten' ? 'handakuten (゜)' : 'dakuten (゛)'
      }.`,
      audioToSpeak: target.char,
    };
  }

  // MODE 5: Dakuten Identification (includes じ vs ぢ Hepburn concept every 4th question!)
  if (mode === 'dakuten-id') {
    const concepts = getDakutenConceptQuestions(script);
    if (questionIndex % 4 === 2 && concepts.length > 0) {
      const cq = concepts[Math.floor(questionIndex / 4) % concepts.length];
      const linkedItem = allScript.find((k) => k.id === cq.itemId) ?? item;
      return {
        id: `${cq.id}-${questionIndex}`,
        item: linkedItem,
        promptType: 'text',
        promptMain: cq.promptMain,
        promptSub: cq.promptSub,
        options: seededShuffle(cq.options, qSeed),
        correctValue: cq.correctValue,
        explanationId: cq.explanationId,
        audioToSpeak: linkedItem.char,
      };
    }

    const dakPool = isH ? HIRAGANA_DAKUTEN_ONLY : KATAKANA_DAKUTEN_ONLY;
    const target = seededShuffle(dakPool, seed + 19)[questionIndex % dakPool.length];
    const basePeers = allBasic.filter((b) => b.char === target.baseCharacter);
    const handPeers = (isH ? HIRAGANA_HANDAKUTEN : KATAKANA_HANDAKUTEN).filter(
      (h) => h.baseCharacter === target.baseCharacter,
    );
    const distractors = pickUniqueDistractors(
      target,
      [...basePeers, ...handPeers, ...dakPool],
      3,
      qSeed,
      (k) => k.char,
    );
    const options = dedupeOptions(
      seededShuffle([target, ...distractors], qSeed + 9).map((c) => ({
        label: c.char,
        value: c.id,
      })),
    );

    return {
      id: `dak-${target.id}-${questionIndex}`,
      item: target,
      promptType: 'text',
      promptMain: `Manakah karakter dakuten (゛) dari ${target.baseCharacter} yang menghasilkan bunyi "${target.romaji}"?`,
      promptSub: `${target.rowLabel} · Identifikasi Dakuten`,
      options,
      correctValue: target.id,
      explanationId: `${target.char} (${target.romaji}) dibentuk dari ${target.baseCharacter} (${target.baseRomaji}) + tanda dakuten (゛). ${target.notesId ?? target.pronunciationId}`,
      audioToSpeak: target.char,
    };
  }

  // MODE 6: Handakuten Identification (H vs B vs P contrast!)
  if (mode === 'handakuten-id') {
    const pPool = isH ? HIRAGANA_HANDAKUTEN : KATAKANA_HANDAKUTEN;
    const target = seededShuffle(pPool, seed + 23)[questionIndex % pPool.length];
    const sameBaseH = allBasic.find((b) => b.char === target.baseCharacter);
    const sameBaseB = (isH ? HIRAGANA_DAKUTEN_ONLY : KATAKANA_DAKUTEN_ONLY).find(
      (b) => b.baseCharacter === target.baseCharacter,
    );
    const candidates = [sameBaseH, sameBaseB, ...pPool].filter(Boolean) as KanaItem[];
    const distractors = pickUniqueDistractors(target, candidates, 3, qSeed, (k) => k.char);
    const options = dedupeOptions(
      seededShuffle([target, ...distractors], qSeed + 11).map((c) => ({
        label: c.char,
        value: c.id,
      })),
    );

    return {
      id: `hand-${target.id}-${questionIndex}`,
      item: target,
      promptType: 'text',
      promptMain: `Karakter apa yang menghasilkan bunyi "${target.romaji}" (dengan handakuten ゜)?`,
      promptSub: 'Bedakan Baris H (Polos) · Baris B (゛) · Baris P (゜)',
      options,
      correctValue: target.id,
      explanationId: `${target.char} = ${target.baseCharacter} (${target.baseRomaji}) + lingkaran kecil handakuten (゜) → "${target.romaji}". Jangan tertukar dengan ${sameBaseB?.char ?? ''} (${sameBaseB?.romaji ?? ''}) yang bertanda ゛.`,
      audioToSpeak: target.char,
    };
  }

  // MODE 8: Character → Audio (4 clickable audio buttons A, B, C, D)
  if (mode === 'char-to-audio') {
    const distractors = pickUniqueDistractors(item, pool.length >= 8 ? pool : allScript, 3, qSeed, (k) => k.romaji);
    const candidates = seededShuffle([item, ...distractors], qSeed + 13);
    const labels = ['Audio A', 'Audio B', 'Audio C', 'Audio D'];
    const options = candidates.map((c, idx) => ({
      label: labels[idx],
      value: c.id,
      audioText: c.char,
      audioFallbackHint: c.romaji,
    }));

    return {
      id: `c2a-${item.id}-${questionIndex}`,
      item,
      promptType: 'char-to-audio',
      promptMain: item.char,
      promptSub: 'Putar tiap pilihan audio lalu pilih bunyi yang cocok dengan karakter ini',
      options,
      correctValue: item.id,
      explanationId: `Karakter ${item.char} dilafalkan "${item.romaji}". ${item.pronunciationId}`,
      audioToSpeak: item.char,
    };
  }

  // MODE 9: Mixed Kana Challenge (alternates counterpart Hiragana↔Katakana questions with mixed recognition!)
  if (mode === 'mixed-kana' && questionIndex % 2 === 0) {
    const withCounterpart = pool.filter((k) => Boolean(k.counterpart));
    const target = seededShuffle(withCounterpart, seed + 29)[questionIndex % Math.max(1, withCounterpart.length)] ?? item;
    const counterpartItem = allBoth.find((k) => k.char === target.counterpart);
    if (counterpartItem) {
      const targetScriptLabel = counterpartItem.script === 'katakana' ? 'Katakana' : 'Hiragana';
      const sameScriptPool = counterpartItem.script === 'katakana' ? ALL_KATAKANA : ALL_HIRAGANA;
      const sameGroupPeers = sameScriptPool.filter((k) => k.group === counterpartItem.group);
      const distractors = pickUniqueDistractors(
        counterpartItem,
        [...sameGroupPeers, ...sameScriptPool],
        3,
        qSeed,
        (k) => k.char,
      );
      const options = dedupeOptions(
        seededShuffle([counterpartItem, ...distractors], qSeed + 15).map((c) => ({
          label: c.char,
          value: c.id,
        })),
      );
      return {
        id: `mix-cp-${target.id}-${questionIndex}`,
        item: target,
        promptType: 'text',
        promptMain: `Manakah bentuk ${targetScriptLabel} dari ${target.char} (${target.romaji})?`,
        promptSub: 'Padanan Lintas Aksara (Hiragana ↔ Katakana)',
        options,
        correctValue: counterpartItem.id,
        explanationId: `${target.char} dan ${counterpartItem.char} adalah padanan bunyi yang sama ("${target.romaji}").`,
        audioToSpeak: counterpartItem.char,
      };
    }
  }

  // MODE 10: Yōon Recognition (alternates char→romaji and romaji→char across basic + voiced + handakuten yōon)
  let effectiveType: 'char-to-romaji' | 'romaji-to-char' | 'listening' = 'char-to-romaji';
  if (mode === 'romaji-to-char') effectiveType = 'romaji-to-char';
  else if (mode === 'listening') effectiveType = 'listening';
  else if (mode === 'yoon-recognition' || mode === 'mixed-kana' || mode === 'timed' || mode === 'trouble-review') {
    effectiveType = questionIndex % 2 === 0 ? 'char-to-romaji' : 'romaji-to-char';
  }

  const distractorSource = pool.length >= 6 ? pool : allScript;

  if (effectiveType === 'romaji-to-char') {
    const distractors = pickUniqueDistractors(item, distractorSource, 3, qSeed, (k) => k.char);
    const options = dedupeOptions(
      seededShuffle([item, ...distractors], qSeed + 17).map((c) => ({
        label: c.char,
        value: c.id,
      })),
    );
    return {
      id: `r2c-${item.id}-${questionIndex}`,
      item,
      promptType: 'romaji',
      promptMain: item.romaji,
      promptSub:
        item.script === 'hiragana'
          ? `Pilih karakter Hiragana (${item.rowLabel})`
          : `Pilih karakter Katakana (${item.rowLabel})`,
      options,
      correctValue: item.id,
      explanationId: `${item.char} dibaca "${item.romaji}". ${item.mnemonicId}`,
      audioToSpeak: item.char,
    };
  }

  if (effectiveType === 'listening') {
    const distractors = pickUniqueDistractors(item, distractorSource, 3, qSeed, (k) => k.romaji);
    const options = dedupeOptions(
      seededShuffle([item, ...distractors], qSeed + 19).map((c) => ({
        label: c.char,
        value: c.id,
      })),
    );
    return {
      id: `lis-${item.id}-${questionIndex}`,
      item,
      promptType: 'listening',
      promptMain: item.char,
      promptSub: 'Dengarkan pelafalan ja-JP lalu pilih karakter yang tepat',
      options,
      correctValue: item.id,
      explanationId: `Suara "${item.romaji}" adalah karakter ${item.char}. ${item.pronunciationId}`,
      audioToSpeak: item.char,
    };
  }

  // Default: char-to-romaji
  const distractors = pickUniqueDistractors(item, distractorSource, 3, qSeed, (k) => k.romaji);
  const options = dedupeOptions(
    seededShuffle([item, ...distractors], qSeed + 21).map((c) => ({
      label: c.romaji,
      value: c.id,
    })),
  );
  return {
    id: `c2r-${item.id}-${questionIndex}`,
    item,
    promptType: 'char',
    promptMain: item.char,
    promptSub: item.rowLabel,
    options,
    correctValue: item.id,
    explanationId: `${item.char} dibaca "${item.romaji}". Contoh: ${item.exampleWord.kana} (${item.exampleWord.romaji} = ${item.exampleWord.meaningId}).`,
    audioToSpeak: item.char,
  };
}
