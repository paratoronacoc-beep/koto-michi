import { describe, expect, it } from 'vitest';
import { addDaysToDateKey, getLocalDateKey } from '../services/dateUtils';
import {
  buildActivityHeatmap,
  computeStreakAchievements,
  computeStreakSummary,
} from '../services/streak';
import {
  computeStudyStatistics,
  finalizeTimerSnapshot,
  getSnapshotElapsedMs,
  pauseTimerSnapshot,
  resumeTimerSnapshot,
  startTimerSnapshot,
} from '../services/timer';
import {
  buildLeagueRanking,
  computeFairLeagueMetrics,
  createLeagueShareCard,
  DAILY_LEADERBOARD_CAP_MINUTES,
  parseFriendLeagueCard,
  validateDisplayName,
} from '../services/league';
import {
  BACKUP_V1_KEY,
  CURRENT_SCHEMA_VERSION,
  migrateProgressState,
} from '../services/migration';
import { validateAndParseImport } from '../services/dataTransfer';
import { createInitialCard } from '../services/srs';
import type { LeagueProfile, StudySession } from '../types';

function makeSession(
  id: string,
  dateKey: string,
  focusedSeconds: number,
  category: StudySession['category'] = 'vocabulary',
  completed = true,
): StudySession {
  return {
    id,
    category,
    mode: 'pomodoro',
    startTimestamp: `${dateKey}T09:00:00.000Z`,
    endTimestamp: `${dateKey}T09:25:00.000Z`,
    focusedSeconds,
    completed,
    timeZone: 'Asia/Jakarta',
    dateKey,
    source: 'timer',
  };
}

describe('Local Calendar Date & Timezone Boundary', () => {
  it('resolves the same UTC instant to distinct local calendar dates across timezones', () => {
    const instant = new Date('2026-12-23T18:30:00.000Z');
    expect(getLocalDateKey(instant, 'Asia/Jakarta')).toBe('2026-12-24');
    expect(getLocalDateKey(instant, 'Asia/Tokyo')).toBe('2026-12-24');
    expect(getLocalDateKey(instant, 'America/Los_Angeles')).toBe('2026-12-23');
    expect(getLocalDateKey(instant, 'UTC')).toBe('2026-12-23');
  });

  it('performs pure calendar date arithmetic cleanly across month and leap-year boundaries', () => {
    expect(addDaysToDateKey('2026-12-31', 1)).toBe('2027-01-01');
    expect(addDaysToDateKey('2026-03-01', -1)).toBe('2026-02-28');
    expect(addDaysToDateKey('2024-03-01', -1)).toBe('2024-02-29');
  });
});

