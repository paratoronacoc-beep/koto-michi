import { describe, expect, it } from 'vitest';
import { KANJI_ITEMS, KANJI_UNITS, getKanjiByLevel } from '../data/kanji';
import {
  ALL_READING_PASSAGES,
  N4_READING_PASSAGES,
  N5_READING_PASSAGES,
  READING_LEVELS,
  READING_PASSAGE_BY_ID,
} from '../data/readingPassages';
import {
  ALL_JLPT_LISTENING_SCRIPTS,
  ALL_JLPT_QUESTIONS,
  JLPT_N4_QUESTIONS,
  JLPT_N5_QUESTIONS,
  JLPT_SCRIPT_BY_ID,
  N4_LISTENING_SCRIPTS,
  N5_LISTENING_SCRIPTS,
  OFFICIAL_JLPT_SPECS,
} from '../data/jlpt';
import {
  DIAGNOSTIC_QUESTIONS,
  advanceExamSection,
  buildMockExamSession,
  computeN4Readiness,
  evaluateDiagnostic,
  getDailyPlanTasks,
  getExamSectionRemainingSeconds,
  gradeMockExam,
} from '../services/jlptEngine';
import { CURRENT_SCHEMA_VERSION, migrateProgressState } from '../services/migration';
import { exportProgressJson, validateAndParseImport } from '../services/dataTransfer';
import { createInitialCard } from '../services/srs';
import type { UserProgressState } from '../types';

describe('V2.2 Kanji Dataset Integrity (100 Curated Kanji)', () => {
  it('provides 100 unique curated Kanji across 10 units covering Beginner, JLPT N5, and JLPT N4', () => {
    expect(KANJI_ITEMS).toHaveLength(100);
    expect(KANJI_UNITS).toHaveLength(10);
    expect(getKanjiByLevel('beginner')).toHaveLength(20);
    expect(getKanjiByLevel('N5')).toHaveLength(40);
    expect(getKanjiByLevel('N4')).toHaveLength(40);

    const ids = new Set(KANJI_ITEMS.map((k) => k.id));
    const chars = new Set(KANJI_ITEMS.map((k) => k.char));
    expect(ids.size).toBe(100);
    expect(chars.size).toBe(100);

    for (const k of KANJI_ITEMS) {
      expect(k.meaningId.length).toBeGreaterThan(0);
      expect(k.strokeCount).toBeGreaterThan(0);
      expect(k.onyomi.length + k.kunyomi.length).toBeGreaterThan(0);
      expect(k.exampleVocab.length).toBeGreaterThanOrEqual(2);
      expect(k.exampleSentence.japanese.length).toBeGreaterThan(3);
      expect(k.exampleSentence.meaningId.length).toBeGreaterThan(3);
    }
  });
});

describe('V2.2 Japanese Reading Lab Corpus (6 Levels, ≥10 N5 & ≥10 N4 Passages)', () => {
  it('covers Levels 0 through 5 with at least 10 N5 and 10 N4 passages, unique IDs, and valid comprehension quizzes', () => {
    expect(READING_LEVELS).toHaveLength(6);
    expect(N5_READING_PASSAGES.length).toBeGreaterThanOrEqual(10);
    expect(N4_READING_PASSAGES.length).toBeGreaterThanOrEqual(10);
    expect(ALL_READING_PASSAGES.length).toBeGreaterThanOrEqual(26);

    const passageIds = new Set(ALL_READING_PASSAGES.map((p) => p.id));
    expect(passageIds.size).toBe(ALL_READING_PASSAGES.length);

    const questionIds = new Set<string>();
    for (const p of ALL_READING_PASSAGES) {
      expect(p.sentences.length).toBeGreaterThanOrEqual(3);
      expect(p.questions.length).toBeGreaterThanOrEqual(2);
      for (const q of p.questions) {
        expect(questionIds.has(q.id)).toBe(false);
        questionIds.add(q.id);
        expect(new Set(q.options).size).toBe(q.options.length);
        expect(q.correctIndex).toBeGreaterThanOrEqual(0);
        expect(q.correctIndex).toBeLessThan(q.options.length);
        expect(q.explanationId.length).toBeGreaterThan(10);
      }
    }
  });
});

