import React, { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Clock, RefreshCw, Volume2, XCircle } from 'lucide-react';
import type { KanaItem, KanaScript } from '../types';
import { ALL_HIRAGANA, HIRAGANA_BASIC } from '../data/hiragana';
import { ALL_KATAKANA, KATAKANA_BASIC } from '../data/katakana';
import { useApp } from '../context/AppContext';
import { createInitialCard, getTroubleCards, previewIntervals, type ReviewRating } from '../services/srs';
import { AudioButton } from './AudioButton';

type QuizMode =
  | 'char-to-romaji'
  | 'romaji-to-char'
  | 'char-to-meaning'
  | 'listening'
  | 'flashcard'
  | 'mixed-kana'
  | 'timed'
  | 'trouble-review'
  | 'random-drill'
  | 'reading-practice';

type ScopeFilter = 'learned' | 'unit-1-3' | 'basic' | 'all';

interface QuizQuestion {
  item: KanaItem;
  promptType: 'char' | 'romaji' | 'listening' | 'word-read' | 'word-meaning';
  promptMain: string;
  promptSub?: string;
  options: { label: string; sub?: string; value: string }[];
  correctValue: string;
  explanationId: string;
}

const MODE_LIST: { id: QuizMode; label: string; desc: string }[] = [
  { id: 'char-to-romaji', label: '1. Kana → Romaji', desc: 'Lihat karakter Jepang, pilih bunyi romaji yang tepat.' },
  { id: 'romaji-to-char', label: '2. Romaji → Kana', desc: 'Lihat romaji, kenali bentuk karakter Jepangnya.' },
  { id: 'char-to-meaning', label: '3. Kata Kana → Arti', desc: 'Kenali kata sederhana dari karakter dan pilih artinya.' },
  { id: 'listening', label: '4. Mendengarkan', desc: 'Dengarkan pelafalan ja-JP lalu pilih karakter yang sesuai.' },
  { id: 'flashcard', label: '5. Flashcard FSRS', desc: 'Uji ingatan mandiri dengan penjadwalan FSRS.' },
  { id: 'mixed-kana', label: '6. Campuran Hiragana + Katakana', desc: 'Latihan gabungan kedua aksara sekaligus.' },
  { id: 'timed', label: '7. Tantangan 60 Detik', desc: 'Uji kecepatan pengenalan selama 60 detik.' },
  { id: 'trouble-review', label: '8. Karakter Sering Salah', desc: 'Fokus khusus pada karakter yang pernah keliru.' },
  { id: 'random-drill', label: '9. Latihan Acak', desc: 'Campuran tipe soal secara acak tanpa batas.' },
  { id: 'reading-practice', label: '10. Latihan Membaca Kata', desc: 'Baca kombinasi kata nyata (mis. さかな, コーヒー).' },
];

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildQuestion(item: KanaItem, pool: KanaItem[], mode: QuizMode): QuizQuestion {
  const effectiveMode: QuizMode =
    mode === 'random-drill' || mode === 'mixed-kana' || mode === 'timed' || mode === 'trouble-review'
      ? (['char-to-romaji', 'romaji-to-char'] as QuizMode[])[Math.floor(Math.random() * 2)]
      : mode;

  const distractors = shuffle(
    pool.filter((p) => p.id !== item.id && p.romaji !== item.romaji),
  ).slice(0, 3);

  const candidates = shuffle([item, ...distractors]);

  if (effectiveMode === 'romaji-to-char') {
    return {
      item,
      promptType: 'romaji',
      promptMain: item.romaji,
      promptSub: item.script === 'hiragana' ? 'Pilih karakter Hiragana' : 'Pilih karakter Katakana',
      options: candidates.map((c) => ({ label: c.char, value: c.id })),
      correctValue: item.id,
      explanationId: `${item.char} dibaca "${item.romaji}". ${item.mnemonicId}`,
    };
  }

  if (effectiveMode === 'char-to-meaning') {
    return {
      item,
      promptType: 'word-meaning',
      promptMain: item.exampleWord.kana,
      promptSub: `Fokus karakter: ${item.char}`,
      options: candidates.map((c) => ({
        label: c.exampleWord.meaningId,
        sub: c.exampleWord.romaji,
        value: c.id,
      })),
      correctValue: item.id,
      explanationId: `${item.exampleWord.kana} (${item.exampleWord.romaji}) berarti "${item.exampleWord.meaningId}".`,
    };
  }

  if (effectiveMode === 'reading-practice') {
    return {
      item,
      promptType: 'word-read',
      promptMain: item.exampleWord.kana,
      promptSub: `Arti: ${item.exampleWord.meaningId}`,
      options: candidates.map((c) => ({
        label: c.exampleWord.romaji,
        value: c.id,
      })),
      correctValue: item.id,
      explanationId: `Kata ${item.exampleWord.kana} dibaca "${item.exampleWord.romaji}" (${item.exampleWord.meaningId}).`,
    };
  }

  if (effectiveMode === 'listening') {
    return {
      item,
      promptType: 'listening',
      promptMain: item.char,
      promptSub: 'Dengarkan pelafalan lalu pilih karakter yang tepat',
      options: candidates.map((c) => ({ label: c.char, value: c.id })),
      correctValue: item.id,
      explanationId: `Suara "${item.romaji}" adalah karakter ${item.char}. ${item.pronunciationId}`,
    };
  }

  // Default: char-to-romaji
  return {
    item,
    promptType: 'char',
    promptMain: item.char,
    promptSub: item.rowLabel,
    options: candidates.map((c) => ({ label: c.romaji, value: c.id })),
    correctValue: item.id,
    explanationId: `${item.char} dibaca "${item.romaji}". Contoh: ${item.exampleWord.kana} (${item.exampleWord.romaji} = ${item.exampleWord.meaningId}).`,
  };
}

