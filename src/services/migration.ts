import type {
  ActiveMockExam,
  DiagnosticResult,
  MistakeRecord,
  MockExamResultRecord,
  PersonalVocabEntry,
  ReadingProgressRecord,
  StudyPlanState,
  UserProgressState,
  UserSettings,
} from '../types';
import { detectDeviceTimeZone, isValidTimeZone } from './dateUtils';

export const CURRENT_SCHEMA_VERSION = 3;
export const BACKUP_V1_KEY = 'kotomichi_backup_v1';
export const BACKUP_V2_KEY = 'kotomichi_backup_v2';

export function createDefaultSettings(): UserSettings {
  return {
    theme: 'light',
    showRomaji: true,
    audioEnabled: true,
    audioRate: 0.85,
    uiSoundEffects: true,
    dailyGoal: 20,
    dailyFocusMinutesGoal: 15,
    dailyVocabGoal: 10,
    timeZone: detectDeviceTimeZone(),
    timerIdleMinutes: 10,
    pauseOnHiddenTab: true,
    showConsistency: true,
    kanaFontStyle: 'kyokasho',
  };
}

export function createDefaultStudyPlan(): StudyPlanState {
  return {
    goal: 'jlpt-n5',
    dailyMinutesTarget: 20,
    updatedAt: new Date().toISOString(),
    dailyChecklist: {},
  };
}

export function createDefaultProgressState(): UserProgressState {
  return {
    version: CURRENT_SCHEMA_VERSION,
    srsCards: {},
    writingStats: {},
    completedLessons: [],
    completedCultureQuizzes: {},
    completedCultureScenarios: {},
    completedVocabUnits: [],
    favoriteVocabIds: [],
    studySessions: [],
    activeTimerSnapshot: null,
    leagueProfile: {
      optedIn: false,
      displayName: 'Pembelajar Koto',
      avatarSeal: '道',
      friends: [],
    },
    readingProgress: {},
    mistakeNotebook: {},
    personalVocabNotebook: [],
    mockExamHistory: [],
    activeMockExam: null,
    bookmarkedQuestionIds: [],
    diagnosticResult: null,
    studyPlan: createDefaultStudyPlan(),
    activityLog: {},
    totalXp: 0,
    lastVisited: {
      path: '/hiragana',
      label: 'Hiragana Dasar (あ–お)',
      timestamp: new Date().toISOString(),
    },
    selfIntroDraft: {
      name: 'Budi',
      originCity: 'Jakarta',
      country: 'インドネシア',
      role: 'がくせい',
      hobby: 'おんがくを きくこと',
      reason: 'にほんごが すきだからです',
    },
    settings: createDefaultSettings(),
  };
}

export interface MigrationResult {
  state: UserProgressState;
  migratedFromVersion: number | null;
  backupCreated: boolean;
}

/**
 * Non-destructive versioned data migration from V1 or V2 (or unversioned) to V3.
 * Preserves 100% of existing SRS cards, writing stats, lessons, quizzes, sessions,
 * league profile, activity logs, and settings.
 */
