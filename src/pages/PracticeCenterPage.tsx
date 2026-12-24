import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  BookMarked,
  CheckCircle2,
  Clock,
  Headphones,
  Play,
  Plus,
  RotateCcw,
  Search,
  Sparkles,
  Trash2,
  XCircle,
} from 'lucide-react';
import { ALL_HIRAGANA } from '../data/hiragana';
import { ALL_KATAKANA } from '../data/katakana';
import { VOCABULARY_ITEMS } from '../data/vocabulary';
import { KANJI_ITEMS } from '../data/kanji';
import { GRAMMAR_POINTS } from '../data/grammar';
import { CONVERSATION_EXERCISES } from '../data/conversation';
import {
  ALL_JLPT_QUESTIONS,
  JLPT_N4_QUESTIONS,
  JLPT_N5_QUESTIONS,
  JLPT_SCRIPT_BY_ID,
} from '../data/jlpt';
import {
  ALL_READING_PASSAGES,
  READING_PASSAGE_BY_ID,
} from '../data/readingPassages';
import { useApp } from '../context/AppContext';
import type { MasteryLevel, MistakeCategory, MistakeRecord } from '../types';
import { AudioButton } from '../components/AudioButton';

type CenterTab = 'practice' | 'daily-mix' | 'mistakes' | 'notebook';
type PracticeCategory =
  | 'kana-recognition'
  | 'kana-reading'
  | 'vocabulary'
  | 'kanji'
  | 'grammar'
  | 'sentence-building'
  | 'reading'
  | 'listening'
  | 'conversation'
  | 'jlpt'
  | 'mixed'
  | 'weakness';
type PracticeMode = 'learning' | 'test' | 'timed' | 'daily' | 'weakness' | 'random';
type DifficultyFilter = 'all' | 'basic' | 'N5' | 'N4';

interface UnifiedPracticeQuestion {
  id: string;
  category: MistakeCategory;
  level: 'Basic' | 'N5' | 'N4';
  badge: string;
  promptJp: string;
  promptId: string;
  compositionHint?: string;
  passageText?: string;
  audioText?: string;
  options: string[];
  correctIndex: number;
  explanationId: string;
}

const PRACTICE_CATEGORIES: { id: PracticeCategory; title: string; subtitle: string }[] = [
  { id: 'kana-recognition', title: '1. Kana Recognition', subtitle: 'Kenali Hiragana, Katakana, Dakuten & Yōon' },
  { id: 'kana-reading', title: '2. Kana Reading', subtitle: 'Baca kata utuh & kata serapan Katakana' },
  { id: 'vocabulary', title: '3. Vocabulary Practice', subtitle: '260 kosakata A1–A2 & bank kosakata JLPT' },
  { id: 'kanji', title: '4. Kanji Practice', subtitle: '100 Kanji Pemula, N5 & N4 dalam konteks' },
  { id: 'grammar', title: '5. Grammar Practice', subtitle: 'Partikel dasar hingga pola kompleks N4' },
  { id: 'sentence-building', title: '6. Sentence Building (★)', subtitle: 'Susun potongan kalimat gaya JLPT ★' },
  { id: 'reading', title: '7. Reading Comprehension', subtitle: 'Pemahaman teks pendek & pengumuman' },
  { id: 'listening', title: '8. Listening Comprehension', subtitle: 'Dialog audio bahasa Jepang (ja-JP)' },
  { id: 'conversation', title: '9. Conversation Practice', subtitle: 'Respons situasional & percakapan nyata' },
  { id: 'jlpt', title: '10. JLPT Preparation', subtitle: 'Campuran bank soal resmi gaya N5 & N4' },
  { id: 'mixed', title: '11. Mixed Challenge', subtitle: 'Lintas seluruh keterampilan bahasa Jepang' },
  { id: 'weakness', title: '12. Weakness Review', subtitle: 'Fokus mengulang soal dari Buku Kesalahan' },
];

const PRACTICE_MODES: { id: PracticeMode; label: string; desc: string }[] = [
  { id: 'learning', label: 'Learning Mode', desc: 'Langsung lihat jawaban benar & pembahasan setelah tiap soal.' },
  { id: 'test', label: 'Test Mode', desc: 'Uji tanpa bocoran kunci — pembahasan keluar setelah submit akhir.' },
  { id: 'timed', label: 'Timed Challenge', desc: 'Tantangan berbatas waktu (20 detik/soal) dengan timer timestamp.' },
  { id: 'daily', label: 'Daily Challenge', desc: 'Paket campuran harian terkurasi (Kana, Vocab, Grammar, Reading, Listening).' },
  { id: 'weakness', label: 'Weakness Mode', desc: 'Prioritaskan kesalahan yang tercatat di Buku Kesalahan Anda.' },
  { id: 'random', label: 'Random Practice', desc: 'Pilihan acak dinamis sesuai kategori & tingkat kesulitan.' },
];

const MISTAKE_CATEGORY_LABELS: Record<MistakeCategory, string> = {
  kana: 'Kana',
  vocabulary: 'Kosakata',
  kanji: 'Kanji',
  grammar: 'Tata Bahasa',
  reading: 'Membaca',
  listening: 'Mendengarkan',
};

function deterministicRotate<T>(arr: T[], seed: number): T[] {
  if (arr.length <= 1) return [...arr];
  const off = Math.abs(seed) % arr.length;
  return [...arr.slice(off), ...arr.slice(0, off)];
}

function buildUniqueOptions(correct: string, pool: string[], seed: number): { options: string[]; correctIndex: number } {
  const seen = new Set<string>([correct]);
  const opts = [correct];
  for (const cand of deterministicRotate(pool, seed)) {
    if (cand && !seen.has(cand)) {
      seen.add(cand);
      opts.push(cand);
      if (opts.length === 4) break;
    }
  }
  const shift = Math.abs(seed) % opts.length;
  const rotated = [...opts.slice(shift), ...opts.slice(0, shift)];
  return { options: rotated, correctIndex: rotated.indexOf(correct) };
}

