export type KanaScript = 'hiragana' | 'katakana';
export type KanaGroup = 'basic' | 'dakuten' | 'handakuten' | 'youon';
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

export type VocabCategoryId =
  | 'greetings'
  | 'self-intro'
  | 'numbers'
  | 'days-dates'
  | 'time'
  | 'family'
  | 'food-drinks'
  | 'school'
  | 'transportation'
  | 'shopping'
  | 'places'
  | 'verbs'
  | 'adjectives'
  | 'daily-activities'
  | 'workplace';

export interface VocabCategoryMeta {
  id: VocabCategoryId;
  title: string;
  japaneseTitle: string;
  unit: 1 | 2 | 3;
  description: string;
}

export interface VocabItem {
  id: string;
  category: VocabCategoryId;
  unit: 1 | 2 | 3;
  japanese: string;
  kana: string;
  romaji: string;
  meaningId: string;
  partOfSpeech: string;
  formality: 'formal' | 'polite' | 'casual' | 'neutral';
  usageNoteId: string;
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

export type CultureSectionId = 'basic' | 'waste' | 'workplace' | 'daily-life';

export interface CultureReference {
  title: string;
  organization: string;
  url: string;
  accessedAt: string;
  scopeNote?: string;
}

export interface CultureTopic {
  id: string;
  section: CultureSectionId;
  title: string;
  subtitle: string;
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
  miniQuiz: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  }[];
  references: CultureReference[];
}

export interface SrsCardRecord {
  itemId: string;
  itemType: 'hiragana' | 'katakana' | 'vocab';
  due: string; // ISO string
  stability: number;
  difficulty: number;
  elapsed_days: number;
  scheduled_days: number;
  learning_steps: number;
  reps: number;
  lapses: number;
  state: number; // 0=New, 1=Learning, 2=Review, 3=Relearning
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
  date: string; // YYYY-MM-DD
  reviewsCompleted: number;
  quizAnswered: number;
  quizCorrect: number;
  charactersWritten: number;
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
  dailyGoal: number;
  showConsistency: boolean;
  kanaFontStyle: 'kyokasho' | 'gothic';
}

export interface UserProgressState {
  version: number;
  srsCards: Record<string, SrsCardRecord>;
  writingStats: Record<string, WritingCharStat>;
  completedLessons: string[];
  completedCultureQuizzes: Record<string, { score: number; total: number; completedAt: string }>;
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
    targetCheck?: {
      type: 'kana-row' | 'vocab-cat' | 'culture-section' | 'manual';
      key: string;
    };
  }[];
}
