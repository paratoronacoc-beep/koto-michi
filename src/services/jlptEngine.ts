import type {
  ActiveMockExam,
  DiagnosticResult,
  JlptExamSection,
  JlptLevel,
  JlptSkillCategory,
  MockExamMode,
  MockExamResultRecord,
  MockExamSectionPlan,
  StudyPlanGoal,
  UserProgressState,
} from '../types';
import {
  JLPT_QUESTION_BY_ID,
  OFFICIAL_JLPT_SPECS,
  getJlptQuestionsByLevel,
} from '../data/jlpt';
import { ALL_HIRAGANA } from '../data/hiragana';
import { ALL_KATAKANA } from '../data/katakana';
import { KANJI_ITEMS } from '../data/kanji';
import { N5_READING_PASSAGES } from '../data/readingPassages';

/**
 * Deterministic selection helper to pick a balanced exam subset across question types
 * without calling Math.random() during render.
 */
function pickBalancedIds(
  ids: string[],
  limit: number,
  seed: number,
): string[] {
  if (ids.length <= limit) return [...ids];
  const offset = Math.abs(seed) % ids.length;
  const rotated = [...ids.slice(offset), ...ids.slice(0, offset)];
  return rotated.slice(0, limit);
}

/**
 * Build a complete section-based Mock Exam plan using official JEES durations.
 */
export function buildMockExamSession(params: {
  level: JlptLevel;
  mode: MockExamMode;
  customCount?: number;
  customMinutes?: number;
  customSection?: JlptExamSection | 'all';
  nowMs?: number;
  seed?: number;
}): ActiveMockExam {
  const {
    level,
    mode,
    customCount = 15,
    customMinutes = 20,
    customSection = 'all',
    nowMs = Date.now(),
    seed = Math.floor(nowMs / 1000) % 97,
  } = params;

  const spec = OFFICIAL_JLPT_SPECS[level];
  const pool = getJlptQuestionsByLevel(level);
  const vocabIds = pool.filter((q) => q.section === 'vocabulary').map((q) => q.id);
  const gramIds = pool
    .filter((q) => q.section === 'grammar-reading' && q.skillCategory === 'grammar')
    .map((q) => q.id);
  const readIds = pool
    .filter((q) => q.section === 'grammar-reading' && q.skillCategory === 'reading')
    .map((q) => q.id);
  const listenIds = pool.filter((q) => q.section === 'listening').map((q) => q.id);

  let sections: MockExamSectionPlan[];

  if (mode === 'full') {
    sections = [
      {
        section: 'vocabulary',
        titleId: spec.sections[0].titleId,
        durationSeconds: spec.sections[0].durationSeconds,
        questionIds: pickBalancedIds(vocabIds, 20, seed),
      },
      {
        section: 'grammar-reading',
        titleId: spec.sections[1].titleId,
        durationSeconds: spec.sections[1].durationSeconds,
        questionIds: [
          ...pickBalancedIds(gramIds, 16, seed + 3),
          ...pickBalancedIds(readIds, 12, seed + 7),
        ],
      },
      {
        section: 'listening',
        titleId: spec.sections[2].titleId,
        durationSeconds: spec.sections[2].durationSeconds,
        questionIds: pickBalancedIds(listenIds, 12, seed + 11),
      },
    ];
  } else if (mode === 'vocabulary') {
    sections = [
      {
        section: 'vocabulary',
        titleId: spec.sections[0].titleId,
        durationSeconds: spec.sections[0].durationSeconds,
        questionIds: pickBalancedIds(vocabIds, 24, seed),
      },
    ];
  } else if (mode === 'grammar-reading') {
    sections = [
      {
        section: 'grammar-reading',
        titleId: spec.sections[1].titleId,
        durationSeconds: spec.sections[1].durationSeconds,
        questionIds: [
          ...pickBalancedIds(gramIds, 18, seed),
          ...pickBalancedIds(readIds, 14, seed + 5),
        ],
      },
    ];
  } else if (mode === 'listening') {
    sections = [
      {
        section: 'listening',
        titleId: spec.sections[2].titleId,
        durationSeconds: spec.sections[2].durationSeconds,
        questionIds: pickBalancedIds(listenIds, 16, seed),
      },
    ];
  } else {
    // Custom Practice Test
    const filtered =
      customSection === 'all'
        ? pool.map((q) => q.id)
        : pool.filter((q) => q.section === customSection).map((q) => q.id);
    sections = [
      {
        section: customSection === 'all' ? 'vocabulary' : customSection,
        titleId: `Latihan Kustom ${level} (${customCount} Soal · ${customMinutes} Menit)`,
        durationSeconds: Math.max(5, Math.min(120, customMinutes)) * 60,
        questionIds: pickBalancedIds(filtered, Math.max(5, Math.min(40, customCount)), seed),
      },
    ];
  }

  return {
    examId: `exam-${level.toLowerCase()}-${nowMs}`,
    level,
    mode,
    sections,
    currentSectionIndex: 0,
    currentQuestionIndex: 0,
    sectionStartedAtMs: nowMs,
    elapsedBeforeSectionsSeconds: 0,
    answers: {},
    flaggedIds: [],
    completedSectionIndices: [],
    startedAtIso: new Date(nowMs).toISOString(),
  };
}