function buildQuestionPool(
  category: PracticeCategory,
  difficulty: DifficultyFilter,
  count: number,
  seed: number,
  mistakes: MistakeRecord[],
): UnifiedPracticeQuestion[] {
  const allKana = [...ALL_HIRAGANA, ...ALL_KATAKANA];
  const romajiPool = allKana.map((k) => k.romaji);
  const meaningPool = VOCABULARY_ITEMS.map((v) => v.meaningId);
  const kanjiMeaningPool = KANJI_ITEMS.map((k) => k.meaningId);

  const makeKanaRec = (n: number, s: number): UnifiedPracticeQuestion[] =>
    deterministicRotate(allKana, s)
      .slice(0, n)
      .map((k, idx) => {
        const { options, correctIndex } = buildUniqueOptions(k.romaji, romajiPool, s + idx * 5);
        return {
          id: `pc-kr-${k.id}-${s}`,
          category: 'kana',
          level: 'Basic',
          badge: `Kana · ${k.script === 'hiragana' ? 'Hiragana' : 'Katakana'}`,
          promptJp: k.char,
          promptId: `Pilih pelafalan romaji yang tepat untuk karakter ini (${k.rowLabel}):`,
          audioText: k.char,
          options,
          correctIndex,
          explanationId: `${k.char} dibaca "${k.romaji}". Contoh kata: ${k.exampleWord.kana} (${k.exampleWord.romaji} = ${k.exampleWord.meaningId}).`,
        };
      });

  const makeKanaRead = (n: number, s: number): UnifiedPracticeQuestion[] =>
    deterministicRotate(allKana, s + 11)
      .slice(0, n)
      .map((k, idx) => {
        const wordMeaningPool = allKana.map((x) => `${x.exampleWord.romaji} (${x.exampleWord.meaningId})`);
        const correct = `${k.exampleWord.romaji} (${k.exampleWord.meaningId})`;
        const { options, correctIndex } = buildUniqueOptions(correct, wordMeaningPool, s + idx * 7);
        return {
          id: `pc-krd-${k.id}-${s}`,
          category: 'kana',
          level: 'Basic',
          badge: 'Kana Reading',
          promptJp: k.exampleWord.kana,
          promptId: 'Baca kata kana berikut dan pilih cara baca serta artinya:',
          audioText: k.exampleWord.kana,
          options,
          correctIndex,
          explanationId: `${k.exampleWord.kana} dibaca ${k.exampleWord.romaji} yang berarti "${k.exampleWord.meaningId}".`,
        };
      });

  const makeVocab = (n: number, s: number): UnifiedPracticeQuestion[] =>
    deterministicRotate(VOCABULARY_ITEMS, s + 3)
      .slice(0, n)
      .map((v, idx) => {
        const { options, correctIndex } = buildUniqueOptions(v.meaningId, meaningPool, s + idx * 9);
        return {
          id: `pc-voc-${v.id}-${s}`,
          category: 'vocabulary',
          level: v.level === 'A2' ? 'N4' : 'N5',
          badge: `Kosakata · Unit ${v.unit}`,
          promptJp: `${v.japanese}${v.japanese !== v.kana ? ` (${v.kana})` : ''}`,
          promptId: 'Apa arti kosakata bahasa Jepang berikut?',
          audioText: v.kana,
          options,
          correctIndex,
          explanationId: `${v.japanese} (${v.kana} / ${v.romaji}) berarti "${v.meaningId}". Contoh: ${v.example.japanese} (${v.example.meaningId}).`,
        };
      });

  const makeKanji = (n: number, s: number): UnifiedPracticeQuestion[] => {
    const filtered = KANJI_ITEMS.filter((k) => {
      if (difficulty === 'basic') return k.level === 'beginner';
      if (difficulty === 'N5') return k.level === 'beginner' || k.level === 'N5';
      if (difficulty === 'N4') return k.level === 'N4';
      return true;
    });
    return deterministicRotate(filtered, s + 7)
      .slice(0, n)
      .map((k, idx) => {
        const { options, correctIndex } = buildUniqueOptions(k.meaningId, kanjiMeaningPool, s + idx * 11);
        return {
          id: `pc-knj-${k.id}-${s}`,
          category: 'kanji',
          level: k.level === 'beginner' ? 'Basic' : k.level,
          badge: `Kanji · ${k.level === 'beginner' ? 'Pemula' : `JLPT ${k.level}`}`,
          promptJp: `${k.char}  (${k.exampleVocab[0]?.japanese ?? ''})`,
          promptId: 'Pilih arti utama karakter Kanji ini:',
          audioText: k.exampleVocab[0]?.japanese ?? k.char,
          options,
          correctIndex,
          explanationId: `${k.char} berarti "${k.meaningId}". Contoh: ${k.exampleVocab[0]?.japanese} (${k.exampleVocab[0]?.kana} = ${k.exampleVocab[0]?.meaningId}).`,
        };
      });
  };

  const mapJlpt = (q: (typeof ALL_JLPT_QUESTIONS)[number]): UnifiedPracticeQuestion => {
    const passage = q.passageId ? READING_PASSAGE_BY_ID.get(q.passageId) : undefined;
    const script = q.listeningScriptId ? JLPT_SCRIPT_BY_ID.get(q.listeningScriptId) : undefined;
    return {
      id: q.id,
      category: q.skillCategory,
      level: q.level,
      badge: `JLPT ${q.level} · ${q.questionType}`,
      promptJp: q.promptJp,
      promptId: q.promptId,
      compositionHint: q.compositionHint,
      passageText: passage
        ? passage.sentences.map((s) => s.segments.map((seg) => seg.text).join('')).join(' ')
        : undefined,
      audioText: script ? script.lines.map((l) => l.japanese).join('。 ') : undefined,
      options: q.options,
      correctIndex: q.correctIndex,
      explanationId: q.explanationId,
    };
  };

  const jlptByDiff =
    difficulty === 'N5'
      ? JLPT_N5_QUESTIONS
      : difficulty === 'N4'
        ? JLPT_N4_QUESTIONS
        : ALL_JLPT_QUESTIONS;

  if (category === 'kana-recognition') return makeKanaRec(count, seed);
  if (category === 'kana-reading') return makeKanaRead(count, seed);
  if (category === 'vocabulary') return makeVocab(count, seed);
  if (category === 'kanji') return makeKanji(count, seed);

  if (category === 'grammar') {
    const baseGram: UnifiedPracticeQuestion[] = GRAMMAR_POINTS.map((g) => ({
      id: `pc-gm-${g.id}`,
      category: 'grammar',
      level: 'Basic',
      badge: `Tata Bahasa · Unit ${g.unit}`,
      promptJp: g.pattern,
      promptId: g.checkQuestion.prompt,
      options: g.checkQuestion.options,
      correctIndex: g.checkQuestion.correctIndex,
      explanationId: g.checkQuestion.explanation,
    }));
    const jlptGram = jlptByDiff.filter((q) => q.skillCategory === 'grammar').map(mapJlpt);
    const merged = difficulty === 'basic' ? baseGram : [...jlptGram, ...baseGram];
    return deterministicRotate(merged, seed).slice(0, count);
  }

  if (category === 'sentence-building') {
    const stars = jlptByDiff.filter((q) => q.questionType === 'sentence-composition').map(mapJlpt);
    return deterministicRotate(stars, seed).slice(0, count);
  }

  if (category === 'reading') {
    const fromPassages: UnifiedPracticeQuestion[] = ALL_READING_PASSAGES.flatMap((p) => {
      const fullJp = p.sentences.map((s) => s.segments.map((seg) => seg.text).join('')).join(' ');
      const lvl: 'Basic' | 'N5' | 'N4' = p.jlptLevel ?? 'Basic';
      return p.questions.map((q) => ({
        id: `pc-rd-${q.id}`,
        category: 'reading' as const,
        level: lvl,
        badge: `Reading L${p.level} · ${p.title}`,
        promptJp: p.japaneseTitle,
        promptId: q.promptId,
        passageText: fullJp,
        options: q.options,
        correctIndex: q.correctIndex,
        explanationId: q.explanationId,
      }));
    }).filter((item) => {
      if (difficulty === 'basic') return item.level === 'Basic';
      if (difficulty === 'N5') return item.level === 'N5';
      if (difficulty === 'N4') return item.level === 'N4';
      return true;
    });
    return deterministicRotate(fromPassages, seed).slice(0, count);
  }

  if (category === 'listening') {
    const lsQs = jlptByDiff.filter((q) => q.skillCategory === 'listening').map(mapJlpt);
    return deterministicRotate(lsQs, seed).slice(0, count);
  }

  if (category === 'conversation') {
    const convOpts = CONVERSATION_EXERCISES.filter((e) => e.options && e.options.length >= 2).map((e) => ({
      id: `pc-conv-${e.id}`,
      category: 'grammar' as const,
      level: 'Basic' as const,
      badge: `Percakapan · ${e.type}`,
      promptJp: e.japanesePrompt ?? e.kanaPrompt ?? '会話練習',
      promptId: e.promptId,
      audioText: e.japaneseAudioText,
      options: e.options!,
      correctIndex: Math.max(0, e.options!.indexOf(e.correctAnswer)),
      explanationId: e.explanationId,
    }));
    return deterministicRotate(convOpts, seed).slice(0, count);
  }

  if (category === 'jlpt') {
    return deterministicRotate(jlptByDiff.map(mapJlpt), seed).slice(0, count);
  }

  if (category === 'weakness') {
    const unresolved = mistakes.filter((m) => !m.resolved);
    if (unresolved.length > 0) {
      const matchedJlpt = unresolved
        .map((m) => ALL_JLPT_QUESTIONS.find((q) => q.id === m.questionId))
        .filter((q): q is NonNullable<typeof q> => Boolean(q))
        .map(mapJlpt);
      if (matchedJlpt.length >= Math.min(count, 4)) {
        return matchedJlpt.slice(0, count);
      }
      // Supplement with matching category questions so user always has an actionable drill!
      const filler = deterministicRotate(jlptByDiff.map(mapJlpt), seed);
      const seen = new Set(matchedJlpt.map((q) => q.id));
      const merged = [...matchedJlpt];
      for (const f of filler) {
        if (!seen.has(f.id)) {
          merged.push(f);
          seen.add(f.id);
          if (merged.length >= count) break;
        }
      }
      return merged;
    }
    return deterministicRotate(jlptByDiff.map(mapJlpt), seed + 5).slice(0, count);
  }

  // mixed
  const part = Math.max(1, Math.ceil(count / 5));
  return [
    ...makeKanaRec(part, seed),
    ...makeVocab(part, seed + 2),
    ...makeKanji(part, seed + 4),
    ...deterministicRotate(jlptByDiff.filter((q) => q.skillCategory === 'grammar').map(mapJlpt), seed).slice(0, part),
    ...deterministicRotate(jlptByDiff.filter((q) => q.skillCategory === 'reading').map(mapJlpt), seed).slice(0, part),
  ].slice(0, count);
}

