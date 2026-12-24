import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BarChart3,
  Bookmark,
  BookmarkCheck,
  BookmarkPlus,
  BookOpen,
  CheckCircle2,
  Eye,
  EyeOff,
  Minus,
  Plus,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import {
  ALL_READING_PASSAGES,
  READING_LEVELS,
  getPassagePlainJapanese,
  getPassagesByLevel,
} from '../data/readingPassages';
import { useApp } from '../context/AppContext';
import type { ReadingGlossaryItem, ReadingLevelId, ReadingPassage } from '../types';
import { AudioButton } from '../components/AudioButton';

type ReadingView = 'reader' | 'analytics';

const QUESTION_TYPE_LABELS: Record<string, string> = {
  'main-idea': 'Ide Pokok',
  'specific-info': 'Informasi Spesifik',
  'vocab-context': 'Kosakata Kontekstual',
  'true-false': 'Benar / Salah',
  'reason-purpose': 'Alasan & Tujuan',
  'time-sequence': 'Waktu & Urutan',
  'correct-statement': 'Pernyataan Tepat',
};

const GENRE_LABELS: Record<ReadingPassage['genre'], string> = {
  'kana-drill': 'Latihan Kana',
  'basic-words': 'Kosakata Dasar',
  sentence: 'Kalimat Sederhana',
  diary: 'Catatan Harian',
  notice: 'Pengumuman',
  email: 'Email Kantor',
  letter: 'Surat Singkat',
  essay: 'Esai Pendek',
  schedule: 'Jadwal & Info',
  message: 'Pesan Singkat',
};

