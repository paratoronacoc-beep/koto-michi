import { describe, expect, it } from 'vitest';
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
import { getKanaLessons } from '../data/kanaLessons';
import { getStrokeData } from '../data/strokes';
import { computeKanaScriptProgress, findKanaByChar } from '../services/kanaProgress';
import { buildQuizQuestion, getQuizPool, QUIZ_MODE_LIST, type QuizMode } from '../services/kanaQuizEngine';
import { createInitialCard } from '../services/srs';
import type { SrsCardRecord } from '../types';

describe('KotoMichi V2.1 — Complete Hiragana & Katakana Datasets & Metadata', () => {
  it('provides exact counts for all Basic, Dakuten, Handakuten, Voiced Yōon, Rare D-row, and Foreign Katakana groups', () => {
    expect(HIRAGANA_BASIC).toHaveLength(46);
    expect(KATAKANA_BASIC).toHaveLength(46);

    expect(HIRAGANA_DAKUTEN_ONLY).toHaveLength(20);
    expect(KATAKANA_DAKUTEN_ONLY).toHaveLength(20);

    expect(HIRAGANA_HANDAKUTEN).toHaveLength(5);
    expect(KATAKANA_HANDAKUTEN).toHaveLength(5);

    expect(HIRAGANA_YOUON_BASIC).toHaveLength(21);
    expect(KATAKANA_YOUON_BASIC).toHaveLength(21);

    // 9 Dakuten Yōon + 3 Handakuten Yōon = 12 standard + 3 rare D-row = 15
    expect(HIRAGANA_VOICED_YOUON.filter((i) => i.modification === 'dakuten-youon' && !i.isRare)).toHaveLength(9);
    expect(HIRAGANA_VOICED_YOUON.filter((i) => i.modification === 'handakuten-youon')).toHaveLength(3);
    expect(HIRAGANA_VOICED_YOUON.filter((i) => i.isRare)).toHaveLength(3);

    expect(KATAKANA_VOICED_YOUON.filter((i) => i.modification === 'dakuten-youon' && !i.isRare)).toHaveLength(9);
    expect(KATAKANA_VOICED_YOUON.filter((i) => i.modification === 'handakuten-youon')).toHaveLength(3);
    expect(KATAKANA_VOICED_YOUON.filter((i) => i.isRare)).toHaveLength(3);

    // Special Katakana includes ッ, ー, ヴ, and all 15 required foreign combinations
    const requiredForeign = [
      'ファ', 'フィ', 'フェ', 'フォ',
      'ウィ', 'ウェ', 'ウォ',
      'ティ', 'ディ', 'チェ', 'ジェ',
      'ヴァ', 'ヴィ', 'ヴェ', 'ヴォ',
    ];
    const kSpecialChars = KATAKANA_SPECIAL.map((i) => i.char);
    expect(kSpecialChars).toEqual(expect.arrayContaining(['ッ', 'ー', 'ヴ', ...requiredForeign]));

    // Special Hiragana includes っ and optional rare ゔ
    const hSpecialChars = HIRAGANA_SPECIAL.map((i) => i.char);
    expect(hSpecialChars).toEqual(expect.arrayContaining(['っ', 'ゔ']));
    expect(HIRAGANA_SPECIAL.find((i) => i.char === 'ゔ')?.isRare).toBe(true);
    expect(HIRAGANA_SPECIAL.find((i) => i.char === 'ゔ')?.isAdvanced).toBe(true);
  });

  it('has zero duplicate IDs across both scripts, complete structured metadata, and bidirectional counterparts', () => {
    const all = [...ALL_HIRAGANA, ...ALL_KATAKANA];
    const idSet = new Set(all.map((i) => i.id));
    expect(idSet.size).toBe(all.length);

    const charLookup = new Map(all.map((i) => [i.char, i]));

    for (const item of all) {
      expect(item.modification, `Missing modification on ${item.id}`).toBeTruthy();
      expect(item.soundGroup, `Missing soundGroup on ${item.id}`).toBeTruthy();
      expect(item.level, `Missing level on ${item.id}`).toBeTruthy();

      if (item.modification === 'dakuten' || item.modification === 'handakuten') {
        expect(item.baseCharacter, `Missing baseCharacter on ${item.id}`).toBeTruthy();
        expect(item.baseRomaji, `Missing baseRomaji on ${item.id}`).toBeTruthy();
      }

      if (item.counterpart) {
        const pair = charLookup.get(item.counterpart);
        expect(pair, `Missing counterpart item for ${item.char} -> ${item.counterpart}`).toBeTruthy();
        expect(pair!.counterpart).toBe(item.char);
        expect(pair!.script).not.toBe(item.script);
      }
    }

    // Spot-check exact Phase 11 schema example
    const ga = findKanaByChar('が');
    expect(ga).toMatchObject({
      char: 'が',
      script: 'hiragana',
      romaji: 'ga',
      baseCharacter: 'か',
      baseRomaji: 'ka',
      modification: 'dakuten',
      soundGroup: 'g',
      level: 'beginner',
      counterpart: 'ガ',
    });
  });
});

