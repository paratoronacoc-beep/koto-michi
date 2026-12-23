export type KanaScript = 'hiragana' | 'katakana';
export type KanaGroup =
  | 'basic'
  | 'dakuten'
  | 'handakuten'
  | 'youon'
  | 'voiced-youon'
  | 'special';
export type KanaModification =
  | 'none'
  | 'dakuten'
  | 'handakuten'
  | 'youon'
  | 'dakuten-youon'
  | 'handakuten-youon'
  | 'special'
  | 'foreign';
export type KanaLevel = 'beginner' | 'intermediate' | 'advanced';
export type MasteryLevel = 'new' | 'learning' | 'review' | 'mastered';

export interface KanaExampleWord {
  japanese: string;
  kana: string;
  romaji: string;
  meaningId: string;
}

export interface KanaItem {
  id: string;
  char: string;
  romaji: string;
  pronunciationId: string;
  mnemonicId: string;
  script: KanaScript;
  group: KanaGroup;
  row: string;
  rowLabel: string;
  unitOrder: number;
  baseCharacter?: string;
  baseRomaji?: string;
  modification?: KanaModification;
  soundGroup?: string;
  level?: KanaLevel;
  counterpart?: string;
  isRare?: boolean;
  isAdvanced?: boolean;
  exampleWord: KanaExampleWord;
  confusableWith?: string[];
  notesId?: string;
}

export interface SoundRule {
  id: string;
  script: KanaScript | 'both';
  title: string;
  japaneseLabel: string;
  summary: string;
  explanation: string[];
  examples: {
    japanese: string;
    romaji: string;
    meaningId: string;
    noteId: string;
  }[];
  commonPitfalls?: string[];
}

export interface StrokeCharData {
  code: string;
  strokes: string[];
  numbers: [number, number][];
}

export interface StrokeDataset {
  _meta: {
    source: string;
    copyright: string;
    license: string;
    viewBox: string;
    count: number;
  };
  characters: Record<string, StrokeCharData>;
}

// 26 Curated Vocabulary Categories (15 original preserved + 11 V2 expansion)
export type VocabCategoryId =
  | 'greetings'
  | 'self-intro'
  | 'numbers'
  | 'days-dates'
  | 'time'
  | 'family'
  | 'people'
  | 'food-drinks'
  | 'fruits-veg'
  | 'shopping'
  | 'money-prices'
  | 'transportation'
  | 'places'
  | 'home'
  | 'school'
  | 'daily-activities'
  | 'verbs'
  | 'adjectives'
  | 'weather-seasons'
  | 'body-health'
  | 'colors-shapes'
  | 'travel'
  | 'public-facilities'
  | 'workplace'
  | 'office-comm'
  | 'technology';

export interface VocabCategoryMeta {
  id: VocabCategoryId;
  title: string;
  japaneseTitle: string;
  unit: number; // 1..10 progressive units
  level: 'A1' | 'A1+' | 'A2';
  description: string;
}

export interface VocabUnitMeta {
  unit: number;
  title: string;
  japaneseTitle: string;
  level: 'A1' | 'A1+' | 'A2';
  objective: string;
  categories: VocabCategoryId[];
}

export interface VocabItem {
  id: string;
  category: VocabCategoryId;
  unit: number;
  level?: 'A1' | 'A1+' | 'A2';
  japanese: string;
  kanji?: string;
  kana: string;
  romaji: string;
  meaningId: string;
  partOfSpeech: string;
  formality: 'formal' | 'polite' | 'casual' | 'neutral';
  usageNoteId: string;
  audioAvailable?: boolean;
  reference?: string;
  example: {
    japanese: string;
    kana: string;
    romaji: string;
    meaningId: string;
  };
}