/**
 * Timestamp-based remaining seconds for the active exam section.
 * Immune to browser timer throttling, tab switches, page refresh, and orientation changes.
 */
export function getExamSectionRemainingSeconds(
  exam: ActiveMockExam,
  nowMs: number = Date.now(),
): number {
  const currentSec = exam.sections[exam.currentSectionIndex];
  if (!currentSec) return 0;
  const elapsedSec = Math.max(0, Math.floor((nowMs - exam.sectionStartedAtMs) / 1000));
  return Math.max(0, currentSec.durationSeconds - elapsedSec);
}

/**
 * Advance exam to the next section or signal completion when last section finishes.
 */
export function advanceExamSection(
  exam: ActiveMockExam,
  nowMs: number = Date.now(),
): { completed: boolean; nextExam: ActiveMockExam; sectionElapsedSeconds: number } {
  const currentSec = exam.sections[exam.currentSectionIndex];
  const rawElapsed = Math.max(1, Math.floor((nowMs - exam.sectionStartedAtMs) / 1000));
  const clampedElapsed = currentSec
    ? Math.min(currentSec.durationSeconds, rawElapsed)
    : rawElapsed;
  const completedSections = Array.from(
    new Set([...exam.completedSectionIndices, exam.currentSectionIndex]),
  );

  const isLast = exam.currentSectionIndex + 1 >= exam.sections.length;
  if (isLast) {
    return {
      completed: true,
      sectionElapsedSeconds: clampedElapsed,
      nextExam: {
        ...exam,
        completedSectionIndices: completedSections,
        elapsedBeforeSectionsSeconds: exam.elapsedBeforeSectionsSeconds + clampedElapsed,
      },
    };
  }

  return {
    completed: false,
    sectionElapsedSeconds: clampedElapsed,
    nextExam: {
      ...exam,
      currentSectionIndex: exam.currentSectionIndex + 1,
      currentQuestionIndex: 0,
      sectionStartedAtMs: nowMs,
      elapsedBeforeSectionsSeconds: exam.elapsedBeforeSectionsSeconds + clampedElapsed,
      completedSectionIndices: completedSections,
    },
  };
}

/**
 * Grade a finished Mock Exam honestly (Practice Accuracy + Section Strength + Readiness Indicator).
 * NEVER claims to be an official IRT-scaled JLPT score.
 */
