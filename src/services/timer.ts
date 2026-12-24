import type { ActiveTimerSnapshot, StudyCategoryId, StudySession, TimerMode } from '../types';
import { getLocalDateKey, getLastNDaysKeys, getMonthPrefix } from './dateUtils';

export const STUDY_CATEGORIES: { id: StudyCategoryId; label: string; jpLabel: string }[] = [
  { id: 'hiragana', label: 'Hiragana', jpLabel: 'ひらがな' },
  { id: 'katakana', label: 'Katakana', jpLabel: 'カタカナ' },
  { id: 'kanji', label: 'Kanji (N5/N4)', jpLabel: 'かんじ' },
  { id: 'vocabulary', label: 'Kosakata (Vocabulary)', jpLabel: 'ごい' },
  { id: 'grammar', label: 'Tata Bahasa (Grammar)', jpLabel: 'ぶんぽう' },
  { id: 'reading', label: 'Membaca (Reading)', jpLabel: 'どっかい' },
  { id: 'conversation', label: 'Percakapan (Conversation)', jpLabel: 'かいわ' },
  { id: 'writing', label: 'Latihan Menulis (Writing)', jpLabel: 'かきかた' },
  { id: 'culture', label: 'Budaya Jepang (Culture)', jpLabel: 'ぶんか' },
  { id: 'jlpt', label: 'Persiapan & Ujian JLPT', jpLabel: 'じぇーえるぴーてぃー' },
  { id: 'general', label: 'Belajar Umum (General)', jpLabel: 'べんきょう' },
];

export const POMODORO_PRESETS = [15, 25, 45, 60];