export interface GrammarPoint {
  id: string;
  unit: number;
  title: string;
  pattern: string;
  romajiPattern: string;
  summaryId: string;
  explanationId: string[];
  formalityNote: string;
  linkedTopicNote?: string;
  examples: {
    japanese: string;
    kana: string;
    romaji: string;
    meaningId: string;
  }[];
  checkQuestion: {
    prompt: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
}

export interface GreetingExpression {
  id: string;
  japanese: string;
  kana: string;
  romaji: string;
  meaningId: string;
  whenToUse: string;
  politeness: 'Sangat Sopan' | 'Sopan (Standar)' | 'Kasual / Akrab';
  socialContext: string;
  casualAlternative?: { japanese: string; romaji: string; note: string };
}

export interface DialogueLine {
  speaker: string;
  role: string;
  japanese: string;
  kana: string;
  romaji: string;
  meaningId: string;
}

export interface DialogueScenario {
  id: string;
  title: string;
  japaneseTitle: string;
  situation: string;
  level: 'Pemula A1' | 'Dasar A1+' | 'Praktis A2';
  structureNoteId?: string;
  lines: DialogueLine[];
  keyExpressions: {
    japanese: string;
    kana: string;
    romaji: string;
    explanationId: string;
  }[];
  culturalTipId: string;
}

export interface ConversationExercise {
  id: string;
  type: 'arrange' | 'fill-blank' | 'choose-response' | 'translate' | 'listening';
  promptId: string;
  contextId?: string;
  japaneseAudioText?: string;
  japanesePrompt?: string;
  kanaPrompt?: string;
  romajiPrompt?: string;
  tokens?: string[];
  correctAnswer: string;
  options?: string[];
  explanationId: string;
}

export interface RoleplayStep {
  npcSpeaker: string;
  npcJapanese: string;
  npcKana: string;
  npcRomaji: string;
  npcMeaningId: string;
  choices: {
    japanese: string;
    kana: string;
    romaji: string;
    meaningId: string;
    isBest: boolean;
    feedbackId: string;
  }[];
}

export interface RoleplayScenario {
  id: string;
  title: string;
  settingId: string;
  steps: RoleplayStep[];
}

// 6 Culture Academy Categories (4 original preserved + transportation & disaster)
export type CultureSectionId =
  | 'daily-life'
  | 'basic'
  | 'waste'
  | 'transportation'
  | 'disaster'
  | 'workplace';

export interface CultureReference {
  title: string;
  organization: string;
  url: string;
  accessedAt: string;
  scopeNote?: string;
}

export interface CultureInteractiveScenario {
  prompt: string;
  options: {
    label: string;
    isRecommended: boolean;
    feedback: string;
  }[];
}

export interface CultureTopic {
  id: string;
  section: CultureSectionId;
  title: string;
  subtitle: string;
  learningObjective?: string;
  japaneseTerm: string;
  reading: string;
  regionNotice?: string;
  factDistinctionNote?: string;
  summary: string;
  explanation: string[];
  realLifeContext: string;
  caseStudy: {
    situation: string;
    goodAction: string;
    why: string;
  };
  dos: string[];
  donts: string[];
  checklist?: string[];
  relevantVocab: {
    japanese: string;
    kana: string;
    romaji: string;
    meaningId: string;
  }[];
  interactiveScenario?: CultureInteractiveScenario;
  miniQuiz: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  }[];
  references: CultureReference[];
}

export interface CultureSimulation {
  id: string;
  title: string;
  category: CultureSectionId;
  badge: string;
  regionNotice?: string;
  description: string;
  steps: {
    prompt: string;
    contextNote?: string;
    options: {
      label: string;
      isCorrect: boolean;
      explanation: string;
    }[];
  }[];
}

// Focus Timer & Study Sessions (V2)
export type StudyCategoryId =
  | 'hiragana'
  | 'katakana'
  | 'vocabulary'
  | 'grammar'
  | 'conversation'
  | 'writing'
  | 'culture'
  | 'general';

export type TimerMode = 'stopwatch' | 'pomodoro' | 'open';

export interface StudySession {
  id: string;
  category: StudyCategoryId;
  mode: TimerMode;
  plannedDurationSeconds?: number;
  startTimestamp: string;
  endTimestamp: string;
  focusedSeconds: number;
  completed: boolean;
  timeZone: string;
  dateKey: string; // Local YYYY-MM-DD
  source?: 'timer' | 'practice';
}

