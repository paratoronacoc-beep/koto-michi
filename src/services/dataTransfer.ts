import type { SrsCardRecord, StudyCategoryId, StudySession, TimerMode, UserProgressState } from '../types';
import { computeMastery } from './srs';
import { isValidTimeZone } from './dateUtils';
import { CURRENT_SCHEMA_VERSION, migrateProgressState } from './migration';

const MAX_IMPORT_BYTES = 2 * 1024 * 1024; // 2 MB strict cap
const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype']);
const VALID_CATEGORIES = new Set<StudyCategoryId>([
  'hiragana',
  'katakana',
  'kanji',
  'vocabulary',
  'grammar',
  'reading',
  'conversation',
  'writing',
  'culture',
  'jlpt',
  'general',
]);
const VALID_MODES = new Set<TimerMode>(['stopwatch', 'pomodoro', 'open']);

export interface ImportValidationResult {
  ok: boolean;
  data?: UserProgressState;
  migratedFromV1?: boolean;
  error?: string;
}

function hasForbiddenKeys(obj: unknown, depth = 0): boolean {
  if (depth > 8 || obj === null || typeof obj !== 'object') return false;
  if (Array.isArray(obj)) {
    return obj.some((item) => hasForbiddenKeys(item, depth + 1));
  }
  for (const key of Object.keys(obj as Record<string, unknown>)) {
    if (FORBIDDEN_KEYS.has(key)) return true;
    if (hasForbiddenKeys((obj as Record<string, unknown>)[key], depth + 1)) return true;
  }
  return false;
}

function isPlainObject(val: unknown): val is Record<string, unknown> {
  return typeof val === 'object' && val !== null && !Array.isArray(val);
}

function isFiniteNum(val: unknown): val is number {
  return typeof val === 'number' && Number.isFinite(val);
}

function isValidIsoDate(val: unknown): val is string {
  return typeof val === 'string' && !Number.isNaN(Date.parse(val));
}

export function exportProgressJson(state: UserProgressState): string {
  const payload = {
    app: 'kotomichi',
    exportedAt: new Date().toISOString(),
    schemaVersion: CURRENT_SCHEMA_VERSION,
    data: state,
  };
  return JSON.stringify(payload, null, 2);
}