export function gradeMockExam(
  exam: ActiveMockExam,
  finishedAtMs: number = Date.now(),
): MockExamResultRecord {
  const allQuestionIds = exam.sections.flatMap((s) => s.questionIds);
  const skillAcc: Record<JlptSkillCategory, { correct: number; total: number }> = {
    vocabulary: { correct: 0, total: 0 },
    grammar: { correct: 0, total: 0 },
    reading: { correct: 0, total: 0 },
    listening: { correct: 0, total: 0 },
  };

  let correctCount = 0;
  let incorrectCount = 0;
  let unansweredCount = 0;

  allQuestionIds.forEach((qid) => {
    const q = JLPT_QUESTION_BY_ID.get(qid);
    if (!q) return;
    skillAcc[q.skillCategory].total += 1;
    const picked = exam.answers[qid];
    if (picked === undefined) {
      unansweredCount += 1;
    } else if (picked === q.correctIndex) {
      correctCount += 1;
      skillAcc[q.skillCategory].correct += 1;
    } else {
      incorrectCount += 1;
    }
  });

  const totalQuestions = allQuestionIds.length;
  const accuracyPct =
    totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;

  const toBreakdown = (s: { correct: number; total: number }) => ({
    correct: s.correct,
    total: s.total,
    accuracyPct: s.total > 0 ? Math.round((s.correct / s.total) * 100) : 0,
  });

  const currentSec = exam.sections[exam.currentSectionIndex];
  const lastElapsed = currentSec
    ? Math.min(
        currentSec.durationSeconds,
        Math.max(1, Math.floor((finishedAtMs - exam.sectionStartedAtMs) / 1000)),
      )
    : 0;
  const timeSpentSeconds = exam.completedSectionIndices.includes(exam.currentSectionIndex)
    ? exam.elapsedBeforeSectionsSeconds
    : exam.elapsedBeforeSectionsSeconds + lastElapsed;

  let readinessLabel: MockExamResultRecord['readinessLabel'] = 'Fondasi Awal';
  if (accuracyPct >= 80) readinessLabel = 'Siap Simulasi Penuh';
  else if (accuracyPct >= 65) readinessLabel = 'Mendekati Siap';
  else if (accuracyPct >= 45) readinessLabel = 'Sedang Berkembang';

  return {
    id: exam.examId,
    level: exam.level,
    mode: exam.mode,
    completedAt: new Date(finishedAtMs).toISOString(),
    totalQuestions,
    correctCount,
    incorrectCount,
    unansweredCount,
    accuracyPct,
    timeSpentSeconds,
    skills: {
      vocabulary: toBreakdown(skillAcc.vocabulary),
      grammar: toBreakdown(skillAcc.grammar),
      reading: toBreakdown(skillAcc.reading),
      listening: toBreakdown(skillAcc.listening),
    },
    readinessLabel,
    answers: { ...exam.answers },
    questionIds: allQuestionIds,
    flaggedIds: [...exam.flaggedIds],
  };
}

/**
 * Evaluate honest N4 Readiness based on ACTUAL user N5 mastery, never just menu visits!
 */
export function computeN4Readiness(state: UserProgressState): {
  readyScorePct: number;
  isReadyForN4: boolean;
  kanaMasteryPct: number;
  n5KanjiEnrolled: number;
  n5PassagesDone: number;
  bestN5MockPct: number | null;
  guidanceId: string;
} {
  const basicKanaIds = [
    ...ALL_HIRAGANA.filter((k) => k.group === 'basic').map((k) => k.id),
    ...ALL_KATAKANA.filter((k) => k.group === 'basic').map((k) => k.id),
  ];
  const learnedKana = basicKanaIds.filter(
    (id) => state.srsCards[id] && state.srsCards[id].mastery !== 'new',
  ).length;
  const kanaMasteryPct = Math.round((learnedKana / Math.max(1, basicKanaIds.length)) * 100);

  const n5Kanji = KANJI_ITEMS.filter((k) => k.level === 'beginner' || k.level === 'N5');
  const n5KanjiEnrolled = n5Kanji.filter((k) => Boolean(state.srsCards[k.id])).length;
  const kanjiScore = Math.min(100, Math.round((n5KanjiEnrolled / 30) * 100));

  const n5PassagesDone = N5_READING_PASSAGES.filter(
    (p) => state.readingProgress[p.id]?.completed,
  ).length;
  const readingScore = Math.min(100, Math.round((n5PassagesDone / 5) * 100));

  const n5Mocks = state.mockExamHistory.filter((m) => m.level === 'N5');
  const bestN5MockPct =
    n5Mocks.length > 0 ? Math.max(...n5Mocks.map((m) => m.accuracyPct)) : null;
  const mockScore = bestN5MockPct ?? 0;

  const readyScorePct = Math.round(
    kanaMasteryPct * 0.25 + kanjiScore * 0.2 + readingScore * 0.25 + mockScore * 0.3,
  );
  const isReadyForN4 =
    (bestN5MockPct !== null && bestN5MockPct >= 65) || readyScorePct >= 65;

  let guidanceId =
    'Selesaikan fondasi Hiragana/Katakana, bacaan Level 4 (N5), dan minimal satu Simulasi JLPT N5 dengan akurasi ≥ 65% sebelum fokus penuh ke N4.';
  if (isReadyForN4) {
    guidanceId =
      'Fondasi N5 Anda sudah terlihat solid. Anda siap melangkah ke kosakata 用法, tata bahasa kompleks, dan bacaan JLPT N4!';
  } else if (readyScorePct >= 35) {
    guidanceId =
      'Progres N5 Anda sedang berkembang baik. Anda sudah boleh mulai mencicipi Unit 7 Kanji N4 sambil memperkuat Simulasi N5.';
  }

  return {
    readyScorePct,
    isReadyForN4,
    kanaMasteryPct,
    n5KanjiEnrolled,
    n5PassagesDone,
    bestN5MockPct,
    guidanceId,
  };
}