describe('KotoMichi V2.1 — Progressive 9-Lesson Curriculum & Linguistic Accuracy', () => {
  it('provides 9 structured lessons for both Hiragana and Katakana with Lesson 9 marked optional', () => {
    for (const script of ['hiragana', 'katakana'] as const) {
      const lessons = getKanaLessons(script);
      expect(lessons).toHaveLength(9);

      // Lesson 4 must accurately cover ぢ/づ with ちぢむ & つづく
      const lesson4 = lessons[3];
      const l4Text = [...lesson4.explanationParagraphs, ...(lesson4.keyHighlights ?? [])].join(' ');
      expect(l4Text).toContain('ちぢむ');
      expect(l4Text).toContain('つづく');
      expect(l4Text).toContain('Hepburn');

      // Lesson 6 must have 3-way Basic | Dakuten | Handakuten table (5 vowels)
      const lesson6 = lessons[5];
      expect(lesson6.threeWayRows).toHaveLength(5);

      // Lesson 8 must have Small vs Normal contrasts (きや vs きゃ etc.) + rare D-row items
      const lesson8 = lessons[7];
      expect(lesson8.smallVsNormal).toHaveLength(4);
      expect(lesson8.rareItems).toHaveLength(3);

      // Lesson 9 must be explicitly optional
      const lesson9 = lessons[8];
      expect(lesson9.isOptional).toBe(true);

      // Every lesson must have valid check questions with explanations
      for (const lesson of lessons) {
        expect(lesson.checks.length).toBeGreaterThanOrEqual(1);
        for (const q of lesson.checks) {
          expect(q.options.length).toBeGreaterThanOrEqual(2);
          expect(q.correctIndex).toBeGreaterThanOrEqual(0);
          expect(q.correctIndex).toBeLessThan(q.options.length);
          expect(q.explanationId.length).toBeGreaterThan(10);
        }
      }
    }
  });
});

describe('KotoMichi V2.1 — Independent Spaced Repetition & Granular Mastery', () => {
  it('tracks base character, dakuten, and handakuten mastery completely independently', () => {
    const kaCard: SrsCardRecord = {
      ...createInitialCard('h-ka', 'hiragana'),
      mastery: 'mastered',
      stability: 21,
    };
    const gaCard: SrsCardRecord = {
      ...createInitialCard('h-ga', 'hiragana'),
      mastery: 'learning',
      stability: 2,
    };
    // h-pa is intentionally absent -> 'new'

    const srsCards: Record<string, SrsCardRecord> = {
      'h-ka': kaCard,
      'h-ga': gaCard,
    };

    const prog = computeKanaScriptProgress('hiragana', srsCards);
    expect(prog.basic.mastered).toBe(1);
    expect(prog.basic.started).toBe(1);

    expect(prog.dakuten.learning).toBe(1);
    expect(prog.dakuten.mastered).toBe(0);
    expect(prog.dakuten.started).toBe(1);

    expect(prog.handakuten.newCount).toBe(5);
    expect(prog.handakuten.started).toBe(0);
    expect(prog.handakuten.mastered).toBe(0);
  });
});

