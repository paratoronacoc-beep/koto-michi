import type { JlptExamSection, JlptLevel, JlptListeningScript, JlptQuestion } from '../../types';
import { N5_VOCAB_GRAMMAR_QUESTIONS } from './n5VocabGrammar';
import { N5_READING_LISTENING_QUESTIONS, N5_LISTENING_SCRIPTS } from './n5ReadingListening';
import { N4_VOCAB_GRAMMAR_QUESTIONS } from './n4VocabGrammar';
import { N4_READING_LISTENING_QUESTIONS, N4_LISTENING_SCRIPTS } from './n4ReadingListening';

export const JLPT_N5_QUESTIONS: JlptQuestion[] = [
  ...N5_VOCAB_GRAMMAR_QUESTIONS,
  ...N5_READING_LISTENING_QUESTIONS,
];

export const JLPT_N4_QUESTIONS: JlptQuestion[] = [
  ...N4_VOCAB_GRAMMAR_QUESTIONS,
  ...N4_READING_LISTENING_QUESTIONS,
];

export const ALL_JLPT_QUESTIONS: JlptQuestion[] = [
  ...JLPT_N5_QUESTIONS,
  ...JLPT_N4_QUESTIONS,
];

export const ALL_JLPT_LISTENING_SCRIPTS: JlptListeningScript[] = [
  ...N5_LISTENING_SCRIPTS,
  ...N4_LISTENING_SCRIPTS,
];

export const JLPT_QUESTION_BY_ID = new Map<string, JlptQuestion>(
  ALL_JLPT_QUESTIONS.map((q) => [q.id, q]),
);

export const JLPT_SCRIPT_BY_ID = new Map<string, JlptListeningScript>(
  ALL_JLPT_LISTENING_SCRIPTS.map((s) => [s.id, s]),
);

export interface OfficialJlptSectionSpec {
  section: JlptExamSection;
  titleId: string;
  japaneseTitle: string;
  durationMinutes: number;
  durationSeconds: number;
  scoringGroupId: 'lang-reading' | 'listening';
}

export interface OfficialJlptLevelSpec {
  level: JlptLevel;
  title: string;
  totalMinutes: number;
  overallPassMark: number;
  overallMax: number;
  langReadingPassMark: number;
  langReadingMax: number;
  listeningPassMark: number;
  listeningMax: number;
  sections: OfficialJlptSectionSpec[];
}

/**
 * Official JLPT N5 & N4 Exam Structure & Passing Benchmarks
 * Verified against Japan Foundation / JEES 2026 official exam timetable:
 * - https://www.jlpt.jp/e/guideline/testsections.html
 * - https://www.jlpt.jp/e/guideline/results.html
 * - https://info.jees-jlpt.jp/info/2026-2jisshiannnai.html (accessed 2026-12-23)
 */
export const OFFICIAL_JLPT_SPECS: Record<JlptLevel, OfficialJlptLevelSpec> = {
  N5: {
    level: 'N5',
    title: 'JLPT N5 — Tingkat Dasar',
    totalMinutes: 90,
    overallPassMark: 80,
    overallMax: 180,
    langReadingPassMark: 38,
    langReadingMax: 120,
    listeningPassMark: 19,
    listeningMax: 60,
    sections: [
      {
        section: 'vocabulary',
        titleId: 'Bagian 1 — Pengetahuan Bahasa (Kosakata)',
        japaneseTitle: '言語知識（文字・語彙）',
        durationMinutes: 20,
        durationSeconds: 20 * 60,
        scoringGroupId: 'lang-reading',
      },
      {
        section: 'grammar-reading',
        titleId: 'Bagian 2 — Tata Bahasa & Membaca',
        japaneseTitle: '言語知識（文法）・読解',
        durationMinutes: 40,
        durationSeconds: 40 * 60,
        scoringGroupId: 'lang-reading',
      },
      {
        section: 'listening',
        titleId: 'Bagian 3 — Mendengarkan (Chōkai)',
        japaneseTitle: '聴解',
        durationMinutes: 30,
        durationSeconds: 30 * 60,
        scoringGroupId: 'listening',
      },
    ],
  },
  N4: {
    level: 'N4',
    title: 'JLPT N4 — Tingkat Dasar Lanjutan',
    totalMinutes: 115,
    overallPassMark: 90,
    overallMax: 180,
    langReadingPassMark: 38,
    langReadingMax: 120,
    listeningPassMark: 19,
    listeningMax: 60,
    sections: [
      {
        section: 'vocabulary',
        titleId: 'Bagian 1 — Pengetahuan Bahasa (Kosakata)',
        japaneseTitle: '言語知識（文字・語彙）',
        durationMinutes: 25,
        durationSeconds: 25 * 60,
        scoringGroupId: 'lang-reading',
      },
      {
        section: 'grammar-reading',
        titleId: 'Bagian 2 — Tata Bahasa & Membaca',
        japaneseTitle: '言語知識（文法）・読解',
        durationMinutes: 55,
        durationSeconds: 55 * 60,
        scoringGroupId: 'lang-reading',
      },
      {
        section: 'listening',
        titleId: 'Bagian 3 — Mendengarkan (Chōkai)',
        japaneseTitle: '聴解',
        durationMinutes: 35,
        durationSeconds: 35 * 60,
        scoringGroupId: 'listening',
      },
    ],
  },
};

export const JLPT_OFFICIAL_REFERENCES = [
  {
    title: 'Official JLPT Test Sections & Test Times',
    organization: 'The Japan Foundation & JEES',
    url: 'https://www.jlpt.jp/e/guideline/testsections.html',
    accessedAt: '2026-12-23',
  },
  {
    title: 'Official JLPT Scoring Sections & Pass Marks (IRT Scaled Scoring)',
    organization: 'The Japan Foundation & JEES',
    url: 'https://www.jlpt.jp/e/guideline/results.html',
    accessedAt: '2026-12-23',
  },
  {
    title: 'JLPT 2026 Exam Schedule & Section Timing Guide (JEES Japan)',
    organization: 'Japan Educational Exchanges and Services (JEES)',
    url: 'https://info.jees-jlpt.jp/info/2026-2jisshiannnai.html',
    accessedAt: '2026-12-23',
  },
  {
    title: 'Official JLPT Sample Questions Reference',
    organization: 'The Japan Foundation & JEES',
    url: 'https://www.jlpt.jp/e/samples/sampleindex.html',
    accessedAt: '2026-12-23',
  },
];

export function getJlptQuestionsByLevel(level: JlptLevel): JlptQuestion[] {
  return level === 'N5' ? JLPT_N5_QUESTIONS : JLPT_N4_QUESTIONS;
}

export function getJlptScriptsByLevel(level: JlptLevel): JlptListeningScript[] {
  return level === 'N5' ? N5_LISTENING_SCRIPTS : N4_LISTENING_SCRIPTS;
}

export { N5_LISTENING_SCRIPTS, N4_LISTENING_SCRIPTS };
