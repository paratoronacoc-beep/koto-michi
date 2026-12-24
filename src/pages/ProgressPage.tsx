import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, CheckCircle2, Flame, PenTool, RotateCcw, Timer } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ALL_HIRAGANA, HIRAGANA_BASIC } from '../data/hiragana';
import { ALL_KATAKANA, KATAKANA_BASIC } from '../data/katakana';
import { VOCABULARY_ITEMS } from '../data/vocabulary';
import { KANJI_ITEMS } from '../data/kanji';
import { ALL_READING_PASSAGES } from '../data/readingPassages';
import { LEARNING_MILESTONES } from '../data/curriculum';
import { getTroubleCards } from '../services/srs';
import { computeKanaScriptProgress } from '../services/kanaProgress';
import { computeStudyStatistics, type StatsRangeFilter } from '../services/timer';
import { buildActivityHeatmap } from '../services/streak';
import {
  formatDurationId,
  getLastNDaysKeys,
  getLocalDateKey,
  getWeekdayShortId,
} from '../services/dateUtils';
import { ActivityHeatmap } from '../components/ActivityHeatmap';

export const ProgressPage: React.FC = () => {
  const { state, streakSummary, streakAchievements, setLastVisited } = useApp();
  const [range, setRange] = useState<StatsRangeFilter>('7d');

  useEffect(() => {
    setLastVisited('/progres', 'Progres & Statistik Belajar');
  }, [setLastVisited]);

  const hiraganaProg = useMemo(
    () => computeKanaScriptProgress('hiragana', state.srsCards),
    [state.srsCards],
  );
  const katakanaProg = useMemo(
    () => computeKanaScriptProgress('katakana', state.srsCards),
    [state.srsCards],
  );

  const studyStats = useMemo(
    () => computeStudyStatistics(state.studySessions, range, state.settings.timeZone),
    [state.studySessions, range, state.settings.timeZone],
  );

  const heatmapDays = useMemo(
    () =>
      buildActivityHeatmap(
        state.studySessions,
        state.activityLog,
        state.settings.dailyFocusMinutesGoal,
        state.settings.timeZone,
        84,
      ),
    [
      state.studySessions,
      state.activityLog,
      state.settings.dailyFocusMinutesGoal,
      state.settings.timeZone,
    ],
  );

  // Weekly 7-day bar chart data (actual recorded focused minutes)
  const weeklyBarData = useMemo(() => {
    const todayKey = getLocalDateKey(new Date(), state.settings.timeZone);
    const keys = getLastNDaysKeys(todayKey, 7);
    const dayMap = new Map<string, number>();
    for (const d of heatmapDays) {
      dayMap.set(d.dateKey, d.focusedMinutes);
    }
    const items = keys.map((k) => ({
      dateKey: k,
      label: getWeekdayShortId(k),
      minutes: dayMap.get(k) ?? 0,
    }));
    const maxMin = Math.max(state.settings.dailyFocusMinutesGoal, ...items.map((x) => x.minutes), 15);
    return { items, maxMin };
  }, [heatmapDays, state.settings.timeZone, state.settings.dailyFocusMinutesGoal]);

  const bestDayRecord = useMemo(() => {
    let best = { dateKey: '', minutes: 0 };
    for (const d of heatmapDays) {
      if (d.focusedMinutes > best.minutes) {
        best = { dateKey: d.dateKey, minutes: d.focusedMinutes };
      }
    }
    return best;
  }, [heatmapDays]);

  const analytics = useMemo(() => {
    const hStarted = HIRAGANA_BASIC.filter((k) => Boolean(state.srsCards[k.id])).length;
    const hMastered = ALL_HIRAGANA.filter((k) => state.srsCards[k.id]?.mastery === 'mastered').length;
    const kStarted = KATAKANA_BASIC.filter((k) => Boolean(state.srsCards[k.id])).length;
    const kMastered = ALL_KATAKANA.filter((k) => state.srsCards[k.id]?.mastery === 'mastered').length;
    const vocabStudied = VOCABULARY_ITEMS.filter((v) => Boolean(state.srsCards[v.id])).length;
    const vocabMastered = VOCABULARY_ITEMS.filter((v) => state.srsCards[v.id]?.mastery === 'mastered').length;
    const kanjiStudied = KANJI_ITEMS.filter((k) => Boolean(state.srsCards[k.id])).length;
    const kanjiMastered = KANJI_ITEMS.filter((k) => state.srsCards[k.id]?.mastery === 'mastered').length;
    const readingCompleted = ALL_READING_PASSAGES.filter(
      (p) => state.readingProgress[p.id]?.completed,
    ).length;

    const writingValues = Object.values(state.writingStats);
    const writtenUnique = writingValues.length;
    const writingAvg =
      writtenUnique > 0
        ? Math.round(writingValues.reduce((acc, s) => acc + s.averageScore, 0) / writtenUnique)
        : 0;

    let totalQuizAnswered = 0;
    let totalQuizCorrect = 0;
    let totalReviews = 0;
    Object.values(state.activityLog).forEach((day) => {
      totalQuizAnswered += day.quizAnswered;
      totalQuizCorrect += day.quizCorrect;
      totalReviews += day.reviewsCompleted;
    });
    const quizAccuracy =
      totalQuizAnswered > 0 ? Math.round((totalQuizCorrect / totalQuizAnswered) * 100) : 0;

    const cultureQuizzesPassed = Object.values(state.completedCultureQuizzes).filter(
      (q) => q.score >= Math.ceil(q.total / 2),
    ).length;

    return {
      hStarted,
      hMastered,
      kStarted,
      kMastered,
      vocabStudied,
      vocabMastered,
      kanjiStudied,
      kanjiMastered,
      readingCompleted,
      writtenUnique,
      writingAvg,
      totalQuizAnswered,
      totalQuizCorrect,
      quizAccuracy,
      totalReviews,
      cultureQuizzesPassed,
    };
  }, [state]);

  const troubleItems = useMemo(() => {
    const cards = getTroubleCards(state.srsCards, 12);
    const allLookup = new Map<string, { display: string; reading: string; charForWrite?: string }>();
    [...ALL_HIRAGANA, ...ALL_KATAKANA].forEach((k) => {
      allLookup.set(k.id, {
        display: k.char,
        reading: k.romaji,
        charForWrite: k.char,
      });
    });
    VOCABULARY_ITEMS.forEach((v) => {
      allLookup.set(v.id, { display: v.japanese, reading: `${v.romaji} · ${v.meaningId}` });
    });
    KANJI_ITEMS.forEach((kj) => {
      allLookup.set(kj.id, { display: kj.char, reading: `${kj.meaningId} (Unit ${kj.unit})` });
    });

    return cards
      .map((card) => {
        const meta = allLookup.get(card.itemId);
        if (!meta) return null;
        const attempts = card.correctCount + card.mistakeCount;
        const acc = attempts > 0 ? Math.round((card.correctCount / attempts) * 100) : 0;
        return { card, meta, acc };
      })
      .filter((x): x is NonNullable<typeof x> => Boolean(x));
  }, [state.srsCards]);

  const last14Days = useMemo(() => {
    const todayKey = getLocalDateKey(new Date(), state.settings.timeZone);
    const keys = getLastNDaysKeys(todayKey, 14).reverse();
    const daySecondsMap = new Map<string, number>();
    for (const s of state.studySessions) {
      daySecondsMap.set(s.dateKey, (daySecondsMap.get(s.dateKey) ?? 0) + s.focusedSeconds);
    }

    return keys
      .map((key) => {
        const entry = state.activityLog[key];
        const focusedSec = (daySecondsMap.get(key) ?? 0) + (entry?.focusedSeconds ?? 0);
        if (!entry && focusedSec === 0) return null;
        return {
          date: key,
          focusedSec,
          reviews: entry?.reviewsCompleted ?? 0,
          quiz: entry?.quizAnswered ?? 0,
          written: entry?.charactersWritten ?? 0,
          xp: entry?.xpEarned ?? 0,
        };
      })
      .filter((x): x is NonNullable<typeof x> => Boolean(x));
  }, [state.activityLog, state.studySessions, state.settings.timeZone]);

  const unlockedStreakCount = streakAchievements.filter((a) => a.unlocked).length;

  return (
    <div className="stack-lg">
      <header className="page-header">
        <div>
          <div className="page-kicker">
            Statistik Fokus Aktual · Kalender Lokal ({state.settings.timeZone})
          </div>
          <h1>Progres &amp; Statistik Belajar</h1>
          <p className="page-lead">
            Seluruh grafik, durasi fokus per kategori, streak, dan pencapaian dihitung langsung dari data belajar aktual Anda — tanpa angka contoh atau statistik palsu.
          </p>
        </div>

        <div className="row-wrap">
          <Link to="/fokus" className="btn btn-primary btn-sm">
            <Timer size={15} aria-hidden="true" />
            <span>Mulai Sesi Fokus</span>
          </Link>
          <Link to="/ulasan" className="btn btn-secondary btn-sm">
            <RotateCcw size={15} aria-hidden="true" />
            <span>Pusat Ulasan</span>
          </Link>
        </div>
      </header>

      {/* ================================================================= */}
      {/* STUDY STATISTICS WITH RANGE FILTER                                */}
      {/* ================================================================= */}
      <section className="surface stack-md" aria-labelledby="study-stats-heading">
        <div className="row-between" style={{ flexWrap: 'wrap' }}>
          <div>
            <h2 id="study-stats-heading">Statistik Waktu Belajar (Koto Focus)</h2>
            <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
              Filter rentang waktu untuk melihat rincian sesi, rata-rata harian, dan pembagian kategori.
            </p>
          </div>
          <div className="segmented" role="tablist" aria-label="Filter rentang waktu statistik">
            {([
              { id: 'today', label: 'Hari Ini' },
              { id: '7d', label: '7 Hari' },
              { id: '30d', label: '30 Hari' },
              { id: 'all', label: 'Semua Waktu' },
            ] as const).map((f) => (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={range === f.id}
                className={`segmented-btn${range === f.id ? ' active' : ''}`}
                onClick={() => setRange(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="metric-strip">
          <div className="metric-cell">
            <span className="metric-label">Total ({range === 'today' ? 'Hari Ini' : range === '7d' ? '7 Hari' : range === '30d' ? '30 Hari' : 'Semua'})</span>
            <span className="metric-value" style={{ color: 'var(--accent-indigo)' }}>
              {formatDurationId(studyStats.totalSeconds)}
            </span>
            <span className="metric-note">
              Rata-rata harian: {formatDurationId(studyStats.dailyAverageSeconds)}
            </span>
          </div>
          <div className="metric-cell">
            <span className="metric-label">Hari Ini / Minggu / Bulan</span>
            <span className="metric-value">{formatDurationId(studyStats.todaySeconds)}</span>
            <span className="metric-note">
              7h: {formatDurationId(studyStats.thisWeekSeconds)} · Bulan: {formatDurationId(studyStats.thisMonthSeconds)}
            </span>
          </div>
          <div className="metric-cell">
            <span className="metric-label">Sesi Terlama</span>
            <span className="metric-value">{formatDurationId(studyStats.longestSessionSeconds)}</span>
            <span className="metric-note">
              {studyStats.completedSessionsCount} sesi selesai ({studyStats.filteredSessions.length} total)
            </span>
          </div>
          <div className="metric-cell">
            <span className="metric-label">Rekor Pribadi</span>
            <span className="metric-value" style={{ color: 'var(--accent-vermilion)' }}>
              {streakSummary.longestStreak} hari
            </span>
            <span className="metric-note">
              Hari terbaik: {bestDayRecord.minutes > 0 ? `${bestDayRecord.minutes}m` : 'Belum ada'}
            </span>
          </div>
        </div>

        {/* Two-column: Weekly SVG Chart + Category Breakdown */}
        <div className="two-col-grid">
          <div className="surface-subtle stack-sm">
            <div className="row-between">
              <h3 style={{ fontSize: '0.94rem' }}>Grafik Fokus 7 Hari Terakhir</h3>
              <span style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
                Target: {state.settings.dailyFocusMinutesGoal}m/hari
              </span>
            </div>
            <svg
              viewBox="0 0 350 150"
              role="img"
              aria-label="Grafik batang waktu fokus 7 hari terakhir"
              style={{ width: '100%', height: 150, display: 'block' }}
            >
              {/* Target dashed line */}
              {(() => {
                const targetY =
                  120 -
                  Math.min(1, state.settings.dailyFocusMinutesGoal / weeklyBarData.maxMin) * 95;
                return (
                  <line
                    x1="10"
                    y1={targetY}
                    x2="340"
                    y2={targetY}
                    stroke="var(--accent-matcha)"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                    opacity="0.7"
                  />
                );
              })()}
              {weeklyBarData.items.map((item, idx) => {
                const barW = 28;
                const gap = 18;
                const x = 18 + idx * (barW + gap);
                const h = Math.max(
                  item.minutes > 0 ? 6 : 2,
                  Math.round((item.minutes / weeklyBarData.maxMin) * 95),
                );
                const y = 120 - h;
                const metTarget = item.minutes >= state.settings.dailyFocusMinutesGoal;
                return (
                  <g key={item.dateKey}>
                    <rect
                      x={x}
                      y={y}
                      width={barW}
                      height={h}
                      rx="4"
                      fill={
                        metTarget
                          ? 'var(--accent-matcha)'
                          : item.minutes > 0
                            ? 'var(--accent-indigo)'
                            : 'var(--border-strong)'
                      }
                    />
                    <text
                      x={x + barW / 2}
                      y={y - 5}
                      textAnchor="middle"
                      fontSize="10"
                      fill="var(--ink-secondary)"
                      fontFamily="var(--font-mono)"
                    >
                      {item.minutes > 0 ? `${item.minutes}m` : ''}
                    </text>
                    <text
                      x={x + barW / 2}
                      y="138"
                      textAnchor="middle"
                      fontSize="11"
                      fill="var(--ink-muted)"
                    >
                      {item.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="surface-subtle stack-sm">
            <h3 style={{ fontSize: '0.94rem' }}>Waktu Belajar per Kategori</h3>
            {studyStats.totalSeconds === 0 ? (
              <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)', padding: '16px 0' }}>
                Belum ada sesi Koto Focus pada rentang waktu ini. Mulai timer di halaman Koto Focus untuk mencatat distribusi kategori belajar Anda.
              </p>
            ) : (
              <div className="stack-sm">
                {studyStats.byCategory
                  .filter((c) => c.seconds > 0)
                  .map((c) => (
                    <div key={c.category} className="stack-sm" style={{ gap: 4 }}>
                      <div className="row-between" style={{ fontSize: '0.82rem' }}>
                        <span style={{ fontWeight: 600 }}>{c.label}</span>
                        <span className="mono" style={{ color: 'var(--ink-secondary)' }}>
                          {formatDurationId(c.seconds)} ({c.pct}%)
                        </span>
                      </div>
                      <div className="progress-track">
                        <div className="progress-fill indigo" style={{ width: `${c.pct}%` }} />
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </div>
        </div>

        {/* Full 12-week Heatmap */}
        <ActivityHeatmap
          days={heatmapDays}
          targetMinutes={state.settings.dailyFocusMinutesGoal}
          title="Heatmap Aktivitas Belajar (12 Minggu / Bulanan)"
        />
      </section>

      {/* Core Mastery Metric Strip (V1 preserved) */}
      <section className="metric-strip" aria-label="Ringkasan statistik penguasaan">
        <div className="metric-cell">
          <span className="metric-label">Akurasi Kuis</span>
          <span className="metric-value">
            {analytics.totalQuizAnswered > 0 ? `${analytics.quizAccuracy}%` : '—'}
          </span>
          <span className="metric-note">
            {analytics.totalQuizCorrect}/{analytics.totalQuizAnswered} jawaban tepat
          </span>
        </div>
        <div className="metric-cell">
          <span className="metric-label">Kana Dikuasai (Mastered)</span>
          <span className="metric-value" style={{ color: 'var(--accent-matcha)' }}>
            {analytics.hMastered + analytics.kMastered}
          </span>
          <span className="metric-note">
            Hiragana: {analytics.hMastered} · Katakana: {analytics.kMastered}
          </span>
        </div>
        <div className="metric-cell">
          <span className="metric-label">Skor Rata-rata Menulis</span>
          <span className="metric-value">
            {analytics.writtenUnique > 0 ? `${analytics.writingAvg}%` : '—'}
          </span>
          <span className="metric-note">{analytics.writtenUnique} karakter pernah dilatih</span>
        </div>
        <div className="metric-cell">
          <span className="metric-label">Kosakata Aktif</span>
          <span className="metric-value">
            {analytics.vocabStudied} / {VOCABULARY_ITEMS.length}
          </span>
          <span className="metric-note">{analytics.vocabMastered} dikuasai · {state.totalXp} XP</span>
        </div>
      </section>

      {/* Granular V2.1 Hiragana & Katakana Mastery Breakdown */}
      <section className="surface stack-md" aria-labelledby="granular-kana-heading">
        <div className="row-between" style={{ flexWrap: 'wrap', gap: 8 }}>
          <div>
            <h2 id="granular-kana-heading">Rincian Penguasaan Hiragana &amp; Katakana (Mandiri per Variasi)</h2>
            <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
              Menguasai karakter dasar (mis. か) tidak otomatis menandai variasi dakuten (が) atau handakuten (ぱ) sebagai dikuasai — setiap karakter memiliki kartu FSRS tersendiri.
            </p>
          </div>
          <div className="row-wrap">
            <Link to="/hiragana?tab=lessons" className="btn btn-secondary btn-sm">
              Pelajaran Hiragana
            </Link>
            <Link to="/katakana?tab=lessons" className="btn btn-secondary btn-sm">
              Pelajaran Katakana
            </Link>
          </div>
        </div>

        <div className="two-col-grid">
          {[
            { title: 'Hiragana (ひらがな)', prog: hiraganaProg, fillCls: '' },
            { title: 'Katakana (カタカナ)', prog: katakanaProg, fillCls: 'vermilion' },
          ].map((panel) => (
            <div key={panel.title} className="surface-subtle stack-sm">
              <div className="row-between">
                <h3 style={{ fontSize: '0.96rem' }}>{panel.title}</h3>
                <span className="mono tag">
                  Inti: {panel.prog.coreTotal.started}/{panel.prog.coreTotal.total}
                </span>
              </div>
              {[
                { label: 'Basic Kana (46 Dasar)', stat: panel.prog.basic },
                { label: 'Dakuten (゛ · 20 Karakter)', stat: panel.prog.dakuten },
                { label: 'Handakuten (゜ · 5 Karakter)', stat: panel.prog.handakuten },
                { label: 'Yōon Dasar (21 Kombinasi)', stat: panel.prog.youonBasic },
                { label: 'Voiced & Semi-Voiced Yōon (12)', stat: panel.prog.voicedYouon },
                { label: 'Kana Lanjutan / Asing (Opsional)', stat: panel.prog.advanced },
              ].map((row) => (
                <div key={row.label} className="stack-sm" style={{ gap: 3 }}>
                  <div className="row-between" style={{ fontSize: '0.8rem' }}>
                    <span>{row.label}</span>
                    <span className="mono" style={{ color: 'var(--ink-secondary)' }}>
                      Aktif {row.stat.started}/{row.stat.total} · Dikuasai {row.stat.mastered}
                    </span>
                  </div>
                  <div className="progress-track" style={{ height: 6 }}>
                    <div
                      className={`progress-fill ${panel.fillCls}`}
                      style={{ width: `${row.stat.percentStarted}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      <div className="editorial-split">
        <div className="stack-lg">
          {/* Trouble Items */}
          <section className="surface stack-md" aria-labelledby="trouble-heading">
            <div className="row-between">
              <div>
                <h2 id="trouble-heading">Karakter &amp; Kosakata yang Sering Keliru</h2>
                <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
                  Item dengan tingkat kesalahan tertinggi otomatis dijadwalkan lebih sering oleh FSRS.
                </p>
              </div>
              <Link to="/ulasan" className="btn btn-secondary btn-sm">
                Latih Sekarang
              </Link>
            </div>

            {troubleItems.length === 0 ? (
              <p className="surface-subtle" style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                Belum ada catatan item bermasalah. Mulai kuis Hiragana, Katakana, Kosakata, atau Ulasan Harian agar sistem dapat mendeteksi item yang perlu perhatian ekstra.
              </p>
            ) : (
              <div className="two-col-grid">
                {troubleItems.map(({ card, meta, acc }) => (
                  <div key={card.itemId} className="surface-subtle row-between">
                    <div>
                      <div className="jp-kana" style={{ fontSize: '1.5rem', fontWeight: 700 }}>
                        {meta.display}
                      </div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--ink-secondary)' }}>
                        <span className="mono">{meta.reading}</span> · Akurasi {acc}% ({card.mistakeCount}× salah)
                      </div>
                    </div>
                    {meta.charForWrite && (
                      <Link
                        to={`/menulis?char=${encodeURIComponent(meta.charForWrite)}`}
                        className="btn btn-ghost btn-sm"
                        title="Latih menulis karakter ini"
                      >
                        <PenTool size={14} aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Writing Lab Progress Table */}
          <section className="surface stack-md" aria-labelledby="writing-progress-heading">
            <div className="row-between">
              <h2 id="writing-progress-heading">Kemajuan Kana Writing Lab</h2>
              <Link to="/menulis" className="btn btn-ghost btn-sm">
                Buka Writing Lab
              </Link>
            </div>
            {Object.keys(state.writingStats).length === 0 ? (
              <p className="surface-subtle" style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                Belum ada riwayat tulisan tangan. Coba tulis beberapa huruf di Kana Writing Lab untuk melihat skor terbaik dan rata-rata Anda.
              </p>
            ) : (
              <div className="three-col-grid">
                {Object.values(state.writingStats)
                  .sort((a, b) => b.lastPracticed.localeCompare(a.lastPracticed))
                  .slice(0, 18)
                  .map((ws) => (
                    <Link
                      key={ws.char}
                      to={`/menulis?char=${encodeURIComponent(ws.char)}`}
                      className="surface-subtle row-between"
                      style={{ textDecoration: 'none', color: 'inherit' }}
                    >
                      <span className="jp-kana" style={{ fontSize: '1.8rem' }}>
                        {ws.char}
                      </span>
                      <div style={{ textAlign: 'right' }}>
                        <div
                          className="mono"
                          style={{
                            fontWeight: 700,
                            fontSize: '0.9rem',
                            color: ws.bestScore >= 75 ? 'var(--accent-matcha)' : 'var(--accent-amber)',
                          }}
                        >
                          Terbaik {ws.bestScore}%
                        </div>
                        <div style={{ fontSize: '0.74rem', color: 'var(--ink-muted)' }}>
                          Rata {ws.averageScore}% · {ws.attempts}×
                        </div>
                      </div>
                    </Link>
                  ))}
              </div>
            )}
          </section>

          {/* V2.2 Kanji, Reading Lab & JLPT Mock Exam Progress */}
          <section className="surface stack-md" aria-labelledby="v22-analytics-heading">
            <div className="row-between" style={{ flexWrap: 'wrap', gap: 8 }}>
              <h2 id="v22-analytics-heading">Kemajuan Kanji, Membaca &amp; JLPT</h2>
              <div className="row-wrap">
                <Link to="/membaca" className="btn btn-secondary btn-sm">Reading Lab</Link>
                <Link to="/ujian" className="btn btn-secondary btn-sm">JLPT Mock Exam</Link>
              </div>
            </div>
            <div className="metric-strip">
              <div className="metric-cell">
                <span className="metric-label">Kanji SRS</span>
                <span className="metric-value">
                  {analytics.kanjiStudied}/{KANJI_ITEMS.length}
                </span>
                <span className="metric-note">{analytics.kanjiMastered} mastered</span>
              </div>
              <div className="metric-cell">
                <span className="metric-label">Reading Lab</span>
                <span className="metric-value">
                  {analytics.readingCompleted}/{ALL_READING_PASSAGES.length}
                </span>
                <span className="metric-note">Bacaan Level 0–N4 selesai</span>
              </div>
              <div className="metric-cell">
                <span className="metric-label">Simulasi JLPT</span>
                <span className="metric-value">{state.mockExamHistory.length}</span>
                <span className="metric-note">
                  {state.mockExamHistory[0]
                    ? `Terakhir: ${state.mockExamHistory[0].level} (${state.mockExamHistory[0].accuracyPct}%)`
                    : 'Belum ada simulasi'}
                </span>
              </div>
              <div className="metric-cell">
                <span className="metric-label">Buku Catatan</span>
                <span className="metric-value">{state.personalVocabNotebook.length}</span>
                <span className="metric-note">
                  {Object.values(state.mistakeNotebook).filter((m) => !m.resolved).length} kesalahan aktif
                </span>
              </div>
            </div>
          </section>

          {/* Activity History (Local Calendar Dates) */}
          <section className="surface stack-md" aria-labelledby="history-heading">
            <h2 id="history-heading">Riwayat Aktivitas (14 Hari Terakhir)</h2>
            {last14Days.length === 0 ? (
              <p className="surface-subtle" style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                Belum ada aktivitas tercatat. Setiap latihan dan sesi timer akan tersimpan lokal di perangkat Anda.
              </p>
            ) : (
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.86rem' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--border-strong)', textAlign: 'left', color: 'var(--ink-muted)' }}>
                      <th style={{ padding: '8px 6px' }}>Tanggal</th>
                      <th style={{ padding: '8px 6px' }}>Fokus</th>
                      <th style={{ padding: '8px 6px' }}>Ulasan</th>
                      <th style={{ padding: '8px 6px' }}>Kuis</th>
                      <th style={{ padding: '8px 6px' }}>Tulis</th>
                      <th style={{ padding: '8px 6px' }}>XP</th>
                    </tr>
                  </thead>
                  <tbody>
                    {last14Days.map((row) => (
                      <tr key={row.date} style={{ borderBottom: '1px solid var(--border-hairline)' }}>
                        <td className="mono" style={{ padding: '8px 6px' }}>{row.date}</td>
                        <td className="mono" style={{ padding: '8px 6px' }}>{formatDurationId(row.focusedSec)}</td>
                        <td className="mono" style={{ padding: '8px 6px' }}>{row.reviews}</td>
                        <td className="mono" style={{ padding: '8px 6px' }}>{row.quiz}</td>
                        <td className="mono" style={{ padding: '8px 6px' }}>{row.written}</td>
                        <td className="mono" style={{ padding: '8px 6px', fontWeight: 700, color: 'var(--accent-indigo)' }}>
                          +{row.xp}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>

        {/* Right Rail: 11 Streak & Study Hour Achievements + Learning Milestones */}
        <aside className="stack-md">
          <section className="surface stack-md" aria-labelledby="streak-ach-heading">
            <div className="row-between">
              <h3 id="streak-ach-heading">Pencapaian Streak &amp; Jam Belajar</h3>
              <span className="tag tag-vermilion">
                <Flame size={12} style={{ marginRight: 3, verticalAlign: -1 }} aria-hidden="true" />
                {unlockedStreakCount}/{streakAchievements.length}
              </span>
            </div>
            <p style={{ fontSize: '0.8rem', color: 'var(--ink-secondary)' }}>
              Diperoleh otomatis hanya dari data belajar &amp; sesi terverifikasi yang valid.
            </p>
            <div className="stack-sm">
              {streakAchievements.map((ach) => (
                <div
                  key={ach.id}
                  className="surface-subtle row-between"
                  style={{
                    background: ach.unlocked ? 'var(--accent-matcha-soft)' : 'var(--bg-subtle)',
                    borderColor: ach.unlocked ? 'var(--accent-matcha-border)' : 'var(--border-hairline)',
                    opacity: ach.unlocked ? 1 : 0.72,
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontWeight: 700, fontSize: '0.86rem' }}>{ach.title}</div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--ink-secondary)' }}>
                      {ach.description}
                    </div>
                  </div>
                  <div style={{ textAlign: 'right', flexShrink: 0 }}>
                    {ach.unlocked ? (
                      <CheckCircle2 size={18} color="var(--accent-matcha)" aria-hidden="true" />
                    ) : (
                      <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--ink-muted)' }}>
                        {ach.progressLabel}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="surface stack-md" aria-labelledby="milestones-heading">
            <div className="row-between">
              <h3 id="milestones-heading">Milestone Penguasaan Materi</h3>
              <Award size={18} color="var(--accent-indigo)" aria-hidden="true" />
            </div>
            <div className="stack-sm">
              {LEARNING_MILESTONES.map((ms) => {
                const unlocked = ms.check({
                  hiraganaStarted: analytics.hStarted,
                  hiraganaMastered: analytics.hMastered,
                  katakanaStarted: analytics.kStarted,
                  katakanaMastered: analytics.kMastered,
                  writtenUnique: analytics.writtenUnique,
                  vocabStudied: analytics.vocabStudied,
                  cultureQuizzesPassed: analytics.cultureQuizzesPassed,
                  totalReviews: analytics.totalReviews + analytics.totalQuizAnswered,
                });
                return (
                  <div
                    key={ms.id}
                    className="surface-subtle row-between"
                    style={{
                      background: unlocked ? 'var(--accent-matcha-soft)' : 'var(--bg-subtle)',
                      borderColor: unlocked ? 'var(--accent-matcha-border)' : 'var(--border-hairline)',
                      opacity: unlocked ? 1 : 0.72,
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.86rem' }}>{ms.title}</div>
                      <div style={{ fontSize: '0.76rem', color: 'var(--ink-secondary)' }}>{ms.description}</div>
                    </div>
                    {unlocked && (
                      <CheckCircle2 size={18} color="var(--accent-matcha)" style={{ flexShrink: 0 }} aria-hidden="true" />
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
};