export const ReadingLabPage: React.FC = () => {
  const {
    state,
    addPersonalVocab,
    recordReadingAttempt,
    toggleReadingSentenceBookmark,
    recordMistake,
    setLastVisited,
  } = useApp();

  const [view, setView] = useState<ReadingView>('reader');
  const [selectedLevel, setSelectedLevel] = useState<ReadingLevelId>(2);
  const [selectedPassageId, setSelectedPassageId] = useState<string>('read-l2-01');

  // Reader Typography & Scaffold Controls
  const [fontScale, setFontScale] = useState<number>(1.16);
  const [showFurigana, setShowFurigana] = useState<boolean>(true);
  const [showRomaji, setShowRomaji] = useState<boolean>(false);
  const [showTranslation, setShowTranslation] = useState<boolean>(false);
  const [highlightedSentenceId, setHighlightedSentenceId] = useState<string | null>(null);
  const [activeVocab, setActiveVocab] = useState<ReadingGlossaryItem | null>(null);
  const [vocabSavedMsg, setVocabSavedMsg] = useState<string | null>(null);

  // Comprehension Quiz State
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState<boolean>(false);
  const passageStartedRef = useRef<number>(0);

  useEffect(() => {
    setLastVisited('/membaca', 'Japanese Reading Lab');
    passageStartedRef.current = Date.now();
  }, [setLastVisited]);

  const levelPassages = useMemo(() => getPassagesByLevel(selectedLevel), [selectedLevel]);
  const passage = useMemo(
    () =>
      levelPassages.find((p) => p.id === selectedPassageId) ??
      ALL_READING_PASSAGES.find((p) => p.id === selectedPassageId) ??
      levelPassages[0] ??
      ALL_READING_PASSAGES[0],
    [levelPassages, selectedPassageId],
  );

  const levelMeta = useMemo(
    () => READING_LEVELS.find((l) => l.level === passage.level) ?? READING_LEVELS[0],
    [passage.level],
  );

  const glossaryById = useMemo(
    () => new Map(passage.glossary.map((g) => [g.id, g])),
    [passage],
  );

  const passageProgress = state.readingProgress[passage.id];
  const bookmarkedSentenceSet = useMemo(
    () => new Set(passageProgress?.bookmarkedSentences ?? []),
    [passageProgress],
  );

  useEffect(() => {
    passageStartedRef.current = Date.now();
  }, [passage.id]);

  const selectLevel = (lv: ReadingLevelId) => {
    setSelectedLevel(lv);
    const meta = READING_LEVELS.find((l) => l.level === lv);
    const list = getPassagesByLevel(lv);
    if (list[0]) {
      setSelectedPassageId(list[0].id);
    }
    if (meta) {
      setShowRomaji(meta.defaultRomaji);
      setShowFurigana(meta.defaultFurigana);
    }
    setShowTranslation(false);
    setAnswers({});
    setSubmitted(false);
    setActiveVocab(null);
    setHighlightedSentenceId(null);
    setVocabSavedMsg(null);
  };

  const selectPassage = (p: ReadingPassage) => {
    setSelectedLevel(p.level);
    setSelectedPassageId(p.id);
    setShowTranslation(false);
    setAnswers({});
    setSubmitted(false);
    setActiveVocab(null);
    setHighlightedSentenceId(null);
    setVocabSavedMsg(null);
  };

  const handleCheckAnswers = () => {
    if (submitted) return;
    const total = passage.questions.length;
    let correct = 0;
    const missedTypes: string[] = [];

    passage.questions.forEach((q) => {
      const userAns = answers[q.id];
      if (userAns === q.correctIndex) {
        correct += 1;
      } else {
        missedTypes.push(q.type);
        recordMistake({
          questionId: q.id,
          category: 'reading',
          level: passage.jlptLevel ?? 'Basic',
          prompt: `[${passage.title}] ${q.promptId}`,
          correctAnswer: q.options[q.correctIndex],
          userAnswer: userAns !== undefined ? q.options[userAns] : '(Tidak dijawab)',
          explanationId: q.explanationId,
        });
      }
    });

    const elapsedSec = Math.max(
      5,
      Math.round((Date.now() - (passageStartedRef.current || Date.now())) / 1000),
    );
    recordReadingAttempt({
      passageId: passage.id,
      correctCount: correct,
      totalCount: total,
      avgSecondsPerQuestion: Math.max(1, Math.round(elapsedSec / Math.max(1, total))),
      missedQuestionTypes: missedTypes,
    });
    setSubmitted(true);
  };

  const handleSaveGlossaryWord = (item: ReadingGlossaryItem) => {
    addPersonalVocab({
      japanese: item.word,
      reading: item.reading,
      romaji: item.romaji,
      meaningId: item.meaningId,
      example: item.example,
      sourceLabel: `Reading Lab (${passage.title})`,
    });
    setVocabSavedMsg(`"${item.word}" ditambahkan ke Buku Kosakata Pribadi.`);
  };

  // Reading Comprehension Analytics Computation
  const analytics = useMemo(() => {
    const records = Object.values(state.readingProgress);
    const completedCount = records.filter((r) => r.completed).length;
    const totalQ = records.reduce((sum, r) => sum + r.totalQuestionsAnswered, 0);
    const totalC = records.reduce((sum, r) => sum + r.totalCorrect, 0);
    const overallAcc = totalQ > 0 ? Math.round((totalC / totalQ) * 100) : 0;
    const timedRecs = records.filter((r) => r.averageSecondsPerQuestion > 0);
    const avgSec =
      timedRecs.length > 0
        ? Math.round(
            timedRecs.reduce((s, r) => s + r.averageSecondsPerQuestion, 0) / timedRecs.length,
          )
        : 0;

    const missCounts = new Map<string, number>();
    records.forEach((r) => {
      r.missedQuestionTypes.forEach((t) => {
        missCounts.set(t, (missCounts.get(t) ?? 0) + 1);
      });
    });
    const missedRanked = Array.from(missCounts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4);

    const nextUnread =
      ALL_READING_PASSAGES.find((p) => !state.readingProgress[p.id]?.completed) ??
      ALL_READING_PASSAGES[0];

    return {
      completedCount,
      totalPassages: ALL_READING_PASSAGES.length,
      totalQ,
      overallAcc,
      avgSec,
      missedRanked,
      nextUnread,
    };
  }, [state.readingProgress]);

  const allAnswered = passage.questions.every((q) => answers[q.id] !== undefined);
  const currentScore = passage.questions.filter((q) => answers[q.id] === q.correctIndex).length;

  return (
    <div className="stack-lg">
      <header className="page-header">
        <div>
          <div className="page-kicker">
            <span className="jp">読解ラボ</span> · 6 Tingkat Progresif · {ALL_READING_PASSAGES.length} Bacaan Terkurasi
          </div>
          <h1>Japanese Reading Lab</h1>
          <p className="page-lead">
            Latih kemampuan membaca bahasa Jepang secara bertahap dari Kana hingga teks JLPT N5 &amp; N4. Baca teks dahulu tanpa terjemahan, klik kosakata untuk mencatat, lalu uji pemahaman Anda.
          </p>
        </div>

        <div className="segmented" role="tablist" aria-label="Tampilan Reading Lab">
          <button
            type="button"
            role="tab"
            aria-selected={view === 'reader'}
            className={`segmented-btn${view === 'reader' ? ' active' : ''}`}
            onClick={() => setView('reader')}
          >
            <BookOpen size={14} style={{ display: 'inline', marginRight: 4 }} aria-hidden="true" />
            Ruang Baca
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={view === 'analytics'}
            className={`segmented-btn${view === 'analytics' ? ' active' : ''}`}
            onClick={() => setView('analytics')}
          >
            <BarChart3 size={14} style={{ display: 'inline', marginRight: 4 }} aria-hidden="true" />
            Analitik Membaca
          </button>
        </div>
      </header>

      {view === 'analytics' ? (
        <div className="stack-lg">
          <div className="metric-strip">
            <div className="metric-cell">
              <span className="metric-label">Bacaan Selesai</span>
              <span className="metric-value">
                {analytics.completedCount}/{analytics.totalPassages}
              </span>
              <span className="metric-note">Dari Level 0 hingga JLPT N4</span>
            </div>
            <div className="metric-cell">
              <span className="metric-label">Akurasi Pemahaman</span>
              <span className="metric-value">{analytics.overallAcc}%</span>
              <span className="metric-note">{analytics.totalQ} soal dijawab</span>
            </div>
            <div className="metric-cell">
              <span className="metric-label">Rata-rata Waktu / Soal</span>
              <span className="metric-value">{analytics.avgSec > 0 ? `${analytics.avgSec}d` : '—'}</span>
              <span className="metric-note">Kecepatan membaca aktual</span>
            </div>
            <div className="metric-cell">
              <span className="metric-label">Kosakata Tersimpan</span>
              <span className="metric-value">{state.personalVocabNotebook.length}</span>
              <span className="metric-note">Di Buku Kosakata Pribadi</span>
            </div>
          </div>

          <div className="two-col-grid">
            <section className="surface stack-md">
              <h2>Progres per Tingkat Bacaan</h2>
              {READING_LEVELS.map((lv) => {
                const list = getPassagesByLevel(lv.level);
                const done = list.filter((p) => state.readingProgress[p.id]?.completed).length;
                const pct = Math.round((done / Math.max(1, list.length)) * 100);
                return (
                  <div key={lv.level} className="stack-sm">
                    <div className="row-between" style={{ fontSize: '0.86rem' }}>
                      <strong>{lv.title}</strong>
                      <span className="mono">
                        {done}/{list.length} ({pct}%)
                      </span>
                    </div>
                    <div className="progress-track">
                      <div className="progress-fill matcha" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </section>

            <section className="surface stack-md">
              <h2>Jenis Soal yang Perlu Dilatih</h2>
              {analytics.missedRanked.length === 0 ? (
                <p style={{ color: 'var(--ink-secondary)', fontSize: '0.9rem' }}>
                  Belum ada catatan kesalahan membaca. Mulai kerjakan bacaan pada Ruang Baca untuk melihat pola kekuatan &amp; kelemahan pemahaman Anda.
                </p>
              ) : (
                <div className="stack-sm">
                  {analytics.missedRanked.map(([type, count]) => (
                    <div key={type} className="surface-subtle row-between" style={{ padding: '10px 12px' }}>
                      <strong>{QUESTION_TYPE_LABELS[type] ?? type}</strong>
                      <span className="tag tag-vermilion">{count}× perlu perhatian</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="callout">
                <div className="stack-sm" style={{ width: '100%' }}>
                  <span className="field-label">Rekomendasi Bacaan Berikutnya</span>
                  <strong>{analytics.nextUnread.title}</strong>
                  <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
                    {analytics.nextUnread.introId}
                  </p>
                  <div>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => {
                        selectPassage(analytics.nextUnread);
                        setView('reader');
                      }}
                    >
                      Buka Bacaan Ini
                    </button>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      ) : (
        <div className="stack-md">
          {/* Level Selector & Passage Picker */}
          <section className="surface stack-sm" aria-label="Pilih tingkat dan judul bacaan">
            <div className="row-wrap" role="tablist" aria-label="Tingkat bacaan Level 0 hingga 5">
              {READING_LEVELS.map((lv) => {
                const count = getPassagesByLevel(lv.level).length;
                return (
                  <button
                    key={lv.level}
                    type="button"
                    role="tab"
                    aria-selected={selectedLevel === lv.level}
                    className={`btn btn-sm ${selectedLevel === lv.level ? 'btn-primary' : 'btn-secondary'}`}
                    onClick={() => selectLevel(lv.level)}
                  >
                    <span>L{lv.level}</span>
                    <span>{lv.title.split('—')[1]?.trim()}</span>
                    <span className="mono" style={{ opacity: 0.8 }}>
                      ({count})
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="row-between" style={{ flexWrap: 'wrap', gap: 10 }}>
              <label className="field" style={{ flex: '1 1 280px', maxWidth: '100%', minWidth: 0 }}>
                <span className="field-label">
                  Pilih Bacaan ({levelMeta.title})
                </span>
                <select
                  className="select"
                  value={passage.id}
                  onChange={(e) => {
                    const found = levelPassages.find((p) => p.id === e.target.value);
                    if (found) selectPassage(found);
                  }}
                >
                  {levelPassages.map((p) => {
                    const done = state.readingProgress[p.id]?.completed;
                    return (
                      <option key={p.id} value={p.id}>
                        {done ? '✓ ' : ''}
                        {p.title} ({GENRE_LABELS[p.genre]})
                      </option>
                    );
                  })}
                </select>
              </label>

              <div className="row-wrap" style={{ alignItems: 'center' }}>
                <span className="tag">{GENRE_LABELS[passage.genre]}</span>
                <span className="tag">{passage.topic}</span>
                <span className="tag mono">~{passage.estimatedMinutes} mnt</span>
                {passageProgress?.completed && (
                  <span className="tag tag-matcha">Selesai ({passageProgress.bestAccuracy}%)</span>
                )}
              </div>
            </div>
          </section>

          {/* DUAL-PANEL LANDSCAPE & DESKTOP READING WORKSPACE */}
          <div className="reading-split">
            {/* LEFT PANEL: Japanese Editorial Reading Sheet */}
            <article className="reading-paper stack-md landscape-scroll-pane" aria-label="Teks bacaan bahasa Jepang">
              <div className="reading-toolbar">
                <div>
                  <h2 className="jp" style={{ fontSize: '1.22rem' }}>
                    {passage.japaneseTitle}
                  </h2>
                  <div style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>{passage.title}</div>
                </div>

                <div className="row-wrap" style={{ gap: 6 }}>
                  <AudioButton text={getPassagePlainJapanese(passage)} label="Baca Semua" />
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => setFontScale((s) => Math.max(0.95, Number((s - 0.1).toFixed(2))))}
                    aria-label="Perkecil ukuran huruf Jepang"
                  >
                    <Minus size={14} aria-hidden="true" />
                    <span>A</span>
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => setFontScale((s) => Math.min(1.6, Number((s + 0.1).toFixed(2))))}
                    aria-label="Perbesar ukuran huruf Jepang"
                  >
                    <Plus size={14} aria-hidden="true" />
                    <span>A</span>
                  </button>
                  <button
                    type="button"
                    className={`btn btn-sm ${showFurigana ? 'btn-primary' : 'btn-secondary'}`}
                    onClick={() => setShowFurigana((v) => !v)}
                  >
                    ふりがな
                  </button>
                  <button
                    type="button"
                    className={`btn btn-sm ${showRomaji ? 'btn-primary' : 'btn-secondary'}`}
                    onClick={() => setShowRomaji((v) => !v)}
                  >
                    Romaji
                  </button>
                  <button
                    type="button"
                    className={`btn btn-sm ${showTranslation ? 'btn-vermilion' : 'btn-secondary'}`}
                    onClick={() => setShowTranslation((v) => !v)}
                  >
                    {showTranslation ? <EyeOff size={14} aria-hidden="true" /> : <Eye size={14} aria-hidden="true" />}
                    <span>Terjemahan</span>
                  </button>
                </div>
              </div>

              <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>{passage.introId}</p>

              {/* Clickable Vocabulary Popover / Inline Drawer */}
              {activeVocab && (
                <div className="reading-vocab-drawer stack-sm" role="region" aria-label="Detail kosakata terpilih">
                  <div className="row-between" style={{ flexWrap: 'wrap', gap: 8 }}>
                    <div className="row-wrap" style={{ gap: 8 }}>
                      <strong className="jp" style={{ fontSize: '1.15rem' }}>
                        {activeVocab.word}
                      </strong>
                      <span className="jp" style={{ color: 'var(--ink-secondary)', fontSize: '0.9rem' }}>
                        ({activeVocab.reading})
                      </span>
                      <span className="mono" style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
                        {activeVocab.romaji}
                      </span>
                    </div>
                    <div className="row-wrap">
                      <AudioButton text={activeVocab.word} compact />
                      <button
                        type="button"
                        className="btn btn-sm btn-primary"
                        onClick={() => handleSaveGlossaryWord(activeVocab)}
                      >
                        <BookmarkPlus size={14} aria-hidden="true" />
                        <span>Simpan Kosakata</span>
                      </button>
                    </div>
                  </div>
                  <div style={{ fontSize: '0.88rem' }}>
                    <strong>Arti:</strong> {activeVocab.meaningId}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--ink-secondary)' }}>
                    Contoh: <span className="jp">{activeVocab.example}</span>
                  </div>
                  {vocabSavedMsg && (
                    <div style={{ fontSize: '0.78rem', color: 'var(--accent-matcha)', fontWeight: 600 }}>
                      {vocabSavedMsg}
                    </div>
                  )}
                </div>
              )}

              {/* Japanese Sentences with Furigana, Clickable Glossary & Sentence Highlighting */}
              <div
                className="reading-passage-body"
                style={{ '--reading-font-size': `${fontScale}rem` } as React.CSSProperties}
              >
                {passage.sentences.map((sent, sIdx) => {
                  const isHighlighted = highlightedSentenceId === sent.id;
                  const isBookmarked = bookmarkedSentenceSet.has(sent.id);
                  const plainSent = sent.segments.map((seg) => seg.text).join('');
                  return (
                    <div
                      key={sent.id}
                      className={`reading-sentence-block${isHighlighted ? ' is-highlighted' : ''}${
                        isBookmarked ? ' is-bookmarked' : ''
                      }`}
                    >
                      <div className="row-between" style={{ alignItems: 'flex-start', gap: 8 }}>
                        <div
                          style={{ flex: 1, cursor: 'pointer' }}
                          onClick={() =>
                            setHighlightedSentenceId((prev) => (prev === sent.id ? null : sent.id))
                          }
                        >
                          {sent.segments.map((seg, idx) => {
                            const content =
                              seg.furigana && showFurigana ? (
                                <ruby>
                                  {seg.text}
                                  <rt>{seg.furigana}</rt>
                                </ruby>
                              ) : (
                                seg.text
                              );
                            if (seg.vocabId && glossaryById.has(seg.vocabId)) {
                              const gloss = glossaryById.get(seg.vocabId)!;
                              return (
                                <button
                                  key={`${sent.id}-seg-${idx}`}
                                  type="button"
                                  className={`reading-vocab-token${activeVocab?.id === gloss.id ? ' is-active' : ''}`}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setActiveVocab(gloss);
                                    setVocabSavedMsg(null);
                                  }}
                                >
                                  {content}
                                </button>
                              );
                            }
                            return <React.Fragment key={`${sent.id}-seg-${idx}`}>{content}</React.Fragment>;
                          })}
                        </div>

                        <div className="row-wrap" style={{ flexShrink: 0, gap: 2 }}>
                          <AudioButton text={plainSent} compact />
                          <button
                            type="button"
                            className="btn btn-ghost btn-sm"
                            style={{ padding: '4px 6px', minHeight: 30 }}
                            onClick={() => toggleReadingSentenceBookmark(passage.id, sent.id)}
                            aria-label={isBookmarked ? `Hapus tanda kalimat ${sIdx + 1}` : `Tandai kalimat ${sIdx + 1}`}
                            title="Tandai kalimat penting"
                          >
                            {isBookmarked ? (
                              <BookmarkCheck size={15} style={{ color: 'var(--accent-vermilion)' }} aria-hidden="true" />
                            ) : (
                              <Bookmark size={15} aria-hidden="true" />
                            )}
                          </button>
                        </div>
                      </div>

                      {showRomaji && <div className="reading-romaji-line">{sent.romaji}</div>}
                      {(showTranslation || isHighlighted) && (
                        <div className="reading-translation-line">
                          {showTranslation && <div>{sent.translationId}</div>}
                          {isHighlighted && sent.grammarNoteId && (
                            <div style={{ color: 'var(--accent-indigo)', fontSize: '0.8rem', marginTop: 2 }}>
                              Catatan struktur: {sent.grammarNoteId}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Glossary Quick Chips */}
              {passage.glossary.length > 0 && (
                <div className="stack-sm" style={{ paddingTop: 6, borderTop: '1px solid var(--border-hairline)' }}>
                  <span className="field-label">Kosakata Kunci dalam Bacaan (klik untuk simpan):</span>
                  <div className="row-wrap">
                    {passage.glossary.map((g) => (
                      <button
                        key={g.id}
                        type="button"
                        className={`btn btn-sm ${activeVocab?.id === g.id ? 'btn-primary' : 'btn-secondary'}`}
                        onClick={() => {
                          setActiveVocab(g);
                          setVocabSavedMsg(null);
                        }}
                      >
                        <span className="jp">{g.word}</span>
                        <span style={{ opacity: 0.78 }}>· {g.meaningId}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </article>

            {/* RIGHT PANEL: Comprehension Questions & Explanations */}
            <section className="surface stack-md landscape-scroll-pane" aria-label="Pertanyaan pemahaman bacaan">
              <div className="row-between">
                <h2>Pemahaman Bacaan</h2>
                <span className="tag tag-indigo">{passage.questions.length} Soal</span>
              </div>

              <div className="stack-md">
                {passage.questions.map((q, qIdx) => {
                  const picked = answers[q.id];
                  const isCorrect = picked === q.correctIndex;
                  return (
                    <div key={q.id} className="surface-subtle stack-sm">
                      <div className="row-between" style={{ flexWrap: 'wrap', gap: 6 }}>
                        <span className="tag" style={{ fontSize: '0.7rem' }}>
                          Soal {qIdx + 1} · {QUESTION_TYPE_LABELS[q.type] ?? q.type}
                        </span>
                        {submitted && (
                          <span className={`tag ${isCorrect ? 'tag-matcha' : 'tag-vermilion'}`}>
                            {isCorrect ? 'Benar' : 'Perlu Ulasan'}
                          </span>
                        )}
                      </div>
                      <p style={{ fontWeight: 600, fontSize: '0.92rem' }}>{q.promptId}</p>

                      <div className="stack-sm">
                        {q.options.map((opt, optIdx) => {
                          let cls = 'exam-option';
                          if (!submitted && picked === optIdx) cls += ' selected';
                          if (submitted) {
                            if (optIdx === q.correctIndex) cls = 'quiz-option correct';
                            else if (picked === optIdx) cls = 'quiz-option incorrect';
                          }
                          return (
                            <button
                              key={`${q.id}-opt-${optIdx}`}
                              type="button"
                              className={cls}
                              disabled={submitted}
                              onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                            >
                              <span className="exam-option-index">{optIdx + 1}</span>
                              <span style={{ flex: 1, textAlign: 'left' }}>{opt}</span>
                              {submitted && optIdx === q.correctIndex && (
                                <CheckCircle2 size={17} aria-hidden="true" />
                              )}
                              {submitted && picked === optIdx && optIdx !== q.correctIndex && (
                                <XCircle size={17} aria-hidden="true" />
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {submitted && (
                        <div className={`callout ${isCorrect ? 'matcha' : 'vermilion'}`} style={{ padding: '10px 12px', fontSize: '0.84rem' }}>
                          <span>
                            <strong>Pembahasan:</strong> {q.explanationId}
                          </span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="row-between" style={{ flexWrap: 'wrap', gap: 10 }}>
                {!submitted ? (
                  <button
                    type="button"
                    className="btn btn-primary exam-nav-btn"
                    disabled={!allAnswered}
                    onClick={handleCheckAnswers}
                  >
                    <CheckCircle2 size={16} aria-hidden="true" />
                    <span>Periksa Jawaban ({Object.keys(answers).length}/{passage.questions.length})</span>
                  </button>
                ) : (
                  <>
                    <div className="row-wrap">
                      <span className="tag tag-matcha" style={{ fontSize: '0.86rem' }}>
                        Skor: {currentScore}/{passage.questions.length} (
                        {Math.round((currentScore / Math.max(1, passage.questions.length)) * 100)}%)
                      </span>
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => {
                          setAnswers({});
                          setSubmitted(false);
                          passageStartedRef.current = Date.now();
                        }}
                      >
                        <RotateCcw size={14} aria-hidden="true" />
                        <span>Ulangi</span>
                      </button>
                    </div>
                    {levelPassages.length > 1 && (
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() => {
                          const idx = levelPassages.findIndex((p) => p.id === passage.id);
                          selectPassage(levelPassages[(idx + 1) % levelPassages.length]);
                        }}
                      >
                        Bacaan Berikutnya
                      </button>
                    )}
                  </>
                )}
              </div>
            </section>
          </div>
        </div>
      )}
    </div>
  );
};