describe('Streak System & 11 Verified Achievements', () => {
  const tz = 'Asia/Jakarta';
  const now = new Date('2026-12-23T10:00:00+07:00');

  it('requires meeting daily target (not just opening the app) and sums multiple sessions', () => {
    const empty = computeStreakSummary([], {}, 15, tz, now);
    expect(empty.currentStreak).toBe(0);
    expect(empty.todayQualified).toBe(false);

    const sessions = [
      makeSession('s1', '2026-12-23', 8 * 60, 'hiragana'),
      makeSession('s2', '2026-12-23', 8 * 60, 'vocabulary'),
    ];
    const summary = computeStreakSummary(sessions, {}, 15, tz, now);
    expect(summary.todayQualified).toBe(true);
    expect(summary.todayFocusedMinutes).toBe(16);
    expect(summary.currentStreak).toBe(1);
    expect(summary.longestStreak).toBe(1);
  });

  it('tracks consecutive days, preserves longest streak, and resets current streak after missing a full day', () => {
    const twoDays = [
      makeSession('s1', '2026-12-22', 15 * 60),
      makeSession('s2', '2026-12-23', 20 * 60),
    ];
    const res2 = computeStreakSummary(twoDays, {}, 15, tz, now);
    expect(res2.currentStreak).toBe(2);
    expect(res2.longestStreak).toBe(2);

    const missedGap = [
      makeSession('a1', '2026-12-19', 20 * 60),
      makeSession('a2', '2026-12-20', 20 * 60),
      makeSession('a3', '2026-12-21', 20 * 60),
    ];
    const resGap = computeStreakSummary(missedGap, {}, 15, tz, now);
    expect(resGap.currentStreak).toBe(0);
    expect(resGap.longestStreak).toBe(3);
  });

  it('does not prematurely punish streak earlier in the day if yesterday was completed', () => {
    const yesterdayDone = [
      makeSession('y1', '2026-12-21', 15 * 60),
      makeSession('y2', '2026-12-22', 15 * 60),
    ];
    const res = computeStreakSummary(yesterdayDone, {}, 15, tz, now);
    expect(res.todayQualified).toBe(false);
    expect(res.currentStreak).toBe(2);
  });

  it('builds GitHub-style intensity levels (0..3) and unlocks all 11 achievements strictly from real data', () => {
    const sessions: StudySession[] = [];
    // 7 consecutive qualified days × 50 min = 350 min (> 5 hours!)
    for (let i = 0; i < 7; i++) {
      const key = addDaysToDateKey('2026-12-23', -i);
      sessions.push(makeSession(`d-${i}`, key, 50 * 60));
    }
    const summary = computeStreakSummary(sessions, {}, 15, tz, now);
    const heatmap = buildActivityHeatmap(sessions, {}, 15, tz, 14, now);
    expect(heatmap).toHaveLength(14);
    expect(heatmap[heatmap.length - 1].intensity).toBe(3);

    const achievements = computeStreakAchievements(summary, sessions, {}, 15);
    expect(achievements).toHaveLength(11);

    const byId = new Map(achievements.map((a) => [a.id, a.unlocked]));
    expect(byId.get('ach-first-day')).toBe(true);
    expect(byId.get('ach-3-day')).toBe(true);
    expect(byId.get('ach-7-day')).toBe(true);
    expect(byId.get('ach-14-day')).toBe(false);
    expect(byId.get('ach-30-day')).toBe(false);
    expect(byId.get('ach-60-day')).toBe(false);
    expect(byId.get('ach-100-day')).toBe(false);
    expect(byId.get('ach-monthly')).toBe(false);
    expect(byId.get('ach-5-hours')).toBe(true);
    expect(byId.get('ach-10-hours')).toBe(false);
    expect(byId.get('ach-50-hours')).toBe(false);
  });
});

describe('Focus Timer & Study Statistics Engine', () => {
  it('computes accurate timestamp elapsed duration across start, pause, background pause, resume, reload, and finish', () => {
    const t0 = 1_700_000_000_000;
    const snap1 = startTimerSnapshot('stopwatch', 'hiragana', 0, 'Asia/Jakarta', t0);
    expect(getSnapshotElapsedMs(snap1, t0 + 90_000)).toBe(90_000);

    const pausedBg = pauseTimerSnapshot(snap1, 'background', t0 + 90_000);
    expect(pausedBg.status).toBe('paused');
    expect(pausedBg.pausedReason).toBe('background');
    expect(getSnapshotElapsedMs(pausedBg, t0 + 390_000)).toBe(90_000);

    const restored = JSON.parse(JSON.stringify(pausedBg));
    const resumed = resumeTimerSnapshot(restored, t0 + 400_000);
    const session = finalizeTimerSnapshot(resumed, true, t0 + 460_000);
    expect(session).not.toBeNull();
    expect(session!.focusedSeconds).toBe(150);
    expect(session!.category).toBe('hiragana');
    expect(session!.completed).toBe(true);
  });

  it('computes category breakdown and range filters (today, 7d, 30d, all) accurately', () => {
    const now = new Date('2026-12-23T12:00:00+07:00');
    const sessions = [
      makeSession('c1', '2026-12-23', 1500, 'hiragana'),
      makeSession('c2', '2026-12-23', 900, 'vocabulary'),
      makeSession('c3', '2026-12-20', 1800, 'culture'),
      makeSession('c4', '2026-11-10', 3600, 'writing'),
    ];

    const todayStats = computeStudyStatistics(sessions, 'today', 'Asia/Jakarta', now);
    expect(todayStats.totalSeconds).toBe(2400);
    expect(todayStats.byCategory[0].category).toBe('hiragana');

    const weekStats = computeStudyStatistics(sessions, '7d', 'Asia/Jakarta', now);
    expect(weekStats.totalSeconds).toBe(4200);

    const allStats = computeStudyStatistics(sessions, 'all', 'Asia/Jakarta', now);
    expect(allStats.totalSeconds).toBe(7800);
    expect(allStats.longestSessionSeconds).toBe(3600);
    expect(allStats.completedSessionsCount).toBe(4);
  });
});

