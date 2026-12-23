import React, { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Clock, RefreshCw, Volume2, XCircle } from 'lucide-react';
import type { KanaScript } from '../types';
import { ALL_HIRAGANA } from '../data/hiragana';
import { ALL_KATAKANA } from '../data/katakana';
import { useApp } from '../context/AppContext';
import { createInitialCard, getTroubleCards, previewIntervals, type ReviewRating } from '../services/srs';
import {
  buildQuizQuestion,
  getQuizPool,
  QUIZ_MODE_LIST,
  seededShuffle,
  type QuizMode,
  type ScopeFilter,
} from '../services/kanaQuizEngine';
import { getModificationLabel } from '../services/kanaProgress';
import { AudioButton } from './AudioButton';

export type { QuizMode };

interface KanaQuizStudioProps {
  script: KanaScript;
  initialMode?: QuizMode;
}

export const KanaQuizStudio: React.FC<KanaQuizStudioProps> = ({ script, initialMode }) => {
  const { state, speechStatus, recordQuizAnswer, recordSrsReview, speakJapanese } = useApp();
  const [mode, setMode] = useState<QuizMode>(initialMode ?? 'char-to-romaji');
  const [scope, setScope] = useState<ScopeFilter>('all-standard');
  const [roundSeed, setRoundSeed] = useState(101);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [sessionStats, setSessionStats] = useState({ total: 0, correct: 0 });
  const [mistakesLog, setMistakesLog] = useState<{ char: string; romaji: string; note: string }[]>([]);
  const [flashFlipped, setFlashFlipped] = useState(false);

  // Timed challenge state
  const [timeLeft, setTimeLeft] = useState(60);
  const [timedActive, setTimedActive] = useState(false);

  const pool = useMemo(
    () => getQuizPool(script, mode, scope, state.srsCards),
    [script, mode, scope, state.srsCards],
  );

  const flashDeck = useMemo(() => seededShuffle(pool, roundSeed + 5), [pool, roundSeed]);
  const currentFlashItem = flashDeck[questionIndex % Math.max(1, flashDeck.length)];

  const currentQuestion = useMemo(() => {
    if (mode === 'flashcard') return null;
    return buildQuizQuestion(script, mode, pool, questionIndex, roundSeed);
  }, [script, mode, pool, questionIndex, roundSeed]);

  // Auto-speak in listening mode
  useEffect(() => {
    if (mode === 'listening' && currentQuestion && !selectedOption) {
      speakJapanese(currentQuestion.audioToSpeak ?? currentQuestion.item.char);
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
    setRoundSeed((s) => s + 13);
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
    if (!currentFlashItem) return;
    recordSrsReview(currentFlashItem.id, currentFlashItem.script, rating);
    setSessionStats((prev) => ({
      total: prev.total + 1,
      correct: prev.correct + (rating >= 3 ? 1 : 0),
    }));
    setFlashFlipped(false);
    setQuestionIndex((i) => i + 1);
  };

  const troubleCount = useMemo(() => {
    const ids = new Set(getTroubleCards(state.srsCards, 60).map((c) => c.itemId));
    return (script === 'hiragana' ? ALL_HIRAGANA : ALL_KATAKANA).filter((i) => ids.has(i.id)).length;
  }, [state.srsCards, script]);

  const activeCardRecord = currentFlashItem
    ? state.srsCards[currentFlashItem.id] ?? createInitialCard(currentFlashItem.id, currentFlashItem.script)
    : null;
  const intervals = activeCardRecord ? previewIntervals(activeCardRecord) : null;

  const core12Modes = QUIZ_MODE_LIST.filter((m) => m.group === 'core12');
  const studyModes = QUIZ_MODE_LIST.filter((m) => m.group === 'study');

  const scopeApplies = ![
    'basic-to-modified',
    'modified-to-basic',
    'dakuten-id',
    'handakuten-id',
    'yoon-recognition',
    'small-kana',
    'mixed-kana',
    'trouble-review',
  ].includes(mode);

  return (
    <div className="stack-lg">
      {/* Mode & Scope Configuration */}
      <div className="surface stack-md">
        <div className="row-between" style={{ flexWrap: 'wrap', gap: 10 }}>
          <div>
            <h3>Studio Latihan &amp; Kuis Kana (12 Mode Pengenalan + FSRS)</h3>
            <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
              Mencakup dasar, dakuten (゛), handakuten (゜), Yōon, kana kecil vs normal, audio dua arah, serta padanan Hiragana ↔ Katakana.
            </p>
          </div>

          {scopeApplies && (
            <label
              className="row-wrap"
              style={{
                fontSize: '0.82rem',
                color: 'var(--ink-secondary)',
                maxWidth: '100%',
                minWidth: 0,
                flex: '1 1 220px',
              }}
            >
              <span>Cakupan:</span>
              <select
                className="select"
                style={{
                  minHeight: 36,
                  fontSize: '0.82rem',
                  maxWidth: '100%',
                  width: '100%',
                  minWidth: 0,
                  flex: '1 1 180px',
                }}
                value={scope}
                onChange={(e) => {
                  setScope(e.target.value as ScopeFilter);
                  setQuestionIndex(0);
                  setRoundSeed((s) => s + 7);
                  setSelectedOption(null);
                }}
              >
                <option value="all-standard">Lengkap Inti (Dasar–Yōon)</option>
                <option value="basic">46 Karakter Dasar</option>
                <option value="dakuten">20 Dakuten (゛)</option>
                <option value="handakuten">5 Handakuten (゜)</option>
                <option value="youon">Yōon &amp; Voiced Yōon (33)</option>
                <option value="special">Khusus &amp; Bunyi Asing (Ops.)</option>
                <option value="learned">Hanya yang Aktif di SRS</option>
              </select>
            </label>
          )}
        </div>

        <div className="stack-sm">
          <div style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--ink-muted)' }}>
            12 MODE PENGENALAN &amp; PEMAHAMAN
          </div>
          <div className="row-wrap" role="tablist" aria-label="12 mode latihan pengenalan kana">
            {core12Modes.map((m) => (
              <button
                key={m.id}
                type="button"
                role="tab"
                aria-selected={mode === m.id}
                className={`btn btn-sm ${mode === m.id ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => handleModeChange(m.id)}
              >
                {m.label}
              </button>
            ))}
          </div>

          <div style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--ink-muted)', marginTop: 4 }}>
            MODE ULASAN &amp; KECEPATAN
          </div>
          <div className="row-wrap" role="tablist" aria-label="Mode flashcard dan tantangan">
            {studyModes.map((m) => (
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
      </div>

      {/* Active Quiz or Flashcard Stage */}
      {mode === 'flashcard' && currentFlashItem && intervals ? (
        <div className="flashcard-stage">
          <div className="row-wrap" style={{ justifyContent: 'center' }}>
            <span className="tag tag-indigo">Flashcard FSRS</span>
            <span className="tag">{currentFlashItem.rowLabel}</span>
            <span className="tag">{getModificationLabel(currentFlashItem.modification)}</span>
            <span className="mono" style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
              Sesi ini: {sessionStats.total} kartu
            </span>
          </div>

          <div className="jp-kana" style={{ fontSize: currentFlashItem.char.length > 1 ? '4rem' : '5rem', margin: '8px 0' }}>
            {currentFlashItem.char}
          </div>

          <AudioButton text={currentFlashItem.char} label="Dengar Bunyi" />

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
                  {currentFlashItem.romaji}
                </div>
                {currentFlashItem.baseCharacter && (
                  <p style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
                    Asal: <strong className="jp-kana">{currentFlashItem.baseCharacter}</strong> ({currentFlashItem.baseRomaji}) →{' '}
                    <strong className="jp-kana">{currentFlashItem.char}</strong>
                  </p>
                )}
                <p style={{ fontSize: '0.9rem' }}>{currentFlashItem.pronunciationId}</p>
                <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
                  <strong>Tips ingat:</strong> {currentFlashItem.mnemonicId}
                </p>
                <p style={{ fontSize: '0.84rem' }}>
                  Contoh: <span className="jp">{currentFlashItem.exampleWord.kana}</span> ({currentFlashItem.exampleWord.romaji}) ={' '}
                  {currentFlashItem.exampleWord.meaningId}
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
                {QUIZ_MODE_LIST.find((m) => m.id === mode)?.label}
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
                        onClick={() => speakJapanese(currentQuestion.audioToSpeak ?? currentQuestion.item.char)}
                      >
                        <Volume2 size={18} aria-hidden="true" />
                        <span>Putar Suara Karakter</span>
                      </button>
                      {(!speechStatus.supported || !speechStatus.hasJapaneseVoice) && (
                        <p className="callout amber" style={{ fontSize: '0.8rem', textAlign: 'left' }}>
                          Suara sistem ja-JP belum terdeteksi di perangkat ini. Petunjuk pelafalan:{' '}
                          <strong>&ldquo;{currentQuestion.item.romaji}&rdquo;</strong> —{' '}
                          {currentQuestion.item.pronunciationId}
                        </p>
                      )}
                    </div>
                  ) : currentQuestion.promptType === 'text' ? (
                    <div style={{ fontSize: '1.18rem', fontWeight: 700, lineHeight: 1.5, maxWidth: 560, margin: '0 auto' }}>
                      {currentQuestion.promptMain}
                    </div>
                  ) : (
                    <div
                      className={currentQuestion.promptType === 'romaji' ? 'mono' : 'jp-kana'}
                      style={{
                        fontSize:
                          currentQuestion.promptType === 'word-read'
                            ? '2.5rem'
                            : currentQuestion.promptMain.length > 2
                              ? '3.2rem'
                              : '4.4rem',
                        fontWeight: 700,
                        lineHeight: 1.2,
                      }}
                    >
                      {currentQuestion.promptMain}
                    </div>
                  )}
                </div>

                {/* MODE 8 Special UI: Character -> Audio (Playable Audio Options) */}
                {currentQuestion.promptType === 'char-to-audio' ? (
                  <div className="stack-sm">
                    {(!speechStatus.supported || !speechStatus.hasJapaneseVoice) && (
                      <p className="callout amber" style={{ fontSize: '0.8rem' }}>
                        Suara sistem ja-JP tidak terdeteksi di peramban ini — petunjuk pelafalan romaji ditampilkan pada setiap pilihan agar latihan tetap dapat dikerjakan secara offline.
                      </p>
                    )}
                    <div className="two-col-grid">
                      {currentQuestion.options.map((opt) => {
                        const isSelected = selectedOption === opt.value;
                        const isCorrectOpt = opt.value === currentQuestion.correctValue;
                        let borderColor = 'var(--border-hairline)';
                        if (selectedOption) {
                          if (isCorrectOpt) borderColor = 'var(--accent-matcha)';
                          else if (isSelected) borderColor = 'var(--accent-vermilion)';
                        }
                        return (
                          <div
                            key={opt.value}
                            className="surface-subtle stack-sm"
                            style={{ border: `2px solid ${borderColor}`, padding: 12 }}
                          >
                            <div className="row-between">
                              <strong>{opt.label}</strong>
                              <button
                                type="button"
                                className="btn btn-secondary btn-sm"
                                onClick={() => speakJapanese(opt.audioText ?? '')}
                              >
                                <Volume2 size={14} aria-hidden="true" />
                                <span>Putar</span>
                              </button>
                            </div>
                            {(!speechStatus.supported || !speechStatus.hasJapaneseVoice || selectedOption) && (
                              <div className="mono" style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
                                Bunyi: &ldquo;{opt.audioFallbackHint}&rdquo;
                              </div>
                            )}
                            <button
                              type="button"
                              className={`btn btn-sm ${
                                selectedOption && isCorrectOpt ? 'btn-primary' : 'btn-secondary'
                              }`}
                              disabled={Boolean(selectedOption)}
                              onClick={() => handleAnswer(opt.value)}
                            >
                              Pilih {opt.label}
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  <div className="quiz-options">
                    {currentQuestion.options.map((opt) => {
                      const isSelected = selectedOption === opt.value;
                      const isCorrectOpt = opt.value === currentQuestion.correctValue;
                      let cls = 'quiz-option';
                      if (selectedOption) {
                        if (isCorrectOpt) cls += ' correct';
                        else if (isSelected) cls += ' incorrect';
                      }

                      const isShortKana =
                        opt.label.length <= 4 && /[\u3040-\u30ff]/.test(opt.label);

                      return (
                        <button
                          key={opt.value}
                          type="button"
                          className={cls}
                          disabled={Boolean(selectedOption)}
                          onClick={() => handleAnswer(opt.value)}
                        >
                          <span
                            className={isShortKana ? 'jp-kana' : undefined}
                            style={{ fontSize: isShortKana ? '1.8rem' : '0.96rem' }}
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
                )}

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
                          : `Belum tepat — jawaban benar adalah ${
                              currentQuestion.options.find((o) => o.value === currentQuestion.correctValue)?.label ??
                              currentQuestion.item.char
                            }`}
                      </strong>
                      <p style={{ fontSize: '0.88rem' }}>{currentQuestion.explanationId}</p>
                      <div className="row-wrap">
                        <AudioButton
                          text={currentQuestion.audioToSpeak ?? currentQuestion.item.exampleWord.kana}
                          label="Dengar Audio"
                        />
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