// =========================================================================
// DIAGNOSTIC ASSESSMENT (Identifies starting point; never an official score)
// =========================================================================
export interface DiagnosticQuestion {
  id: string;
  domain: 'kana' | 'vocab' | 'grammar' | 'reading';
  tier: 'basic' | 'N5' | 'N4';
  promptJp: string;
  promptId: string;
  options: string[];
  correctIndex: number;
  explanationId: string;
}

export const DIAGNOSTIC_QUESTIONS: DiagnosticQuestion[] = [
  {
    id: 'diag-01',
    domain: 'kana',
    tier: 'basic',
    promptJp: 'ぎゅうにゅう',
    promptId: 'Bagaimana cara membaca kata Hiragana berikut?',
    options: ['kiyukuniyuu', 'gyuunyuu', 'kyuunyuu', 'guunyuu'],
    correctIndex: 1,
    explanationId: 'ぎゅ = gyu + う (panjang) + にゅ = nyu + う (panjang) → gyuunyuu (susu).',
  },
  {
    id: 'diag-02',
    domain: 'kana',
    tier: 'basic',
    promptJp: 'コンピューター',
    promptId: 'Kata Katakana berikut dibaca:',
    options: ['konpyuutaa', 'konbuutaa', 'konyuutaa', 'sonpyuutaa'],
    correctIndex: 0,
    explanationId: 'ピュー = pyuu (handakuten yōon) dan ター = taa → konpyuutaa.',
  },
  {
    id: 'diag-03',
    domain: 'kana',
    tier: 'basic',
    promptJp: 'きって',
    promptId: 'Fungsi tanda っ kecil pada 「きって」 adalah:',
    options: ['Memanjangkan bunyi i', 'Menggandakan konsonan t (kitte)', 'Mengubah t menjadi d', 'Menghilangkan huruf て'],
    correctIndex: 1,
    explanationId: 'Sokuon っ menggandakan konsonan berikutnya: きって = kitte (prangko).',
  },
  {
    id: 'diag-04',
    domain: 'vocab',
    tier: 'N5',
    promptJp: '毎日 【七時半】 に 家を 出ます。',
    promptId: 'Cara baca 【七時半】 adalah:',
    options: ['しちじはん', 'ななじぶん', 'しちときはん', 'ひちじはん'],
    correctIndex: 0,
    explanationId: '七時半 dibaca しちじはん (07.30).',
  },
  {
    id: 'diag-05',
    domain: 'vocab',
    tier: 'N5',
    promptJp: 'へやが くらい ですから、電気を （　） ください。',
    promptId: 'Pilih kata kerja yang tepat ("tolong nyalakan lampu").',
    options: ['けして', 'つけて', 'あけて', 'しめて'],
    correctIndex: 1,
    explanationId: '電気をつける = menyalakan lampu.',
  },
  {
    id: 'diag-06',
    domain: 'vocab',
    tier: 'N4',
    promptJp: 'あしたの 会議の 【予定】 が 変更に なりました。',
    promptId: 'Arti dan bacaan kata 【予定】 adalah:',
    options: ['よてい (rencana / jadwal)', 'よやく (reservasi)', 'じゅんび (persiapan)', 'れんらく (kontak)'],
    correctIndex: 0,
    explanationId: '予定 = よてい (jadwal/rencana).',
  },
  {
    id: 'diag-07',
    domain: 'grammar',
    tier: 'N5',
    promptJp: 'わたしは 毎朝 電車 （　） 大学へ 行きます。',
    promptId: 'Pilih partikel sarana transportasi.',
    options: ['を', 'に', 'で', 'が'],
    correctIndex: 2,
    explanationId: 'Partikel で menandai alat transportasi.',
  },
  {
    id: 'diag-08',
    domain: 'grammar',
    tier: 'N5',
    promptJp: 'ここで 写真を とって （　） いいですか。',
    promptId: 'Lengkapi ungkapan meminta izin.',
    options: ['は', 'も', 'を', 'から'],
    correctIndex: 1,
    explanationId: '〜てもいいですか = bolehkah saya melakukan...?',
  },
  {
    id: 'diag-09',
    domain: 'grammar',
    tier: 'N4',
    promptJp: 'うっかり 電車に 傘を 忘れて （　）。',
    promptId: 'Pilih pola penyesalan tingkat N4.',
    options: ['みました', 'おきました', 'しまいました', 'ありました'],
    correctIndex: 2,
    explanationId: '〜てしまいました menunjukkan penyesalan/ketidaksengajaan.',
  },
  {
    id: 'diag-10',
    domain: 'reading',
    tier: 'N5',
    promptJp: '図書館は 水曜日の 午前だけ 開いています（9:00〜12:00）。午後は 休みです。',
    promptId: 'Apakah mahasiswa bisa membaca di perpustakaan pada Rabu pukul 14.00?',
    options: ['Bisa, buka sampai malam', 'Tidak bisa, Rabu siang tutup', 'Hanya untuk dosen', 'Buka khusus hari Rabu'],
    correctIndex: 1,
    explanationId: 'Teks menyebutkan hanya buka pagi (09.00–12.00) dan siang libur/tutup.',
  },
  {
    id: 'diag-11',
    domain: 'reading',
    tier: 'N4',
    promptJp: '部長の 出張が 急に 決まった ため、会議は 午前十時から 午後二時に 変更に なりました。',
    promptId: 'Pukul berapa rapat dilaksanakan setelah diubah?',
    options: ['10.00 pagi', '14.00 siang', '17.00 sore', 'Dibatalkan seluruhnya'],
    correctIndex: 1,
    explanationId: 'Rapat dipindah dari pukul 10.00 menjadi 午後二時 (14.00).',
  },
  {
    id: 'diag-12',
    domain: 'reading',
    tier: 'N4',
    promptJp: '先輩に「困った ときは 早めに 相談して いいんですよ」と 言われて、安心しました。',
    promptId: 'Bagaimana perasaan pembicara setelah mendengar ucapan seniornya?',
    options: ['Khawatir', 'Lega (安心しました)', 'Marah', 'Bingung'],
    correctIndex: 1,
    explanationId: '安心しました berarti merasa lega.',
  },
];

