import type { DailyActivity, StudySession } from '../types';
import {
  addDaysToDateKey,
  getCurrentWeekKeys,
  getLastNDaysKeys,
  getLocalDateKey,
  getMonthPrefix,
  getWeekdayNameId,
  getWeekdayShortId,
} from './dateUtils';

export interface DayFocusSummary {
  dateKey: string;
  focusedSeconds: number;
  focusedMinutes: number;
  qualified: boolean;
  intensity: 0 | 1 | 2 | 3; // 0=none, 1=short, 2=target met, 3=exceeded (>=150%)
}

export interface StreakSummary {
  todayKey: string;
  targetMinutes: number;
  todayFocusedSeconds: number;
  todayFocusedMinutes: number;
  todayProgressPct: number;
  todayQualified: boolean;
  currentStreak: number;
  longestStreak: number;
  totalActiveDays: number;
  totalQualifiedDays: number;
  totalFocusedSeconds: number;
  lastStudyDateKey: string | null;
  weeklyCalendar: {
    dateKey: string;
    dayName: string;
    dayShort: string;
    focusedMinutes: number;
    status: 'completed' | 'partial' | 'today' | 'missed' | 'upcoming';
  }[];
}

export interface StreakAchievement {
  id: string;
  title: string;
  description: string;
  category: 'streak' | 'hours' | 'consistency';
  unlocked: boolean;
  progressLabel: string;
}

/**
 * Aggregates focused study seconds per local dateKey from verified StudySessions
 * and measurable active-learning seconds stored in activityLog (never page visits).
 */
export function buildDailySecondsMap(
  studySessions: StudySession[],
  activityLog: Record<string, DailyActivity>,
): Record<string, number> {
  const map: Record<string, number> = {};

  for (const session of studySessions) {
    if (!session.dateKey || session.focusedSeconds <= 0) continue;
    map[session.dateKey] = (map[session.dateKey] ?? 0) + Math.round(session.focusedSeconds);
  }

  for (const [dateKey, log] of Object.entries(activityLog)) {
    const extraPracticeSec = Math.max(0, Math.round(log.focusedSeconds ?? 0));
    if (extraPracticeSec > 0) {
      map[dateKey] = (map[dateKey] ?? 0) + extraPracticeSec;
    }
  }

  return map;
}

export function getIntensityLevel(focusedSeconds: number, targetMinutes: number): 0 | 1 | 2 | 3 {
  if (focusedSeconds <= 0) return 0;
  const targetSec = Math.max(60, targetMinutes * 60);
  if (focusedSeconds >= targetSec * 1.5) return 3;
  if (focusedSeconds >= targetSec) return 2;
  return 1;
}

