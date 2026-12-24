import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  AlertTriangle,
  Bookmark,
  BookmarkCheck,
  BookmarkPlus,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Eye,
  Flag,
  Grid,
  Headphones,
  Info,
  Play,
  RotateCcw,
  Square,
  Volume2,
  XCircle,
} from 'lucide-react';
import {
  JLPT_QUESTION_BY_ID,
  JLPT_SCRIPT_BY_ID,
  OFFICIAL_JLPT_SPECS,
} from '../data/jlpt';
import { READING_PASSAGE_BY_ID } from '../data/readingPassages';
import {
  advanceExamSection,
  buildMockExamSession,
  getExamSectionRemainingSeconds,
  gradeMockExam,
} from '../services/jlptEngine';
import { speechService } from '../services/speech';
import { useApp } from '../context/AppContext';
import type {
  ActiveMockExam,
  JlptExamSection,
  JlptLevel,
  MockExamMode,
  MockExamResultRecord,
} from '../types';

type ReviewFilter = 'all' | 'incorrect' | 'unanswered' | 'flagged';

function formatCountdown(totalSec: number): string {
  const s = Math.max(0, Math.floor(totalSec));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

const MODE_OPTIONS: { id: MockExamMode; title: string; desc: string }[] = [
  { id: 'full', title: 'Full Mock Test (3 Bagian Resmi)', desc: 'Kosakata → Tata Bahasa & Membaca → Mendengarkan sesuai durasi JEES.' },
  { id: 'vocabulary', title: 'Vocabulary Test', desc: 'Fokus Kanji Reading, Orthography, Konteks, Parafrasa (& 用法 N4).' },
  { id: 'grammar-reading', title: 'Grammar & Reading Test', desc: 'Tata bahasa, susun kalimat ★, kohesi teks, dan bacaan panjang.' },
  { id: 'listening', title: 'Listening Test (Chōkai)', desc: 'Dialog & pengumuman bahasa Jepang dengan kontrol kecepatan audio.' },
  { id: 'custom', title: 'Custom Practice Test', desc: 'Atur sendiri jumlah soal, durasi waktu, dan cakupan bagian.' },
];

export const MockExamPage: React.FC = () => {
  const {
    state,
    speechStatus,
    setActiveMockExam,
    saveMockExamResult,
    recordMistake,
    addPersonalVocab,
    toggleBookmarkedQuestion,
    setLastVisited,
  } = useApp();

  const [searchParams] = useSearchParams();
  const initialLevel: JlptLevel = searchParams.get('level') === 'N4' ? 'N4' : 'N5';
  const paramMode = searchParams.get('mode') as MockExamMode | null;
  const initialMode: MockExamMode =
    paramMode && ['full', 'vocabulary', 'grammar-reading', 'listening', 'custom'].includes(paramMode)
      ? paramMode
      : 'full';

  // Setup Controls
  const [setupLevel, setSetupLevel] = useState<JlptLevel>(initialLevel);
  const [setupMode, setSetupMode] = useState<MockExamMode>(initialMode);
  const [customCount, setCustomCount] = useState<number>(15);
  const [customMinutes, setCustomMinutes] = useState<number>(20);
  const [customSection, setCustomSection] = useState<JlptExamSection | 'all'>('all');

  // Active Exam UI State (all core exam progress persisted in state.activeMockExam for refresh/rotation immunity!)
  const [remainingSec, setRemainingSec] = useState<number>(() =>
    state.activeMockExam ? getExamSectionRemainingSeconds(state.activeMockExam) : 0,
  );
  const [showNavGrid, setShowNavGrid] = useState<boolean>(false);
  const [showExitConfirm, setShowExitConfirm] = useState<boolean>(false);
  const [showExamFurigana, setShowExamFurigana] = useState<boolean>(true);
  const [audioRate, setAudioRate] = useState<number>(0.92);
  const [showFallbackTranscript, setShowFallbackTranscript] = useState<boolean>(false);

  // Result View State
  const [viewingResult, setViewingResult] = useState<MockExamResultRecord | null>(null);
  const [reviewFilter, setReviewFilter] = useState<ReviewFilter>('all');
  const [savedVocabToast, setSavedVocabToast] = useState<string | null>(null);

  const submittedIdsRef = useRef<Set<string>>(new Set());
  const activeExam = state.activeMockExam;

  useEffect(() => {
    setLastVisited('/ujian', 'JLPT Mock Exam');
    return () => speechService.stop();
  }, [setLastVisited]);

  const finishAndGradeExam = useCallback(
    (examToFinish: ActiveMockExam) => {
      if (submittedIdsRef.current.has(examToFinish.examId)) return;
      submittedIdsRef.current.add(examToFinish.examId);
      speechService.stop();

      const graded = gradeMockExam(examToFinish, Date.now());
      saveMockExamResult(graded);

      // Automatically record incorrect / unanswered items into Mistake Notebook
      graded.questionIds.forEach((qid) => {
        const q = JLPT_QUESTION_BY_ID.get(qid);
        if (!q) return;
        const picked = graded.answers[qid];
        if (picked !== q.correctIndex) {
          recordMistake({
            questionId: q.id,
            category: q.skillCategory,
            level: q.level,
            prompt: `${q.promptJp} — ${q.promptId}`,
            correctAnswer: q.options[q.correctIndex],
            userAnswer: picked !== undefined ? q.options[picked] : '(Belum dijawab)',
            explanationId: q.explanationId,
          });
        }
      });

      setViewingResult(graded);
      setReviewFilter('all');
    },
    [saveMockExamResult, recordMistake],
  );

  const handleSubmitSection = useCallback(() => {
    if (!activeExam) return;
    speechService.stop();
    setShowFallbackTranscript(false);

    const { completed, nextExam } = advanceExamSection(activeExam, Date.now());
    if (completed) {
      finishAndGradeExam(nextExam);
    } else {
      setActiveMockExam(nextExam);
      setRemainingSec(getExamSectionRemainingSeconds(nextExam, Date.now()));
    }
  }, [activeExam, finishAndGradeExam, setActiveMockExam]);

  // Timestamp-based 1-second ticker (immune to refresh, background tab throttling, and rotation!)
  useEffect(() => {
    if (!activeExam) return;
    const tick = () => {
      const left = getExamSectionRemainingSeconds(activeExam, Date.now());
      setRemainingSec(left);
      if (left <= 0) {
        handleSubmitSection();
      }
    };
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [activeExam, handleSubmitSection]);

  const handleStartNewExam = () => {
    const now = Date.now();
    const session = buildMockExamSession({
      level: setupLevel,
      mode: setupMode,
      customCount,
      customMinutes,
      customSection,
      nowMs: now,
    });
    setViewingResult(null);
    setActiveMockExam(session);
    setRemainingSec(getExamSectionRemainingSeconds(session, now));
    setShowExitConfirm(false);
    setShowNavGrid(false);
  };

  const handleRetryIncorrect = (result: MockExamResultRecord) => {
    const wrongIds = result.questionIds.filter((qid) => {
      const q = JLPT_QUESTION_BY_ID.get(qid);
      return q && result.answers[qid] !== q.correctIndex;
    });
    if (wrongIds.length === 0) return;
    const now = Date.now();
    const retryExam: ActiveMockExam = {
      examId: `retry-${result.level.toLowerCase()}-${now}`,
      level: result.level,
      mode: 'custom',
      sections: [
        {
          section: 'vocabulary',
          titleId: `Ulangi Soal Salah ${result.level} (${wrongIds.length} Soal)`,
          durationSeconds: Math.max(5, wrongIds.length * 2) * 60,
          questionIds: wrongIds,
        },
      ],
      currentSectionIndex: 0,
      currentQuestionIndex: 0,
      sectionStartedAtMs: now,
      elapsedBeforeSectionsSeconds: 0,
      answers: {},
      flaggedIds: [],
      completedSectionIndices: [],
      startedAtIso: new Date(now).toISOString(),
    };
    setViewingResult(null);
    setActiveMockExam(retryExam);
    setRemainingSec(getExamSectionRemainingSeconds(retryExam, now));
  };

  const updateActiveExam = (updater: (prev: ActiveMockExam) => ActiveMockExam) => {
    if (!activeExam) return;
    setActiveMockExam(updater(activeExam));
  };

  const currentSection = activeExam?.sections[activeExam.currentSectionIndex] ?? null;
  const currentQuestionId =
    currentSection?.questionIds[activeExam?.currentQuestionIndex ?? 0] ?? null;
  const currentQuestion = currentQuestionId ? JLPT_QUESTION_BY_ID.get(currentQuestionId) ?? null : null;
  const currentPassage = currentQuestion?.passageId
    ? READING_PASSAGE_BY_ID.get(currentQuestion.passageId) ?? null
    : null;
  const currentScript = currentQuestion?.listeningScriptId
    ? JLPT_SCRIPT_BY_ID.get(currentQuestion.listeningScriptId) ?? null
    : null;

  const playListeningScript = () => {
    if (!currentScript) return;
    if (speechStatus.speaking) {
      speechService.stop();
      return;
    }
    const fullText = currentScript.lines.map((l) => l.japanese).join('。 ');
    speechService.speak(fullText, audioRate);
  };

  // =========================================================================
  // VIEW 1: ACTIVE MOCK EXAMINATION INTERFACE (Landscape-First Dual-Panel!)
  // =========================================================================
  if (activeExam && currentSection && currentQuestion) {
    const qIdx = activeExam.currentQuestionIndex;
    const totalInSection = currentSection.questionIds.length;
    const isFlagged = activeExam.flaggedIds.includes(currentQuestion.id);
    const selectedOpt = activeExam.answers[currentQuestion.id];
    const answeredInSection = currentSection.questionIds.filter(
      (id) => activeExam.answers[id] !== undefined,
    ).length;
    const hasLeftContext = Boolean(currentPassage || currentScript);
    const isLastSection = activeExam.currentSectionIndex + 1 >= activeExam.sections.length;
    const isUrgent = remainingSec <= 120;

    return (
      <div className="stack-md">
        {/* Compact Sticky Focus Topbar */}
        <div className="exam-topbar" role="region" aria-label="Status simulasi ujian aktif">
          <div className="row-wrap" style={{ gap: 8 }}>
            <span className="tag tag-vermilion">JLPT {activeExam.level}</span>
            <strong style={{ fontSize: '0.88rem' }}>{currentSection.titleId}</strong>
            <span className="tag mono">
              Soal {qIdx + 1}/{totalInSection} ({answeredInSection} dijawab)
            </span>
          </div>

          <div className="row-wrap" style={{ gap: 8 }}>
            <div
              className={`exam-timer-pill${isUrgent ? ' is-urgent' : ''}`}
              aria-live="polite"
              aria-label={`Sisa waktu bagian ini ${formatCountdown(remainingSec)}`}
            >
              <Clock size={15} aria-hidden="true" />
              <span id="exam-countdown">{formatCountdown(remainingSec)}</span>
            </div>

            <button
              type="button"
              className={`btn btn-sm ${showNavGrid ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setShowNavGrid((v) => !v)}
              aria-expanded={showNavGrid}
            >
              <Grid size={14} aria-hidden="true" />
              <span>Daftar Soal</span>
            </button>

            <button
              type="button"
              className="btn btn-sm btn-ghost"
              onClick={() => setShowExitConfirm(true)}
            >
              Keluar
            </button>
          </div>
        </div>

        {/* Exit Confirmation Guard */}
        {showExitConfirm && (
          <div className="callout vermilion row-between" style={{ flexWrap: 'wrap', gap: 10 }}>
            <div className="row-wrap">
              <AlertTriangle size={17} aria-hidden="true" />
              <span style={{ fontSize: '0.86rem' }}>
                <strong>Keluar dari simulasi?</strong> Progres ujian saat ini akan dihentikan jika Anda membatalkan ujian.
              </span>
            </div>
            <div className="row-wrap">
              <button
                type="button"
                className="btn btn-sm btn-secondary"
                onClick={() => setShowExitConfirm(false)}
              >
                Lanjutkan Ujian
              </button>
              <button
                type="button"
                className="btn btn-sm btn-vermilion"
                onClick={() => {
                  speechService.stop();
                  setActiveMockExam(null);
                  setShowExitConfirm(false);
                }}
              >
                Akhiri Tanpa Nilai
              </button>
            </div>
          </div>
        )}

        {/* Expandable Question Status Navigator */}
        {showNavGrid && (
          <section className="surface stack-sm" aria-label="Navigator nomor soal">
            <div className="row-between" style={{ flexWrap: 'wrap', gap: 8 }}>
              <span className="field-label">
                Navigator Bagian {activeExam.currentSectionIndex + 1}/{activeExam.sections.length}
              </span>
              <div className="row-wrap" style={{ fontSize: '0.72rem', color: 'var(--ink-muted)' }}>
                <span>Biru = Dijawab</span>
                <span>· Titik Merah = Ditandai</span>
                <span>· Putih = Belum Dijawab</span>
              </div>
            </div>
            <div className="exam-q-grid">
              {currentSection.questionIds.map((qid, idx) => {
                const answered = activeExam.answers[qid] !== undefined;
                const flagged = activeExam.flaggedIds.includes(qid);
                const current = idx === qIdx;
                return (
                  <button
                    key={qid}
                    type="button"
                    className={`exam-q-num${current ? ' current' : answered ? ' answered' : ''}${
                      flagged ? ' flagged' : ''
                    }`}
                    onClick={() => {
                      speechService.stop();
                      setShowFallbackTranscript(false);
                      updateActiveExam((prev) => ({ ...prev, currentQuestionIndex: idx }));
                    }}
                    aria-label={`Soal ${idx + 1}${answered ? ', sudah dijawab' : ', belum dijawab'}${flagged ? ', ditandai' : ''}`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* Main Exam Workspace: Dual-Panel Landscape when Passage or Listening Script exists! */}
        <div className={hasLeftContext ? 'exam-split' : 'stack-md'}>
          {currentPassage && (
            <article className="reading-paper stack-sm landscape-scroll-pane" aria-label="Teks bacaan soal ujian">
              <div className="row-between" style={{ paddingBottom: 8, borderBottom: '1px solid var(--border-hairline)' }}>
                <div>
                  <span className="tag tag-indigo">Teks Bacaan · {currentPassage.topic}</span>
                  <h2 className="jp" style={{ fontSize: '1.08rem', marginTop: 4 }}>
                    {currentPassage.japaneseTitle}
                  </h2>
                </div>
                <button
                  type="button"
                  className={`btn btn-sm ${showExamFurigana ? 'btn-primary' : 'btn-secondary'}`}
                  onClick={() => setShowExamFurigana((v) => !v)}
                >
                  ふりがな
                </button>
              </div>
              <div className="reading-passage-body" style={{ '--reading-font-size': '1.05rem' } as React.CSSProperties}>
                {currentPassage.sentences.map((s) => (
                  <p key={s.id} style={{ margin: 0 }}>
                    {s.segments.map((seg, idx) =>
                      seg.furigana && showExamFurigana ? (
                        <ruby key={idx}>
                          {seg.text}
                          <rt>{seg.furigana}</rt>
                        </ruby>
                      ) : (
                        <React.Fragment key={idx}>{seg.text}</React.Fragment>
                      ),
                    )}
                  </p>
                ))}
              </div>
            </article>
          )}

          {currentScript && (
            <section className="surface stack-md landscape-scroll-pane" aria-label="Pemutar audio mendengarkan ujian">
              <div className="row-between" style={{ flexWrap: 'wrap', gap: 8 }}>
                <div className="row-wrap">
                  <Headphones size={18} style={{ color: 'var(--accent-indigo)' }} aria-hidden="true" />
                  <strong>{currentScript.title}</strong>
                </div>
                <span className="tag">{currentScript.taskType}</span>
              </div>
              <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>{currentScript.settingId}</p>

              <div className="row-wrap">
                <button
                  type="button"
                  className={`btn ${speechStatus.speaking ? 'btn-vermilion' : 'btn-primary'}`}
                  onClick={playListeningScript}
                  disabled={!speechStatus.supported}
                >
                  {speechStatus.speaking ? <Square size={15} aria-hidden="true" /> : <Volume2 size={15} aria-hidden="true" />}
                  <span>{speechStatus.speaking ? 'Hentikan Audio' : 'Putar Audio Dialog'}</span>
                </button>
                <div className="segmented" aria-label="Kecepatan suara">
                  {[0.8, 0.92, 1.05].map((rate) => (
                    <button
                      key={rate}
                      type="button"
                      className={`segmented-btn${audioRate === rate ? ' active' : ''}`}
                      onClick={() => setAudioRate(rate)}
                    >
                      {rate}×
                    </button>
                  ))}
                </div>
              </div>

              <div className="callout" style={{ fontSize: '0.78rem', padding: '8px 12px' }}>
                <Info size={14} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
                <span>
                  {speechStatus.supported
                    ? 'Audio memakai Web Speech API suara bahasa Jepang (ja-JP). Jika perangkat tidak memiliki paket suara Jepang atau sedang tanpa speaker, Anda dapat membuka transkrip darurat.'
                    : 'Browser Anda tidak mendukung Web Speech API. Gunakan transkrip dialog di bawah sebagai cadangan latihan offline.'}
                </span>
              </div>

              <div>
                <button
                  type="button"
                  className="btn btn-sm btn-ghost"
                  onClick={() => setShowFallbackTranscript((v) => !v)}
                >
                  <Eye size={14} aria-hidden="true" />
                  <span>{showFallbackTranscript ? 'Sembunyikan Transkrip Cadangan' : 'Tampilkan Transkrip Cadangan (Offline/Aksesibilitas)'}</span>
                </button>
              </div>

              {showFallbackTranscript && (
                <div className="surface-subtle stack-sm">
                  {currentScript.lines.map((line, i) => (
                    <div key={i} style={{ fontSize: '0.88rem' }}>
                      <strong>{line.speaker}:</strong> <span className="jp">{line.japanese}</span>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}

          {/* RIGHT PANEL (or full center): Question Prompt, 44px+ Options & Exam Controls */}
          <section className="surface stack-md landscape-scroll-pane" aria-label="Soal dan pilihan jawaban ujian">
            <div className="row-between" style={{ flexWrap: 'wrap', gap: 8 }}>
              <span className="tag">
                No. {qIdx + 1} · {currentQuestion.questionType}
              </span>
              <button
                type="button"
                className={`btn btn-sm ${isFlagged ? 'btn-vermilion' : 'btn-ghost'}`}
                onClick={() => {
                  updateActiveExam((prev) => ({
                    ...prev,
                    flaggedIds: prev.flaggedIds.includes(currentQuestion.id)
                      ? prev.flaggedIds.filter((id) => id !== currentQuestion.id)
                      : [...prev.flaggedIds, currentQuestion.id],
                  }));
                }}
              >
                <Flag size={14} aria-hidden="true" />
                <span>{isFlagged ? 'Ditandai (Ragu)' : 'Tandai Soal'}</span>
              </button>
            </div>

            <div className="stack-sm">
              <div className="jp" style={{ fontSize: '1.16rem', fontWeight: 700, lineHeight: 1.65 }}>
                {currentQuestion.promptJp}
              </div>
              <p style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                {currentQuestion.promptId}
              </p>
              {currentQuestion.compositionHint && (
                <div className="star-slot-row">{currentQuestion.compositionHint}</div>
              )}
            </div>

            {/* 4 Options — NO correctness feedback during active exam! */}
            <div className="stack-sm">
              {currentQuestion.options.map((opt, idx) => (
                <button
                  key={`${currentQuestion.id}-opt-${idx}`}
                  type="button"
                  className={`exam-option${selectedOpt === idx ? ' selected' : ''}`}
                  onClick={() =>
                    updateActiveExam((prev) => ({
                      ...prev,
                      answers: { ...prev.answers, [currentQuestion.id]: idx },
                    }))
                  }
                >
                  <span className="exam-option-index">{idx + 1}</span>
                  <span className="jp" style={{ flex: 1 }}>
                    {opt}
                  </span>
                </button>
              ))}
            </div>

            {/* Bottom Navigation Controls */}
            <div className="row-between" style={{ flexWrap: 'wrap', gap: 8, paddingTop: 6, borderTop: '1px solid var(--border-hairline)' }}>
              <button
                type="button"
                className="btn btn-secondary exam-nav-btn"
                disabled={qIdx === 0}
                onClick={() => {
                  speechService.stop();
                  setShowFallbackTranscript(false);
                  updateActiveExam((prev) => ({ ...prev, currentQuestionIndex: Math.max(0, prev.currentQuestionIndex - 1) }));
                }}
              >
                <ChevronLeft size={16} aria-hidden="true" />
                <span>Sebelumnya</span>
              </button>

              <div className="row-wrap">
                {qIdx + 1 < totalInSection ? (
                  <button
                    type="button"
                    className="btn btn-primary exam-nav-btn"
                    onClick={() => {
                      speechService.stop();
                      setShowFallbackTranscript(false);
                      updateActiveExam((prev) => ({
                        ...prev,
                        currentQuestionIndex: Math.min(totalInSection - 1, prev.currentQuestionIndex + 1),
                      }));
                    }}
                  >
                    <span>Selanjutnya</span>
                    <ChevronRight size={16} aria-hidden="true" />
                  </button>
                ) : (
                  <button
                    type="button"
                    className="btn btn-vermilion exam-nav-btn"
                    onClick={handleSubmitSection}
                    id="btn-submit-exam-section"
                  >
                    <CheckCircle2 size={16} aria-hidden="true" />
                    <span>{isLastSection ? 'Selesaikan & Lihat Hasil' : 'Kirim Bagian Ini → Lanjut'}</span>
                  </button>
                )}
              </div>
            </div>
          </section>
        </div>
      </div>
    );
  }

  // =========================================================================
  // VIEW 2: DETAILED RESULTS & MISTAKE REVIEW (PHASE 9)
  // =========================================================================
  if (viewingResult) {
    const latestResult = viewingResult;
    const skillList = ([
      { key: 'vocabulary' as const, label: 'Kosakata (文字・語彙)', route: '/kosakata' },
      { key: 'grammar' as const, label: 'Tata Bahasa (文法)', route: '/percakapan' },
      { key: 'reading' as const, label: 'Membaca (読解)', route: '/membaca' },
      { key: 'listening' as const, label: 'Mendengarkan (聴解)', route: '/latihan' },
    ])
      .map((e) => ({ ...e, data: latestResult.skills[e.key] }))
      .filter((e) => e.data.total > 0);
    const spec = OFFICIAL_JLPT_SPECS[latestResult.level];
    const sortedSkills = [...skillList].sort((a, b) => b.data.accuracyPct - a.data.accuracyPct);
    const strongest = sortedSkills[0];
    const weakest = sortedSkills[sortedSkills.length - 1];

    const filteredReviewIds = latestResult.questionIds.filter((qid) => {
      const q = JLPT_QUESTION_BY_ID.get(qid);
      if (!q) return false;
      const ans = latestResult.answers[qid];
      if (reviewFilter === 'incorrect') return ans !== undefined && ans !== q.correctIndex;
      if (reviewFilter === 'unanswered') return ans === undefined;
      if (reviewFilter === 'flagged') return latestResult.flaggedIds.includes(qid);
      return true;
    });

    return (
      <div className="stack-lg">
        <header className="page-header">
          <div>
            <div className="page-kicker">
              Laporan Hasil Simulasi · JLPT {latestResult.level} ({latestResult.mode.toUpperCase()})
            </div>
            <h1>Hasil &amp; Analisis Performa {latestResult.level}</h1>
            <p className="page-lead">
              Indikator kesiapan: <strong>{latestResult.readinessLabel}</strong> · Waktu pengerjaan:{' '}
              <strong>{Math.floor(latestResult.timeSpentSeconds / 60)}m {latestResult.timeSpentSeconds % 60}d</strong>. Semua kesalahan otomatis dicatat di Buku Kesalahan.
            </p>
          </div>
          <div className="row-wrap">
            {latestResult.incorrectCount + latestResult.unansweredCount > 0 && (
              <button
                type="button"
                className="btn btn-vermilion"
                onClick={() => handleRetryIncorrect(latestResult)}
              >
                <RotateCcw size={15} aria-hidden="true" />
                <span>Ulangi Soal yang Salah ({latestResult.incorrectCount + latestResult.unansweredCount})</span>
              </button>
            )}
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setViewingResult(null)}
            >
              Simulasi Baru
            </button>
          </div>
        </header>

        {/* Core Result Metrics */}
        <div className="metric-strip">
          <div className="metric-cell">
            <span className="metric-label">Akurasi Latihan</span>
            <span className="metric-value">{latestResult.accuracyPct}%</span>
            <span className="metric-note">{latestResult.readinessLabel}</span>
          </div>
          <div className="metric-cell">
            <span className="metric-label">Jawaban Benar</span>
            <span className="metric-value" style={{ color: 'var(--accent-matcha)' }}>
              {latestResult.correctCount}/{latestResult.totalQuestions}
            </span>
            <span className="metric-note">Total soal dikerjakan</span>
          </div>
          <div className="metric-cell">
            <span className="metric-label">Salah / Kosong</span>
            <span className="metric-value" style={{ color: 'var(--accent-vermilion)' }}>
              {latestResult.incorrectCount} / {latestResult.unansweredCount}
            </span>
            <span className="metric-note">Masuk Buku Kesalahan</span>
          </div>
          <div className="metric-cell">
            <span className="metric-label">Waktu Terpakai</span>
            <span className="metric-value">
              {Math.floor(latestResult.timeSpentSeconds / 60)}m {latestResult.timeSpentSeconds % 60}d
            </span>
            <span className="metric-note">Tercatat berbasis timestamp</span>
          </div>
        </div>

        {/* 4-Skill Strength + Official Passing Standard & Honest IRT Disclaimer */}
        <div className="two-col-grid">
          <section className="surface stack-md">
            <h2>Kekuatan per Keterampilan</h2>
            {skillList.map((s) => (
              <div key={s.key} className="stack-sm">
                <div className="row-between" style={{ fontSize: '0.86rem' }}>
                  <strong>{s.label}</strong>
                  <span className="mono">
                    {s.data.correct}/{s.data.total} ({s.data.accuracyPct}%)
                  </span>
                </div>
                <div className="progress-track">
                  <div
                    className={`progress-fill ${s.data.accuracyPct >= 70 ? 'matcha' : s.data.accuracyPct >= 50 ? '' : 'vermilion'}`}
                    style={{ width: `${s.data.accuracyPct}%` }}
                  />
                </div>
              </div>
            ))}
            {strongest && weakest && (
              <div className="surface-subtle stack-sm" style={{ fontSize: '0.84rem' }}>
                <div>
                  <strong>Keterampilan Terkuat:</strong> {strongest.label} ({strongest.data.accuracyPct}%)
                </div>
                <div>
                  <strong>Prioritas Perbaikan:</strong> {weakest.label} ({weakest.data.accuracyPct}%) —{' '}
                  <Link to={weakest.route}>Latih sekarang →</Link>
                </div>
              </div>
            )}
          </section>

          <section className="surface stack-md">
            <h2>Acuan Penilaian Resmi JLPT {spec.level}</h2>
            <div className="callout amber" style={{ fontSize: '0.82rem' }}>
              <Info size={16} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
              <div className="stack-sm">
                <strong>Penting — Bukan Nilai Resmi JLPT:</strong>
                <span>
                  Ujian JLPT resmi menggunakan metode <strong>Item Response Theory (scaled scoring)</strong>, sehingga persentase jawaban benar latihan tidak dapat dikonversi langsung menjadi skor resmi.
                </span>
              </div>
            </div>
            <div className="stack-sm" style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
              <p>
                Pada JLPT {spec.level}, ujian terbagi menjadi <strong>3 sesi pengerjaan</strong> (Kosakata, Tata Bahasa &amp; Membaca, Mendengarkan), namun dinilai dalam <strong>2 bagian skor resmi</strong>:
              </p>
              <ul style={{ margin: 0, paddingLeft: 18 }}>
                <li>
                  <strong>Total Nilai Kelulusan {spec.level}:</strong> minimal <strong>{spec.overallPassMark} / {spec.overallMax}</strong>.
                </li>
                <li>
                  <strong>Pengetahuan Bahasa (Kosakata/Tata Bahasa) &amp; Membaca:</strong> minimal <strong>{spec.langReadingPassMark} / {spec.langReadingMax}</strong>.
                </li>
                <li>
                  <strong>Mendengarkan (Chōkai):</strong> minimal <strong>{spec.listeningPassMark} / {spec.listeningMax}</strong>.
                </li>
              </ul>
            </div>
          </section>
        </div>

        {/* Review Mistakes & Bookmark Panel */}
        <section className="surface stack-md" aria-label="Pembahasan jawaban ujian">
          <div className="row-between" style={{ flexWrap: 'wrap', gap: 10 }}>
            <h2>Pembahasan Soal ({filteredReviewIds.length})</h2>
            <div className="segmented">
              {([
                { id: 'all', label: `Semua (${latestResult.totalQuestions})` },
                { id: 'incorrect', label: `Salah (${latestResult.incorrectCount})` },
                { id: 'unanswered', label: `Kosong (${latestResult.unansweredCount})` },
                { id: 'flagged', label: `Ditandai (${latestResult.flaggedIds.length})` },
              ] as const).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  className={`segmented-btn${reviewFilter === f.id ? ' active' : ''}`}
                  onClick={() => setReviewFilter(f.id)}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {savedVocabToast && (
            <div className="callout matcha" style={{ padding: '8px 12px', fontSize: '0.82rem' }}>
              <CheckCircle2 size={15} aria-hidden="true" />
              <span>{savedVocabToast}</span>
            </div>
          )}

          {filteredReviewIds.length === 0 ? (
            <p style={{ color: 'var(--ink-secondary)', fontSize: '0.88rem' }}>
              Tidak ada soal pada filter ini.
            </p>
          ) : (
            <div className="stack-md">
              {filteredReviewIds.map((qid) => {
                const q = JLPT_QUESTION_BY_ID.get(qid);
                if (!q) return null;
                const picked = latestResult.answers[qid];
                const isRight = picked === q.correctIndex;
                const isBookmarked = state.bookmarkedQuestionIds.includes(qid);
                const globalNum = latestResult.questionIds.indexOf(qid) + 1;
                return (
                  <div key={qid} className="surface-subtle stack-sm">
                    <div className="row-between" style={{ flexWrap: 'wrap', gap: 8 }}>
                      <div className="row-wrap">
                        <span className="tag mono">No. {globalNum}</span>
                        <span className={`tag ${isRight ? 'tag-matcha' : 'tag-vermilion'}`}>
                          {isRight ? 'Benar' : picked === undefined ? 'Belum Dijawab' : 'Salah'}
                        </span>
                        <span className="tag">{q.questionType}</span>
                      </div>
                      <div className="row-wrap">
                        {q.relatedVocab && (
                          <button
                            type="button"
                            className="btn btn-sm btn-secondary"
                            onClick={() => {
                              addPersonalVocab({
                                japanese: q.relatedVocab!.word,
                                reading: q.relatedVocab!.reading,
                                romaji: q.relatedVocab!.romaji,
                                meaningId: q.relatedVocab!.meaningId,
                                example: q.promptJp,
                                sourceLabel: `JLPT ${q.level} Review`,
                              });
                              setSavedVocabToast(`"${q.relatedVocab!.word}" disimpan ke Buku Kosakata Pribadi.`);
                            }}
                          >
                            <BookmarkPlus size={14} aria-hidden="true" />
                            <span>+ Kosakata ({q.relatedVocab.word})</span>
                          </button>
                        )}
                        <button
                          type="button"
                          className="btn btn-sm btn-ghost"
                          onClick={() => toggleBookmarkedQuestion(qid)}
                        >
                          {isBookmarked ? (
                            <BookmarkCheck size={14} style={{ color: 'var(--accent-vermilion)' }} aria-hidden="true" />
                          ) : (
                            <Bookmark size={14} aria-hidden="true" />
                          )}
                          <span>{isBookmarked ? 'Tersimpan' : 'Tandai Sulit'}</span>
                        </button>
                      </div>
                    </div>

                    <div className="jp" style={{ fontSize: '1.04rem', fontWeight: 700 }}>
                      {q.promptJp}
                    </div>
                    <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>{q.promptId}</p>

                    <div className="row-wrap" style={{ fontSize: '0.84rem', gap: 12 }}>
                      <span style={{ color: 'var(--accent-matcha)' }}>
                        <CheckCircle2 size={14} style={{ display: 'inline', marginRight: 4 }} aria-hidden="true" />
                        Kunci: <strong className="jp">{q.options[q.correctIndex]}</strong>
                      </span>
                      {!isRight && (
                        <span style={{ color: 'var(--accent-vermilion)' }}>
                          <XCircle size={14} style={{ display: 'inline', marginRight: 4 }} aria-hidden="true" />
                          Jawaban Anda: <strong className="jp">{picked !== undefined ? q.options[picked] : '(Kosong)'}</strong>
                        </span>
                      )}
                    </div>

                    <div className="callout" style={{ padding: '8px 12px', fontSize: '0.82rem' }}>
                      <span>
                        <strong>Pembahasan:</strong> {q.explanationId}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    );
  }

  // =========================================================================
  // VIEW 3: MOCK EXAM SETUP LOBBY
  // =========================================================================
  const spec = OFFICIAL_JLPT_SPECS[setupLevel];

  return (
    <div className="stack-lg">
      <header className="page-header">
        <div>
          <div className="page-kicker">
            <span className="jp">模擬試験</span> · Simulasi Resmi Berbasis Waktu &amp; Bagian
          </div>
          <h1>JLPT Mock Examination</h1>
          <p className="page-lead">
            Simulasi ujian JLPT N5 &amp; N4 terstruktur dengan timer berbasis timestamp (tahan refresh &amp; rotasi layar), navigasi soal, flag, dan analisis kesalahan mendalam.
          </p>
        </div>

        <Link to="/jlpt" className="btn btn-secondary">
          Kembali ke Peta Persiapan JLPT
        </Link>
      </header>

      <div className="landscape-split">
        <section className="surface stack-md">
          <h2>1. Pilih Level &amp; Mode Simulasi</h2>

          <div className="segmented" role="tablist" aria-label="Pilih level JLPT">
            <button
              type="button"
              role="tab"
              aria-selected={setupLevel === 'N5'}
              className={`segmented-btn${setupLevel === 'N5' ? ' active' : ''}`}
              onClick={() => setSetupLevel('N5')}
            >
              JLPT N5 (Dasar · 90 mnt)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={setupLevel === 'N4'}
              className={`segmented-btn${setupLevel === 'N4' ? ' active' : ''}`}
              onClick={() => setSetupLevel('N4')}
            >
              JLPT N4 (Lanjutan · 115 mnt)
            </button>
          </div>

          <div className="stack-sm">
            {MODE_OPTIONS.map((m) => (
              <button
                key={m.id}
                type="button"
                className={`practice-cat-item${setupMode === m.id ? ' selected' : ''}`}
                onClick={() => setSetupMode(m.id)}
              >
                <strong style={{ fontSize: '0.92rem' }}>{m.title}</strong>
                <span style={{ fontSize: '0.8rem', color: 'var(--ink-secondary)' }}>{m.desc}</span>
              </button>
            ))}
          </div>

          {setupMode === 'custom' && (
            <div className="surface-subtle stack-sm">
              <div className="two-col-grid">
                <label className="field">
                  <span className="field-label">Jumlah Soal (5–40)</span>
                  <input
                    type="number"
                    className="input"
                    min={5}
                    max={40}
                    value={customCount}
                    onChange={(e) => setCustomCount(Number(e.target.value) || 15)}
                  />
                </label>
                <label className="field">
                  <span className="field-label">Batas Waktu (Menit)</span>
                  <input
                    type="number"
                    className="input"
                    min={5}
                    max={120}
                    value={customMinutes}
                    onChange={(e) => setCustomMinutes(Number(e.target.value) || 20)}
                  />
                </label>
              </div>
              <label className="field">
                <span className="field-label">Cakupan Bagian</span>
                <select
                  className="select"
                  value={customSection}
                  onChange={(e) => setCustomSection(e.target.value as JlptExamSection | 'all')}
                >
                  <option value="all">Campuran Semua Bagian</option>
                  <option value="vocabulary">Kosakata (文字・語彙)</option>
                  <option value="grammar-reading">Tata Bahasa &amp; Membaca</option>
                  <option value="listening">Mendengarkan (聴解)</option>
                </select>
              </label>
            </div>
          )}

          <button
            type="button"
            className="btn btn-primary"
            id="btn-start-mock-exam"
            onClick={handleStartNewExam}
          >
            <Play size={16} aria-hidden="true" />
            <span>Mulai Simulasi JLPT {setupLevel}</span>
          </button>
        </section>

        <aside className="stack-md">
          <section className="surface stack-md">
            <h2>Struktur Waktu Resmi {spec.level}</h2>
            <div className="stack-sm">
              {spec.sections.map((s) => (
                <div key={s.section} className="surface-subtle row-between" style={{ padding: '10px 12px' }}>
                  <div>
                    <strong style={{ fontSize: '0.86rem' }}>{s.titleId}</strong>
                    <div className="jp" style={{ fontSize: '0.74rem', color: 'var(--ink-muted)' }}>
                      {s.japaneseTitle}
                    </div>
                  </div>
                  <span className="tag tag-indigo mono">{s.durationMinutes} mnt</span>
                </div>
              ))}
            </div>
            <div className="callout" style={{ fontSize: '0.8rem', padding: '10px 12px' }}>
              <Info size={15} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
              <span>
                Selama simulasi berlangsung, kunci jawaban disembunyikan seperti ujian nyata. Timer tetap akurat meski layar diputar landscape/portrait atau halaman dimuat ulang.
              </span>
            </div>
          </section>

          {state.mockExamHistory.length > 0 && (
            <section className="surface stack-sm">
              <h3>Riwayat Simulasi Anda ({state.mockExamHistory.length})</h3>
              {state.mockExamHistory.slice(0, 5).map((rec) => (
                <div key={rec.id} className="surface-subtle row-between" style={{ padding: '9px 12px', gap: 8 }}>
                  <div style={{ fontSize: '0.82rem' }}>
                    <strong>
                      JLPT {rec.level} · {rec.mode}
                    </strong>
                    <div style={{ color: 'var(--ink-muted)', fontSize: '0.74rem' }}>
                      {rec.correctCount}/{rec.totalQuestions} benar · {rec.accuracyPct}% ({rec.readinessLabel})
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn btn-sm btn-secondary"
                    onClick={() => setViewingResult(rec)}
                  >
                    Lihat Laporan
                  </button>
                </div>
              ))}
            </section>
          )}
        </aside>
      </div>
    </div>
  );
};