export function evaluateDiagnostic(answers: Record<string, number>): DiagnosticResult {
  const counts = { kana: 0, vocab: 0, grammar: 0, reading: 0 };
  let totalCorrect = 0;

  DIAGNOSTIC_QUESTIONS.forEach((q) => {
    if (answers[q.id] === q.correctIndex) {
      counts[q.domain] += 1;
      totalCorrect += 1;
    }
  });

  const scores = {
    kana: Math.round((counts.kana / 3) * 100),
    vocab: Math.round((counts.vocab / 3) * 100),
    grammar: Math.round((counts.grammar / 3) * 100),
    reading: Math.round((counts.reading / 3) * 100),
  };

  let recommendedTrack: DiagnosticResult['recommendedTrack'];
  let summaryId =
    'Disarankan memulai dari penguatan Hiragana, Katakana, Dakuten, Yōon, dan Reading Level 0–1 agar fondasi membaca kuat.';

  if (scores.kana < 67) {
    recommendedTrack = 'start-kana';
  } else if (totalCorrect <= 6) {
    recommendedTrack = 'start-n5';
    summaryId =
      'Dasar Kana Anda sudah baik! Langkah paling tepat berikutnya adalah memulai jalur Persiapan JLPT N5 (Kosakata, Kanji Pemula/N5, dan Reading Level 2–4).';
  } else if (totalCorrect <= 9) {
    recommendedTrack = 'continue-n5';
    summaryId =
      'Anda sudah menguasai sebagian besar kompetensi dasar N5. Lanjutkan pendalaman Tata Bahasa, Reading Level 4, dan uji kesiapan lewat Simulasi JLPT N5.';
  } else {
    recommendedTrack = 'begin-n4';
    summaryId =
      'Penguasaan fondasi N5 Anda sangat baik! Anda siap mulai mempelajari kosakata 用法, Kanji N4, tata bahasa kompleks, dan Reading Level 5 (JLPT N4).';
  }

  return {
    completedAt: new Date().toISOString(),
    recommendedTrack,
    scores,
    totalCorrect,
    totalQuestions: DIAGNOSTIC_QUESTIONS.length,
    summaryId,
  };
}