describe('V2.2 JLPT N5 & N4 Question Banks & Listening Scripts', () => {
  it('meets content minimums (≥120 N5, ≥120 N4, ≥8 listening scripts per level) with zero duplicates and valid links', () => {
    expect(JLPT_N5_QUESTIONS.length).toBeGreaterThanOrEqual(120);
    expect(JLPT_N4_QUESTIONS.length).toBeGreaterThanOrEqual(120);
    expect(N5_LISTENING_SCRIPTS.length).toBeGreaterThanOrEqual(8);
    expect(N4_LISTENING_SCRIPTS.length).toBeGreaterThanOrEqual(8);

    // Ensure N4 includes N4-exclusive Word Usage (用法) questions
    const n4WordUsage = JLPT_N4_QUESTIONS.filter((q) => q.questionType === 'word-usage');
    expect(n4WordUsage.length).toBeGreaterThanOrEqual(8);

    const idSet = new Set<string>();
    const promptSet = new Set<string>();
    for (const q of ALL_JLPT_QUESTIONS) {
      expect(idSet.has(q.id)).toBe(false);
      idSet.add(q.id);

      const compositePrompt = `${q.level}|${q.promptJp}|${q.promptId}`;
      expect(promptSet.has(compositePrompt)).toBe(false);
      promptSet.add(compositePrompt);

      expect(q.options).toHaveLength(4);
      expect(new Set(q.options).size).toBe(4);
      expect(q.correctIndex).toBeGreaterThanOrEqual(0);
      expect(q.correctIndex).toBeLessThan(4);
      expect(q.explanationId.length).toBeGreaterThan(10);
      expect(q.validationStatus).toBe('verified');

      if (q.passageId) {
        expect(READING_PASSAGE_BY_ID.has(q.passageId)).toBe(true);
      }
      if (q.listeningScriptId) {
        expect(JLPT_SCRIPT_BY_ID.has(q.listeningScriptId)).toBe(true);
      }
    }

    const scriptIds = new Set(ALL_JLPT_LISTENING_SCRIPTS.map((s) => s.id));
    expect(scriptIds.size).toBe(ALL_JLPT_LISTENING_SCRIPTS.length);
  });

  it('matches official JEES 2026 N5 and N4 section durations and passing benchmarks', () => {
    expect(OFFICIAL_JLPT_SPECS.N5.sections.map((s) => s.durationMinutes)).toEqual([20, 40, 30]);
    expect(OFFICIAL_JLPT_SPECS.N4.sections.map((s) => s.durationMinutes)).toEqual([25, 55, 35]);
    expect(OFFICIAL_JLPT_SPECS.N5.overallPassMark).toBe(80);
    expect(OFFICIAL_JLPT_SPECS.N4.overallPassMark).toBe(90);
    expect(OFFICIAL_JLPT_SPECS.N5.langReadingPassMark).toBe(38);
    expect(OFFICIAL_JLPT_SPECS.N5.listeningPassMark).toBe(19);
  });
});

describe('V2.2 Mock Examination Engine, Timestamp Countdown, Diagnostic & N4 Readiness', () => {
  it('runs a timestamp-based section countdown resilient to reload/rotation and grades accurately without duplicate counts', () => {
    const t0 = 1_750_000_000_000;
    const exam = buildMockExamSession({ level: 'N5', mode: 'full', nowMs: t0, seed: 5 });
    expect(exam.sections).toHaveLength(3);
    expect(exam.sections[0].durationSeconds).toBe(20 * 60);
    expect(exam.sections[1].durationSeconds).toBe(40 * 60);
    expect(exam.sections[2].durationSeconds).toBe(30 * 60);

    // 5 minutes elapsed -> exactly 15 minutes remaining
    expect(getExamSectionRemainingSeconds(exam, t0 + 300_000)).toBe(15 * 60);
    // Past timeout -> clamped cleanly to 0
    expect(getExamSectionRemainingSeconds(exam, t0 + 30 * 60_000)).toBe(0);

    // Simulate answering all section 0 questions correctly, then advancing through sections
    const answered = { ...exam, answers: { ...exam.answers } };
    for (const qid of exam.sections[0].questionIds) {
      const q = JLPT_N5_QUESTIONS.find((item) => item.id === qid)!;
      answered.answers[qid] = q.correctIndex;
    }

    const step1 = advanceExamSection(answered, t0 + 600_000);
    expect(step1.completed).toBe(false);
    expect(step1.nextExam.currentSectionIndex).toBe(1);

    const step2 = advanceExamSection(step1.nextExam, t0 + 1_200_000);
    expect(step2.completed).toBe(false);
    expect(step2.nextExam.currentSectionIndex).toBe(2);

    const step3 = advanceExamSection(step2.nextExam, t0 + 1_500_000);
    expect(step3.completed).toBe(true);

    const result = gradeMockExam(step3.nextExam, t0 + 1_500_000);
    expect(result.correctCount).toBe(exam.sections[0].questionIds.length);
    expect(result.skills.vocabulary.accuracyPct).toBe(100);
    expect(result.unansweredCount).toBe(
      exam.sections[1].questionIds.length + exam.sections[2].questionIds.length,
    );
    expect(result.timeSpentSeconds).toBe(1500);
  });

  it('evaluates 12-question Diagnostic cleanly across tracks and computes honest N4 readiness', () => {
    expect(DIAGNOSTIC_QUESTIONS).toHaveLength(12);

    // Zero correct -> start-kana
    const zeroRes = evaluateDiagnostic({});
    expect(zeroRes.recommendedTrack).toBe('start-kana');

    // All correct -> begin-n4
    const perfectAnswers: Record<string, number> = {};
    DIAGNOSTIC_QUESTIONS.forEach((q) => {
      perfectAnswers[q.id] = q.correctIndex;
    });
    const perfectRes = evaluateDiagnostic(perfectAnswers);
    expect(perfectRes.recommendedTrack).toBe('begin-n4');
    expect(perfectRes.totalCorrect).toBe(12);

    // Brand-new user state MUST NOT be marked ready for N4
    const freshState = migrateProgressState(null).state;
    const readiness = computeN4Readiness(freshState);
    expect(readiness.isReadyForN4).toBe(false);
    expect(readiness.readyScorePct).toBe(0);

    // Study planner returns realistic tasks for all 3 goals
    expect(getDailyPlanTasks('zero', 15).length).toBeGreaterThanOrEqual(4);
    expect(getDailyPlanTasks('jlpt-n5', 20).length).toBeGreaterThanOrEqual(4);
    expect(getDailyPlanTasks('jlpt-n4', 30).length).toBeGreaterThanOrEqual(4);
  });
});

