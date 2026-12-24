import type { ReadingLevelId, ReadingPassage } from '../types';
import { BEGINNER_READING_PASSAGES } from './readingPassagesBeginner';
import { N5_READING_PASSAGES } from './readingPassagesN5';
import { N4_READING_PASSAGES } from './readingPassagesN4';

export interface ReadingLevelMeta {
  level: ReadingLevelId;
  title: string;
  japaneseLabel: string;
  description: string;
  defaultRomaji: boolean;
  defaultFurigana: boolean;
}

export const READING_LEVELS: ReadingLevelMeta[] = [
  {
    level: 0,
    title: 'Level 0 — Kana Reading',
    japaneseLabel: 'かな読み',
    description: 'Membaca kata & kalimat Hiragana, Dakuten, Handakuten, Yōon, Sokuon, serta kata serapan Katakana.',
    defaultRomaji: true,
    defaultFurigana: false,
  },
  {
    level: 1,
    title: 'Level 1 — Basic Words',
    japaneseLabel: '基本の言葉',
    description: 'Mengenali kosakata dasar benda sehari-hari di dalam kalimat pendek terstruktur.',
    defaultRomaji: true,
    defaultFurigana: false,
  },
  {
    level: 2,
    title: 'Level 2 — Simple Sentences',
    japaneseLabel: 'やさしい文',
    description: 'Membaca kalimat utuh seperti 「わたしはまいにちがっこうへいきます」 sambil memahami fungsi partikel.',
    defaultRomaji: false,
    defaultFurigana: false,
  },
  {
    level: 3,
    title: 'Level 3 — Beginner Paragraphs',
    japaneseLabel: 'はじめての段落',
    description: 'Paragraf pemula bertema keluarga & akhir pekan dengan pengenalan kanji dasar ber-furigana.',
    defaultRomaji: false,
    defaultFurigana: true,
  },
  {
    level: 4,
    title: 'Level 4 — JLPT N5 Reading',
    japaneseLabel: 'N5 読解',
    description: '10 bacaan terkurasi gaya JLPT N5: teks pendek, pengumuman, pesan, jadwal, dan surat singkat.',
    defaultRomaji: false,
    defaultFurigana: true,
  },
  {
    level: 5,
    title: 'Level 5 — JLPT N4 Reading',
    japaneseLabel: 'N4 読解',
    description: '10 bacaan terkurasi gaya JLPT N4: email kantor, aturan hunian, esai budaya, klinik, & siaga bencana.',
    defaultRomaji: false,
    defaultFurigana: true,
  },
];

export const ALL_READING_PASSAGES: ReadingPassage[] = [
  ...BEGINNER_READING_PASSAGES,
  ...N5_READING_PASSAGES,
  ...N4_READING_PASSAGES,
];

export const READING_PASSAGE_BY_ID = new Map<string, ReadingPassage>(
  ALL_READING_PASSAGES.map((p) => [p.id, p]),
);

export function getPassagesByLevel(level: ReadingLevelId): ReadingPassage[] {
  return ALL_READING_PASSAGES.filter((p) => p.level === level);
}

export function getPassagePlainJapanese(passage: ReadingPassage): string {
  return passage.sentences
    .map((s) => s.segments.map((seg) => seg.text).join(''))
    .join(' ');
}

export { BEGINNER_READING_PASSAGES, N5_READING_PASSAGES, N4_READING_PASSAGES };