export function migrateProgressState(
  raw: (Partial<Omit<UserProgressState, 'settings'>> & { settings?: Partial<UserSettings> }) | null | undefined,
  options?: { saveBackupToStorage?: boolean },
): MigrationResult {
  const base = createDefaultProgressState();
  if (!raw || typeof raw !== 'object') {
    return { state: base, migratedFromVersion: null, backupCreated: false };
  }

  const incomingVersion = typeof raw.version === 'number' ? raw.version : 1;
  let backupCreated = false;

  // Create non-destructive backup when upgrading from V1 or V2 to V3
  if (incomingVersion < CURRENT_SCHEMA_VERSION && options?.saveBackupToStorage) {
    try {
      const backupKey = incomingVersion <= 1 ? BACKUP_V1_KEY : BACKUP_V2_KEY;
      if (typeof localStorage !== 'undefined' && !localStorage.getItem(backupKey)) {
        localStorage.setItem(
          backupKey,
          JSON.stringify({
            backedUpAt: new Date().toISOString(),
            originalVersion: incomingVersion,
            payload: raw,
          }),
        );
        backupCreated = true;
      }
    } catch {
      // Non-fatal if storage quota/private mode blocks backup
    }
  }

  const rawSettings: Partial<UserSettings> =
    raw.settings && typeof raw.settings === 'object' ? (raw.settings as Partial<UserSettings>) : {};
  const mergedTimeZone =
    typeof rawSettings.timeZone === 'string' && isValidTimeZone(rawSettings.timeZone)
      ? rawSettings.timeZone
      : base.settings.timeZone;

  const mergedSettings: UserSettings = {
    ...base.settings,
    ...rawSettings,
    timeZone: mergedTimeZone,
    dailyFocusMinutesGoal:
      typeof rawSettings.dailyFocusMinutesGoal === 'number' &&
      rawSettings.dailyFocusMinutesGoal >= 5 &&
      rawSettings.dailyFocusMinutesGoal <= 180
        ? rawSettings.dailyFocusMinutesGoal
        : base.settings.dailyFocusMinutesGoal,
    dailyVocabGoal:
      typeof rawSettings.dailyVocabGoal === 'number' &&
      rawSettings.dailyVocabGoal >= 3 &&
      rawSettings.dailyVocabGoal <= 50
        ? rawSettings.dailyVocabGoal
        : base.settings.dailyVocabGoal,
    timerIdleMinutes:
      typeof rawSettings.timerIdleMinutes === 'number' &&
      rawSettings.timerIdleMinutes >= 0 &&
      rawSettings.timerIdleMinutes <= 60
        ? rawSettings.timerIdleMinutes
        : base.settings.timerIdleMinutes,
    pauseOnHiddenTab:
      typeof rawSettings.pauseOnHiddenTab === 'boolean'
        ? rawSettings.pauseOnHiddenTab
        : base.settings.pauseOnHiddenTab,
  };

  // Deduplicate sessions by id while preserving order
  const seenSessionIds = new Set<string>();
  const safeSessions = Array.isArray(raw.studySessions)
    ? raw.studySessions.filter((s) => {
        if (!s || typeof s !== 'object' || typeof s.id !== 'string' || seenSessionIds.has(s.id)) {
          return false;
        }
        seenSessionIds.add(s.id);
        return typeof s.focusedSeconds === 'number' && s.focusedSeconds >= 0 && typeof s.dateKey === 'string';
      })
    : [];

  const rawLeague =
    raw.leagueProfile && typeof raw.leagueProfile === 'object' ? raw.leagueProfile : undefined;

  const rawPlan =
    raw.studyPlan && typeof raw.studyPlan === 'object' ? raw.studyPlan : undefined;
  const safeGoal =
    rawPlan?.goal === 'zero' || rawPlan?.goal === 'jlpt-n5' || rawPlan?.goal === 'jlpt-n4'
      ? rawPlan.goal
      : base.studyPlan.goal;

  const migrated: UserProgressState = {
    ...base,
    ...raw,
    version: CURRENT_SCHEMA_VERSION,
    srsCards: raw.srsCards && typeof raw.srsCards === 'object' ? raw.srsCards : {},
    writingStats: raw.writingStats && typeof raw.writingStats === 'object' ? raw.writingStats : {},
    completedLessons: Array.isArray(raw.completedLessons) ? raw.completedLessons : [],
    completedCultureQuizzes:
      raw.completedCultureQuizzes && typeof raw.completedCultureQuizzes === 'object'
        ? raw.completedCultureQuizzes
        : {},
    completedCultureScenarios:
      raw.completedCultureScenarios && typeof raw.completedCultureScenarios === 'object'
        ? raw.completedCultureScenarios
        : {},
    completedVocabUnits: Array.isArray(raw.completedVocabUnits) ? raw.completedVocabUnits : [],
    favoriteVocabIds: Array.isArray(raw.favoriteVocabIds) ? raw.favoriteVocabIds : [],
    studySessions: safeSessions,
    activeTimerSnapshot:
      raw.activeTimerSnapshot && typeof raw.activeTimerSnapshot === 'object'
        ? raw.activeTimerSnapshot
        : null,
    leagueProfile: {
      optedIn: typeof rawLeague?.optedIn === 'boolean' ? rawLeague.optedIn : false,
      displayName:
        typeof rawLeague?.displayName === 'string' && rawLeague.displayName.trim()
          ? rawLeague.displayName.slice(0, 32)
          : base.leagueProfile.displayName,
      avatarSeal:
        typeof rawLeague?.avatarSeal === 'string' && rawLeague.avatarSeal.trim()
          ? rawLeague.avatarSeal.slice(0, 2)
          : base.leagueProfile.avatarSeal,
      joinedAt: typeof rawLeague?.joinedAt === 'string' ? rawLeague.joinedAt : undefined,
      friends: Array.isArray(rawLeague?.friends) ? rawLeague.friends : [],
    },
    // V2.2 persistent structures (safe defaults when migrating from V1/V2)
    readingProgress:
      raw.readingProgress && typeof raw.readingProgress === 'object'
        ? (raw.readingProgress as Record<string, ReadingProgressRecord>)
        : {},
    mistakeNotebook:
      raw.mistakeNotebook && typeof raw.mistakeNotebook === 'object'
        ? (raw.mistakeNotebook as Record<string, MistakeRecord>)
        : {},
    personalVocabNotebook: Array.isArray(raw.personalVocabNotebook)
      ? (raw.personalVocabNotebook as PersonalVocabEntry[])
      : [],
    mockExamHistory: Array.isArray(raw.mockExamHistory)
      ? (raw.mockExamHistory as MockExamResultRecord[])
      : [],
    activeMockExam:
      raw.activeMockExam && typeof raw.activeMockExam === 'object'
        ? (raw.activeMockExam as ActiveMockExam)
        : null,
    bookmarkedQuestionIds: Array.isArray(raw.bookmarkedQuestionIds)
      ? raw.bookmarkedQuestionIds.filter((x): x is string => typeof x === 'string')
      : [],
    diagnosticResult:
      raw.diagnosticResult && typeof raw.diagnosticResult === 'object'
        ? (raw.diagnosticResult as DiagnosticResult)
        : null,
    studyPlan: {
      goal: safeGoal,
      dailyMinutesTarget:
        typeof rawPlan?.dailyMinutesTarget === 'number' &&
        rawPlan.dailyMinutesTarget >= 5 &&
        rawPlan.dailyMinutesTarget <= 180
          ? rawPlan.dailyMinutesTarget
          : mergedSettings.dailyFocusMinutesGoal,
      updatedAt: typeof rawPlan?.updatedAt === 'string' ? rawPlan.updatedAt : base.studyPlan.updatedAt,
      dailyChecklist:
        rawPlan?.dailyChecklist && typeof rawPlan.dailyChecklist === 'object'
          ? rawPlan.dailyChecklist
          : {},
    },
    activityLog: raw.activityLog && typeof raw.activityLog === 'object' ? raw.activityLog : {},
    totalXp: typeof raw.totalXp === 'number' && Number.isFinite(raw.totalXp) ? raw.totalXp : 0,
    selfIntroDraft: {
      ...base.selfIntroDraft,
      ...(raw.selfIntroDraft && typeof raw.selfIntroDraft === 'object' ? raw.selfIntroDraft : {}),
    },
    settings: mergedSettings,
  };

  return {
    state: migrated,
    migratedFromVersion: incomingVersion < CURRENT_SCHEMA_VERSION ? incomingVersion : null,
    backupCreated,
  };
}
