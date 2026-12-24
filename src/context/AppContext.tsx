import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type {
  ActiveMockExam,
  ActiveTimerSnapshot,
  DailyActivity,
  DiagnosticResult,
  FriendLeagueEntry,
  LeagueProfile,
  MistakeCategory,
  MockExamResultRecord,
  PersonalVocabEntry,
  SelfIntroDraft,
  SrsCardRecord,
  StudyPlanGoal,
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
  // V2.2 Actions
  recordMistake: (entry: {
    questionId: string;
    category: MistakeCategory;
    level?: 'Basic' | 'N5' | 'N4';
    prompt: string;
    correctAnswer: string;
    userAnswer: string;
    explanationId: string;
  }) => void;
  markMistakeResolved: (questionId: string, resolved?: boolean) => void;
  removeMistake: (questionId: string) => void;
  addPersonalVocab: (entry: Omit<PersonalVocabEntry, 'id' | 'addedAt' | 'mastery'>) => void;
  removePersonalVocab: (id: string) => void;
  updatePersonalVocabMastery: (id: string, mastery: PersonalVocabEntry['mastery']) => void;
  recordReadingAttempt: (payload: {
    passageId: string;
    correctCount: number;
    totalCount: number;
    avgSecondsPerQuestion: number;
    missedQuestionTypes: string[];
  }) => void;
  toggleReadingSentenceBookmark: (passageId: string, sentenceId: string) => void;
  setActiveMockExam: (exam: ActiveMockExam | null) => void;
  saveMockExamResult: (result: MockExamResultRecord) => boolean;
  toggleBookmarkedQuestion: (questionId: string) => void;
  saveDiagnosticResult: (result: DiagnosticResult) => void;
  updateStudyPlanGoal: (goal: StudyPlanGoal, dailyMinutesTarget?: number) => void;
  toggleStudyPlanTask: (taskId: string) => void;
  recordPracticeActivity: (answered: number, correct: number, focusedSeconds?: number) => void;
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

  // =========================================================================
  // V2.2 ACTIONS: Mistake Notebook, Personal Vocab, Reading, Mock Exam, Plan
  // =========================================================================

  const recordMistake = useCallback(
    (entry: {
      questionId: string;
      category: MistakeCategory;
      level?: 'Basic' | 'N5' | 'N4';
      prompt: string;
      correctAnswer: string;
      userAnswer: string;
      explanationId: string;
    }) => {
      setState((prev) => {
        const existing = prev.mistakeNotebook[entry.questionId];
        return {
          ...prev,
          mistakeNotebook: {
            ...prev.mistakeNotebook,
            [entry.questionId]: {
              id: existing?.id ?? `mk-${entry.questionId}`,
              questionId: entry.questionId,
              category: entry.category,
              level: entry.level ?? existing?.level,
              prompt: entry.prompt,
              correctAnswer: entry.correctAnswer,
              userAnswer: entry.userAnswer,
              explanationId: entry.explanationId,
              mistakeCount: (existing?.mistakeCount ?? 0) + 1,
              lastMissedAt: new Date().toISOString(),
              resolved: false,
              bookmarked: existing?.bookmarked,
            },
          },
        };
      });
    },
    [],
  );

  const markMistakeResolved = useCallback((questionId: string, resolved = true) => {
    setState((prev) => {
      const existing = prev.mistakeNotebook[questionId];
      if (!existing) return prev;
      return {
        ...prev,
        mistakeNotebook: {
          ...prev.mistakeNotebook,
          [questionId]: { ...existing, resolved },
        },
      };
    });
  }, []);

  const removeMistake = useCallback((questionId: string) => {
    setState((prev) => {
      if (!prev.mistakeNotebook[questionId]) return prev;
      const next = { ...prev.mistakeNotebook };
      delete next[questionId];
      return { ...prev, mistakeNotebook: next };
    });
  }, []);

  const addPersonalVocab = useCallback(
    (entry: Omit<PersonalVocabEntry, 'id' | 'addedAt' | 'mastery'>) => {
      setState((prev) => {
        const already = prev.personalVocabNotebook.some(
          (v) => v.japanese === entry.japanese && v.reading === entry.reading,
        );
        if (already) return prev;
        const nextEntry: PersonalVocabEntry = {
          ...entry,
          id: `pv-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          addedAt: new Date().toISOString(),
          mastery: 'learning',
        };
        return {
          ...prev,
          personalVocabNotebook: [nextEntry, ...prev.personalVocabNotebook].slice(0, 500),
        };
      });
    },
    [],
  );

  const removePersonalVocab = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      personalVocabNotebook: prev.personalVocabNotebook.filter((v) => v.id !== id),
    }));
  }, []);

  const updatePersonalVocabMastery = useCallback(
    (id: string, mastery: PersonalVocabEntry['mastery']) => {
      setState((prev) => ({
        ...prev,
        personalVocabNotebook: prev.personalVocabNotebook.map((v) =>
          v.id === id ? { ...v, mastery } : v,
        ),
      }));
    },
    [],
  );

  const recordReadingAttempt = useCallback(
    (payload: {
      passageId: string;
      correctCount: number;
      totalCount: number;
      avgSecondsPerQuestion: number;
      missedQuestionTypes: string[];
    }) => {
      setState((prev) => {
        const now = new Date();
        const today = getLocalDateKey(now, prev.settings.timeZone);
        const existing = prev.readingProgress[payload.passageId];
        const acc =
          payload.totalCount > 0 ? Math.round((payload.correctCount / payload.totalCount) * 100) : 0;
        const prevAttempts = existing?.attempts ?? 0;
        const avgSec =
          prevAttempts > 0
            ? Math.round(
                ((existing?.averageSecondsPerQuestion ?? payload.avgSecondsPerQuestion) * prevAttempts +
                  payload.avgSecondsPerQuestion) /
                  (prevAttempts + 1),
              )
            : Math.round(payload.avgSecondsPerQuestion);
        const mergedMissed = Array.from(
          new Set([...(existing?.missedQuestionTypes ?? []), ...payload.missedQuestionTypes]),
        ).slice(0, 20);
        const prevDay = prev.activityLog[today] ?? emptyDay(today);
        const xpGain = payload.correctCount * 10 + 15;
        const estSeconds = Math.min(900, Math.max(45, Math.round(payload.avgSecondsPerQuestion * payload.totalCount)));

        return {
          ...prev,
          totalXp: prev.totalXp + xpGain,
          readingProgress: {
            ...prev.readingProgress,
            [payload.passageId]: {
              passageId: payload.passageId,
              completed: true,
              bestAccuracy: Math.max(existing?.bestAccuracy ?? 0, acc),
              attempts: prevAttempts + 1,
              totalQuestionsAnswered: (existing?.totalQuestionsAnswered ?? 0) + payload.totalCount,
              totalCorrect: (existing?.totalCorrect ?? 0) + payload.correctCount,
              averageSecondsPerQuestion: avgSec,
              missedQuestionTypes: mergedMissed,
              bookmarkedSentences: existing?.bookmarkedSentences ?? [],
              lastReadAt: now.toISOString(),
            },
          },
          activityLog: {
            ...prev.activityLog,
            [today]: {
              ...prevDay,
              quizAnswered: prevDay.quizAnswered + payload.totalCount,
              quizCorrect: prevDay.quizCorrect + payload.correctCount,
              focusedSeconds: (prevDay.focusedSeconds ?? 0) + estSeconds,
              xpEarned: prevDay.xpEarned + xpGain,
            },
          },
        };
      });
    },
    [],
  );

  const toggleReadingSentenceBookmark = useCallback((passageId: string, sentenceId: string) => {
    setState((prev) => {
      const existing = prev.readingProgress[passageId] ?? {
        passageId,
        completed: false,
        bestAccuracy: 0,
        attempts: 0,
        totalQuestionsAnswered: 0,
        totalCorrect: 0,
        averageSecondsPerQuestion: 0,
        missedQuestionTypes: [],
        bookmarkedSentences: [],
        lastReadAt: new Date().toISOString(),
      };
      const exists = existing.bookmarkedSentences.includes(sentenceId);
      const nextSentences = exists
        ? existing.bookmarkedSentences.filter((s) => s !== sentenceId)
        : [...existing.bookmarkedSentences, sentenceId];
      return {
        ...prev,
        readingProgress: {
          ...prev.readingProgress,
          [passageId]: { ...existing, bookmarkedSentences: nextSentences },
        },
      };
    });
  }, []);

  const setActiveMockExam = useCallback((exam: ActiveMockExam | null) => {
    setState((prev) => ({ ...prev, activeMockExam: exam }));
  }, []);

  const saveMockExamResult = useCallback((result: MockExamResultRecord): boolean => {
    let saved = false;
    setState((prev) => {
      if (prev.mockExamHistory.some((r) => r.id === result.id)) {
        return prev;
      }
      saved = true;
      const now = new Date();
      const today = getLocalDateKey(now, prev.settings.timeZone);
      const prevDay = prev.activityLog[today] ?? emptyDay(today);
      const xpGain = Math.max(25, result.correctCount * 8);
      const addedSeconds = Math.min(7200, Math.max(30, result.timeSpentSeconds));

      return {
        ...prev,
        totalXp: prev.totalXp + xpGain,
        activeMockExam: null,
        mockExamHistory: [result, ...prev.mockExamHistory].slice(0, 100),
        activityLog: {
          ...prev.activityLog,
          [today]: {
            ...prevDay,
            quizAnswered: prevDay.quizAnswered + result.totalQuestions,
            quizCorrect: prevDay.quizCorrect + result.correctCount,
            focusedSeconds: (prevDay.focusedSeconds ?? 0) + addedSeconds,
            xpEarned: prevDay.xpEarned + xpGain,
          },
        },
      };
    });
    return saved;
  }, []);

  const toggleBookmarkedQuestion = useCallback((questionId: string) => {
    setState((prev) => {
      const exists = prev.bookmarkedQuestionIds.includes(questionId);
      return {
        ...prev,
        bookmarkedQuestionIds: exists
          ? prev.bookmarkedQuestionIds.filter((id) => id !== questionId)
          : [questionId, ...prev.bookmarkedQuestionIds].slice(0, 500),
      };
    });
  }, []);

  const saveDiagnosticResult = useCallback((result: DiagnosticResult) => {
    setState((prev) => {
      const nextGoal: StudyPlanGoal =
        result.recommendedTrack === 'start-kana'
          ? 'zero'
          : result.recommendedTrack === 'begin-n4'
            ? 'jlpt-n4'
            : 'jlpt-n5';
      return {
        ...prev,
        diagnosticResult: result,
        studyPlan: {
          ...prev.studyPlan,
          goal: nextGoal,
          updatedAt: new Date().toISOString(),
        },
      };
    });
  }, []);

  const updateStudyPlanGoal = useCallback((goal: StudyPlanGoal, dailyMinutesTarget?: number) => {
    setState((prev) => ({
      ...prev,
      studyPlan: {
        ...prev.studyPlan,
        goal,
        dailyMinutesTarget: dailyMinutesTarget ?? prev.studyPlan.dailyMinutesTarget,
        updatedAt: new Date().toISOString(),
      },
    }));
  }, []);

  const toggleStudyPlanTask = useCallback((taskId: string) => {
    setState((prev) => {
      const today = getLocalDateKey(new Date(), prev.settings.timeZone);
      const current = prev.studyPlan.dailyChecklist[today] ?? [];
      const exists = current.includes(taskId);
      const nextList = exists ? current.filter((id) => id !== taskId) : [...current, taskId];
      return {
        ...prev,
        studyPlan: {
          ...prev.studyPlan,
          dailyChecklist: {
            ...prev.studyPlan.dailyChecklist,
            [today]: nextList,
          },
        },
      };
    });
  }, []);

  const recordPracticeActivity = useCallback((answered: number, correct: number, focusedSeconds = 20) => {
    setState((prev) => {
      const now = new Date();
      const today = getLocalDateKey(now, prev.settings.timeZone);
      const prevDay = prev.activityLog[today] ?? emptyDay(today);
      const xpGain = correct * 8 + (answered - correct) * 2;
      playUiChime(correct >= answered ? 'correct' : 'wrong', prev.settings.uiSoundEffects);
      return {
        ...prev,
        totalXp: prev.totalXp + xpGain,
        activityLog: {
          ...prev.activityLog,
          [today]: {
            ...prevDay,
            quizAnswered: prevDay.quizAnswered + answered,
            quizCorrect: prevDay.quizCorrect + correct,
            focusedSeconds: (prevDay.focusedSeconds ?? 0) + Math.max(0, focusedSeconds),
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
    recordMistake,
    markMistakeResolved,
    removeMistake,
    addPersonalVocab,
    removePersonalVocab,
    updatePersonalVocabMastery,
    recordReadingAttempt,
    toggleReadingSentenceBookmark,
    setActiveMockExam,
    saveMockExamResult,
    toggleBookmarkedQuestion,
    saveDiagnosticResult,
    updateStudyPlanGoal,
    toggleStudyPlanTask,
    recordPracticeActivity,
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