// =========================================================================
// STUDY PLANNER TEMPLATES (Realistic daily plans linked to Focus & Streak)
// =========================================================================
export interface StudyPlanTask {
  id: string;
  title: string;
  minutes: number;
  route: string;
  categoryLabel: string;
}

export function getDailyPlanTasks(goal: StudyPlanGoal, dailyMinutes: number): StudyPlanTask[] {
  const short = dailyMinutes <= 15;
  if (goal === 'zero') {
    return [
      { id: 'plan-kana', title: 'Pelajari 1 baris Hiragana / Katakana + audio', minutes: short ? 5 : 10, route: '/hiragana', categoryLabel: 'Aksara' },
      { id: 'plan-write', title: 'Latih menulis 5 karakter di Writing Lab', minutes: short ? 5 : 8, route: '/menulis', categoryLabel: 'Menulis' },
      { id: 'plan-read', title: 'Baca 1 teks Level 0–2 di Reading Lab', minutes: short ? 5 : 7, route: '/membaca', categoryLabel: 'Membaca' },
      { id: 'plan-review', title: 'Selesaikan kartu jatuh tempo di Daily Review', minutes: 5, route: '/ulasan', categoryLabel: 'SRS' },
    ];
  }
  if (goal === 'jlpt-n5') {
    return [
      { id: 'plan-n5-kanji', title: 'Pelajari 5 Kanji Unit 1–6 & masukkan ke SRS', minutes: short ? 5 : 8, route: '/kanji', categoryLabel: 'Kanji N5' },
      { id: 'plan-n5-read', title: 'Kerjakan 1 bacaan Level 4 (JLPT N5) tanpa terjemahan awal', minutes: short ? 5 : 10, route: '/membaca', categoryLabel: 'Reading N5' },
      { id: 'plan-n5-practice', title: 'Latihan 10 soal Kosakata & Tata Bahasa N5', minutes: short ? 5 : 10, route: '/latihan', categoryLabel: 'Latihan' },
      { id: 'plan-n5-review', title: 'Ulas kartu SRS & periksa Buku Kesalahan', minutes: 5, route: '/ulasan', categoryLabel: 'Review' },
    ];
  }
  return [
    { id: 'plan-n4-kanji', title: 'Pelajari 5 Kanji N4 (Unit 7–10) & kosakata majemuk', minutes: short ? 5 : 10, route: '/kanji', categoryLabel: 'Kanji N4' },
    { id: 'plan-n4-read', title: 'Analisis 1 teks Level 5 (JLPT N4: Email/Pengumuman/Esai)', minutes: short ? 6 : 12, route: '/membaca', categoryLabel: 'Reading N4' },
    { id: 'plan-n4-mock', title: 'Latih soal N4 用法 / Tata Bahasa / Mendengarkan', minutes: short ? 6 : 12, route: '/ujian', categoryLabel: 'JLPT N4' },
    { id: 'plan-n4-review', title: 'Ulangi kartu SRS & catat kata sulit di Buku Kosakata', minutes: 5, route: '/ulasan', categoryLabel: 'Review' },
  ];
}