export function computeStreakSummary(
  studySessions: StudySession[],
  activityLog: Record<string, DailyActivity>,
  targetMinutes: number,
  timeZone: string,
  now: Date = new Date(),
): StreakSummary {
  const todayKey = getLocalDateKey(now, timeZone);
  const dailyMap = buildDailySecondsMap(studySessions, activityLog);
  const targetSec = Math.max(60, targetMinutes * 60);

  const allActiveDates = Object.keys(dailyMap)
    .filter((k) => dailyMap[k] > 0 && k <= todayKey)
    .sort();

  const qualifiedDates = allActiveDates.filter((k) => dailyMap[k] >= targetSec);
  const qualifiedSet = new Set(qualifiedDates);

  // Current streak: counts backwards from today if today is qualified,
  // or backwards from yesterday if user hasn't finished today's target yet (non-punitive during the day).
  let currentStreak = 0;
  let cursor = qualifiedSet.has(todayKey) ? todayKey : addDaysToDateKey(todayKey, -1);
  while (qualifiedSet.has(cursor)) {
    currentStreak++;
    cursor = addDaysToDateKey(cursor, -1);
  }

  // Longest streak across entire recorded history
  let longestStreak = 0;
  let run = 0;
  for (let i = 0; i < qualifiedDates.length; i++) {
    if (i === 0) {
      run = 1;
    } else {
      const expectedNext = addDaysToDateKey(qualifiedDates[i - 1], 1);
      run = qualifiedDates[i] === expectedNext ? run + 1 : 1;
    }
    if (run > longestStreak) longestStreak = run;
  }

  const todayFocusedSeconds = dailyMap[todayKey] ?? 0;
  const todayFocusedMinutes = Math.floor(todayFocusedSeconds / 60);
  const todayProgressPct = Math.min(100, Math.round((todayFocusedSeconds / targetSec) * 100));
  const todayQualified = todayFocusedSeconds >= targetSec;

  const totalFocusedSeconds = allActiveDates.reduce((acc, k) => acc + dailyMap[k], 0);
  const lastStudyDateKey = allActiveDates.length > 0 ? allActiveDates[allActiveDates.length - 1] : null;

  // Weekly Mon-Sun calendar
  const weekKeys = getCurrentWeekKeys(todayKey);
  const weeklyCalendar = weekKeys.map((dateKey) => {
    const sec = dailyMap[dateKey] ?? 0;
    const mins = Math.floor(sec / 60);
    let status: 'completed' | 'partial' | 'today' | 'missed' | 'upcoming';
    if (dateKey > todayKey) {
      status = 'upcoming';
    } else if (sec >= targetSec) {
      status = 'completed';
    } else if (dateKey === todayKey) {
      status = 'today';
    } else if (sec > 0) {
      status = 'partial';
    } else {
      status = 'missed';
    }
    return {
      dateKey,
      dayName: getWeekdayNameId(dateKey),
      dayShort: getWeekdayShortId(dateKey),
      focusedMinutes: mins,
      status,
    };
  });

  return {
    todayKey,
    targetMinutes,
    todayFocusedSeconds,
    todayFocusedMinutes,
    todayProgressPct,
    todayQualified,
    currentStreak,
    longestStreak,
    totalActiveDays: allActiveDates.length,
    totalQualifiedDays: qualifiedDates.length,
    totalFocusedSeconds,
    lastStudyDateKey,
    weeklyCalendar,
  };
}

/**
 * Generates GitHub-style activity heatmap data for the last N days (default 84 days = 12 weeks).
 */
export function buildActivityHeatmap(
  studySessions: StudySession[],
  activityLog: Record<string, DailyActivity>,
  targetMinutes: number,
  timeZone: string,
  days = 84,
  now: Date = new Date(),
): DayFocusSummary[] {
  const todayKey = getLocalDateKey(now, timeZone);
  const dailyMap = buildDailySecondsMap(studySessions, activityLog);
  const targetSec = Math.max(60, targetMinutes * 60);

  return getLastNDaysKeys(todayKey, days).map((dateKey) => {
    const focusedSeconds = dailyMap[dateKey] ?? 0;
    return {
      dateKey,
      focusedSeconds,
      focusedMinutes: Math.floor(focusedSeconds / 60),
      qualified: focusedSeconds >= targetSec,
      intensity: getIntensityLevel(focusedSeconds, targetMinutes),
    };
  });
}

/**
 * Computes all 11 official Koto V2 Streak & Study Time Achievements strictly from validated data.
 */
