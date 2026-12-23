import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type {
  ActiveTimerSnapshot,
  DailyActivity,
  FriendLeagueEntry,
  LeagueProfile,
  SelfIntroDraft,
  SrsCardRecord,
  StudySession,
  UserProgressState,
  UserSettings,
} from '../types';
import {
  clearProgressState,
  createDefaultProgressState,
  loadProgressState,
  saveProgressState,
} from '../services/storage';
import { createInitialCard, isCardDue, reviewCard, type ReviewRating } from '../services/srs';
import { playUiChime, speechService, type SpeechStatus } from '../services/speech';
import { getLastNDaysKeys, getLocalDateKey } from '../services/dateUtils';
import {
  computeStreakAchievements,
  computeStreakSummary,
  type StreakAchievement,
  type StreakSummary,
} from '../services/streak';

interface AppContextValue {
  state: UserProgressState;
  loaded: boolean;
  migratedFromVersion: number | null;
  isOnline: boolean;
  speechStatus: SpeechStatus;
  dueCards: SrsCardRecord[];
  todayActivity: DailyActivity;
  consistentDaysCount: number;
  streakSummary: StreakSummary;
  streakAchievements: StreakAchievement[];
  recordSrsReview: (itemId: string, itemType: SrsCardRecord['itemType'], rating: ReviewRating) => void;
  recordQuizAnswer: (itemId: string, itemType: SrsCardRecord['itemType'], isCorrect: boolean) => void;
  enrollInSrs: (itemId: string, itemType: SrsCardRecord['itemType']) => void;
  recordWritingAttempt: (char: string, score: number) => void;
  toggleLessonComplete: (lessonId: string) => void;
  toggleFavoriteVocab: (vocabId: string) => void;
  markVocabUnitComplete: (unit: number) => void;
  recordCultureQuiz: (topicId: string, score: number, total: number) => void;
  recordCultureScenario: (scenarioId: string, score: number, total: number) => void;
  saveStudySession: (session: StudySession) => boolean;
  deleteStudySession: (sessionId: string) => void;
  setActiveTimerSnapshot: (snapshot: ActiveTimerSnapshot | null) => void;
  updateLeagueProfile: (patch: Partial<LeagueProfile>) => void;
  addLeagueFriend: (friend: FriendLeagueEntry) => void;
  removeLeagueFriend: (friendId: string) => void;
  deleteLeagueProfile: () => void;
  updateSettings: (patch: Partial<UserSettings>) => void;
  updateSelfIntro: (patch: Partial<SelfIntroDraft>) => void;
  setLastVisited: (path: string, label: string) => void;
  importProgress: (newState: UserProgressState) => void;
  resetAllProgress: () => Promise<void>;
  speakJapanese: (text: string, customRate?: number) => boolean;
}

const AppContext = createContext<AppContextValue | null>(null);

