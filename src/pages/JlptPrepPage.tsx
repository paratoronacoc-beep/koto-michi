import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  CalendarCheck2,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  ExternalLink,
  Info,
  Play,
  ShieldAlert,
  Sparkles,
  Timer,
} from 'lucide-react';
import {
  JLPT_N4_QUESTIONS,
  JLPT_N5_QUESTIONS,
  JLPT_OFFICIAL_REFERENCES,
  N4_LISTENING_SCRIPTS,
  N5_LISTENING_SCRIPTS,
  OFFICIAL_JLPT_SPECS,
} from '../data/jlpt';
import {
  DIAGNOSTIC_QUESTIONS,
  computeN4Readiness,
  evaluateDiagnostic,
  getDailyPlanTasks,
} from '../services/jlptEngine';
import { N4_READING_PASSAGES, N5_READING_PASSAGES } from '../data/readingPassages';
import { KANJI_ITEMS } from '../data/kanji';
import { ALL_HIRAGANA } from '../data/hiragana';
import { ALL_KATAKANA } from '../data/katakana';
import { useApp } from '../context/AppContext';
import type { StudyPlanGoal } from '../types';
import { getLocalDateKey } from '../services/dateUtils';

type PrepTab = 'n5' | 'n4' | 'diagnostic' | 'planner';

const TRACK_LABELS: Record<string, { label: string; route: string; cta: string }> = {
  'start-kana': { label: 'Mulai dari Fondasi Kana (Hiragana & Katakana)', route: '/hiragana', cta: 'Buka Hiragana Studio' },
  'start-n5': { label: 'Mulai Persiapan JLPT N5', route: '/membaca', cta: 'Mulai Reading Level 2–4' },
  'continue-n5': { label: 'Lanjutkan & Matangkan JLPT N5', route: '/ujian', cta: 'Coba Simulasi JLPT N5' },
  'begin-n4': { label: 'Siap Memulai Persiapan JLPT N4', route: '/ujian', cta: 'Coba Simulasi JLPT N4' },
};