export function computeStreakAchievements(
  summary: StreakSummary,
  studySessions: StudySession[],
  activityLog: Record<string, DailyActivity>,
  targetMinutes: number,
): StreakAchievement[] {
  const dailyMap = buildDailySecondsMap(studySessions, activityLog);
  const targetSec = Math.max(60, targetMinutes * 60);

  // Check Monthly Consistency: >= 20 qualified days in any single calendar month
  const monthCounts: Record<string, number> = {};
  for (const [k, sec] of Object.entries(dailyMap)) {
    if (sec >= targetSec) {
      const m = getMonthPrefix(k);
      monthCounts[m] = (monthCounts[m] ?? 0) + 1;
    }
  }
  const bestMonthQualifiedDays = Math.max(0, ...Object.values(monthCounts));
  const totalHours = summary.totalFocusedSeconds / 3600;

  return [
    {
      id: 'ach-first-day',
      title: 'Hari Belajar Pertama',
      description: 'Menyelesaikan target belajar harian pertama Anda.',
      category: 'streak',
      unlocked: summary.totalQualifiedDays >= 1,
      progressLabel: `${Math.min(1, summary.totalQualifiedDays)}/1 hari`,
    },
    {
      id: 'ach-3-day',
      title: 'Streak 3 Hari',
      description: 'Mencapai target belajar 3 hari berturut-turut.',
      category: 'streak',
      unlocked: summary.longestStreak >= 3,
      progressLabel: `${Math.min(3, summary.longestStreak)}/3 hari`,
    },
    {
      id: 'ach-7-day',
      title: 'Streak 7 Hari',
      description: 'Konsisten menyelesaikan target belajar selama 1 minggu penuh.',
      category: 'streak',
      unlocked: summary.longestStreak >= 7,
      progressLabel: `${Math.min(7, summary.longestStreak)}/7 hari`,
    },
    {
      id: 'ach-14-day',
      title: 'Streak 14 Hari',
      description: 'Dua minggu penuh membangun kebiasaan belajar bahasa Jepang.',
      category: 'streak',
      unlocked: summary.longestStreak >= 14,
      progressLabel: `${Math.min(14, summary.longestStreak)}/14 hari`,
    },
    {
      id: 'ach-30-day',
      title: 'Streak 30 Hari',
      description: 'Satu bulan berturut-turut memenuhi target harian.',
      category: 'streak',
      unlocked: summary.longestStreak >= 30,
      progressLabel: `${Math.min(30, summary.longestStreak)}/30 hari`,
    },
    {
      id: 'ach-60-day',
      title: 'Streak 60 Hari',
      description: 'Dua bulan disiplin belajar secara beruntun.',
      category: 'streak',
      unlocked: summary.longestStreak >= 60,
      progressLabel: `${Math.min(60, summary.longestStreak)}/60 hari`,
    },
    {
      id: 'ach-100-day',
      title: 'Streak 100 Hari',
      description: 'Pencapaian luar biasa: 100 hari berturut-turut belajar Jepang.',
      category: 'streak',
      unlocked: summary.longestStreak >= 100,
      progressLabel: `${Math.min(100, summary.longestStreak)}/100 hari`,
    },
    {
      id: 'ach-monthly',
      title: 'Konsistensi Bulanan',
      description: 'Mencapai target harian minimal 20 hari dalam satu bulan kalender.',
      category: 'consistency',
      unlocked: bestMonthQualifiedDays >= 20,
      progressLabel: `${Math.min(20, bestMonthQualifiedDays)}/20 hari`,
    },
    {
      id: 'ach-5-hours',
      title: '5 Jam Fokus Pertama',
      description: 'Mengumpulkan total 5 jam waktu belajar terfokus.',
      category: 'hours',
      unlocked: totalHours >= 5,
      progressLabel: `${Math.min(5, totalHours).toFixed(1)}/5 jam`,
    },
    {
      id: 'ach-10-hours',
      title: '10 Jam Fokus Pertama',
      description: 'Mengumpulkan total 10 jam waktu belajar terfokus.',
      category: 'hours',
      unlocked: totalHours >= 10,
      progressLabel: `${Math.min(10, totalHours).toFixed(1)}/10 jam`,
    },
    {
      id: 'ach-50-hours',
      title: '50 Jam Belajar Terfokus',
      description: 'Dedikasi jangka panjang: 50 jam belajar bahasa Jepang.',
      category: 'hours',
      unlocked: totalHours >= 50,
      progressLabel: `${Math.min(50, totalHours).toFixed(1)}/50 jam`,
    },
  ];
}

export type FlameState = 'blazing' | 'kindling' | 'ready';

export function resolveFlameState(
  currentStreak: number,
  todayQualified: boolean,
  todayFocusedSeconds: number,
): FlameState {
  if (todayQualified) return 'blazing';
  if (currentStreak > 0 || todayFocusedSeconds > 0) return 'kindling';
  return 'ready';
}

export function getFlameRank(streak: number): { jp: string; romaji: string; label: string } {
  if (streak >= 100) return { jp: '不滅', romaji: 'Fumetsu', label: 'Api Abadi' };
  if (streak >= 30) return { jp: '烈火', romaji: 'Rekka', label: 'Kobaran Kuat' };
  if (streak >= 7) return { jp: '炎', romaji: 'Honō', label: 'Api Menyala' };
  if (streak >= 3) return { jp: '灯', romaji: 'Tomoshibi', label: 'Lentera Konsisten' };
  return { jp: '初火', romaji: 'Hatsubi', label: 'Percikan Awal' };
}