export function generateSessionId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `sess_${crypto.randomUUID()}`;
  }
  return `sess_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

/**
 * Pure timestamp-based elapsed milliseconds calculator (immune to setInterval throttling).
 */
export function getSnapshotElapsedMs(snapshot: ActiveTimerSnapshot, nowMs: number = Date.now()): number {
  if (snapshot.status === 'running' && snapshot.runningSinceMs !== null) {
    return snapshot.accumulatedMs + Math.max(0, nowMs - snapshot.runningSinceMs);
  }
  return snapshot.accumulatedMs;
}

export function startTimerSnapshot(
  mode: TimerMode,
  category: StudyCategoryId,
  plannedMinutes: number,
  timeZone: string,
  nowMs: number = Date.now(),
): ActiveTimerSnapshot {
  return {
    sessionId: generateSessionId(),
    mode,
    category,
    plannedDurationSeconds: mode === 'pomodoro' ? Math.max(60, Math.round(plannedMinutes * 60)) : 0,
    startedAtMs: nowMs,
    runningSinceMs: nowMs,
    accumulatedMs: 0,
    status: 'running',
    timeZone,
  };
}

export function pauseTimerSnapshot(
  snapshot: ActiveTimerSnapshot,
  reason: 'manual' | 'background' | 'idle' = 'manual',
  nowMs: number = Date.now(),
): ActiveTimerSnapshot {
  if (snapshot.status === 'paused') return snapshot;
  const elapsed = getSnapshotElapsedMs(snapshot, nowMs);
  return {
    ...snapshot,
    accumulatedMs: elapsed,
    runningSinceMs: null,
    status: 'paused',
    pausedReason: reason,
  };
}

export function resumeTimerSnapshot(
  snapshot: ActiveTimerSnapshot,
  nowMs: number = Date.now(),
): ActiveTimerSnapshot {
  if (snapshot.status === 'running') return snapshot;
  return {
    ...snapshot,
    runningSinceMs: nowMs,
    status: 'running',
    pausedReason: undefined,
  };
}

export function finalizeTimerSnapshot(
  snapshot: ActiveTimerSnapshot,
  completed: boolean,
  nowMs: number = Date.now(),
): StudySession | null {
  const rawMs = getSnapshotElapsedMs(snapshot, nowMs);
  const cappedMs =
    snapshot.mode === 'pomodoro' && snapshot.plannedDurationSeconds > 0
      ? Math.min(rawMs, snapshot.plannedDurationSeconds * 1000)
      : rawMs;
  const focusedSeconds = Math.round(cappedMs / 1000);

  if (focusedSeconds < 1) {
    return null;
  }

  return {
    id: snapshot.sessionId,
    category: snapshot.category,
    mode: snapshot.mode,
    plannedDurationSeconds:
      snapshot.mode === 'pomodoro' ? snapshot.plannedDurationSeconds : undefined,
    startTimestamp: new Date(snapshot.startedAtMs).toISOString(),
    endTimestamp: new Date(nowMs).toISOString(),
    focusedSeconds,
    completed,
    timeZone: snapshot.timeZone,
    dateKey: getLocalDateKey(nowMs, snapshot.timeZone),
    source: 'timer',
  };
}

export type StatsRangeFilter = 'today' | '7d' | '30d' | 'all';

export interface StudyStatistics {
  totalSeconds: number;
  todaySeconds: number;
  thisWeekSeconds: number;
  thisMonthSeconds: number;
  dailyAverageSeconds: number;
  longestSessionSeconds: number;
  completedSessionsCount: number;
  byCategory: { category: StudyCategoryId; label: string; seconds: number; pct: number }[];
  filteredSessions: StudySession[];
}

export function computeStudyStatistics(
  sessions: StudySession[],
  range: StatsRangeFilter,
  timeZone: string,
  now: Date = new Date(),
): StudyStatistics {
  const todayKey = getLocalDateKey(now, timeZone);
  const last7Set = new Set(getLastNDaysKeys(todayKey, 7));
  const last30Set = new Set(getLastNDaysKeys(todayKey, 30));
  const thisMonthPrefix = getMonthPrefix(todayKey);

  let todaySeconds = 0;
  let thisWeekSeconds = 0;
  let thisMonthSeconds = 0;

  for (const s of sessions) {
    if (s.dateKey === todayKey) todaySeconds += s.focusedSeconds;
    if (last7Set.has(s.dateKey)) thisWeekSeconds += s.focusedSeconds;
    if (getMonthPrefix(s.dateKey) === thisMonthPrefix) thisMonthSeconds += s.focusedSeconds;
  }

  const filteredSessions = sessions.filter((s) => {
    if (range === 'today') return s.dateKey === todayKey;
    if (range === '7d') return last7Set.has(s.dateKey);
    if (range === '30d') return last30Set.has(s.dateKey);
    return true;
  });

  const totalSeconds = filteredSessions.reduce((acc, s) => acc + s.focusedSeconds, 0);
  const longestSessionSeconds = filteredSessions.reduce(
    (max, s) => Math.max(max, s.focusedSeconds),
    0,
  );
  const completedSessionsCount = filteredSessions.filter((s) => s.completed).length;

  const uniqueDays = new Set(filteredSessions.map((s) => s.dateKey)).size;
  const divisor =
    range === 'today' ? 1 : range === '7d' ? 7 : range === '30d' ? 30 : Math.max(1, uniqueDays);
  const dailyAverageSeconds = Math.round(totalSeconds / divisor);

  const catTotals: Record<StudyCategoryId, number> = {
    hiragana: 0,
    katakana: 0,
    kanji: 0,
    vocabulary: 0,
    grammar: 0,
    reading: 0,
    conversation: 0,
    writing: 0,
    culture: 0,
    jlpt: 0,
    general: 0,
  };
  for (const s of filteredSessions) {
    catTotals[s.category] = (catTotals[s.category] ?? 0) + s.focusedSeconds;
  }

  const byCategory = STUDY_CATEGORIES.map((c) => ({
    category: c.id,
    label: c.label,
    seconds: catTotals[c.id],
    pct: totalSeconds > 0 ? Math.round((catTotals[c.id] / totalSeconds) * 100) : 0,
  })).sort((a, b) => b.seconds - a.seconds);

  return {
    totalSeconds,
    todaySeconds,
    thisWeekSeconds,
    thisMonthSeconds,
    dailyAverageSeconds,
    longestSessionSeconds,
    completedSessionsCount,
    byCategory,
    filteredSessions,
  };
}