function buildDailyPracticeMix(seed: number, mistakes: MistakeRecord[]): UnifiedPracticeQuestion[] {
  // Phase 10C: 5 Kana + 5 Vocab + 5 Grammar + 1 Reading passage (2-3 Qs) + 3 Listening
  const kana = buildQuestionPool('kana-recognition', 'all', 5, seed, mistakes);
  const vocab = buildQuestionPool('vocabulary', 'all', 5, seed + 3, mistakes);
  const grammar = buildQuestionPool('grammar', 'all', 5, seed + 7, mistakes);
  const reading = buildQuestionPool('reading', 'all', 2, seed + 11, mistakes);
  const listening = buildQuestionPool('listening', 'all', 3, seed + 13, mistakes);
  return [...kana, ...vocab, ...grammar, ...reading, ...listening];
}

export const PracticeCenterPage: React.FC = () => {
  const {
    state,
    recordMistake,
    markMistakeResolved,
    removeMistake,
    addPersonalVocab,
    removePersonalVocab,
    updatePersonalVocabMastery,
    recordPracticeActivity,
    setLastVisited,
  } = useApp();

  const [tab, setTab] = useState<CenterTab>('practice');
  const [category, setCategory] = useState<PracticeCategory>('jlpt');
  const [mode, setMode] = useState<PracticeMode>('learning');
  const [difficulty, setDifficulty] = useState<DifficultyFilter>('all');
  const [questionCount, setQuestionCount] = useState<number>(10);

  // Active Practice Session State
  const [sessionQuestions, setSessionQuestions] = useState<UnifiedPracticeQuestion[] | null>(null);
  const [sessionMode, setSessionMode] = useState<PracticeMode>('learning');
  const [qIndex, setQIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [sessionFinished, setSessionFinished] = useState<boolean>(false);
  const [timedDeadlineMs, setTimedDeadlineMs] = useState<number | null>(null);
  const [timedRemaining, setTimedRemaining] = useState<number>(0);

  // Mistake Notebook Filter
  const [mistakeCatFilter, setMistakeCatFilter] = useState<MistakeCategory | 'all'>('all');

  // Personal Vocab Notebook State
  const [vocabSearch, setVocabSearch] = useState('');
  const [newWordJp, setNewWordJp] = useState('');
  const [newWordRead, setNewWordRead] = useState('');
  const [newWordRomaji, setNewWordRomaji] = useState('');
  const [newWordMeaning, setNewWordMeaning] = useState('');
  const [newWordExample, setNewWordExample] = useState('');

  useEffect(() => {
    setLastVisited('/latihan', 'Koto Practice Center');
  }, [setLastVisited]);

  const allMistakes = useMemo(
    () =>
      Object.values(state.mistakeNotebook).sort(
        (a, b) => new Date(b.lastMissedAt).getTime() - new Date(a.lastMissedAt).getTime(),
      ),
    [state.mistakeNotebook],
  );
  const unresolvedMistakes = useMemo(() => allMistakes.filter((m) => !m.resolved), [allMistakes]);

  const finishTestSession = useCallback(
    (qs: UnifiedPracticeQuestion[], ansMap: Record<string, number>) => {
      qs.forEach((q) => {
        const picked = ansMap[q.id];
        const isRight = picked === q.correctIndex;
        recordPracticeActivity(1, isRight ? 1 : 0, 6);
        if (!isRight) {
          recordMistake({
            questionId: q.id,
            category: q.category,
            level: q.level,
            prompt: `${q.promptJp} — ${q.promptId}`,
            correctAnswer: q.options[q.correctIndex],
            userAnswer: picked !== undefined ? q.options[picked] : '(Belum dijawab)',
            explanationId: q.explanationId,
          });
        }
      });
      setSessionFinished(true);
    },
    [recordMistake, recordPracticeActivity],
  );

  // Timestamp-based countdown for Timed Challenge mode
  useEffect(() => {
    if (!sessionQuestions || sessionFinished || sessionMode !== 'timed' || !timedDeadlineMs) return;
    const id = window.setInterval(() => {
      const left = Math.max(0, Math.ceil((timedDeadlineMs - Date.now()) / 1000));
      setTimedRemaining(left);
      if (left <= 0) {
        finishTestSession(sessionQuestions, answers);
      }
    }, 500);
    return () => window.clearInterval(id);
  }, [sessionQuestions, sessionFinished, sessionMode, timedDeadlineMs, answers, finishTestSession]);

  const startSession = (overrideCategory?: PracticeCategory, overrideMode?: PracticeMode) => {
    const activeCat = overrideCategory ?? category;
    const activeMode = overrideMode ?? mode;
    const now = Date.now();
    const seed = Math.floor(now / 1000) % 137;
    const qs =
      activeMode === 'daily'
        ? buildDailyPracticeMix(seed, allMistakes)
        : buildQuestionPool(
            activeMode === 'weakness' ? 'weakness' : activeCat,
            difficulty,
            questionCount,
            seed,
            allMistakes,
          );
    setSessionQuestions(qs);
    setSessionMode(activeMode);
    setQIndex(0);
    setAnswers({});
    setSessionFinished(false);
    if (activeMode === 'timed') {
      const durSec = qs.length * 20;
      setTimedDeadlineMs(now + durSec * 1000);
      setTimedRemaining(durSec);
    } else {
      setTimedDeadlineMs(null);
      setTimedRemaining(0);
    }
    setTab('practice');
  };

  const handleSelectOption = (q: UnifiedPracticeQuestion, optIdx: number) => {
    if (sessionMode === 'learning' || sessionMode === 'daily' || sessionMode === 'weakness' || sessionMode === 'random') {
      if (answers[q.id] !== undefined) return;
      const isRight = optIdx === q.correctIndex;
      setAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
      recordPracticeActivity(1, isRight ? 1 : 0, 6);
      if (!isRight) {
        recordMistake({
          questionId: q.id,
          category: q.category,
          level: q.level,
          prompt: `${q.promptJp} — ${q.promptId}`,
          correctAnswer: q.options[q.correctIndex],
          userAnswer: q.options[optIdx],
          explanationId: q.explanationId,
        });
      }
    } else {
      // Test or Timed mode: allow changing choice until final submit!
      setAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
    }
  };

  const handleAddCustomVocab = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWordJp.trim() || !newWordMeaning.trim()) return;
    addPersonalVocab({
      japanese: newWordJp.trim(),
      reading: newWordRead.trim() || newWordJp.trim(),
      romaji: newWordRomaji.trim(),
      meaningId: newWordMeaning.trim(),
      example: newWordExample.trim(),
      sourceLabel: 'Catatan Pribadi',
    });
    setNewWordJp('');
    setNewWordRead('');
    setNewWordRomaji('');
    setNewWordMeaning('');
    setNewWordExample('');
  };

  const filteredMistakes = useMemo(
    () =>
      mistakeCatFilter === 'all'
        ? allMistakes
        : allMistakes.filter((m) => m.category === mistakeCatFilter),
    [allMistakes, mistakeCatFilter],
  );

  const filteredNotebook = useMemo(() => {
    const q = vocabSearch.trim().toLowerCase();
    if (!q) return state.personalVocabNotebook;
    return state.personalVocabNotebook.filter(
      (v) =>
        v.japanese.toLowerCase().includes(q) ||
        v.reading.toLowerCase().includes(q) ||
        v.romaji.toLowerCase().includes(q) ||
        v.meaningId.toLowerCase().includes(q),
    );
  }, [state.personalVocabNotebook, vocabSearch]);

  const isImmediateFeedback =
    sessionMode !== 'test' && sessionMode !== 'timed';

  return (
    <div className="stack-lg">
      <header className="page-header">
        <div>
          <div className="page-kicker">
            <span className="jp">練習センター</span> · 12 Kategori · 6 Mode Latihan · Buku Kesalahan &amp; Kosakata
          </div>
          <h1>Koto Practice Center</h1>
          <p className="page-lead">
            Pusat latihan terpadu untuk seluruh keterampilan bahasa Jepang — lengkap dengan Daily Practice Mix, Buku Kesalahan otomatis, dan Buku Kosakata Pribadi.
          </p>
        </div>

        <Link to="/ujian" className="btn btn-vermilion">
          <Play size={15} aria-hidden="true" />
          <span>JLPT Mock Exam</span>
        </Link>
      </header>

      <div className="tabs" role="tablist" aria-label="Menu Practice Center">
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'practice'}
          className={`tab-btn${tab === 'practice' ? ' active' : ''}`}
          onClick={() => setTab('practice')}
        >
          <Sparkles size={15} aria-hidden="true" />
          <span>12 Kategori Latihan</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'daily-mix'}
          className={`tab-btn${tab === 'daily-mix' ? ' active' : ''}`}
          onClick={() => setTab('daily-mix')}
        >
          <Clock size={15} aria-hidden="true" />
          <span>Daily Practice Mix</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'mistakes'}
          className={`tab-btn${tab === 'mistakes' ? ' active' : ''}`}
          onClick={() => setTab('mistakes')}
        >
          <AlertCircle size={15} aria-hidden="true" />
          <span>Buku Kesalahan ({unresolvedMistakes.length})</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'notebook'}
          className={`tab-btn${tab === 'notebook' ? ' active' : ''}`}
          onClick={() => setTab('notebook')}
        >
          <BookMarked size={15} aria-hidden="true" />
          <span>Buku Kosakata ({state.personalVocabNotebook.length})</span>
        </button>
      </div>

      {/* TAB 1: PRACTICE HUB OR ACTIVE SESSION */}
      {tab === 'practice' && !sessionQuestions && (
        <div className="stack-lg">
          <section className="surface stack-md" aria-label="Pilih kategori latihan">
            <div className="row-between" style={{ flexWrap: 'wrap', gap: 8 }}>
              <h2>1. Pilih Kategori Latihan (12 Pilihan)</h2>
              <span className="tag tag-indigo">Terhubung langsung ke bank soal &amp; Buku Kesalahan</span>
            </div>
            <div className="practice-cat-grid">
              {PRACTICE_CATEGORIES.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className={`practice-cat-item${category === c.id ? ' selected' : ''}`}
                  onClick={() => setCategory(c.id)}
                >
                  <strong style={{ fontSize: '0.88rem' }}>{c.title}</strong>
                  <span style={{ fontSize: '0.76rem', color: 'var(--ink-secondary)' }}>{c.subtitle}</span>
                </button>
              ))}
            </div>
          </section>

          <section className="surface stack-md" aria-label="Pilih mode, kesulitan, dan jumlah soal">
            <h2>2. Pilih Mode Latihan &amp; Pengaturan</h2>
            <div className="practice-cat-grid">
              {PRACTICE_MODES.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  className={`practice-cat-item${mode === m.id ? ' selected' : ''}`}
                  onClick={() => setMode(m.id)}
                >
                  <strong style={{ fontSize: '0.88rem' }}>{m.label}</strong>
                  <span style={{ fontSize: '0.76rem', color: 'var(--ink-secondary)' }}>{m.desc}</span>
                </button>
              ))}
            </div>

            <div className="row-between" style={{ flexWrap: 'wrap', gap: 12, paddingTop: 8, borderTop: '1px solid var(--border-hairline)' }}>
              <div className="row-wrap" style={{ gap: 12 }}>
                <div className="field">
                  <span className="field-label">Tingkat Kesulitan</span>
                  <div className="segmented">
                    {([
                      { id: 'all', label: 'Semua' },
                      { id: 'basic', label: 'Dasar' },
                      { id: 'N5', label: 'JLPT N5' },
                      { id: 'N4', label: 'JLPT N4' },
                    ] as const).map((d) => (
                      <button
                        key={d.id}
                        type="button"
                        className={`segmented-btn${difficulty === d.id ? ' active' : ''}`}
                        onClick={() => setDifficulty(d.id)}
                      >
                        {d.label}
                      </button>
                    ))}
                  </div>
                </div>

                {mode !== 'daily' && (
                  <div className="field">
                    <span className="field-label">Jumlah Soal</span>
                    <div className="segmented">
                      {[5, 10, 15, 20].map((cnt) => (
                        <button
                          key={cnt}
                          type="button"
                          className={`segmented-btn${questionCount === cnt ? ' active' : ''}`}
                          onClick={() => setQuestionCount(cnt)}
                        >
                          {cnt}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <button
                type="button"
                className="btn btn-primary"
                id="btn-start-practice"
                onClick={() => startSession()}
              >
                <Play size={16} aria-hidden="true" />
                <span>Mulai Latihan Sekarang</span>
              </button>
            </div>
          </section>
        </div>
      )}

      {/* ACTIVE PRACTICE SESSION */}
      {tab === 'practice' && sessionQuestions && !sessionFinished && (
        <section className="surface stack-md" aria-label="Sesi latihan aktif">
          {(() => {
            const q = sessionQuestions[qIndex];
            if (!q) return null;
            const picked = answers[q.id];
            const answered = picked !== undefined;
            return (
              <>
                <div className="row-between" style={{ flexWrap: 'wrap', gap: 8 }}>
                  <div className="row-wrap">
                    <span className="tag tag-indigo">
                      Soal {qIndex + 1}/{sessionQuestions.length}
                    </span>
                    <span className="tag">{q.badge}</span>
                    <span className="tag">Mode: {sessionMode}</span>
                  </div>
                  <div className="row-wrap">
                    {sessionMode === 'timed' && (
                      <span className={`exam-timer-pill${timedRemaining <= 30 ? ' is-urgent' : ''}`}>
                        <Clock size={14} aria-hidden="true" />
                        <span>
                          {Math.floor(timedRemaining / 60)}:{String(timedRemaining % 60).padStart(2, '0')}
                        </span>
                      </span>
                    )}
                    <button
                      type="button"
                      className="btn btn-sm btn-ghost"
                      onClick={() => setSessionQuestions(null)}
                    >
                      Kembali
                    </button>
                  </div>
                </div>

                <div className={q.passageText ? 'landscape-split' : 'stack-md'}>
                  {q.passageText && (
                    <div className="surface-subtle stack-sm landscape-scroll-pane">
                      <span className="field-label">Teks Bacaan</span>
                      <p className="jp" style={{ fontSize: '1.02rem', lineHeight: 1.9 }}>
                        {q.passageText}
                      </p>
                    </div>
                  )}

                  <div className="stack-md">
                    <div className="surface-subtle stack-sm">
                      <div className="row-between" style={{ flexWrap: 'wrap', gap: 8 }}>
                        <div className="jp" style={{ fontSize: '1.22rem', fontWeight: 700, lineHeight: 1.55 }}>
                          {q.promptJp}
                        </div>
                        {q.audioText && <AudioButton text={q.audioText} label="Putar Audio" />}
                      </div>
                      <p style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>{q.promptId}</p>
                      {q.compositionHint && <div className="star-slot-row">{q.compositionHint}</div>}
                    </div>

                    <div className="quiz-options">
                      {q.options.map((opt, idx) => {
                        let cls = 'quiz-option';
                        if (isImmediateFeedback && answered) {
                          if (idx === q.correctIndex) cls += ' correct';
                          else if (picked === idx) cls += ' incorrect';
                        } else if (!isImmediateFeedback && picked === idx) {
                          cls = 'exam-option selected';
                        }
                        return (
                          <button
                            key={`${q.id}-${idx}`}
                            type="button"
                            className={cls}
                            disabled={isImmediateFeedback && answered}
                            onClick={() => handleSelectOption(q, idx)}
                          >
                            <span className="jp" style={{ flex: 1, textAlign: 'left' }}>
                              {opt}
                            </span>
                            {isImmediateFeedback && answered && idx === q.correctIndex && (
                              <CheckCircle2 size={17} aria-hidden="true" />
                            )}
                            {isImmediateFeedback && answered && picked === idx && idx !== q.correctIndex && (
                              <XCircle size={17} aria-hidden="true" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {isImmediateFeedback && answered && (
                      <div className={`callout ${picked === q.correctIndex ? 'matcha' : 'vermilion'}`}>
                        <div className="stack-sm">
                          <strong>{picked === q.correctIndex ? 'Jawaban Benar!' : 'Kurang Tepat — Tercatat di Buku Kesalahan'}</strong>
                          <p style={{ fontSize: '0.86rem' }}>{q.explanationId}</p>
                        </div>
                      </div>
                    )}

                    <div className="row-between" style={{ flexWrap: 'wrap', gap: 8 }}>
                      <button
                        type="button"
                        className="btn btn-secondary exam-nav-btn"
                        disabled={qIndex === 0}
                        onClick={() => setQIndex((i) => Math.max(0, i - 1))}
                      >
                        Sebelumnya
                      </button>

                      {qIndex + 1 < sessionQuestions.length ? (
                        <button
                          type="button"
                          className="btn btn-primary exam-nav-btn"
                          disabled={isImmediateFeedback && !answered}
                          onClick={() => setQIndex((i) => i + 1)}
                        >
                          Soal Berikutnya
                        </button>
                      ) : (
                        <button
                          type="button"
                          className="btn btn-vermilion exam-nav-btn"
                          onClick={() => {
                            if (isImmediateFeedback) {
                              setSessionFinished(true);
                            } else {
                              finishTestSession(sessionQuestions, answers);
                            }
                          }}
                        >
                          Selesaikan &amp; Lihat Pembahasan
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </>
            );
          })()}
        </section>
      )}

      {/* FINISHED PRACTICE SUMMARY */}
      {tab === 'practice' && sessionQuestions && sessionFinished && (
        <section className="surface stack-md">
          {(() => {
            const correct = sessionQuestions.filter((q) => answers[q.id] === q.correctIndex).length;
            const acc = Math.round((correct / Math.max(1, sessionQuestions.length)) * 100);
            return (
              <>
                <div className="row-between" style={{ flexWrap: 'wrap', gap: 10 }}>
                  <div>
                    <h2>Ringkasan Sesi Latihan</h2>
                    <p style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                      Skor: <strong>{correct}/{sessionQuestions.length}</strong> ({acc}%). Setiap jawaban salah sudah tersimpan di Buku Kesalahan.
                    </p>
                  </div>
                  <div className="row-wrap">
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => startSession(category, sessionMode)}
                    >
                      <RotateCcw size={15} aria-hidden="true" />
                      <span>Latih Set Baru</span>
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => setSessionQuestions(null)}
                    >
                      Pilih Kategori Lain
                    </button>
                  </div>
                </div>

                <div className="stack-sm">
                  {sessionQuestions.map((q, idx) => {
                    const picked = answers[q.id];
                    const ok = picked === q.correctIndex;
                    return (
                      <div key={q.id} className="surface-subtle stack-sm" style={{ fontSize: '0.84rem' }}>
                        <div className="row-between">
                          <strong>
                            #{idx + 1} · {q.promptJp}
                          </strong>
                          <span className={`tag ${ok ? 'tag-matcha' : 'tag-vermilion'}`}>
                            {ok ? 'Benar' : 'Salah'}
                          </span>
                        </div>
                        <div>
                          Kunci: <strong className="jp">{q.options[q.correctIndex]}</strong>
                          {!ok && (
                            <span style={{ marginLeft: 10, color: 'var(--accent-vermilion)' }}>
                              Jawaban Anda: {picked !== undefined ? q.options[picked] : '(Kosong)'}
                            </span>
                          )}
                        </div>
                        <div style={{ color: 'var(--ink-secondary)' }}>{q.explanationId}</div>
                      </div>
                    );
                  })}
                </div>
              </>
            );
          })()}
        </section>
      )}

      {/* TAB 2: DAILY PRACTICE MIX (Phase 10C) */}
      {tab === 'daily-mix' && (
        <section className="surface stack-md" aria-label="Paket latihan campuran harian">
          <h2>Daily Practice Mix — Latihan Campuran Seimbang</h2>
          <p style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
            Satu paket ringkas yang melatih seluruh pilar kemampuan bahasa Jepang sekaligus tanpa terasa monoton:
          </p>
          <div className="metric-strip">
            <div className="metric-cell">
              <span className="metric-label">Kana</span>
              <span className="metric-value">5</span>
              <span className="metric-note">Pengenalan &amp; variasi</span>
            </div>
            <div className="metric-cell">
              <span className="metric-label">Kosakata</span>
              <span className="metric-value">5</span>
              <span className="metric-note">Arti &amp; pemakaian</span>
            </div>
            <div className="metric-cell">
              <span className="metric-label">Tata Bahasa</span>
              <span className="metric-value">5</span>
              <span className="metric-note">Partikel &amp; pola kalimat</span>
            </div>
            <div className="metric-cell">
              <span className="metric-label">Baca &amp; Dengar</span>
              <span className="metric-value">2 + 3</span>
              <span className="metric-note">Bacaan &amp; audio dialog</span>
            </div>
          </div>
          <div>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => startSession('mixed', 'daily')}
            >
              <Headphones size={16} aria-hidden="true" />
              <span>Mulai Daily Practice Mix (20 Soal)</span>
            </button>
          </div>
        </section>
      )}

      {/* TAB 3: MISTAKE NOTEBOOK (Phase 10A) */}
      {tab === 'mistakes' && (
        <section className="surface stack-md" aria-label="Buku Kesalahan otomatis">
          <div className="row-between" style={{ flexWrap: 'wrap', gap: 10 }}>
            <div>
              <h2>Buku Kesalahan (Mistake Notebook)</h2>
              <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
                Setiap soal yang salah dari Reading Lab, Kanji, Practice Center, maupun JLPT Mock Exam tersimpan otomatis di sini agar bisa diulang secara terarah.
              </p>
            </div>
            {unresolvedMistakes.length > 0 && (
              <button
                type="button"
                className="btn btn-vermilion btn-sm"
                onClick={() => startSession('weakness', 'weakness')}
              >
                <RotateCcw size={14} aria-hidden="true" />
                <span>Latih Ulang Kesalahan ({unresolvedMistakes.length})</span>
              </button>
            )}
          </div>

          <div className="row-wrap">
            {(['all', 'kana', 'vocabulary', 'kanji', 'grammar', 'reading', 'listening'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                className={`btn btn-sm ${mistakeCatFilter === cat ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => setMistakeCatFilter(cat)}
              >
                {cat === 'all' ? `Semua (${allMistakes.length})` : MISTAKE_CATEGORY_LABELS[cat]}
              </button>
            ))}
          </div>

          {filteredMistakes.length === 0 ? (
            <div className="surface-subtle" style={{ textAlign: 'center', padding: 24, color: 'var(--ink-secondary)' }}>
              Belum ada catatan kesalahan pada kategori ini. Teruskan latihan Anda!
            </div>
          ) : (
            <div className="stack-sm">
              {filteredMistakes.map((m) => (
                <div key={m.id} className="surface-subtle stack-sm">
                  <div className="row-between" style={{ flexWrap: 'wrap', gap: 8 }}>
                    <div className="row-wrap">
                      <span className="tag tag-indigo">{MISTAKE_CATEGORY_LABELS[m.category]}</span>
                      {m.level && <span className="tag">{m.level}</span>}
                      <span className="tag tag-vermilion mono">{m.mistakeCount}× salah</span>
                      {m.resolved && <span className="tag tag-matcha">Sudah Dikuasai</span>}
                    </div>
                    <div className="row-wrap">
                      <button
                        type="button"
                        className="btn btn-sm btn-secondary"
                        onClick={() => markMistakeResolved(m.questionId, !m.resolved)}
                      >
                        <CheckCircle2 size={14} aria-hidden="true" />
                        <span>{m.resolved ? 'Buka Lagi' : 'Tandai Paham'}</span>
                      </button>
                      <button
                        type="button"
                        className="btn btn-sm btn-ghost"
                        onClick={() => removeMistake(m.questionId)}
                        aria-label="Hapus catatan kesalahan"
                      >
                        <Trash2 size={14} aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                  <div className="jp" style={{ fontWeight: 600, fontSize: '0.92rem' }}>
                    {m.prompt}
                  </div>
                  <div className="row-wrap" style={{ fontSize: '0.82rem', gap: 12 }}>
                    <span style={{ color: 'var(--accent-matcha)' }}>
                      Benar: <strong className="jp">{m.correctAnswer}</strong>
                    </span>
                    <span style={{ color: 'var(--accent-vermilion)' }}>
                      Terakhir dijawab: <strong className="jp">{m.userAnswer}</strong>
                    </span>
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--ink-secondary)' }}>{m.explanationId}</div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* TAB 4: PERSONAL VOCABULARY NOTEBOOK (Phase 10B) */}
      {tab === 'notebook' && (
        <div className="landscape-split">
          <section className="surface stack-md">
            <div className="row-between" style={{ flexWrap: 'wrap', gap: 8 }}>
              <h2>Daftar Kata Tersimpan ({state.personalVocabNotebook.length})</h2>
              <div style={{ position: 'relative', flex: '1 1 200px', maxWidth: 260 }}>
                <Search
                  size={15}
                  style={{ position: 'absolute', left: 10, top: 13, color: 'var(--ink-muted)' }}
                  aria-hidden="true"
                />
                <input
                  type="search"
                  className="input"
                  style={{ width: '100%', paddingLeft: 32 }}
                  placeholder="Cari kata atau arti..."
                  value={vocabSearch}
                  onChange={(e) => setVocabSearch(e.target.value)}
                />
              </div>
            </div>

            {filteredNotebook.length === 0 ? (
              <div className="surface-subtle" style={{ padding: 20, color: 'var(--ink-secondary)', fontSize: '0.88rem' }}>
                Belum ada kosakata di buku catatan pribadi. Klik kata bergaris putus-putus di <strong>Reading Lab</strong>, klik <strong>Simpan</strong> di <strong>Kanji Studio</strong>, atau tambahkan langsung di formulir sebelah kanan.
              </div>
            ) : (
              <div className="stack-sm">
                {filteredNotebook.map((entry) => (
                  <div key={entry.id} className="surface-subtle stack-sm">
                    <div className="row-between" style={{ flexWrap: 'wrap', gap: 8 }}>
                      <div className="row-wrap" style={{ gap: 8 }}>
                        <strong className="jp" style={{ fontSize: '1.1rem' }}>
                          {entry.japanese}
                        </strong>
                        <span className="jp" style={{ color: 'var(--ink-secondary)', fontSize: '0.88rem' }}>
                          ({entry.reading})
                        </span>
                        {entry.romaji && (
                          <span className="mono" style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
                            {entry.romaji}
                          </span>
                        )}
                      </div>
                      <div className="row-wrap">
                        <AudioButton text={entry.japanese} compact />
                        <select
                          className="select"
                          style={{ minHeight: 32, padding: '2px 8px', fontSize: '0.76rem' }}
                          value={entry.mastery}
                          onChange={(e) =>
                            updatePersonalVocabMastery(entry.id, e.target.value as MasteryLevel)
                          }
                          aria-label={`Status penguasaan ${entry.japanese}`}
                        >
                          <option value="new">Baru</option>
                          <option value="learning">Dipela­jari</option>
                          <option value="review">Ulasan</option>
                          <option value="mastered">Dikuasai</option>
                        </select>
                        <button
                          type="button"
                          className="btn btn-sm btn-ghost"
                          onClick={() => removePersonalVocab(entry.id)}
                          aria-label={`Hapus ${entry.japanese}`}
                        >
                          <Trash2 size={14} aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                    <div style={{ fontSize: '0.88rem' }}>{entry.meaningId}</div>
                    {entry.example && (
                      <div className="jp" style={{ fontSize: '0.8rem', color: 'var(--ink-secondary)' }}>
                        Contoh: {entry.example}
                      </div>
                    )}
                    <div style={{ fontSize: '0.72rem', color: 'var(--ink-muted)' }}>
                      Sumber: {entry.sourceLabel} · Ditambahkan {entry.addedAt.slice(0, 10)}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="surface stack-md">
            <h2>Tambah Kosakata Manual</h2>
            <form className="stack-sm" onSubmit={handleAddCustomVocab}>
              <label className="field">
                <span className="field-label">Kata Jepang (Kanji / Kana) *</span>
                <input
                  className="input"
                  value={newWordJp}
                  onChange={(e) => setNewWordJp(e.target.value)}
                  placeholder="Contoh: 予定"
                  required
                />
              </label>
              <div className="two-col-grid">
                <label className="field">
                  <span className="field-label">Bacaan Kana</span>
                  <input
                    className="input"
                    value={newWordRead}
                    onChange={(e) => setNewWordRead(e.target.value)}
                    placeholder="Contoh: よてい"
                  />
                </label>
                <label className="field">
                  <span className="field-label">Romaji</span>
                  <input
                    className="input"
                    value={newWordRomaji}
                    onChange={(e) => setNewWordRomaji(e.target.value)}
                    placeholder="Contoh: yotei"
                  />
                </label>
              </div>
              <label className="field">
                <span className="field-label">Arti Bahasa Indonesia *</span>
                <input
                  className="input"
                  value={newWordMeaning}
                  onChange={(e) => setNewWordMeaning(e.target.value)}
                  placeholder="Contoh: rencana / jadwal"
                  required
                />
              </label>
              <label className="field">
                <span className="field-label">Contoh Kalimat (Opsional)</span>
                <input
                  className="input"
                  value={newWordExample}
                  onChange={(e) => setNewWordExample(e.target.value)}
                  placeholder="Contoh: 今月の予定を確認します。"
                />
              </label>
              <button type="submit" className="btn btn-primary">
                <Plus size={15} aria-hidden="true" />
                <span>Simpan ke Buku Kosakata</span>
              </button>
            </form>
          </section>
        </div>
      )}
    </div>
  );
};