describe('Koto Study League — Fair Competition, Resets & Privacy', () => {
  const tz = 'Asia/Jakarta';
  const now = new Date('2026-12-23T12:00:00+07:00'); // Wednesday

  it('validates display names and blocks email addresses for privacy', () => {
    expect(validateDisplayName('Sakura').valid).toBe(true);
    expect(validateDisplayName('user@example.com').valid).toBe(false);
    expect(validateDisplayName('A').valid).toBe(false);
  });

  it('caps daily leaderboard credit at 180 minutes while showing actual minutes separately and deduplicating session IDs', () => {
    const sessions = [
      makeSession('dup-1', '2026-12-23', 120 * 60),
      makeSession('dup-1', '2026-12-23', 120 * 60), // duplicate ID must be ignored
      makeSession('extra-2', '2026-12-23', 120 * 60), // total actual = 240m
    ];
    const metrics = computeFairLeagueMetrics(sessions, tz, now);
    expect(metrics.actualDailyMinutes).toBe(240);
    expect(metrics.cappedDailyMinutes).toBe(DAILY_LEADERBOARD_CAP_MINUTES);
    expect(metrics.cappedDailyMinutes).toBe(180);
    expect(metrics.dailyCapReached).toBe(true);
    expect(metrics.completedSessions).toBe(2);
  });

  it('returns zero fake entries when opted out, handles friend cards, and respects daily/weekly/monthly resets', () => {
    const optedOut: LeagueProfile = { optedIn: false, displayName: 'Pelajar Koto', avatarSeal: '道', friends: [] };
    const metrics = computeFairLeagueMetrics([makeSession('s1', '2026-12-23', 45 * 60)], tz, now);
    expect(buildLeagueRanking(optedOut, metrics, 5, 'daily')).toHaveLength(0);

    // Export a valid friend card from yesterday (2026-12-22, same ISO week as Wed Dec 23)
    const yesterday = new Date('2026-12-22T15:00:00+07:00');
    const friendProfile: LeagueProfile = { optedIn: true, displayName: 'Haru', avatarSeal: '春', friends: [] };
    const friendMetrics = computeFairLeagueMetrics([makeSession('f1', '2026-12-22', 90 * 60)], tz, yesterday);
    const friendCardJson = createLeagueShareCard(friendProfile, friendMetrics, 8);
    expect(friendCardJson).not.toContain('@');

    const parsed = parseFriendLeagueCard(friendCardJson);
    expect(parsed.ok).toBe(true);
    expect(parsed.entry!.displayName).toBe('Haru');

    const optedIn: LeagueProfile = {
      optedIn: true,
      displayName: 'Budi',
      avatarSeal: '道',
      friends: [parsed.entry!],
    };

    // On Daily ranking (Dec 23), friend card from Dec 22 resets to 0!
    const dailyBoard = buildLeagueRanking(optedIn, metrics, 5, 'daily');
    expect(dailyBoard).toHaveLength(2);
    expect(dailyBoard[0].displayName).toBe('Budi');
    expect(dailyBoard[0].rank).toBe(1);
    expect(dailyBoard[1].displayName).toBe('Haru');
    expect(dailyBoard[1].countedMinutes).toBe(0);

    // On Weekly ranking (same Mon–Sun week), Haru (90m) ranks #1 above Budi (45m)
    const weeklyBoard = buildLeagueRanking(optedIn, metrics, 5, 'weekly');
    expect(weeklyBoard[0].displayName).toBe('Haru');
    expect(weeklyBoard[0].countedMinutes).toBe(90);
    expect(weeklyBoard[1].displayName).toBe('Budi');
    expect(weeklyBoard[1].countedMinutes).toBe(45);

    // Reject prototype pollution and email cards
    expect(parseFriendLeagueCard('{"__proto__":{"x":1}}').ok).toBe(false);
    expect(parseFriendLeagueCard('{"type":"kotomichi-league-card-v2","displayName":"a@b.com","periodDateKey":"2026-12-23"}').ok).toBe(false);
  });
});