interface KanaQuizStudioProps {
  script: KanaScript;
}

export const KanaQuizStudio: React.FC<KanaQuizStudioProps> = ({ script }) => {
  const { state, speechStatus, recordQuizAnswer, recordSrsReview, speakJapanese } = useApp();
  const [mode, setMode] = useState<QuizMode>('char-to-romaji');
  const [scope, setScope] = useState<ScopeFilter>('basic');
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [sessionStats, setSessionStats] = useState({ total: 0, correct: 0 });
  const [mistakesLog, setMistakesLog] = useState<{ char: string; romaji: string; note: string }[]>([]);
  const [flashFlipped, setFlashFlipped] = useState(false);

  // Timed challenge state
  const [timeLeft, setTimeLeft] = useState(60);
  const [timedActive, setTimedActive] = useState(false);

  const pool = useMemo<KanaItem[]>(() => {
    if (mode === 'mixed-kana') {
      return [...HIRAGANA_BASIC, ...KATAKANA_BASIC];
    }

    const baseAll = script === 'hiragana' ? ALL_HIRAGANA : ALL_KATAKANA;
    const baseBasic = script === 'hiragana' ? HIRAGANA_BASIC : KATAKANA_BASIC;

    if (mode === 'trouble-review') {
      const troubleIds = new Set(getTroubleCards(state.srsCards, 30).map((c) => c.itemId));
      const matched = baseAll.filter((item) => troubleIds.has(item.id));
      return matched.length >= 4 ? matched : baseBasic.slice(0, 15);
    }

    if (scope === 'learned') {
      const learned = baseAll.filter((item) => Boolean(state.srsCards[item.id]));
      return learned.length >= 4 ? learned : baseBasic.slice(0, 15);
    }
    if (scope === 'unit-1-3') {
      return baseBasic.filter((item) => item.unitOrder <= 3);
    }
    if (scope === 'all') {
      return baseAll;
    }
    return baseBasic;
  }, [mode, scope, script, state.srsCards]);

  const deck = useMemo(() => shuffle(pool), [pool]);

  const currentItem = deck[questionIndex % Math.max(1, deck.length)];

  const currentQuestion = useMemo(() => {
    if (!currentItem) return null;
    return buildQuestion(currentItem, pool, mode);
  }, [currentItem, pool, mode]);

  // Auto-speak in listening mode
  useEffect(() => {
    if (mode === 'listening' && currentQuestion && !selectedOption) {
      speakJapanese(currentQuestion.item.char);
    }
  }, [mode, currentQuestion, selectedOption, speakJapanese]);

  // Countdown for timed challenge
  useEffect(() => {
    if (mode !== 'timed' || !timedActive) return;
    const timer = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          setTimedActive(false);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [mode, timedActive]);

  const handleModeChange = (nextMode: QuizMode) => {
    setMode(nextMode);
    setQuestionIndex(0);
    setSelectedOption(null);
    setFlashFlipped(false);
    setSessionStats({ total: 0, correct: 0 });
    setMistakesLog([]);
    if (nextMode === 'timed') {
      setTimeLeft(60);
      setTimedActive(true);
    } else {
      setTimedActive(false);
    }
  };

  const handleAnswer = (val: string) => {
    if (!currentQuestion || selectedOption) return;
    if (mode === 'timed' && timeLeft <= 0) return;

    setSelectedOption(val);
    const isCorrect = val === currentQuestion.correctValue;
    recordQuizAnswer(currentQuestion.item.id, currentQuestion.item.script, isCorrect);
    setSessionStats((prev) => ({
      total: prev.total + 1,
      correct: prev.correct + (isCorrect ? 1 : 0),
    }));

    if (!isCorrect) {
      setMistakesLog((prev) => [
        {
          char: currentQuestion.item.char,
          romaji: currentQuestion.item.romaji,
          note: currentQuestion.explanationId,
        },
        ...prev.slice(0, 7),
      ]);
    }
  };

  const handleNext = () => {
    setSelectedOption(null);
    setFlashFlipped(false);
    setQuestionIndex((i) => i + 1);
  };

  const handleFlashcardRate = (rating: ReviewRating) => {
    if (!currentItem) return;
    recordSrsReview(currentItem.id, currentItem.script, rating);
    setSessionStats((prev) => ({
      total: prev.total + 1,
      correct: prev.correct + (rating >= 3 ? 1 : 0),
    }));
    setFlashFlipped(false);
    setQuestionIndex((i) => i + 1);
  };

  const troubleCount = useMemo(() => {
    const ids = new Set(getTroubleCards(state.srsCards, 50).map((c) => c.itemId));
    return (script === 'hiragana' ? ALL_HIRAGANA : ALL_KATAKANA).filter((i) => ids.has(i.id)).length;
  }, [state.srsCards, script]);

  const activeCardRecord = currentItem
    ? state.srsCards[currentItem.id] ?? createInitialCard(currentItem.id, currentItem.script)
    : null;
  const intervals = activeCardRecord ? previewIntervals(activeCardRecord) : null;

  return (
    <div className="stack-lg">
      {/* Mode & Scope Configuration */}
      <div className="surface stack-md">
        <div className="row-between" style={{ flexWrap: 'wrap' }}>
          <div>
            <h3>Pilih Mode Latihan (10 Jenis)</h3>
            <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
              Setiap jawaban langsung memperbarui jadwal pengulangan FSRS dan memberikan penjelasan bila keliru.
            </p>
          </div>

          <div className="row-wrap">
            <label className="row-wrap" style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>
              <span>Cakupan:</span>
              <select
                className="select"
                style={{ minHeight: 36, fontSize: '0.82rem' }}
                value={scope}
                onChange={(e) => {
                  setScope(e.target.value as ScopeFilter);
                  setQuestionIndex(0);
                  setSelectedOption(null);
                }}
              >
                <option value="basic">46 Karakter Dasar</option>
                <option value="unit-1-3">Pemula: Unit 1–3 (15 huruf awal)</option>
                <option value="learned">Hanya yang Sudah Dipelajari</option>
                <option value="all">Lengkap (Dasar + Dakuten + Youon)</option>
              </select>
            </label>
          </div>
        </div>

        <div className="row-wrap" role="tablist" aria-label="Mode latihan pengenalan kana">
          {MODE_LIST.map((m) => (
            <button
              key={m.id}
              type="button"
              role="tab"
              aria-selected={mode === m.id}
              className={`btn btn-sm ${mode === m.id ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => handleModeChange(m.id)}
            >
              {m.label}
              {m.id === 'trouble-review' && troubleCount > 0 ? ` (${troubleCount})` : ''}
            </button>
          ))}
        </div>
      </div>

      {/* Active Quiz or Flashcard Stage */}
      {mode === 'flashcard' && currentItem && intervals ? (
        <div className="flashcard-stage">
          <div className="row-wrap" style={{ justifyContent: 'center' }}>
            <span className="tag tag-indigo">Flashcard FSRS</span>
            <span className="tag">{currentItem.rowLabel}</span>
            <span className="mono" style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
              Sesi ini: {sessionStats.total} kartu
            </span>
          </div>

          <div className="jp-kana" style={{ fontSize: '5rem', margin: '8px 0' }}>
            {currentItem.char}
          </div>

          <AudioButton text={currentItem.char} label="Dengar Bunyi" />

          {!flashFlipped ? (
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => setFlashFlipped(true)}
            >
              Tampilkan Jawaban &amp; Mnemonik
            </button>
          ) : (
            <div className="stack-md" style={{ width: '100%', maxWidth: 520 }}>
              <div className="surface-subtle stack-sm">
                <div className="mono" style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--accent-indigo)' }}>
                  {currentItem.romaji}
                </div>
                <p style={{ fontSize: '0.9rem' }}>{currentItem.pronunciationId}</p>
                <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
                  <strong>Tips ingat:</strong> {currentItem.mnemonicId}
                </p>
                <p style={{ fontSize: '0.84rem' }}>
                  Contoh: <span className="jp">{currentItem.exampleWord.kana}</span> ({currentItem.exampleWord.romaji}) ={' '}
                  {currentItem.exampleWord.meaningId}
                </p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
                {([
                  { r: 1 as ReviewRating, label: 'Lupa', tone: 'var(--accent-vermilion)' },
                  { r: 2 as ReviewRating, label: 'Sulit', tone: 'var(--accent-amber)' },
                  { r: 3 as ReviewRating, label: 'Baik', tone: 'var(--accent-indigo)' },
                  { r: 4 as ReviewRating, label: 'Mudah', tone: 'var(--accent-matcha)' },
                ]).map((btn) => (
                  <button
                    key={btn.r}
                    type="button"
                    className="btn btn-secondary"
                    style={{ flexDirection: 'column', height: 'auto', padding: '10px 6px', borderColor: btn.tone }}
                    onClick={() => handleFlashcardRate(btn.r)}
                  >
                    <span style={{ color: btn.tone, fontWeight: 700 }}>{btn.label}</span>
                    <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--ink-muted)' }}>
                      {intervals[btn.r]}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      ) : currentQuestion ? (
        <div className="editorial-split">
          <div className="surface stack-md">
            <div className="row-between" style={{ flexWrap: 'wrap' }}>
              <span className="tag tag-indigo">
                {MODE_LIST.find((m) => m.id === mode)?.label}
              </span>
              <div className="row-wrap">
                {mode === 'timed' && (
                  <span className={`tag ${timeLeft <= 10 ? 'tag-vermilion' : 'tag-amber'}`}>
                    <Clock size={13} aria-hidden="true" />
                    <span className="mono">{timeLeft} dtk</span>
                  </span>
                )}
                <span className="mono" style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
                  Benar: {sessionStats.correct}/{sessionStats.total}
                </span>
              </div>
            </div>

            {mode === 'timed' && timeLeft <= 0 ? (
              <div className="stack-md" style={{ textAlign: 'center', padding: '24px 8px' }}>
                <h2>Waktu 60 Detik Selesai!</h2>
                <p style={{ fontSize: '1.1rem' }}>
                  Skor Anda: <strong>{sessionStats.correct}</strong> benar dari{' '}
                  <strong>{sessionStats.total}</strong> soal (
                  {sessionStats.total > 0 ? Math.round((sessionStats.correct / sessionStats.total) * 100) : 0}%).
                </p>
                <button
                  type="button"
                  className="btn btn-primary"
                  style={{ margin: '0 auto' }}
                  onClick={() => handleModeChange('timed')}
                >
                  <RefreshCw size={15} aria-hidden="true" />
                  <span>Mainkan Tantangan Lagi</span>
                </button>
              </div>
            ) : (
              <>
                <div style={{ textAlign: 'center', padding: '16px 8px' }}>
                  {currentQuestion.promptSub && (
                    <p style={{ fontSize: '0.84rem', color: 'var(--ink-muted)', marginBottom: 8 }}>
                      {currentQuestion.promptSub}
                    </p>
                  )}

                  {currentQuestion.promptType === 'listening' ? (
                    <div className="stack-sm" style={{ alignItems: 'center' }}>
                      <button
                        type="button"
                        className="btn btn-primary"
                        onClick={() => speakJapanese(currentQuestion.item.char)}
                      >
                        <Volume2 size={18} aria-hidden="true" />
                        <span>Putar Suara Karakter</span>
                      </button>
                      {(!speechStatus.supported || !speechStatus.hasJapaneseVoice) && (
                        <p className="callout amber" style={{ fontSize: '0.8rem', textAlign: 'left' }}>
                          Suara sistem `ja-JP` belum terdeteksi di perangkat ini. Petunjuk pelafalan:{' '}
                          <strong>&ldquo;{currentQuestion.item.romaji}&rdquo;</strong> —{' '}
                          {currentQuestion.item.pronunciationId}
                        </p>
                      )}
                    </div>
                  ) : (
                    <div
                      className={currentQuestion.promptType === 'romaji' ? 'mono' : 'jp-kana'}
                      style={{
                        fontSize:
                          currentQuestion.promptType === 'word-read' ||
                          currentQuestion.promptType === 'word-meaning'
                            ? '2.6rem'
                            : '4.5rem',
                        fontWeight: 700,
                        lineHeight: 1.2,
                      }}
                    >
                      {currentQuestion.promptMain}
                    </div>
                  )}
                </div>

                <div className="quiz-options">
                  {currentQuestion.options.map((opt) => {
                    const isSelected = selectedOption === opt.value;
                    const isCorrectOpt = opt.value === currentQuestion.correctValue;
                    let cls = 'quiz-option';
                    if (selectedOption) {
                      if (isCorrectOpt) cls += ' correct';
                      else if (isSelected) cls += ' incorrect';
                    }

                    const isCharOption =
                      currentQuestion.promptType === 'romaji' ||
                      currentQuestion.promptType === 'listening';

                    return (
                      <button
                        key={opt.value}
                        type="button"
                        className={cls}
                        disabled={Boolean(selectedOption)}
                        onClick={() => handleAnswer(opt.value)}
                      >
                        <span
                          className={isCharOption ? 'jp-kana' : undefined}
                          style={{ fontSize: isCharOption ? '1.9rem' : '1rem' }}
                        >
                          {opt.label}
                        </span>
                        {opt.sub && state.settings.showRomaji && (
                          <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                            {opt.sub}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {selectedOption && (
                  <div
                    className={`callout ${
                      selectedOption === currentQuestion.correctValue ? 'matcha' : 'vermilion'
                    }`}
                  >
                    {selectedOption === currentQuestion.correctValue ? (
                      <CheckCircle2 size={20} color="var(--accent-matcha)" style={{ flexShrink: 0 }} aria-hidden="true" />
                    ) : (
                      <XCircle size={20} color="var(--accent-vermilion)" style={{ flexShrink: 0 }} aria-hidden="true" />
                    )}
                    <div className="stack-sm" style={{ flex: 1 }}>
                      <strong>
                        {selectedOption === currentQuestion.correctValue
                          ? 'Benar!'
                          : `Belum tepat — jawaban benar adalah ${currentQuestion.item.char} (${currentQuestion.item.romaji})`}
                      </strong>
                      <p style={{ fontSize: '0.88rem' }}>{currentQuestion.explanationId}</p>
                      <div className="row-wrap">
                        <AudioButton text={currentQuestion.item.exampleWord.kana} label="Dengar Contoh Kata" />
                        <button type="button" className="btn btn-primary btn-sm" onClick={handleNext}>
                          Soal Berikutnya
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Mistake Review Rail */}
          <aside className="surface stack-md">
            <h3>Catatan Koreksi Sesi Ini</h3>
            {mistakesLog.length === 0 ? (
              <p style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)' }}>
                Belum ada kesalahan pada sesi ini. Jika ada jawaban keliru, penjelasan dan mnemoniknya akan otomatis dirangkum di sini agar mudah diingat.
              </p>
            ) : (
              <div className="stack-sm">
                {mistakesLog.map((m, idx) => (
                  <div key={`${m.char}-${idx}`} className="surface-subtle">
                    <div className="row-between">
                      <span className="jp-kana" style={{ fontSize: '1.45rem' }}>
                        {m.char}
                      </span>
                      <span className="mono tag tag-vermilion">{m.romaji}</span>
                    </div>
                    <p style={{ fontSize: '0.8rem', color: 'var(--ink-secondary)', marginTop: 4 }}>
                      {m.note}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </aside>
        </div>
      ) : null}
    </div>
  );
};
