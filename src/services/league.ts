import type { FriendLeagueEntry, LeagueProfile, StudySession } from '../types';
import { getCurrentWeekKeys, getLocalDateKey, getMonthPrefix } from './dateUtils';

/**
 * Fair Competition Rule:
 * Maximum focused minutes counted toward leaderboard ranking per local calendar day.
 * Actual total study minutes are always preserved and shown separately.
 */
export const DAILY_LEADERBOARD_CAP_MINUTES = 180;

export type LeaguePeriod = 'daily' | 'weekly' | 'monthly';

export interface LeagueMetrics {
  todayKey: string;
  actualDailyMinutes: number;
  actualWeeklyMinutes: number;
  actualMonthlyMinutes: number;
  cappedDailyMinutes: number;
  cappedWeeklyMinutes: number;
  cappedMonthlyMinutes: number;
  completedSessions: number;
  dailyCapReached: boolean;
}

export interface RankedParticipant {
  id: string;
  displayName: string;
  avatarSeal: string;
  isCurrentUser: boolean;
  countedMinutes: number;
  actualMinutes?: number;
  completedSessions: number;
  lessonsCompleted: number;
  rank: number;
}

/**
 * Computes deduplicated, daily-capped fair-competition leaderboard minutes from verified sessions.
 */
export function computeFairLeagueMetrics(
  sessions: StudySession[],
  timeZone: string,
  now: Date = new Date(),
): LeagueMetrics {
  const todayKey = getLocalDateKey(now, timeZone);
  const weekSet = new Set(getCurrentWeekKeys(todayKey));
  const monthPrefix = getMonthPrefix(todayKey);

  // Deduplicate by session id & only accept valid completed/recorded sessions
  const seenIds = new Set<string>();
  const validSessions: StudySession[] = [];
  for (const s of sessions) {
    if (!s.id || seenIds.has(s.id)) continue;
    if (s.focusedSeconds <= 0 || !s.completed) continue;
    seenIds.add(s.id);
    validSessions.push(s);
  }

  // Group seconds by local dateKey first so the 180 min/day cap applies accurately per calendar day
  const byDaySec: Record<string, number> = {};
  for (const s of validSessions) {
    byDaySec[s.dateKey] = (byDaySec[s.dateKey] ?? 0) + s.focusedSeconds;
  }

  let actualDailySec = 0;
  let actualWeeklySec = 0;
  let actualMonthlySec = 0;
  let cappedDailyMin = 0;
  let cappedWeeklyMin = 0;
  let cappedMonthlyMin = 0;

  for (const [dateKey, sec] of Object.entries(byDaySec)) {
    const actualMin = Math.floor(sec / 60);
    const cappedMin = Math.min(DAILY_LEADERBOARD_CAP_MINUTES, actualMin);

    if (dateKey === todayKey) {
      actualDailySec += sec;
      cappedDailyMin += cappedMin;
    }
    if (weekSet.has(dateKey)) {
      actualWeeklySec += sec;
      cappedWeeklyMin += cappedMin;
    }
    if (getMonthPrefix(dateKey) === monthPrefix) {
      actualMonthlySec += sec;
      cappedMonthlyMin += cappedMin;
    }
  }

  const actualDailyMinutes = Math.floor(actualDailySec / 60);
  return {
    todayKey,
    actualDailyMinutes,
    actualWeeklyMinutes: Math.floor(actualWeeklySec / 60),
    actualMonthlyMinutes: Math.floor(actualMonthlySec / 60),
    cappedDailyMinutes: cappedDailyMin,
    cappedWeeklyMinutes: cappedWeeklyMin,
    cappedMonthlyMinutes: cappedMonthlyMin,
    completedSessions: validSessions.length,
    dailyCapReached: actualDailyMinutes > DAILY_LEADERBOARD_CAP_MINUTES,
  };
}

/**
 * Ranks only real opted-in user + real imported friends (ZERO fake or synthetic leaderboard entries).
 */
export function buildLeagueRanking(
  profile: LeagueProfile,
  userMetrics: LeagueMetrics,
  userLessonsCompleted: number,
  period: LeaguePeriod,
): RankedParticipant[] {
  if (!profile.optedIn) return [];

  const userCounted =
    period === 'daily'
      ? userMetrics.cappedDailyMinutes
      : period === 'weekly'
        ? userMetrics.cappedWeeklyMinutes
        : userMetrics.cappedMonthlyMinutes;
  const userActual =
    period === 'daily'
      ? userMetrics.actualDailyMinutes
      : period === 'weekly'
        ? userMetrics.actualWeeklyMinutes
        : userMetrics.actualMonthlyMinutes;

  const entries: Omit<RankedParticipant, 'rank'>[] = [
    {
      id: 'self',
      displayName: profile.displayName || 'Pembelajar Koto',
      avatarSeal: profile.avatarSeal || '道',
      isCurrentUser: true,
      countedMinutes: userCounted,
      actualMinutes: userActual,
      completedSessions: userMetrics.completedSessions,
      lessonsCompleted: userLessonsCompleted,
    },
  ];

  const currentWeekSet = new Set(getCurrentWeekKeys(userMetrics.todayKey));
  const currentMonth = getMonthPrefix(userMetrics.todayKey);

  // Include real imported friends only if their snapshot belongs to the active period (respects daily/weekly/monthly resets)
  for (const friend of profile.friends) {
    const counted =
      period === 'daily'
        ? friend.periodDateKey === userMetrics.todayKey
          ? Math.min(DAILY_LEADERBOARD_CAP_MINUTES, friend.dailyMinutes)
          : 0
        : period === 'weekly'
          ? currentWeekSet.has(friend.periodDateKey)
            ? Math.min(DAILY_LEADERBOARD_CAP_MINUTES * 7, friend.weeklyMinutes)
            : 0
          : getMonthPrefix(friend.periodDateKey) === currentMonth
            ? Math.min(DAILY_LEADERBOARD_CAP_MINUTES * 31, friend.monthlyMinutes)
            : 0;

    entries.push({
      id: friend.id,
      displayName: friend.displayName,
      avatarSeal: friend.avatarSeal,
      isCurrentUser: false,
      countedMinutes: counted,
      completedSessions: friend.completedSessions,
      lessonsCompleted: friend.lessonsCompleted,
    });
  }

  entries.sort((a, b) => {
    if (b.countedMinutes !== a.countedMinutes) return b.countedMinutes - a.countedMinutes;
    return b.lessonsCompleted - a.lessonsCompleted;
  });

  return entries.map((entry, idx) => ({
    ...entry,
    rank: idx + 1,
  }));
}