describe('Versioned Data Migration (V1 -> V2)', () => {
  it('migrates V1 progress non-destructively to V2, preserves all V1 data, and writes V1 backup', () => {
    localStorage.removeItem(BACKUP_V1_KEY);
    const v1State = {
      version: 1,
      srsCards: { 'h-a': createInitialCard('h-a', 'hiragana') },
      writingStats: {
        あ: { char: 'あ', attempts: 4, bestScore: 91, averageScore: 86, lastPracticed: '2026-12-20T10:00:00.000Z' },
      },
      completedLessons: ['lp-h-1'],
      completedCultureQuizzes: {
        'culture-horenso': { score: 2, total: 2, completedAt: '2026-12-20T10:00:00.000Z' },
      },
      activityLog: {
        '2026-12-20': {
          date: '2026-12-20',
          reviewsCompleted: 12,
          quizAnswered: 10,
          quizCorrect: 9,
          charactersWritten: 4,
          xpEarned: 180,
        },
      },
      totalXp: 420,
      lastVisited: { path: '/hiragana', label: 'Hiragana', timestamp: '2026-12-20T10:00:00.000Z' },
      selfIntroDraft: {
        name: 'Budi',
        originCity: 'Bandung',
        country: 'インドネシア',
        role: 'かいしゃいん',
        hobby: 'りょうりを すること',
        reason: 'にほんで はたらきたいからです',
      },
      settings: {
        theme: 'dark' as const,
        showRomaji: false,
        audioEnabled: true,
        audioRate: 0.85,
        uiSoundEffects: true,
        dailyGoal: 25,
        showConsistency: true,
        kanaFontStyle: 'kyokasho' as const,
      },
    };

    const result = migrateProgressState(v1State, { saveBackupToStorage: true });
    expect(result.migratedFromVersion).toBe(1);
    expect(result.backupCreated).toBe(true);
    expect(localStorage.getItem(BACKUP_V1_KEY)).toBeTruthy();

    expect(result.state.version).toBe(CURRENT_SCHEMA_VERSION);
    expect(result.state.totalXp).toBe(420);
    expect(result.state.srsCards['h-a']).toBeDefined();
    expect(result.state.writingStats['あ'].bestScore).toBe(91);
    expect(result.state.completedLessons).toEqual(['lp-h-1']);
    expect(result.state.completedCultureQuizzes['culture-horenso'].score).toBe(2);
    expect(result.state.settings.theme).toBe('dark');
    expect(result.state.settings.dailyFocusMinutesGoal).toBe(15);
    expect(result.state.leagueProfile.optedIn).toBe(false);

    const v1ExportJson = JSON.stringify({ app: 'kotomichi', version: 1, data: v1State });
    const imported = validateAndParseImport(v1ExportJson);
    expect(imported.ok).toBe(true);
    expect(imported.migratedFromV1).toBe(true);
    expect(imported.data!.version).toBe(CURRENT_SCHEMA_VERSION);
    expect(imported.data!.totalXp).toBe(420);
  });
});