describe('V2.2 Schema v3 Lossless Migration & Data Transfer Compatibility', () => {
  it('migrates v2 state to v3 without losing existing SRS, streaks, or study sessions, and roundtrips v3 export/import', () => {
    const v2Legacy = {
      version: 2,
      srsCards: {
        'h-a': createInitialCard('h-a', 'hiragana'),
      },
      writingStats: {
        あ: { char: 'あ', attempts: 4, bestScore: 89, averageScore: 83, lastPracticed: '2026-12-22T08:00:00.000Z' },
      },
      completedLessons: ['lp-h-1'],
      completedCultureQuizzes: {},
      completedCultureScenarios: {},
      completedVocabUnits: [1],
      favoriteVocabIds: ['v-gr-1'],
      studySessions: [
        {
          id: 'ses-legacy',
          category: 'hiragana' as const,
          mode: 'pomodoro' as const,
          startTimestamp: '2026-12-22T09:00:00.000Z',
          endTimestamp: '2026-12-22T09:20:00.000Z',
          focusedSeconds: 1200,
          completed: true,
          timeZone: 'Asia/Jakarta',
          dateKey: '2026-12-22',
          source: 'timer' as const,
        },
      ],
      activeTimerSnapshot: null,
      leagueProfile: { optedIn: false, displayName: 'Pelajar Koto', avatarSeal: '道', friends: [] },
      activityLog: {},
      totalXp: 350,
      lastVisited: { path: '/hiragana', label: 'Hiragana', timestamp: '2026-12-22T09:25:00.000Z' },
      selfIntroDraft: { name: 'Rina', originCity: 'Bandung', country: 'インドネシア', role: 'がくせい', hobby: 'どくしょ', reason: 'にほんのぶんかがすきだから' },
      settings: {
        theme: 'light' as const,
        showRomaji: true,
        audioEnabled: true,
        audioRate: 0.9,
        uiSoundEffects: false,
        dailyGoal: 20,
        dailyFocusMinutesGoal: 15,
        dailyVocabGoal: 10,
        timeZone: 'Asia/Jakarta',
        timerIdleMinutes: 10,
        pauseOnHiddenTab: true,
        showConsistency: true,
        kanaFontStyle: 'kyokasho' as const,
      },
    };

    const migrated = migrateProgressState(v2Legacy);
    expect(migrated.migratedFromVersion).toBe(2);
    expect(migrated.state.version).toBe(CURRENT_SCHEMA_VERSION);
    expect(migrated.state.srsCards['h-a']).toBeDefined();
    expect(migrated.state.studySessions).toHaveLength(1);
    expect(migrated.state.totalXp).toBe(350);
    expect(migrated.state.personalVocabNotebook).toEqual([]);
    expect(migrated.state.studyPlan.goal).toBe('jlpt-n5');

    // Enrich with V2.2 data and verify lossless JSON export -> import roundtrip
    const enriched: UserProgressState = {
      ...migrated.state,
      srsCards: {
        ...migrated.state.srsCards,
        'kanji-001': createInitialCard('kanji-001', 'kanji'),
      },
      personalVocabNotebook: [
        {
          id: 'pvoc-1',
          japanese: '予定',
          reading: 'よてい',
          romaji: 'yotei',
          meaningId: 'jadwal',
          example: '予定を確認します。',
          sourceLabel: 'Reading Lab',
          addedAt: '2026-12-23T10:00:00.000Z',
          mastery: 'learning',
        },
      ],
      bookmarkedQuestionIds: ['n5-kr-01'],
    };

    const json = exportProgressJson(enriched);
    const parsed = validateAndParseImport(json);
    expect(parsed.ok).toBe(true);
    expect(parsed.data?.srsCards['kanji-001']?.itemType).toBe('kanji');
    expect(parsed.data?.personalVocabNotebook).toHaveLength(1);
    expect(parsed.data?.bookmarkedQuestionIds).toEqual(['n5-kr-01']);
  });
});