/**
 * Exports a privacy-safe League Share Code (contains ONLY display name, seal, capped minutes & counts — NO email, NO user ID).
 */
export function createLeagueShareCard(
  profile: LeagueProfile,
  metrics: LeagueMetrics,
  lessonsCompleted: number,
): string {
  const payload = {
    type: 'kotomichi-league-card-v2',
    displayName: profile.displayName.slice(0, 32),
    avatarSeal: profile.avatarSeal.slice(0, 2),
    dailyMinutes: metrics.cappedDailyMinutes,
    weeklyMinutes: metrics.cappedWeeklyMinutes,
    monthlyMinutes: metrics.cappedMonthlyMinutes,
    completedSessions: metrics.completedSessions,
    lessonsCompleted,
    periodDateKey: metrics.todayKey,
  };
  return JSON.stringify(payload);
}

const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

export function parseFriendLeagueCard(
  rawText: string,
): { ok: boolean; entry?: FriendLeagueEntry; error?: string } {
  if (!rawText || rawText.length > 4096) {
    return { ok: false, error: 'Kode kartu teman kosong atau terlalu besar.' };
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    return { ok: false, error: 'Format kartu teman tidak valid (harus JSON dari Koto Study League).' };
  }
  if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
    return { ok: false, error: 'Struktur data tidak valid.' };
  }
  const obj = parsed as Record<string, unknown>;
  for (const k of Object.keys(obj)) {
    if (FORBIDDEN_KEYS.has(k)) {
      return { ok: false, error: 'Properti tidak aman terdeteksi.' };
    }
  }
  if (obj.type !== 'kotomichi-league-card-v2') {
    return { ok: false, error: 'Bukan kartu resmi Koto Study League.' };
  }
  if (typeof obj.displayName !== 'string' || !obj.displayName.trim()) {
    return { ok: false, error: 'Nama tampilan tidak valid.' };
  }
  if (typeof obj.periodDateKey !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(obj.periodDateKey)) {
    return { ok: false, error: 'Tanggal periode tidak valid.' };
  }
  // Reject email-like display names to enforce privacy
  if (obj.displayName.includes('@')) {
    return { ok: false, error: 'Demi privasi, jangan gunakan alamat email sebagai nama tampilan.' };
  }

  const num = (v: unknown, max: number) =>
    typeof v === 'number' && Number.isFinite(v) ? Math.max(0, Math.min(max, Math.floor(v))) : 0;

  return {
    ok: true,
    entry: {
      id: `friend_${obj.displayName.trim().toLowerCase().replace(/[^a-z0-9]/g, '')}_${obj.periodDateKey}`,
      displayName: obj.displayName.trim().slice(0, 32),
      avatarSeal: typeof obj.avatarSeal === 'string' && obj.avatarSeal.trim() ? obj.avatarSeal.trim().slice(0, 2) : '学',
      dailyMinutes: num(obj.dailyMinutes, DAILY_LEADERBOARD_CAP_MINUTES),
      weeklyMinutes: num(obj.weeklyMinutes, DAILY_LEADERBOARD_CAP_MINUTES * 7),
      monthlyMinutes: num(obj.monthlyMinutes, DAILY_LEADERBOARD_CAP_MINUTES * 31),
      completedSessions: num(obj.completedSessions, 5000),
      lessonsCompleted: num(obj.lessonsCompleted, 500),
      periodDateKey: obj.periodDateKey,
      importedAt: new Date().toISOString(),
    },
  };
}

export function validateDisplayName(name: string): { valid: boolean; reason?: string } {
  const trimmed = name.trim();
  if (trimmed.length < 2) {
    return { valid: false, reason: 'Nama tampilan minimal 2 karakter.' };
  }
  if (trimmed.length > 32) {
    return { valid: false, reason: 'Nama tampilan maksimal 32 karakter.' };
  }
  if (trimmed.includes('@')) {
    return { valid: false, reason: 'Demi privasi, jangan gunakan alamat email sebagai nama tampilan.' };
  }
  return { valid: true };
}