describe('KotoMichi V2.1 — 12-Mode Kana Quiz Engine Integrity', () => {
  it('generates valid, deduplicated, explained questions across all 12 core recognition modes for both scripts', () => {
    const core12Modes: QuizMode[] = QUIZ_MODE_LIST.filter((m) => m.group === 'core12').map((m) => m.id);
    expect(core12Modes).toHaveLength(12);

    for (const script of ['hiragana', 'katakana'] as const) {
      for (const mode of core12Modes) {
        const pool = getQuizPool(script, mode, 'all-standard', {});
        expect(pool.length, `Empty pool for ${script} ${mode}`).toBeGreaterThanOrEqual(4);

        for (let qIdx = 0; qIdx < 6; qIdx++) {
          const q = buildQuizQuestion(script, mode, pool, qIdx, 101);
          expect(q, `Null question for ${script} ${mode} #${qIdx}`).not.toBeNull();
          expect(q!.options.length).toBe(4);
          expect(q!.explanationId.length).toBeGreaterThan(10);

          // Strict no-duplicate option labels and values
          const labelSet = new Set(q!.options.map((o) => o.label));
          const valueSet = new Set(q!.options.map((o) => o.value));
          expect(labelSet.size, `Duplicate labels in ${script} ${mode} #${qIdx}`).toBe(4);
          expect(valueSet.size, `Duplicate values in ${script} ${mode} #${qIdx}`).toBe(4);

          // Correct answer must exist in options
          expect(q!.options.some((o) => o.value === q!.correctValue)).toBe(true);
        }
      }
    }
  });

  it('includes じ vs ぢ Hepburn concept in Dakuten ID and counterpart questions in Mixed Kana', () => {
    const dakPool = getQuizPool('hiragana', 'dakuten-id', 'all-standard', {});
    const conceptQ = buildQuizQuestion('hiragana', 'dakuten-id', dakPool, 2, 101);
    expect(conceptQ?.promptMain).toContain('じ');
    expect(conceptQ?.promptMain).toContain('ぢ');
    expect(conceptQ?.promptMain).toContain('Hepburn');

    const mixedPool = getQuizPool('hiragana', 'mixed-kana', 'all-standard', {});
    const cpQ = buildQuizQuestion('hiragana', 'mixed-kana', mixedPool, 0, 101);
    expect(cpQ?.promptSub).toContain('Padanan Lintas Aksara');
  });
});

describe('KotoMichi V2.1 — Writing Lab & KanjiVG Honesty Verification', () => {
  it('has authentic KanjiVG stroke data for Dakuten, Handakuten, and both constituent glyphs of Yōon (が, ぱ, ジ, ポ, ぎゃ, ピュ, ファ)', () => {
    for (const target of ['が', 'ぱ', 'ジ', 'ポ', 'ぎゃ', 'ピュ', 'ファ', 'ティ', 'チェ']) {
      const item = findKanaByChar(target);
      expect(item, `Missing KanaItem for ${target}`).toBeTruthy();
      for (const glyph of Array.from(target)) {
        const sd = getStrokeData(glyph);
        expect(sd, `Missing KanjiVG glyph for ${glyph} inside ${target}`).not.toBeNull();
        expect(sd!.strokes.length).toBeGreaterThan(0);
      }
    }
  });

  it('honestly returns null for ヴ and ゔ rather than fabricating stroke order paths', () => {
    expect(getStrokeData('ヴ')).toBeNull();
    expect(getStrokeData('ゔ')).toBeNull();
  });
});