function emptyDay(date: string): DailyActivity {
  return {
    date,
    reviewsCompleted: 0,
    quizAnswered: 0,
    quizCorrect: 0,
    charactersWritten: 0,
    focusedSeconds: 0,
    vocabStudied: 0,
    xpEarned: 0,
  };
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<UserProgressState>(() => createDefaultProgressState());
  const [loaded, setLoaded] = useState(false);
  const [migratedFromVersion, setMigratedFromVersion] = useState<number | null>(null);
  const [isOnline, setIsOnline] = useState(() => (typeof navigator !== 'undefined' ? navigator.onLine : true));
  const [speechStatus, setSpeechStatus] = useState<SpeechStatus>(() => speechService.getStatus());

  useEffect(() => {
    let active = true;
    loadProgressState().then(({ state: restored, migratedFromVersion: fromVer }) => {
      if (active) {
        setState(restored);
        setMigratedFromVersion(fromVer);
        setLoaded(true);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.dataset.theme = state.settings.theme;
    document.documentElement.dataset.kanaFont = state.settings.kanaFontStyle;
  }, [state.settings.theme, state.settings.kanaFontStyle]);

  useEffect(() => {
    if (!loaded) return;
    saveProgressState(state);
  }, [state, loaded]);

  useEffect(() => {
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);

    const unsubSpeech = speechService.subscribe(() => {
      setSpeechStatus(speechService.getStatus());
    });
    const timer = setTimeout(() => setSpeechStatus(speechService.getStatus()), 400);

    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
      unsubSpeech();
      clearTimeout(timer);
    };
  }, []);

  const recordSrsReview = useCallback(
    (itemId: string, itemType: SrsCardRecord['itemType'], rating: ReviewRating) => {
      setState((prev) => {
        const now = new Date();
        const today = getLocalDateKey(now, prev.settings.timeZone);
        const existing = prev.srsCards[itemId] ?? createInitialCard(itemId, itemType, now);
        const updatedCard = reviewCard(existing, rating, now);
        const prevDay = prev.activityLog[today] ?? emptyDay(today);
        const xpGain = rating >= 3 ? 10 : 4;

        playUiChime(rating >= 3 ? 'correct' : 'wrong', prev.settings.uiSoundEffects);

        return {
          ...prev,
          totalXp: prev.totalXp + xpGain,
          srsCards: {
            ...prev.srsCards,
            [itemId]: updatedCard,
          },
          activityLog: {
            ...prev.activityLog,
            [today]: {
              ...prevDay,
              reviewsCompleted: prevDay.reviewsCompleted + 1,
              vocabStudied: (prevDay.vocabStudied ?? 0) + (itemType === 'vocab' ? 1 : 0),
              // Active recall review grants modest measured study credit (20s/review)
              focusedSeconds: (prevDay.focusedSeconds ?? 0) + 20,
              xpEarned: prevDay.xpEarned + xpGain,
            },
          },
        };
      });
    },
    [],
  );

  const recordQuizAnswer = useCallback(
    (itemId: string, itemType: SrsCardRecord['itemType'], isCorrect: boolean) => {
      setState((prev) => {
        const now = new Date();
        const today = getLocalDateKey(now, prev.settings.timeZone);
        const existing = prev.srsCards[itemId] ?? createInitialCard(itemId, itemType, now);
        const updatedCard = reviewCard(existing, isCorrect ? 3 : 1, now);
        const prevDay = prev.activityLog[today] ?? emptyDay(today);
        const xpGain = isCorrect ? 8 : 2;

        playUiChime(isCorrect ? 'correct' : 'wrong', prev.settings.uiSoundEffects);

        return {
          ...prev,
          totalXp: prev.totalXp + xpGain,
          srsCards: {
            ...prev.srsCards,
            [itemId]: updatedCard,
          },
          activityLog: {
            ...prev.activityLog,
            [today]: {
              ...prevDay,
              quizAnswered: prevDay.quizAnswered + 1,
              quizCorrect: prevDay.quizCorrect + (isCorrect ? 1 : 0),
              vocabStudied: (prevDay.vocabStudied ?? 0) + (itemType === 'vocab' ? 1 : 0),
              focusedSeconds: (prevDay.focusedSeconds ?? 0) + 15,
              xpEarned: prevDay.xpEarned + xpGain,
            },
          },
        };
      });
    },
    [],
  );

  const enrollInSrs = useCallback((itemId: string, itemType: SrsCardRecord['itemType']) => {
    setState((prev) => {
      if (prev.srsCards[itemId]) return prev;
      return {
        ...prev,
        srsCards: {
          ...prev.srsCards,
          [itemId]: createInitialCard(itemId, itemType, new Date()),
        },
      };
    });
  }, []);

  const recordWritingAttempt = useCallback((char: string, score: number) => {
    setState((prev) => {
      const now = new Date();
      const today = getLocalDateKey(now, prev.settings.timeZone);
      const prevStat = prev.writingStats[char];
      const attempts = (prevStat?.attempts ?? 0) + 1;
      const bestScore = Math.max(prevStat?.bestScore ?? 0, score);
      const averageScore = Math.round(
        ((prevStat?.averageScore ?? 0) * (attempts - 1) + score) / attempts,
      );
      const prevDay = prev.activityLog[today] ?? emptyDay(today);
      const xpGain = score >= 75 ? 12 : 6;

      playUiChime(score >= 65 ? 'correct' : 'wrong', prev.settings.uiSoundEffects);

      return {
        ...prev,
        totalXp: prev.totalXp + xpGain,
        writingStats: {
          ...prev.writingStats,
          [char]: {
            char,
            attempts,
            bestScore,
            averageScore,
            lastPracticed: now.toISOString(),
          },
        },
        activityLog: {
          ...prev.activityLog,
          [today]: {
            ...prevDay,
            charactersWritten: prevDay.charactersWritten + 1,
            focusedSeconds: (prevDay.focusedSeconds ?? 0) + 25,
            xpEarned: prevDay.xpEarned + xpGain,
          },
        },
      };
    });
  }, []);

  const toggleLessonComplete = useCallback((lessonId: string) => {
    setState((prev) => {
      const exists = prev.completedLessons.includes(lessonId);
      const completedLessons = exists
        ? prev.completedLessons.filter((id) => id !== lessonId)
        : [...prev.completedLessons, lessonId];
      return {
        ...prev,
        completedLessons,
        totalXp: exists ? prev.totalXp : prev.totalXp + 15,
      };
    });
  }, []);

  const toggleFavoriteVocab = useCallback((vocabId: string) => {
    setState((prev) => {
      const exists = prev.favoriteVocabIds.includes(vocabId);
      return {
        ...prev,
        favoriteVocabIds: exists
          ? prev.favoriteVocabIds.filter((id) => id !== vocabId)
          : [...prev.favoriteVocabIds, vocabId],
      };
    });
  }, []);

  const markVocabUnitComplete = useCallback((unit: number) => {
    setState((prev) => {
      if (prev.completedVocabUnits.includes(unit)) return prev;
      return {
        ...prev,
        completedVocabUnits: [...prev.completedVocabUnits, unit].sort((a, b) => a - b),
        totalXp: prev.totalXp + 25,
      };
    });
  }, []);

  const recordCultureQuiz = useCallback((topicId: string, score: number, total: number) => {
    setState((prev) => {
      const now = new Date();
      const today = getLocalDateKey(now, prev.settings.timeZone);
      const prevDay = prev.activityLog[today] ?? emptyDay(today);
      const xpGain = score * 10;
      playUiChime('complete', prev.settings.uiSoundEffects);
      return {
        ...prev,
        totalXp: prev.totalXp + xpGain,
        completedCultureQuizzes: {
          ...prev.completedCultureQuizzes,
          [topicId]: { score, total, completedAt: now.toISOString() },
        },
        activityLog: {
          ...prev.activityLog,
          [today]: {
            ...prevDay,
            quizAnswered: prevDay.quizAnswered + total,
            quizCorrect: prevDay.quizCorrect + score,
            focusedSeconds: (prevDay.focusedSeconds ?? 0) + total * 30,
            xpEarned: prevDay.xpEarned + xpGain,
          },
        },
      };
    });
  }, []);

  const recordCultureScenario = useCallback((scenarioId: string, score: number, total: number) => {
    setState((prev) => {
      const now = new Date();
      const today = getLocalDateKey(now, prev.settings.timeZone);
      const prevDay = prev.activityLog[today] ?? emptyDay(today);
      const xpGain = score * 12;
      playUiChime('complete', prev.settings.uiSoundEffects);
      return {
        ...prev,
        totalXp: prev.totalXp + xpGain,
        completedCultureScenarios: {
          ...prev.completedCultureScenarios,
          [scenarioId]: { score, total, completedAt: now.toISOString() },
        },
        activityLog: {
          ...prev.activityLog,
          [today]: {
            ...prevDay,
            quizAnswered: prevDay.quizAnswered + total,
            quizCorrect: prevDay.quizCorrect + score,
            focusedSeconds: (prevDay.focusedSeconds ?? 0) + total * 35,
            xpEarned: prevDay.xpEarned + xpGain,
          },
        },
      };
    });
  }, []);

  const saveStudySession = useCallback((session: StudySession): boolean => {
    let added = false;
    setState((prev) => {
      // Strict duplicate prevention by unique session.id
      if (prev.studySessions.some((s) => s.id === session.id)) {
        return prev;
      }
      added = true;
      const xpGain = Math.max(5, Math.min(180, Math.round(session.focusedSeconds / 60) * 3));
      const prevDay = prev.activityLog[session.dateKey] ?? emptyDay(session.dateKey);
      playUiChime('complete', prev.settings.uiSoundEffects);
      return {
        ...prev,
        totalXp: prev.totalXp + xpGain,
        studySessions: [session, ...prev.studySessions],
        activeTimerSnapshot: null,
        activityLog: {
          ...prev.activityLog,
          [session.dateKey]: {
            ...prevDay,
            xpEarned: prevDay.xpEarned + xpGain,
          },
        },
      };
    });
    return added;
  }, []);

  const deleteStudySession = useCallback((sessionId: string) => {
    setState((prev) => ({
      ...prev,
      studySessions: prev.studySessions.filter((s) => s.id !== sessionId),
    }));
  }, []);

  const setActiveTimerSnapshot = useCallback((snapshot: ActiveTimerSnapshot | null) => {
    setState((prev) => ({
      ...prev,
      activeTimerSnapshot: snapshot,
    }));
  }, []);

  const updateLeagueProfile = useCallback((patch: Partial<LeagueProfile>) => {
    setState((prev) => ({
      ...prev,
      leagueProfile: {
        ...prev.leagueProfile,
        ...patch,
      },
    }));
  }, []);

  const addLeagueFriend = useCallback((friend: FriendLeagueEntry) => {
    setState((prev) => {
      const filtered = prev.leagueProfile.friends.filter(
        (f) => f.displayName.toLowerCase() !== friend.displayName.toLowerCase(),
      );
      return {
        ...prev,
        leagueProfile: {
          ...prev.leagueProfile,
          friends: [friend, ...filtered].slice(0, 50),
        },
      };
    });
  }, []);

  const removeLeagueFriend = useCallback((friendId: string) => {
    setState((prev) => ({
      ...prev,
      leagueProfile: {
        ...prev.leagueProfile,
        friends: prev.leagueProfile.friends.filter((f) => f.id !== friendId),
      },
    }));
  }, []);

  const deleteLeagueProfile = useCallback(() => {
    setState((prev) => ({
      ...prev,
      leagueProfile: {
        optedIn: false,
        displayName: 'Pembelajar Koto',
        avatarSeal: '道',
        friends: [],
      },
    }));
  }, []);

  const updateSettings = useCallback((patch: Partial<UserSettings>) => {
    setState((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...patch },
    }));
  }, []);

  const updateSelfIntro = useCallback((patch: Partial<SelfIntroDraft>) => {
    setState((prev) => ({
      ...prev,
      selfIntroDraft: { ...prev.selfIntroDraft, ...patch },
    }));
  }, []);

  const setLastVisited = useCallback((path: string, label: string) => {
    setState((prev) => {
      if (prev.lastVisited.path === path && prev.lastVisited.label === label) return prev;
      return {
        ...prev,
        lastVisited: { path, label, timestamp: new Date().toISOString() },
      };
    });
  }, []);

  const importProgress = useCallback((newState: UserProgressState) => {
    setState(newState);
  }, []);

  const resetAllProgress = useCallback(async () => {
    const fresh = await clearProgressState();
    setState(fresh);
  }, []);

  const speakJapanese = useCallback(
    (text: string, customRate?: number) => {
      if (!state.settings.audioEnabled) return false;
      return speechService.speak(text, customRate ?? state.settings.audioRate);
    },
    [state.settings.audioEnabled, state.settings.audioRate],
  );

  const dueCards = useMemo(() => {
    const now = new Date();
    return Object.values(state.srsCards)
      .filter((c) => isCardDue(c, now))
      .sort((a, b) => new Date(a.due).getTime() - new Date(b.due).getTime());
  }, [state.srsCards]);

  const todayKey = getLocalDateKey(new Date(), state.settings.timeZone);

  const todayActivity = useMemo(() => {
    return state.activityLog[todayKey] ?? emptyDay(todayKey);
  }, [state.activityLog, todayKey]);

  const streakSummary = useMemo(
    () =>
      computeStreakSummary(
        state.studySessions,
        state.activityLog,
        state.settings.dailyFocusMinutesGoal,
        state.settings.timeZone,
      ),
    [state.studySessions, state.activityLog, state.settings.dailyFocusMinutesGoal, state.settings.timeZone],
  );

  const streakAchievements = useMemo(
    () =>
      computeStreakAchievements(
        streakSummary,
        state.studySessions,
        state.activityLog,
        state.settings.dailyFocusMinutesGoal,
      ),
    [streakSummary, state.studySessions, state.activityLog, state.settings.dailyFocusMinutesGoal],
  );

  const consistentDaysCount = useMemo(() => {
    const keys = getLastNDaysKeys(todayKey, 7);
    const sessionDates = new Set(state.studySessions.map((s) => s.dateKey));
    let count = 0;
    for (const k of keys) {
      const entry = state.activityLog[k];
      if (
        sessionDates.has(k) ||
        (entry && (entry.reviewsCompleted > 0 || entry.quizAnswered > 0 || entry.charactersWritten > 0))
      ) {
        count++;
      }
    }
    return count;
  }, [state.activityLog, state.studySessions, todayKey]);

  const value: AppContextValue = {
    state,
    loaded,
    migratedFromVersion,
    isOnline,
    speechStatus,
    dueCards,
    todayActivity,
    consistentDaysCount,
    streakSummary,
    streakAchievements,
    recordSrsReview,
    recordQuizAnswer,
    enrollInSrs,
    recordWritingAttempt,
    toggleLessonComplete,
    toggleFavoriteVocab,
    markVocabUnitComplete,
    recordCultureQuiz,
    recordCultureScenario,
    saveStudySession,
    deleteStudySession,
    setActiveTimerSnapshot,
    updateLeagueProfile,
    addLeagueFriend,
    removeLeagueFriend,
    deleteLeagueProfile,
    updateSettings,
    updateSelfIntro,
    setLastVisited,
    importProgress,
    resetAllProgress,
    speakJapanese,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

// eslint-disable-next-line react-refresh/only-export-components
export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