export function validateAndParseImport(rawText: string): ImportValidationResult {
  if (typeof rawText !== 'string' || rawText.trim().length === 0) {
    return { ok: false, error: 'File kosong atau tidak terbaca.' };
  }

  const byteSize = new TextEncoder().encode(rawText).length;
  if (byteSize > MAX_IMPORT_BYTES) {
    return { ok: false, error: 'Ukuran file melebihi batas aman 2 MB.' };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    return { ok: false, error: 'Format JSON tidak valid. Pastikan file berasal dari ekspor KotoMichi.' };
  }

  if (!isPlainObject(parsed) || hasForbiddenKeys(parsed)) {
    return { ok: false, error: 'Struktur data tidak aman atau mengandung properti terlarang.' };
  }

  let candidate: unknown = parsed;
  if (parsed.app === 'kotomichi' && isPlainObject(parsed.data)) {
    candidate = parsed.data;
  } else if (parsed.app && parsed.app !== 'kotomichi') {
    return { ok: false, error: 'File JSON ini bukan cadangan resmi dari KotoMichi.' };
  }

  if (!isPlainObject(candidate)) {
    return { ok: false, error: 'Objek progres tidak ditemukan di dalam file.' };
  }

  const incomingVersion = isFiniteNum(candidate.version) ? candidate.version : 1;
  const migratedBase = migrateProgressState({ version: incomingVersion }).state;

  // Validate srsCards
  const srsCards: Record<string, SrsCardRecord> = {};
  if (isPlainObject(candidate.srsCards)) {
    const entries = Object.entries(candidate.srsCards).slice(0, 3000);
    for (const [key, rawCard] of entries) {
      if (FORBIDDEN_KEYS.has(key) || !isPlainObject(rawCard)) continue;
      const itemType = rawCard.itemType;
      if (itemType !== 'hiragana' && itemType !== 'katakana' && itemType !== 'vocab' && itemType !== 'kanji') continue;
      if (!isValidIsoDate(rawCard.due)) continue;

      const card: SrsCardRecord = {
        itemId: typeof rawCard.itemId === 'string' ? rawCard.itemId.slice(0, 80) : key.slice(0, 80),
        itemType,
        due: rawCard.due,
        stability: isFiniteNum(rawCard.stability) ? Math.max(0, rawCard.stability) : 0,
        difficulty: isFiniteNum(rawCard.difficulty) ? Math.max(0, Math.min(10, rawCard.difficulty)) : 0,
        elapsed_days: isFiniteNum(rawCard.elapsed_days) ? Math.max(0, rawCard.elapsed_days) : 0,
        scheduled_days: isFiniteNum(rawCard.scheduled_days) ? Math.max(0, rawCard.scheduled_days) : 0,
        learning_steps: isFiniteNum(rawCard.learning_steps) ? Math.max(0, rawCard.learning_steps) : 0,
        reps: isFiniteNum(rawCard.reps) ? Math.max(0, Math.floor(rawCard.reps)) : 0,
        lapses: isFiniteNum(rawCard.lapses) ? Math.max(0, Math.floor(rawCard.lapses)) : 0,
        state: isFiniteNum(rawCard.state) ? Math.max(0, Math.min(3, Math.floor(rawCard.state))) : 0,
        last_review: isValidIsoDate(rawCard.last_review) ? rawCard.last_review : undefined,
        mastery: 'new',
        correctCount: isFiniteNum(rawCard.correctCount) ? Math.max(0, Math.floor(rawCard.correctCount)) : 0,
        mistakeCount: isFiniteNum(rawCard.mistakeCount) ? Math.max(0, Math.floor(rawCard.mistakeCount)) : 0,
      };
      card.mastery = computeMastery(card);
      srsCards[card.itemId] = card;
    }
  }

  // Validate writingStats
  const writingStats = { ...migratedBase.writingStats };
  if (isPlainObject(candidate.writingStats)) {
    for (const [charKey, stat] of Object.entries(candidate.writingStats).slice(0, 300)) {
      if (FORBIDDEN_KEYS.has(charKey) || !isPlainObject(stat)) continue;
      if (typeof stat.char !== 'string' || stat.char.length > 4) continue;
      writingStats[stat.char] = {
        char: stat.char,
        attempts: isFiniteNum(stat.attempts) ? Math.max(0, Math.floor(stat.attempts)) : 0,
        bestScore: isFiniteNum(stat.bestScore) ? Math.max(0, Math.min(100, Math.round(stat.bestScore))) : 0,
        averageScore: isFiniteNum(stat.averageScore) ? Math.max(0, Math.min(100, Math.round(stat.averageScore))) : 0,
        lastPracticed: isValidIsoDate(stat.lastPracticed) ? stat.lastPracticed : new Date().toISOString(),
      };
    }
  }

  // Validate V2 studySessions (deduplicated & range-checked)
  const studySessions: StudySession[] = [];
  const seenSessions = new Set<string>();
  if (Array.isArray(candidate.studySessions)) {
    for (const rawS of candidate.studySessions.slice(0, 3000)) {
      if (!isPlainObject(rawS) || typeof rawS.id !== 'string' || seenSessions.has(rawS.id)) continue;
      if (typeof rawS.dateKey !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(rawS.dateKey)) continue;
      if (!isFiniteNum(rawS.focusedSeconds) || rawS.focusedSeconds < 0 || rawS.focusedSeconds > 86400) continue;
      const category = VALID_CATEGORIES.has(rawS.category as StudyCategoryId)
        ? (rawS.category as StudyCategoryId)
        : 'general';
      const mode = VALID_MODES.has(rawS.mode as TimerMode) ? (rawS.mode as TimerMode) : 'open';
      seenSessions.add(rawS.id);
      studySessions.push({
        id: rawS.id.slice(0, 80),
        category,
        mode,
        plannedDurationSeconds: isFiniteNum(rawS.plannedDurationSeconds)
          ? Math.max(0, Math.floor(rawS.plannedDurationSeconds))
          : undefined,
        startTimestamp: isValidIsoDate(rawS.startTimestamp) ? rawS.startTimestamp : new Date().toISOString(),
        endTimestamp: isValidIsoDate(rawS.endTimestamp) ? rawS.endTimestamp : new Date().toISOString(),
        focusedSeconds: Math.floor(rawS.focusedSeconds),
        completed: typeof rawS.completed === 'boolean' ? rawS.completed : true,
        timeZone:
          typeof rawS.timeZone === 'string' && isValidTimeZone(rawS.timeZone)
            ? rawS.timeZone
            : migratedBase.settings.timeZone,
        dateKey: rawS.dateKey,
        source: rawS.source === 'practice' ? 'practice' : 'timer',
      });
    }
  }

  const completedLessons = Array.isArray(candidate.completedLessons)
    ? candidate.completedLessons
        .filter((x): x is string => typeof x === 'string' && x.length <= 80)
        .slice(0, 300)
    : [];

  const favoriteVocabIds = Array.isArray(candidate.favoriteVocabIds)
    ? candidate.favoriteVocabIds
        .filter((x): x is string => typeof x === 'string' && x.length <= 80)
        .slice(0, 1000)
    : [];

  const completedVocabUnits = Array.isArray(candidate.completedVocabUnits)
    ? candidate.completedVocabUnits
        .filter((x): x is number => isFiniteNum(x) && x >= 1 && x <= 20)
        .map((x) => Math.floor(x))
    : [];

  const completedCultureQuizzes = { ...migratedBase.completedCultureQuizzes };
  if (isPlainObject(candidate.completedCultureQuizzes)) {
    for (const [k, v] of Object.entries(candidate.completedCultureQuizzes).slice(0, 200)) {
      if (FORBIDDEN_KEYS.has(k) || !isPlainObject(v)) continue;
      if (!isFiniteNum(v.score) || !isFiniteNum(v.total)) continue;
      completedCultureQuizzes[k.slice(0, 80)] = {
        score: Math.max(0, Math.floor(v.score)),
        total: Math.max(1, Math.floor(v.total)),
        completedAt: isValidIsoDate(v.completedAt) ? v.completedAt : new Date().toISOString(),
      };
    }
  }

  const completedCultureScenarios = { ...migratedBase.completedCultureScenarios };
  if (isPlainObject(candidate.completedCultureScenarios)) {
    for (const [k, v] of Object.entries(candidate.completedCultureScenarios).slice(0, 200)) {
      if (FORBIDDEN_KEYS.has(k) || !isPlainObject(v)) continue;
      if (!isFiniteNum(v.score) || !isFiniteNum(v.total)) continue;
      completedCultureScenarios[k.slice(0, 80)] = {
        score: Math.max(0, Math.floor(v.score)),
        total: Math.max(1, Math.floor(v.total)),
        completedAt: isValidIsoDate(v.completedAt) ? v.completedAt : new Date().toISOString(),
      };
    }
  }

  const activityLog = { ...migratedBase.activityLog };
  if (isPlainObject(candidate.activityLog)) {
    for (const [dateKey, entry] of Object.entries(candidate.activityLog).slice(0, 500)) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(dateKey) || !isPlainObject(entry)) continue;
      activityLog[dateKey] = {
        date: dateKey,
        reviewsCompleted: isFiniteNum(entry.reviewsCompleted) ? Math.max(0, Math.floor(entry.reviewsCompleted)) : 0,
        quizAnswered: isFiniteNum(entry.quizAnswered) ? Math.max(0, Math.floor(entry.quizAnswered)) : 0,
        quizCorrect: isFiniteNum(entry.quizCorrect) ? Math.max(0, Math.floor(entry.quizCorrect)) : 0,
        charactersWritten: isFiniteNum(entry.charactersWritten) ? Math.max(0, Math.floor(entry.charactersWritten)) : 0,
        focusedSeconds: isFiniteNum(entry.focusedSeconds) ? Math.max(0, Math.floor(entry.focusedSeconds)) : 0,
        vocabStudied: isFiniteNum(entry.vocabStudied) ? Math.max(0, Math.floor(entry.vocabStudied)) : 0,
        xpEarned: isFiniteNum(entry.xpEarned) ? Math.max(0, Math.floor(entry.xpEarned)) : 0,
      };
    }
  }

  const settings = { ...migratedBase.settings };
  if (isPlainObject(candidate.settings)) {
    const s = candidate.settings;
    if (s.theme === 'light' || s.theme === 'dark') settings.theme = s.theme;
    if (typeof s.showRomaji === 'boolean') settings.showRomaji = s.showRomaji;
    if (typeof s.audioEnabled === 'boolean') settings.audioEnabled = s.audioEnabled;
    if (isFiniteNum(s.audioRate) && s.audioRate >= 0.5 && s.audioRate <= 1.5) settings.audioRate = s.audioRate;
    if (typeof s.uiSoundEffects === 'boolean') settings.uiSoundEffects = s.uiSoundEffects;
    if (isFiniteNum(s.dailyGoal) && s.dailyGoal >= 5 && s.dailyGoal <= 100) settings.dailyGoal = Math.round(s.dailyGoal);
    if (isFiniteNum(s.dailyFocusMinutesGoal) && s.dailyFocusMinutesGoal >= 5 && s.dailyFocusMinutesGoal <= 180) {
      settings.dailyFocusMinutesGoal = Math.round(s.dailyFocusMinutesGoal);
    }
    if (isFiniteNum(s.dailyVocabGoal) && s.dailyVocabGoal >= 3 && s.dailyVocabGoal <= 50) {
      settings.dailyVocabGoal = Math.round(s.dailyVocabGoal);
    }
    if (typeof s.timeZone === 'string' && isValidTimeZone(s.timeZone)) settings.timeZone = s.timeZone;
    if (isFiniteNum(s.timerIdleMinutes) && s.timerIdleMinutes >= 0 && s.timerIdleMinutes <= 60) {
      settings.timerIdleMinutes = Math.round(s.timerIdleMinutes);
    }
    if (typeof s.pauseOnHiddenTab === 'boolean') settings.pauseOnHiddenTab = s.pauseOnHiddenTab;
    if (typeof s.showConsistency === 'boolean') settings.showConsistency = s.showConsistency;
    if (s.kanaFontStyle === 'kyokasho' || s.kanaFontStyle === 'gothic') settings.kanaFontStyle = s.kanaFontStyle;
  }

  const selfIntroDraft = { ...migratedBase.selfIntroDraft };
  if (isPlainObject(candidate.selfIntroDraft)) {
    const d = candidate.selfIntroDraft;
    if (typeof d.name === 'string') selfIntroDraft.name = d.name.slice(0, 60);
    if (typeof d.originCity === 'string') selfIntroDraft.originCity = d.originCity.slice(0, 60);
    if (typeof d.country === 'string') selfIntroDraft.country = d.country.slice(0, 60);
    if (typeof d.role === 'string') selfIntroDraft.role = d.role.slice(0, 80);
    if (typeof d.hobby === 'string') selfIntroDraft.hobby = d.hobby.slice(0, 80);
    if (typeof d.reason === 'string') selfIntroDraft.reason = d.reason.slice(0, 120);
  }

  const leagueProfile = { ...migratedBase.leagueProfile };
  if (isPlainObject(candidate.leagueProfile)) {
    const lp = candidate.leagueProfile;
    if (typeof lp.optedIn === 'boolean') leagueProfile.optedIn = lp.optedIn;
    if (typeof lp.displayName === 'string' && lp.displayName.trim() && !lp.displayName.includes('@')) {
      leagueProfile.displayName = lp.displayName.trim().slice(0, 32);
    }
    if (typeof lp.avatarSeal === 'string' && lp.avatarSeal.trim()) {
      leagueProfile.avatarSeal = lp.avatarSeal.trim().slice(0, 2);
    }
    if (isValidIsoDate(lp.joinedAt)) leagueProfile.joinedAt = lp.joinedAt;
  }

  const totalXp = isFiniteNum(candidate.totalXp) ? Math.max(0, Math.floor(candidate.totalXp)) : 0;

  // Validate V2.2 fields safely (preserve full fidelity for v3 exports while staying safe on v1/v2 imports)
  const bookmarkedQuestionIds = Array.isArray(candidate.bookmarkedQuestionIds)
    ? candidate.bookmarkedQuestionIds
        .filter((x): x is string => typeof x === 'string' && x.length <= 80)
        .slice(0, 500)
    : [];

  const personalVocabNotebook = Array.isArray(candidate.personalVocabNotebook)
    ? candidate.personalVocabNotebook
        .filter(
          (item): item is UserProgressState['personalVocabNotebook'][number] =>
            isPlainObject(item) &&
            typeof item.id === 'string' &&
            typeof item.japanese === 'string' &&
            typeof item.meaningId === 'string',
        )
        .slice(0, 500)
    : [];

  const mistakeNotebook = isPlainObject(candidate.mistakeNotebook)
    ? (candidate.mistakeNotebook as UserProgressState['mistakeNotebook'])
    : {};

  const readingProgress = isPlainObject(candidate.readingProgress)
    ? (candidate.readingProgress as UserProgressState['readingProgress'])
    : {};

  const mockExamHistory = Array.isArray(candidate.mockExamHistory)
    ? (candidate.mockExamHistory as UserProgressState['mockExamHistory']).slice(0, 100)
    : [];

  const diagnosticResult = isPlainObject(candidate.diagnosticResult)
    ? (candidate.diagnosticResult as unknown as UserProgressState['diagnosticResult'])
    : null;

  const studyPlan = isPlainObject(candidate.studyPlan)
    ? {
        ...migratedBase.studyPlan,
        ...(candidate.studyPlan as Partial<UserProgressState['studyPlan']>),
      }
    : migratedBase.studyPlan;

  return {
    ok: true,
    migratedFromV1: incomingVersion < CURRENT_SCHEMA_VERSION,
    data: {
      ...migratedBase,
      version: CURRENT_SCHEMA_VERSION,
      srsCards,
      writingStats,
      completedLessons,
      completedCultureQuizzes,
      completedCultureScenarios,
      completedVocabUnits,
      favoriteVocabIds,
      studySessions,
      activeTimerSnapshot: null,
      leagueProfile,
      readingProgress,
      mistakeNotebook,
      personalVocabNotebook,
      mockExamHistory,
      activeMockExam: null,
      bookmarkedQuestionIds,
      diagnosticResult,
      studyPlan,
      activityLog,
      totalXp,
      selfIntroDraft,
      settings,
    },
  };
}
