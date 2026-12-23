import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type {
  DailyActivity,
  SelfIntroDraft,
  SrsCardRecord,
  UserProgressState,
  UserSettings,
} from '../types';
import {
  clearProgressState,
  createDefaultProgressState,
  getTodayKey,
  loadProgressState,
  saveProgressState,
} from '../services/storage';
import { createInitialCard, isCardDue, reviewCard, type ReviewRating } from '../services/srs';
import { playUiChime, speechService, type SpeechStatus } from '../services/speech';

interface AppContextValue {
  state: UserProgressState;
  loaded: boolean;
  isOnline: boolean;
  speechStatus: SpeechStatus;
  dueCards: SrsCardRecord[];
  todayActivity: DailyActivity;
  consistentDaysCount: number;
  recordSrsReview: (itemId: string, itemType: SrsCardRecord['itemType'], rating: ReviewRating) => void;
  recordQuizAnswer: (itemId: string, itemType: SrsCardRecord['itemType'], isCorrect: boolean) => void;
  enrollInSrs: (itemId: string, itemType: SrsCardRecord['itemType']) => void;
  recordWritingAttempt: (char: string, score: number) => void;
  toggleLessonComplete: (lessonId: string) => void;
  recordCultureQuiz: (topicId: string, score: number, total: number) => void;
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
    xpEarned: 0,
  };
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<UserProgressState>(() => createDefaultProgressState());
  const [loaded, setLoaded] = useState(false);
  const [isOnline, setIsOnline] = useState(() => (typeof navigator !== 'undefined' ? navigator.onLine : true));
  const [speechStatus, setSpeechStatus] = useState<SpeechStatus>(() => speechService.getStatus());

  // Initial load from IndexedDB / localStorage
  useEffect(() => {
    let active = true;
    loadProgressState().then((restored) => {
      if (active) {
        setState(restored);
        setLoaded(true);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  // Apply theme & kana font style to document root
  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.dataset.theme = state.settings.theme;
    document.documentElement.dataset.kanaFont = state.settings.kanaFontStyle;
  }, [state.settings.theme, state.settings.kanaFontStyle]);

  // Persist changes after initial load
  useEffect(() => {
    if (!loaded) return;
    saveProgressState(state);
  }, [state, loaded]);

  // Online/offline listeners & Speech voice updates
  useEffect(() => {
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);

    const unsubSpeech = speechService.subscribe(() => {
      setSpeechStatus(speechService.getStatus());
    });
    // Re-check voices shortly after mount for browsers that load voices asynchronously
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
        const today = getTodayKey(now);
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
        const today = getTodayKey(now);
        const existing = prev.srsCards[itemId] ?? createInitialCard(itemId, itemType, now);
        // Quiz answers feed FSRS gently: Good(3) if correct, Again(1) if wrong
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
      const today = getTodayKey(now);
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

  const recordCultureQuiz = useCallback((topicId: string, score: number, total: number) => {
    setState((prev) => {
      const now = new Date();
      const today = getTodayKey(now);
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
            xpEarned: prevDay.xpEarned + xpGain,
          },
        },
      };
    });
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

  const todayActivity = useMemo(() => {
    const key = getTodayKey();
    return state.activityLog[key] ?? emptyDay(key);
  }, [state.activityLog]);

  // Non-punitive active days in the last 7 days
  const consistentDaysCount = useMemo(() => {
    let count = 0;
    const now = new Date();
    for (let i = 0; i < 7; i++) {
      const d = new Date(now);
      d.setDate(now.getDate() - i);
      const entry = state.activityLog[getTodayKey(d)];
      if (
        entry &&
        (entry.reviewsCompleted > 0 || entry.quizAnswered > 0 || entry.charactersWritten > 0)
      ) {
        count++;
      }
    }
    return count;
  }, [state.activityLog]);

  const value: AppContextValue = {
    state,
    loaded,
    isOnline,
    speechStatus,
    dueCards,
    todayActivity,
    consistentDaysCount,
    recordSrsReview,
    recordQuizAnswer,
    enrollInSrs,
    recordWritingAttempt,
    toggleLessonComplete,
    recordCultureQuiz,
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