export const JlptPrepPage: React.FC = () => {
  const {
    state,
    streakSummary,
    saveDiagnosticResult,
    updateStudyPlanGoal,
    toggleStudyPlanTask,
    setLastVisited,
  } = useApp();

  const [tab, setTab] = useState<PrepTab>('n5');
  const [diagRunning, setDiagRunning] = useState(false);
  const [diagIndex, setDiagIndex] = useState(0);
  const [diagAnswers, setDiagAnswers] = useState<Record<string, number>>({});

  useEffect(() => {
    setLastVisited('/jlpt', 'Persiapan JLPT N5 & N4');
  }, [setLastVisited]);

  const todayKey = useMemo(
    () => getLocalDateKey(new Date(), state.settings.timeZone),
    [state.settings.timeZone],
  );

  const n4Readiness = useMemo(() => computeN4Readiness(state), [state]);

  // Real progress indicators for N5 9-Step Roadmap
  const n5Roadmap = useMemo(() => {
    const basicKanaIds = [
      ...ALL_HIRAGANA.filter((k) => k.group === 'basic').map((k) => k.id),
      ...ALL_KATAKANA.filter((k) => k.group === 'basic').map((k) => k.id),
    ];
    const learnedKana = basicKanaIds.filter(
      (id) => state.srsCards[id] && state.srsCards[id].mastery !== 'new',
    ).length;
    const vocabStudied = Object.values(state.srsCards).filter((c) => c.itemType === 'vocab').length;
    const n5KanjiCount = KANJI_ITEMS.filter(
      (k) => (k.level === 'beginner' || k.level === 'N5') && Boolean(state.srsCards[k.id]),
    ).length;
    const l2Done = Boolean(state.readingProgress['read-l2-01']?.completed);
    const l3Done = Boolean(state.readingProgress['read-l3-01']?.completed);
    const n5ReadDone = N5_READING_PASSAGES.filter((p) => state.readingProgress[p.id]?.completed).length;
    const n5Mocks = state.mockExamHistory.filter((m) => m.level === 'N5');

    return [
      { step: 1, title: 'Penguasaan Kana Lengkap (Dasar, Dakuten, Yōon)', status: `${learnedKana}/92 dasar aktif`, done: learnedKana >= 46, route: '/hiragana' },
      { step: 2, title: 'Kosakata Dasar N5 (260 Kosakata Terkurasi)', status: `${vocabStudied} kata di SRS`, done: vocabStudied >= 25 || state.completedVocabUnits.length >= 2, route: '/kosakata' },
      { step: 3, title: 'Kanji Pemula & JLPT N5 (60 Karakter · Unit 1–6)', status: `${n5KanjiCount}/60 kanji di SRS`, done: n5KanjiCount >= 20, route: '/kanji' },
      { step: 4, title: 'Tata Bahasa Dasar (Partikel, Bentuk ます/て, Kata Sifat)', status: '14 pola inti', done: state.completedLessons.length >= 2, route: '/percakapan' },
      { step: 5, title: 'Membaca Kalimat Sederhana (Level 2)', status: l2Done ? 'Selesai' : 'Siap dipelajari', done: l2Done, route: '/membaca' },
      { step: 6, title: 'Membaca Paragraf & Bacaan N5 (10 Bacaan)', status: `${n5ReadDone}/10 bacaan N5 selesai`, done: l3Done && n5ReadDone >= 4, route: '/membaca' },
      { step: 7, title: 'Dasar Mendengarkan / Chōkai N5 (10 Skrip)', status: `${N5_LISTENING_SCRIPTS.length} skrip tersedia`, done: n5Mocks.some((m) => m.skills.listening.total > 0), route: '/ujian?level=N5&mode=listening' },
      { step: 8, title: 'Latihan Terarah N5 (130 Soal Unik)', status: `${JLPT_N5_QUESTIONS.length} soal terverifikasi`, done: state.totalXp >= 150, route: '/latihan' },
      { step: 9, title: 'Simulasi Penuh JLPT N5 (90 Menit)', status: n5Mocks.length > 0 ? `Terbaik ${Math.max(...n5Mocks.map((m) => m.accuracyPct))}%` : 'Belum dicoba', done: n5Mocks.some((m) => m.accuracyPct >= 65), route: '/ujian?level=N5&mode=full' },
    ];
  }, [state]);

  // Real progress indicators for N4 8-Step Roadmap
  const n4Roadmap = useMemo(() => {
    const n4KanjiCount = KANJI_ITEMS.filter(
      (k) => k.level === 'N4' && Boolean(state.srsCards[k.id]),
    ).length;
    const n4ReadDone = N4_READING_PASSAGES.filter((p) => state.readingProgress[p.id]?.completed).length;
    const n4Mocks = state.mockExamHistory.filter((m) => m.level === 'N4');

    return [
      { step: 1, title: 'Perluasan Kosakata N4 & Penggunaan Kata (用法)', status: '48 soal kosakata N4 (10 用法)', done: n4Mocks.some((m) => m.skills.vocabulary.accuracyPct >= 65), route: '/ujian?level=N4&mode=vocabulary' },
      { step: 2, title: 'Kanji JLPT N4 (40 Karakter · Unit 7–10)', status: `${n4KanjiCount}/40 kanji N4 di SRS`, done: n4KanjiCount >= 15, route: '/kanji' },
      { step: 3, title: 'Tata Bahasa Kompleks N4 (Pasif, Kausatif, Pengandaian, Keigo)', status: '32 soal tata bahasa N4', done: n4Mocks.some((m) => m.skills.grammar.accuracyPct >= 65), route: '/latihan' },
      { step: 4, title: 'Membaca Kalimat Majemuk & Email Kantor N4', status: `${n4ReadDone}/10 bacaan N4 selesai`, done: n4ReadDone >= 3, route: '/membaca' },
      { step: 5, title: 'Pemahaman Bacaan Menengah & Info Retrieval N4', status: `${N4_READING_PASSAGES.length} teks N4 tersedia`, done: n4ReadDone >= 7, route: '/membaca' },
      { step: 6, title: 'Pemahaman Mendengarkan N4 (10 Dialog Kerja & Harian)', status: `${N4_LISTENING_SCRIPTS.length} skrip N4`, done: n4Mocks.some((m) => m.skills.listening.total > 0), route: '/ujian?level=N4&mode=listening' },
      { step: 7, title: 'Latihan Terfokus Bank Soal N4 (130 Soal)', status: `${JLPT_N4_QUESTIONS.length} soal terverifikasi`, done: n4Mocks.length >= 1, route: '/latihan' },
      { step: 8, title: 'Simulasi Penuh JLPT N4 (115 Menit)', status: n4Mocks.length > 0 ? `Terbaik ${Math.max(...n4Mocks.map((m) => m.accuracyPct))}%` : 'Belum dicoba', done: n4Mocks.some((m) => m.accuracyPct >= 65), route: '/ujian?level=N4&mode=full' },
    ];
  }, [state]);

  const dailyTasks = useMemo(
    () => getDailyPlanTasks(state.studyPlan.goal, state.studyPlan.dailyMinutesTarget),
    [state.studyPlan.goal, state.studyPlan.dailyMinutesTarget],
  );
  const checkedToday = useMemo(
    () => new Set(state.studyPlan.dailyChecklist[todayKey] ?? []),
    [state.studyPlan.dailyChecklist, todayKey],
  );

  const handleDiagSelect = (optIdx: number) => {
    const q = DIAGNOSTIC_QUESTIONS[diagIndex];
    const nextAnswers = { ...diagAnswers, [q.id]: optIdx };
    setDiagAnswers(nextAnswers);
    if (diagIndex + 1 >= DIAGNOSTIC_QUESTIONS.length) {
      const result = evaluateDiagnostic(nextAnswers);
      saveDiagnosticResult(result);
      setDiagRunning(false);
    } else {
      setDiagIndex((i) => i + 1);
    }
  };

  const renderLevelOverview = (level: 'N5' | 'N4') => {
    const spec = OFFICIAL_JLPT_SPECS[level];
    const roadmap = level === 'N5' ? n5Roadmap : n4Roadmap;
    const completedSteps = roadmap.filter((r) => r.done).length;
    const questions = level === 'N5' ? JLPT_N5_QUESTIONS : JLPT_N4_QUESTIONS;
    const recentHistory = state.mockExamHistory.filter((m) => m.level === level).slice(0, 3);

    return (
      <div className="stack-lg">
        {/* N4 Honest Readiness Banner (never assumes mastery from opening N4!) */}
        {level === 'N4' && (
          <div className={`callout ${n4Readiness.isReadyForN4 ? 'matcha' : 'amber'}`}>
            <ShieldAlert size={18} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
            <div className="stack-sm" style={{ width: '100%' }}>
              <div className="row-between" style={{ flexWrap: 'wrap', gap: 8 }}>
                <strong>
                  Indikator Kesiapan Memulai N4: {n4Readiness.readyScorePct}% (
                  {n4Readiness.isReadyForN4 ? 'Siap Lanjut N4' : 'Perkuat Fondasi N5 Dulu'})
                </strong>
                <span className="tag mono">
                  Kana {n4Readiness.kanaMasteryPct}% · Kanji N5 {n4Readiness.n5KanjiEnrolled} · Bacaan N5 {n4Readiness.n5PassagesDone}/10
                </span>
              </div>
              <p style={{ fontSize: '0.86rem' }}>{n4Readiness.guidanceId}</p>
            </div>
          </div>
        )}

        {/* Official Exam Spec & Quick Launch Split */}
        <div className="landscape-split">
          <section className="surface stack-md">
            <div className="row-between" style={{ flexWrap: 'wrap', gap: 8 }}>
              <div>
                <span className="tag tag-indigo">{spec.level} · Acuan Resmi JEES</span>
                <h2 style={{ marginTop: 4 }}>{spec.title}</h2>
              </div>
              <span className="tag mono">{spec.totalMinutes} menit total</span>
            </div>

            <div className="stack-sm">
              {spec.sections.map((sec) => (
                <div
                  key={sec.section}
                  className="surface-subtle row-between"
                  style={{ padding: '10px 12px', flexWrap: 'wrap', gap: 8 }}
                >
                  <div>
                    <strong style={{ fontSize: '0.88rem' }}>{sec.titleId}</strong>
                    <div className="jp" style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
                      {sec.japaneseTitle}
                    </div>
                  </div>
                  <span className="tag tag-indigo mono">{sec.durationMinutes} menit</span>
                </div>
              ))}
            </div>

            <div className="callout" style={{ fontSize: '0.82rem', padding: '10px 12px' }}>
              <Info size={16} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
              <div className="stack-sm">
                <strong>Standar Kelulusan Resmi {spec.level} (2 Bagian Penilaian):</strong>
                <span>
                  Skor Total: <strong>≥ {spec.overallPassMark}/{spec.overallMax}</strong> · Pengetahuan Bahasa &amp; Membaca (digabung):{' '}
                  <strong>≥ {spec.langReadingPassMark}/{spec.langReadingMax}</strong> · Mendengarkan:{' '}
                  <strong>≥ {spec.listeningPassMark}/{spec.listeningMax}</strong>.
                </span>
                <span style={{ color: 'var(--ink-secondary)' }}>
                  JLPT resmi memakai <em>Item Response Theory (scaled scoring)</em>. Simulasi KotoMichi menampilkan Akurasi Latihan &amp; Indikator Kesiapan yang jujur, bukan skor resmi JLPT.
                </span>
              </div>
            </div>

            <div className="row-wrap">
              <Link to={`/ujian?level=${level}&mode=full`} className="btn btn-primary">
                <Play size={15} aria-hidden="true" />
                <span>Mulai Full Mock Test {level}</span>
              </Link>
              <Link to={`/ujian?level=${level}&mode=vocabulary`} className="btn btn-secondary btn-sm">
                Tes Kosakata ({spec.sections[0].durationMinutes}m)
              </Link>
              <Link to={`/ujian?level=${level}&mode=grammar-reading`} className="btn btn-secondary btn-sm">
                Tata Bahasa &amp; Baca ({spec.sections[1].durationMinutes}m)
              </Link>
              <Link to={`/ujian?level=${level}&mode=listening`} className="btn btn-secondary btn-sm">
                Tes Mendengarkan ({spec.sections[2].durationMinutes}m)
              </Link>
            </div>
          </section>

          {/* Competency Breakdown + Recent Mock Results */}
          <section className="surface stack-md">
            <div className="row-between">
              <h2>Kompetensi Bank Soal {level}</h2>
              <span className="tag tag-matcha">{questions.length} Soal Orisinal</span>
            </div>

            <div className="two-col-grid">
              <div className="surface-subtle stack-sm">
                <strong>Kosakata (文字・語彙)</strong>
                <p style={{ fontSize: '0.8rem', color: 'var(--ink-secondary)' }}>
                  {level === 'N5'
                    ? 'Kanji Reading, Orthography, Konteks Kalimat, Parafrasa.'
                    : 'Kanji Reading N4, Orthography, Konteks, Parafrasa, + Penggunaan Kata (用法).'}
                </p>
                <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--accent-indigo)' }}>
                  {questions.filter((q) => q.skillCategory === 'vocabulary').length} soal
                </span>
              </div>
              <div className="surface-subtle stack-sm">
                <strong>Tata Bahasa (文法)</strong>
                <p style={{ fontSize: '0.8rem', color: 'var(--ink-secondary)' }}>
                  {level === 'N5'
                    ? 'Partikel, konjugasi dasar, susun kalimat ★, dan kohesi teks.'
                    : 'Pasif, kausatif, pengandaian, keigo, susun kalimat ★, dan wacana.'}
                </p>
                <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--accent-indigo)' }}>
                  {questions.filter((q) => q.skillCategory === 'grammar').length} soal
                </span>
              </div>
              <div className="surface-subtle stack-sm">
                <strong>Membaca (読解)</strong>
                <p style={{ fontSize: '0.8rem', color: 'var(--ink-secondary)' }}>
                  10 bacaan terkurasi (teks pendek, menengah, pengumuman, surat/email, jadwal).
                </p>
                <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--accent-indigo)' }}>
                  {questions.filter((q) => q.skillCategory === 'reading').length} soal
                </span>
              </div>
              <div className="surface-subtle stack-sm">
                <strong>Mendengarkan (聴解)</strong>
                <p style={{ fontSize: '0.8rem', color: 'var(--ink-secondary)' }}>
                  10 skrip audio: Task-based, Key Points, Verbal Expressions, Quick Response.
                </p>
                <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--accent-indigo)' }}>
                  {questions.filter((q) => q.skillCategory === 'listening').length} soal
                </span>
              </div>
            </div>

            {recentHistory.length > 0 && (
              <div className="stack-sm">
                <h3>Riwayat Simulasi {level} Terbaru</h3>
                {recentHistory.map((rec) => (
                  <div key={rec.id} className="surface-subtle row-between" style={{ padding: '8px 12px', fontSize: '0.82rem' }}>
                    <span>
                      <strong>{rec.mode.toUpperCase()}</strong> · {rec.correctCount}/{rec.totalQuestions} benar
                    </span>
                    <span className="tag tag-indigo mono">
                      {rec.accuracyPct}% · {rec.readinessLabel}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        {/* Progressive Learning Roadmap */}
        <section className="surface stack-md" aria-label={`Peta belajar JLPT ${level}`}>
          <div className="row-between" style={{ flexWrap: 'wrap', gap: 8 }}>
            <div>
              <h2>Peta Belajar {level} ({roadmap.length} Tahap Progresif)</h2>
              <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
                Tahap selesai berdasarkan data latihan aktual Anda: {completedSteps}/{roadmap.length}
              </p>
            </div>
            <div className="progress-track" style={{ width: 200 }}>
              <div
                className="progress-fill matcha"
                style={{ width: `${Math.round((completedSteps / roadmap.length) * 100)}%` }}
              />
            </div>
          </div>

          <div className="stack-sm">
            {roadmap.map((item) => (
              <div
                key={`${level}-step-${item.step}`}
                className="surface-subtle row-between"
                style={{ flexWrap: 'wrap', gap: 10, padding: '12px 14px' }}
              >
                <div className="row-wrap" style={{ gap: 10 }}>
                  <span
                    className={`tag mono ${item.done ? 'tag-matcha' : 'tag-indigo'}`}
                    style={{ minWidth: 32, justifyContent: 'center' }}
                  >
                    {item.done ? '✓' : item.step}
                  </span>
                  <div>
                    <strong style={{ fontSize: '0.92rem' }}>{item.title}</strong>
                    <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>{item.status}</div>
                  </div>
                </div>
                <Link to={item.route} className="btn btn-sm btn-secondary">
                  <span>Buka</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  };

  return (
    <div className="stack-lg">
      <header className="page-header">
        <div>
          <div className="page-kicker">
            <span className="jp">日本語能力試験対策</span> · N5 &amp; N4 · 260 Soal Orisinal Terkurasi
          </div>
          <h1>Persiapan JLPT N5 &amp; N4</h1>
          <p className="page-lead">
            Jalur persiapan terstruktur, tes diagnostik penempatan awal, perencana belajar harian, dan pintu menuju Simulasi Ujian JLPT N5 &amp; N4.
          </p>
        </div>

        <Link to="/ujian" className="btn btn-vermilion">
          <ClipboardCheck size={16} aria-hidden="true" />
          <span>Buka JLPT Mock Exam</span>
        </Link>
      </header>

      <div className="tabs" role="tablist" aria-label="Menu persiapan JLPT">
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'n5'}
          className={`tab-btn${tab === 'n5' ? ' active' : ''}`}
          onClick={() => setTab('n5')}
        >
          <Award size={16} aria-hidden="true" />
          <span>JLPT N5 (9 Tahap)</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'n4'}
          className={`tab-btn${tab === 'n4' ? ' active' : ''}`}
          onClick={() => setTab('n4')}
        >
          <Award size={16} aria-hidden="true" />
          <span>JLPT N4 (8 Tahap)</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'diagnostic'}
          className={`tab-btn${tab === 'diagnostic' ? ' active' : ''}`}
          onClick={() => setTab('diagnostic')}
        >
          <Compass size={16} aria-hidden="true" />
          <span>Tes Diagnostik</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'planner'}
          className={`tab-btn${tab === 'planner' ? ' active' : ''}`}
          onClick={() => setTab('planner')}
        >
          <CalendarCheck2 size={16} aria-hidden="true" />
          <span>Study Planner</span>
        </button>
      </div>

      {tab === 'n5' && renderLevelOverview('N5')}
      {tab === 'n4' && renderLevelOverview('N4')}

      {/* TAB 3: DIAGNOSTIC ASSESSMENT */}
      {tab === 'diagnostic' && (
        <section className="surface stack-md" aria-label="Tes diagnostik penempatan kemampuan awal">
          <div className="row-between" style={{ flexWrap: 'wrap', gap: 10 }}>
            <div>
              <h2>Tes Diagnostik Kemampuan Awal (12 Soal)</h2>
              <p style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)' }}>
                Cek cepat 3–5 menit untuk menentukan rekomendasi jalur terbaik Anda: Mulai dari Kana, Mulai N5, Lanjut N5, atau Siap N4.
              </p>
            </div>
            {!diagRunning && (
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  setDiagAnswers({});
                  setDiagIndex(0);
                  setDiagRunning(true);
                }}
              >
                <Sparkles size={15} aria-hidden="true" />
                <span>{state.diagnosticResult ? 'Ulangi Tes Diagnostik' : 'Mulai Tes Diagnostik'}</span>
              </button>
            )}
          </div>

          <div className="callout" style={{ fontSize: '0.8rem', padding: '10px 12px' }}>
            <Info size={15} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
            <span>
              Hasil diagnostik ini adalah panduan belajar internal KotoMichi untuk memilih materi awal dan bukan merupakan nilai atau sertifikasi JLPT resmi.
            </span>
          </div>

          {diagRunning ? (
            <div className="surface-subtle stack-md">
              <div className="row-between">
                <span className="tag tag-indigo">
                  Pertanyaan {diagIndex + 1} / {DIAGNOSTIC_QUESTIONS.length}
                </span>
                <span className="tag">
                  Domain: {DIAGNOSTIC_QUESTIONS[diagIndex].domain.toUpperCase()} ({DIAGNOSTIC_QUESTIONS[diagIndex].tier})
                </span>
              </div>
              <div className="jp" style={{ fontSize: '1.25rem', fontWeight: 700 }}>
                {DIAGNOSTIC_QUESTIONS[diagIndex].promptJp}
              </div>
              <p style={{ fontSize: '0.9rem', color: 'var(--ink-secondary)' }}>
                {DIAGNOSTIC_QUESTIONS[diagIndex].promptId}
              </p>
              <div className="quiz-options">
                {DIAGNOSTIC_QUESTIONS[diagIndex].options.map((opt, idx) => (
                  <button
                    key={`diag-${idx}`}
                    type="button"
                    className="exam-option"
                    onClick={() => handleDiagSelect(idx)}
                  >
                    <span className="exam-option-index">{idx + 1}</span>
                    <span className="jp">{opt}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : state.diagnosticResult ? (
            <div className="callout matcha stack-md">
              <div className="stack-sm" style={{ width: '100%' }}>
                <div className="row-between" style={{ flexWrap: 'wrap', gap: 8 }}>
                  <h3>
                    Rekomendasi:{' '}
                    {TRACK_LABELS[state.diagnosticResult.recommendedTrack]?.label ??
                      state.diagnosticResult.recommendedTrack}
                  </h3>
                  <span className="tag tag-matcha mono">
                    Skor Diagnostik: {state.diagnosticResult.totalCorrect}/{state.diagnosticResult.totalQuestions}
                  </span>
                </div>
                <p style={{ fontSize: '0.88rem' }}>{state.diagnosticResult.summaryId}</p>
                <div className="metric-strip">
                  <div className="metric-cell">
                    <span className="metric-label">Kana</span>
                    <span className="metric-value">{state.diagnosticResult.scores.kana}%</span>
                  </div>
                  <div className="metric-cell">
                    <span className="metric-label">Kosakata</span>
                    <span className="metric-value">{state.diagnosticResult.scores.vocab}%</span>
                  </div>
                  <div className="metric-cell">
                    <span className="metric-label">Tata Bahasa</span>
                    <span className="metric-value">{state.diagnosticResult.scores.grammar}%</span>
                  </div>
                  <div className="metric-cell">
                    <span className="metric-label">Membaca</span>
                    <span className="metric-value">{state.diagnosticResult.scores.reading}%</span>
                  </div>
                </div>
                <div>
                  <Link
                    to={TRACK_LABELS[state.diagnosticResult.recommendedTrack]?.route ?? '/hiragana'}
                    className="btn btn-primary btn-sm"
                  >
                    <span>{TRACK_LABELS[state.diagnosticResult.recommendedTrack]?.cta ?? 'Mulai Belajar'}</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          ) : (
            <p style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
              Klik <strong>Mulai Tes Diagnostik</strong> untuk mengecek kemampuan Kana, Kosakata, Tata Bahasa, dan Membaca Anda saat ini.
            </p>
          )}
        </section>
      )}

      {/* TAB 4: STUDY PLANNER (Connected to Koto Focus & Streak) */}
      {tab === 'planner' && (
        <div className="landscape-split">
          <section className="surface stack-md">
            <h2>Atur Target Belajar Realistis</h2>
            <p style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)' }}>
              Terhubung langsung dengan <strong>Koto Focus Timer</strong> dan <strong>Streak Harian</strong> Anda ({streakSummary.currentStreak} hari aktif). Pilih ritme yang konsisten, bukan jadwal yang terlalu berat.
            </p>

            <div className="stack-sm">
              <span className="field-label">Tujuan Utama Anda</span>
              <div className="stack-sm">
                {([
                  { id: 'zero' as StudyPlanGoal, title: 'Belajar Bahasa Jepang dari Nol', desc: 'Fokus Hiragana, Katakana, menulis, bacaan dasar, & percakapan awal.' },
                  { id: 'jlpt-n5' as StudyPlanGoal, title: 'Persiapan JLPT N5', desc: 'Kanji Unit 1–6, 260 kosakata, tata bahasa dasar, Reading L4, & Simulasi N5.' },
                  { id: 'jlpt-n4' as StudyPlanGoal, title: 'Persiapan JLPT N4', desc: 'Kanji Unit 7–10, kosakata 用法, tata bahasa kompleks, Reading L5, & Simulasi N4.' },
                ]).map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    className={`practice-cat-item${state.studyPlan.goal === g.id ? ' selected' : ''}`}
                    onClick={() => updateStudyPlanGoal(g.id, state.studyPlan.dailyMinutesTarget)}
                  >
                    <strong style={{ fontSize: '0.92rem' }}>{g.title}</strong>
                    <span style={{ fontSize: '0.8rem', color: 'var(--ink-secondary)' }}>{g.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="stack-sm">
              <span className="field-label">Target Fokus Harian (sinkron dengan Streak)</span>
              <div className="row-wrap">
                {[10, 15, 20, 30, 45].map((mins) => (
                  <button
                    key={mins}
                    type="button"
                    className={`btn btn-sm ${state.studyPlan.dailyMinutesTarget === mins ? 'btn-primary' : 'btn-secondary'}`}
                    onClick={() => updateStudyPlanGoal(state.studyPlan.goal, mins)}
                  >
                    {mins} menit/hari
                  </button>
                ))}
              </div>
            </div>
          </section>

          <section className="surface stack-md">
            <div className="row-between">
              <h2>Checklist Belajar Hari Ini</h2>
              <span className="tag tag-matcha mono">
                {checkedToday.size}/{dailyTasks.length} selesai
              </span>
            </div>

            <div className="stack-sm">
              {dailyTasks.map((task) => {
                const done = checkedToday.has(task.id);
                return (
                  <div
                    key={task.id}
                    className="surface-subtle row-between"
                    style={{ padding: '10px 12px', gap: 10 }}
                  >
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      style={{ justifyContent: 'flex-start', flex: 1, textAlign: 'left', padding: '4px 6px' }}
                      onClick={() => toggleStudyPlanTask(task.id)}
                    >
                      <CheckCircle2
                        size={17}
                        style={{
                          flexShrink: 0,
                          color: done ? 'var(--accent-matcha)' : 'var(--border-strong)',
                        }}
                        aria-hidden="true"
                      />
                      <span style={{ textDecoration: done ? 'line-through' : 'none' }}>
                        {task.title}
                      </span>
                    </button>
                    <div className="row-wrap" style={{ flexShrink: 0 }}>
                      <span className="tag mono">~{task.minutes}m</span>
                      <Link to={task.route} className="btn btn-sm btn-secondary">
                        Mulai
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="row-between" style={{ paddingTop: 8, borderTop: '1px solid var(--border-hairline)', flexWrap: 'wrap', gap: 8 }}>
              <span style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>
                Fokus hari ini: <strong>{Math.floor(streakSummary.todayFocusedSeconds / 60)} menit</strong> / {state.settings.dailyFocusMinutesGoal} menit
              </span>
              <Link to="/fokus" className="btn btn-primary btn-sm">
                <Timer size={14} aria-hidden="true" />
                <span>Buka Koto Focus Timer</span>
              </Link>
            </div>
          </section>
        </div>
      )}

      {/* Official References Footer */}
      <section className="surface-subtle stack-sm" aria-label="Referensi resmi JLPT">
        <span className="field-label">Referensi Resmi Format &amp; Penilaian JLPT (Diverifikasi 23 Des 2026)</span>
        <div className="row-wrap" style={{ gap: 12 }}>
          {JLPT_OFFICIAL_REFERENCES.map((ref) => (
            <a
              key={ref.url}
              href={ref.url}
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost btn-sm"
              style={{ padding: '4px 8px' }}
            >
              <ExternalLink size={13} aria-hidden="true" />
              <span>
                {ref.title} ({ref.organization})
              </span>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
};