export interface ActiveTimerSnapshot {
  sessionId: string;
  mode: TimerMode;
  category: StudyCategoryId;
  plannedDurationSeconds: number;
  startedAtMs: number;
  runningSinceMs: number | null;
  accumulatedMs: number;
  status: 'running' | 'paused';
  pausedReason?: 'manual' | 'background' | 'idle';
  timeZone: string;
}

// Study League (Privacy-first, opt-in)
export interface FriendLeagueEntry {
  id: string;
  displayName: string;
  avatarSeal: string;
  dailyMinutes: number;
  weeklyMinutes: number;
  monthlyMinutes: number;
  completedSessions: number;
  lessonsCompleted: number;
  periodDateKey: string;
  importedAt: string;
}

export interface LeagueProfile {
  optedIn: boolean;
  displayName: string;
  avatarSeal: string;
  joinedAt?: string;
  friends: FriendLeagueEntry[];
}

export interface SrsCardRecord {
  itemId: string;
  itemType: 'hiragana' | 'katakana' | 'vocab';
  due: string;
  stability: number;
  difficulty: number;
  elapsed_days: number;
  scheduled_days: number;
  learning_steps: number;
  reps: number;
  lapses: number;
  state: number;
  last_review?: string;
  mastery: MasteryLevel;
  correctCount: number;
  mistakeCount: number;
}

export interface WritingCharStat {
  char: string;
  attempts: number;
  bestScore: number;
  averageScore: number;
  lastPracticed: string;
}

export interface DailyActivity {
  date: string; // Local YYYY-MM-DD
  reviewsCompleted: number;
  quizAnswered: number;
  quizCorrect: number;
  charactersWritten: number;
  focusedSeconds?: number;
  vocabStudied?: number;
  xpEarned: number;
}

export interface SelfIntroDraft {
  name: string;
  originCity: string;
  country: string;
  role: string;
  hobby: string;
  reason: string;
}

export interface UserSettings {
  theme: 'light' | 'dark';
  showRomaji: boolean;
  audioEnabled: boolean;
  audioRate: number;
  uiSoundEffects: boolean;
  dailyGoal: number; // V1 action goal preserved
  dailyFocusMinutesGoal: number; // V2 streak qualification target (default 15)
  dailyVocabGoal: number; // V2 daily vocabulary target (default 10)
  timeZone: string; // IANA timezone string
  timerIdleMinutes: number; // 0 = off, default 10
  pauseOnHiddenTab: boolean;
  showConsistency: boolean;
  kanaFontStyle: 'kyokasho' | 'gothic';
}

export interface UserProgressState {
  version: number; // 2 in V2
  srsCards: Record<string, SrsCardRecord>;
  writingStats: Record<string, WritingCharStat>;
  completedLessons: string[];
  completedCultureQuizzes: Record<string, { score: number; total: number; completedAt: string }>;
  completedCultureScenarios: Record<string, { score: number; total: number; completedAt: string }>;
  completedVocabUnits: number[];
  favoriteVocabIds: string[];
  studySessions: StudySession[];
  activeTimerSnapshot: ActiveTimerSnapshot | null;
  leagueProfile: LeagueProfile;
  activityLog: Record<string, DailyActivity>;
  totalXp: number;
  lastVisited: {
    path: string;
    label: string;
    timestamp: string;
  };
  selfIntroDraft: SelfIntroDraft;
  settings: UserSettings;
}

export interface LearningPathStage {
  id: string;
  order: number;
  module: 'hiragana' | 'katakana' | 'vocabulary' | 'grammar' | 'conversation' | 'culture';
  title: string;
  japaneseLabel: string;
  description: string;
  route: string;
  estimatedMinutes: number;
  lessons: {
    id: string;
    title: string;
    summary: string;
    route: string;
    isOptional?: boolean;
    targetCheck?: {
      type: 'kana-row' | 'vocab-cat' | 'culture-section' | 'manual';
      key: string;
    };
  }[];
}
