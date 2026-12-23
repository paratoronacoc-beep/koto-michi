import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  Flame,
  Globe2,
  MessageSquare,
  PenTool,
  RotateCcw,
  Timer,
  Trophy,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { HIRAGANA_BASIC } from '../data/hiragana';
import { KATAKANA_BASIC } from '../data/katakana';
import { VOCABULARY_ITEMS } from '../data/vocabulary';
import { CULTURE_SIMULATIONS, CULTURE_TOPICS } from '../data/culture';
import { DIALOGUE_SCENARIOS } from '../data/conversation';
import { GRAMMAR_POINTS } from '../data/grammar';
import { buildActivityHeatmap } from '../services/streak';
import { computeKanaScriptProgress } from '../services/kanaProgress';
import { formatDateKeyId, formatDurationId } from '../services/dateUtils';
import { ActivityHeatmap } from '../components/ActivityHeatmap';

export const DashboardPage: React.FC = () => {
  const { state, dueCards, todayActivity, streakSummary, streakAchievements } = useApp();

  const hiraganaProg = useMemo(
    () => computeKanaScriptProgress('hiragana', state.srsCards),
    [state.srsCards],
  );
  const katakanaProg = useMemo(
    () => computeKanaScriptProgress('katakana', state.srsCards),
    [state.srsCards],
  );

  const stats = useMemo(() => {
    const hStarted = hiraganaProg.basic.started;
    const hMastered = hiraganaProg.coreTotal.mastered;
    const kStarted = katakanaProg.basic.started;
    const kMastered = katakanaProg.coreTotal.mastered;
    const vocabStudied = VOCABULARY_ITEMS.filter((v) => Boolean(state.srsCards[v.id])).length;
    const writtenCount = Object.keys(state.writingStats).length;
    const cultureDone = Object.keys(state.completedCultureQuizzes).length;
    const simsDone = Object.keys(state.completedCultureScenarios).length;
    return { hStarted, hMastered, kStarted, kMastered, vocabStudied, writtenCount, cultureDone, simsDone };
  }, [state, hiraganaProg, katakanaProg]);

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

  const unlockedStreakCount = streakAchievements.filter((a) => a.unlocked).length;

  const todayActions =
    todayActivity.reviewsCompleted +
    todayActivity.quizAnswered +
    todayActivity.charactersWritten;
  const dailyActionPct = Math.min(
    100,
    Math.round((todayActions / Math.max(1, state.settings.dailyGoal)) * 100),
  );

  // Context-aware next step recommendation
  const nextRecommendation = useMemo(() => {
    if (dueCards.length >= 5) {
      return {
        kicker: 'Prioritas Ingatan (FSRS)',
        title: `Selesaikan ${dueCards.length} Ulasan Jatuh Tempo`,
        body: 'Meninjau ulang karakter & kosakata tepat sebelum terlupa adalah cara paling efisien memperkuat ingatan jangka panjang.',
        to: '/ulasan',
        cta: 'Mulai Daily Review',
      };
    }
    if (!streakSummary.todayQualified) {
      const remainingMin = Math.max(
        1,
        streakSummary.targetMinutes - streakSummary.todayFocusedMinutes,
      );
      return {
        kicker: 'Target Fokus Hari Ini',
        title: `Selesaikan ${remainingMin} Menit Fokus di Koto Focus`,
        body: `Catat sesi belajar terukur (${streakSummary.todayFocusedMinutes}/${streakSummary.targetMinutes} menit hari ini) untuk menyelesaikan target harian dan memperpanjang streak Anda.`,
        to: '/fokus',
        cta: 'Mulai Koto Focus Timer',
      };
    }
    if (stats.hStarted < 15) {
      return {
        kicker: 'Tahap 1 · Fondasi Aksara',
        title: 'Mulai Hiragana Dasar (Vokal あ–お & Baris K–S)',
        body: 'Kenali bunyi, mnemonik visual, dan urutan goresan 15 karakter Hiragana pertama sebelum lanjut ke kuis pengenalan.',
        to: '/hiragana',
        cta: 'Buka Modul Hiragana',
      };
    }
    if (stats.writtenCount < 5) {
      return {
        kicker: 'Latihan Motorik & Memori',
        title: 'Latih Goresan di Kana Writing Lab',
        body: 'Menulis langsung membantu otak membedakan karakter mirip seperti ぬ/め dan シ/ツ jauh lebih cepat daripada sekadar membaca.',
        to: '/menulis',
        cta: 'Buka Writing Lab',
      };
    }
    if (stats.kStarted < 15) {
      return {
        kicker: 'Tahap 2 · Kata Serapan',
        title: 'Lanjut ke Katakana (ア–ン)',
        body: 'Kuasai Katakana untuk langsung membaca kata harian seperti コーヒー, テレビ, コンビニ, dan nama negara.',
        to: '/katakana',
        cta: 'Buka Modul Katakana',
      };
    }
    if (stats.vocabStudied < 25) {
      return {
        kicker: 'Tahap 3 · Perbendaharaan Kata',
        title: `Jelajahi ${VOCABULARY_ITEMS.length} Kosakata Dasar (10 Unit)`,
        body: 'Pelajari kosakata terkurasi A1–A2 lengkap dengan flashcard FSRS, latihan kalimat, dan daftar favorit.',
        to: '/kosakata',
        cta: 'Buka Kosakata',
      };
    }
    return {
      kicker: 'Tahap Lanjutan · Konteks Nyata',
      title: 'Praktik Percakapan & Japanese Culture Academy',
      body: `Latih ${DIALOGUE_SCENARIOS.length} dialog situasional, ${GRAMMAR_POINTS.length} tata bahasa, serta ${CULTURE_TOPICS.length} materi budaya & ${CULTURE_SIMULATIONS.length} simulasi.`,
      to: '/budaya',
      cta: 'Buka Culture Academy',
    };
  }, [dueCards.length, streakSummary, stats]);

  // Row-by-row summary of Basic Hiragana & Katakana
  const kanaRowLedger = useMemo(() => {
    const rows = [
      { row: 'a', hLabel: 'あ–お', kLabel: 'ア–オ' },
      { row: 'ka', hLabel: 'か–こ', kLabel: 'カ–コ' },
      { row: 'sa', hLabel: 'さ–そ', kLabel: 'サ–ソ' },
      { row: 'ta', hLabel: 'た–と', kLabel: 'タ–ト' },
      { row: 'na', hLabel: 'な–の', kLabel: 'ナ–ノ' },
      { row: 'ha', hLabel: 'は–ほ', kLabel: 'ハ–ホ' },
      { row: 'ma', hLabel: 'ま–も', kLabel: 'マ–モ' },
      { row: 'ya', hLabel: 'や–よ', kLabel: 'ヤ–ヨ' },
      { row: 'ra', hLabel: 'ら–ろ', kLabel: 'ラ–ロ' },
      { row: 'wa', hLabel: 'わ–ん', kLabel: 'ワ–ン' },
    ];
    return rows.map((r) => {
      const hChars = HIRAGANA_BASIC.filter((c) => c.row === r.row);
      const kChars = KATAKANA_BASIC.filter((c) => c.row === r.row);
      const hDone = hChars.filter((c) => Boolean(state.srsCards[c.id])).length;
      const kDone = kChars.filter((c) => Boolean(state.srsCards[c.id])).length;
      return {
        ...r,
        hDone,
        hTotal: hChars.length,
        kDone,
        kTotal: kChars.length,
      };
    });
  }, [state.srsCards]);

  return (
    <div className="stack-lg">
      <header className="page-header">
        <div>
          <div className="page-kicker">
            <span className="jp">ことみち</span> · Ekosistem Belajar Bahasa &amp; Budaya Jepang
          </div>
          <h1>Selamat datang di KotoMichi</h1>
          <p className="page-lead">
            Belajar Kana, 260 kosakata, percakapan, tata bahasa, dan Culture Academy dengan ritme terukur — lokal, offline, dan tanpa akun wajib.
          </p>
        </div>

        <div className="row-wrap">
          <Link to="/fokus" className="btn btn-primary">
            <Timer size={16} aria-hidden="true" />
            <span>Mulai Koto Focus</span>
          </Link>
          <Link to={dueCards.length > 0 ? '/ulasan' : state.lastVisited.path} className="btn btn-secondary">
            {dueCards.length > 0 ? (
              <>
                <RotateCcw size={16} aria-hidden="true" />
                <span>Ulasan Hari Ini ({dueCards.length})</span>
              </>
            ) : (
              <span>Lanjutkan: {state.lastVisited.label}</span>
            )}
          </Link>
        </div>
      </header>

      {/* ================================================================= */}
      {/* KOTO V2 STREAK DASHBOARD HERO                                     */}
      {/* ================================================================= */}
      {state.settings.showConsistency && (
        <section
          className="surface stack-md"
          aria-labelledby="streak-hero-heading"
          style={{
            borderLeft: `4px solid ${
              streakSummary.todayQualified ? 'var(--accent-matcha)' : 'var(--accent-vermilion)'
            }`,
          }}
        >
          <div className="row-between" style={{ alignItems: 'flex-start', flexWrap: 'wrap', gap: 16 }}>
            <div className="stack-sm" style={{ gap: 4 }}>
              <div style={{ fontSize: '0.74rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--ink-muted)' }}>
                CURRENT STREAK · KALENDER LOKAL ({state.settings.timeZone})
              </div>
              <div className="row" style={{ gap: 10, alignItems: 'baseline' }}>
                <Flame
                  size={28}
                  color={streakSummary.currentStreak > 0 ? 'var(--accent-vermilion)' : 'var(--ink-muted)'}
                  aria-hidden="true"
                />
                <h2 id="streak-hero-heading" style={{ fontSize: '2rem', lineHeight: 1.1 }}>
                  {streakSummary.currentStreak} HARI
                </h2>
                {streakSummary.todayQualified ? (
                  <span className="tag tag-matcha">Target Hari Ini Tercapai</span>
                ) : (
                  <span className="tag tag-amber">Belum Capai Target Hari Ini</span>
                )}
              </div>
              <div className="row-wrap" style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)', gap: 16 }}>
                <span>
                  Rekor terpanjang: <strong className="mono">{streakSummary.longestStreak} hari</strong>
                </span>
                <span>
                  Total hari aktif: <strong className="mono">{streakSummary.totalActiveDays} hari</strong>
                </span>
                <span>
                  Terakhir belajar:{' '}
                  <strong>
                    {streakSummary.lastStudyDateKey
                      ? formatDateKeyId(streakSummary.lastStudyDateKey)
                      : 'Belum ada sesi'}
                  </strong>
                </span>
              </div>
            </div>

            <div className="stack-sm" style={{ minWidth: 230, flex: '0 1 320px' }}>
              <div className="row-between" style={{ fontSize: '0.82rem' }}>
                <span style={{ fontWeight: 600 }}>Fokus Hari Ini</span>
                <span className="mono" style={{ fontWeight: 700, color: 'var(--accent-indigo)' }}>
                  {formatDurationId(streakSummary.todayFocusedSeconds)} / {streakSummary.targetMinutes}m (
                  {streakSummary.todayProgressPct}%)
                </span>
              </div>
              <div className="progress-track" style={{ height: 10 }}>
                <div
                  className={`progress-fill${streakSummary.todayQualified ? ' matcha' : ' vermilion'}`}
                  style={{ width: `${streakSummary.todayProgressPct}%` }}
                />
              </div>
              <div className="row-between" style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
                <span>Streak dihitung dari sesi belajar nyata, bukan sekadar membuka halaman.</span>
              </div>
            </div>
          </div>

          {streakSummary.todayQualified && (
            <div className="callout matcha" role="status">
              <CheckCircle2 size={18} color="var(--accent-matcha)" aria-hidden="true" />
              <span style={{ fontSize: '0.86rem' }}>
                <strong>Target fokus harian ({streakSummary.targetMinutes} menit) terpenuhi!</strong> Hari ini tercatat sebagai hari kualifikasi streak Anda.
              </span>
            </div>
          )}

          {/* Weekly Activity Calendar (Mon–Sun) */}
          <div className="stack-sm">
            <div className="row-between">
              <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--ink-secondary)' }}>
                Kalender Aktivitas Minggu Ini (Senin–Minggu)
              </span>
              <Link to="/progres" className="btn btn-ghost btn-sm">
                Statistik &amp; {unlockedStreakCount}/{streakAchievements.length} Pencapaian
              </Link>
            </div>
            <div className="streak-week-grid">
              {streakSummary.weeklyCalendar.map((day) => {
                const statusLabel =
                  day.status === 'completed'
                    ? 'Selesai'
                    : day.status === 'today'
                      ? 'Hari Ini'
                      : day.status === 'partial'
                        ? `${day.focusedMinutes}m`
                        : day.status === 'upcoming'
                          ? '—'
                          : 'Kosong';
                return (
                  <div
                    key={day.dateKey}
                    className={`streak-day-tile ${day.status}`}
                    title={`${day.dayName} (${day.dateKey}): ${day.focusedMinutes} menit`}
                  >
                    <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--ink-secondary)' }}>
                      {day.dayShort}
                    </span>
                    {day.status === 'completed' ? (
                      <CheckCircle2 size={17} color="var(--accent-matcha)" aria-hidden="true" />
                    ) : (
                      <span
                        className="mono"
                        style={{
                          fontSize: '0.72rem',
                          fontWeight: 700,
                          color: day.status === 'today' ? 'var(--accent-indigo)' : 'var(--ink-muted)',
                        }}
                      >
                        {day.focusedMinutes > 0 ? `${day.focusedMinutes}m` : '·'}
                      </span>
                    )}
                    <span style={{ fontSize: '0.68rem', color: 'var(--ink-muted)' }}>
                      {statusLabel}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Unified Editorial Metric Strip */}
      <section aria-label="Ringkasan kemampuan utama" className="metric-strip">
        <div className="metric-cell">
          <span className="metric-label">Hiragana Dasar</span>
          <span className="metric-value">
            {stats.hStarted} / {HIRAGANA_BASIC.length}
          </span>
          <span className="metric-note">{stats.hMastered} dikuasai jangka panjang</span>
        </div>
        <div className="metric-cell">
          <span className="metric-label">Katakana Dasar</span>
          <span className="metric-value">
            {stats.kStarted} / {KATAKANA_BASIC.length}
          </span>
          <span className="metric-note">{stats.kMastered} dikuasai jangka panjang</span>
        </div>
        <div className="metric-cell">
          <span className="metric-label">Total Waktu Fokus</span>
          <span className="metric-value" style={{ color: 'var(--accent-indigo)' }}>
            {formatDurationId(streakSummary.totalFocusedSeconds)}
          </span>
          <span className="metric-note">{state.studySessions.length} sesi tercatat akurat</span>
        </div>
        <div className="metric-cell">
          <span className="metric-label">Kosakata &amp; Menulis</span>
          <span className="metric-value">
            {stats.vocabStudied} / {VOCABULARY_ITEMS.length}
          </span>
          <span className="metric-note">{stats.writtenCount} huruf Kana dilatih menulis</span>
        </div>
      </section>

      {/* Main Asymmetric Editorial Layout */}
      <div className="editorial-split">
        <div className="stack-lg">
          {/* Contextual Next Recommendation */}
          <section className="surface stack-md" aria-labelledby="rec-heading">
            <div className="row-between">
              <span className="tag tag-indigo">{nextRecommendation.kicker}</span>
              <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                {state.totalXp} XP
              </span>
            </div>
            <div>
              <h2 id="rec-heading" style={{ marginBottom: 8 }}>
                {nextRecommendation.title}
              </h2>
              <p style={{ color: 'var(--ink-secondary)' }}>{nextRecommendation.body}</p>
            </div>
            <div className="row-wrap">
              <Link to={nextRecommendation.to} className="btn btn-primary">
                <span>{nextRecommendation.cta}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link to="/jalur" className="btn btn-ghost">
                Lihat seluruh peta belajar
              </Link>
            </div>
          </section>

          {/* GitHub-style Activity Heatmap */}
          <section className="surface" aria-label="Heatmap aktivitas belajar 12 minggu">
            <ActivityHeatmap
              days={heatmapDays}
              targetMinutes={state.settings.dailyFocusMinutesGoal}
            />
          </section>

          {/* Workbook-style Kana Mastery Ledger */}
          <section className="surface stack-md" aria-labelledby="ledger-heading">
            <div className="row-between" style={{ flexWrap: 'wrap', gap: 8 }}>
              <div>
                <h2 id="ledger-heading">Peta Kemajuan Sistem Kana Lengkap</h2>
                <p style={{ fontSize: '0.85rem', color: 'var(--ink-secondary)', marginTop: 2 }}>
                  Setiap variasi (Dasar, Dakuten ゛, Handakuten ゜, Yōon, dan Lanjutan) dilacak secara mandiri di FSRS.
                </p>
              </div>
              <div className="row-wrap">
                <Link to="/hiragana?tab=lessons" className="btn btn-secondary btn-sm">
                  9 Pelajaran Hiragana
                </Link>
                <Link to="/katakana?tab=lessons" className="btn btn-secondary btn-sm">
                  9 Pelajaran Katakana
                </Link>
              </div>
            </div>

            {/* Granular V2.1 Mastery Matrix: Hiragana & Katakana */}
            <div className="two-col-grid">
              {[
                { label: 'Hiragana (ひらがな)', prog: hiraganaProg, fillCls: '', route: '/hiragana' },
                { label: 'Katakana (カタカナ)', prog: katakanaProg, fillCls: 'vermilion', route: '/katakana' },
              ].map((s) => (
                <div key={s.label} className="surface-subtle stack-sm">
                  <div className="row-between">
                    <strong style={{ fontSize: '0.88rem' }}>{s.label}</strong>
                    <Link to={s.route} style={{ fontSize: '0.75rem', fontWeight: 700 }}>
                      Buka →
                    </Link>
                  </div>
                  {[
                    { name: '46 Dasar', stat: s.prog.basic },
                    { name: 'Dakuten (゛)', stat: s.prog.dakuten },
                    { name: 'Handakuten (゜)', stat: s.prog.handakuten },
                    { name: 'Yōon & Voiced', stat: s.prog.youonAllStandard },
                    { name: 'Lanjutan (Ops.)', stat: s.prog.advanced },
                  ].map((g) => (
                    <div key={g.name} style={{ display: 'grid', gap: 3 }}>
                      <div className="row-between" style={{ fontSize: '0.75rem' }}>
                        <span>{g.name}</span>
                        <span className="mono" style={{ color: 'var(--ink-secondary)' }}>
                          {g.stat.started}/{g.stat.total} ({g.stat.mastered}★)
                        </span>
                      </div>
                      <div className="progress-track" style={{ height: 5 }}>
                        <div
                          className={`progress-fill ${s.fillCls}`}
                          style={{ width: `${g.stat.percentStarted}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>

            <div style={{ overflowX: 'auto', maxWidth: '100%' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.84rem' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border-strong)', color: 'var(--ink-muted)', textAlign: 'left' }}>
                    <th style={{ padding: '8px 4px' }}>Baris</th>
                    <th style={{ padding: '8px 4px' }}>Hiragana</th>
                    <th style={{ padding: '8px 4px' }}>Progres</th>
                    <th style={{ padding: '8px 4px' }}>Katakana</th>
                    <th style={{ padding: '8px 4px' }}>Progres</th>
                  </tr>
                </thead>
                <tbody>
                  {kanaRowLedger.map((r) => (
                    <tr key={r.row} style={{ borderBottom: '1px solid var(--border-hairline)' }}>
                      <td style={{ padding: '8px 4px', fontWeight: 700, textTransform: 'uppercase', fontSize: '0.74rem', color: 'var(--ink-muted)' }}>
                        {r.row}
                      </td>
                      <td className="jp-kana" style={{ padding: '8px 4px', fontSize: '0.96rem', whiteSpace: 'nowrap' }}>
                        {r.hLabel}
                      </td>
                      <td style={{ padding: '8px 4px', width: '25%' }}>
                        <div className="row-wrap" style={{ gap: 6, flexWrap: 'nowrap' }}>
                          <div className="progress-track" style={{ flex: 1, minWidth: 28 }}>
                            <div className="progress-fill" style={{ width: `${(r.hDone / r.hTotal) * 100}%` }} />
                          </div>
                          <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--ink-secondary)' }}>
                            {r.hDone}/{r.hTotal}
                          </span>
                        </div>
                      </td>
                      <td className="jp-kana" style={{ padding: '8px 4px', fontSize: '0.96rem', whiteSpace: 'nowrap' }}>
                        {r.kLabel}
                      </td>
                      <td style={{ padding: '8px 4px', width: '25%' }}>
                        <div className="row-wrap" style={{ gap: 6, flexWrap: 'nowrap' }}>
                          <div className="progress-track" style={{ flex: 1, minWidth: 28 }}>
                            <div className="progress-fill vermilion" style={{ width: `${(r.kDone / r.kTotal) * 100}%` }} />
                          </div>
                          <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--ink-secondary)' }}>
                            {r.kDone}/{r.kTotal}
                          </span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>

        {/* Right Editorial Rail */}
        <aside className="stack-md">
          {/* Daily Practice Actions */}
          <section className="surface stack-md" aria-labelledby="daily-goal-heading">
            <div className="row-between">
              <h3 id="daily-goal-heading">Aksi Latihan Hari Ini</h3>
              <span className="mono" style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--accent-indigo)' }}>
                {todayActions} / {state.settings.dailyGoal} aksi
              </span>
            </div>
            <div className="progress-track" style={{ height: 8 }}>
              <div
                className={`progress-fill${dailyActionPct >= 100 ? ' matcha' : ''}`}
                style={{ width: `${dailyActionPct}%` }}
              />
            </div>
            <p style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>
              {dailyActionPct >= 100
                ? 'Target latihan aksi harian tercapai! Padukan dengan Koto Focus untuk menjaga kualitas sesi.'
                : 'Ulasan flashcard, soal kuis, dan latihan goresan Writing Lab dihitung otomatis ke target aksi.'}
            </p>
            <div className="row-wrap">
              <Link to="/fokus" className="btn btn-secondary btn-sm">
                <Timer size={14} aria-hidden="true" />
                <span>Timer Fokus</span>
              </Link>
              <Link to="/liga" className="btn btn-secondary btn-sm">
                <Trophy size={14} aria-hidden="true" />
                <span>Study League</span>
              </Link>
            </div>
          </section>

          {/* Direct Practical Entry Points */}
          <section className="surface stack-sm" aria-labelledby="shortcuts-heading">
            <h3 id="shortcuts-heading" style={{ marginBottom: 4 }}>
              Ekosistem Belajar KotoMichi
            </h3>

            <Link to="/fokus" className="surface-subtle row-between" style={{ textDecoration: 'none', color: 'inherit' }}>
              <div className="row-wrap">
                <Timer size={17} color="var(--accent-vermilion)" aria-hidden="true" />
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>Koto Focus — Study Timer</div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
                    Pomodoro, Stopwatch &amp; 8 kategori belajar
                  </div>
                </div>
              </div>
              <ArrowRight size={15} color="var(--ink-muted)" aria-hidden="true" />
            </Link>

            <Link to="/liga" className="surface-subtle row-between" style={{ textDecoration: 'none', color: 'inherit' }}>
              <div className="row-wrap">
                <Trophy size={17} color="var(--accent-amber)" aria-hidden="true" />
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>Koto Study League</div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
                    {state.leagueProfile.optedIn
                      ? `Aktif sebagai ${state.leagueProfile.displayName} · ${state.leagueProfile.friends.length} teman`
                      : 'Kompetisi sehat opt-in (privasi terjaga)'}
                  </div>
                </div>
              </div>
              <ArrowRight size={15} color="var(--ink-muted)" aria-hidden="true" />
            </Link>

            <Link to="/menulis" className="surface-subtle row-between" style={{ textDecoration: 'none', color: 'inherit' }}>
              <div className="row-wrap">
                <PenTool size={17} color="var(--accent-vermilion)" aria-hidden="true" />
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>Kana Writing Lab</div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>Latihan menulis &amp; urutan goresan KanjiVG</div>
                </div>
              </div>
              <ArrowRight size={15} color="var(--ink-muted)" aria-hidden="true" />
            </Link>

            <Link to="/kosakata" className="surface-subtle row-between" style={{ textDecoration: 'none', color: 'inherit' }}>
              <div className="row-wrap">
                <BookOpen size={17} color="var(--accent-amber)" aria-hidden="true" />
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>Kosakata ({VOCABULARY_ITEMS.length} Kata · 10 Unit)</div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
                    {stats.vocabStudied}/{VOCABULARY_ITEMS.length} aktif di SRS · {state.favoriteVocabIds.length} favorit
                  </div>
                </div>
              </div>
              <ArrowRight size={15} color="var(--ink-muted)" aria-hidden="true" />
            </Link>

            <Link to="/percakapan" className="surface-subtle row-between" style={{ textDecoration: 'none', color: 'inherit' }}>
              <div className="row-wrap">
                <MessageSquare size={17} color="var(--accent-indigo)" aria-hidden="true" />
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>Percakapan &amp; Tata Bahasa</div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
                    {DIALOGUE_SCENARIOS.length} dialog, {GRAMMAR_POINTS.length} tata bahasa &amp; Builder
                  </div>
                </div>
              </div>
              <ArrowRight size={15} color="var(--ink-muted)" aria-hidden="true" />
            </Link>

            <Link to="/budaya" className="surface-subtle row-between" style={{ textDecoration: 'none', color: 'inherit' }}>
              <div className="row-wrap">
                <Globe2 size={17} color="var(--accent-matcha)" aria-hidden="true" />
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>Japanese Culture Academy</div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
                    {stats.cultureDone}/{CULTURE_TOPICS.length} artikel · {stats.simsDone}/{CULTURE_SIMULATIONS.length} simulasi
                  </div>
                </div>
              </div>
              <ArrowRight size={15} color="var(--ink-muted)" aria-hidden="true" />
            </Link>

            <Link to="/jalur" className="surface-subtle row-between" style={{ textDecoration: 'none', color: 'inherit' }}>
              <div className="row-wrap">
                <Compass size={17} color="var(--accent-indigo)" aria-hidden="true" />
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>Jalur Belajar Terstruktur</div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
                    Peta bertahap dari nol hingga siap hidup di Jepang
                  </div>
                </div>
              </div>
              <ArrowRight size={15} color="var(--ink-muted)" aria-hidden="true" />
            </Link>
          </section>
        </aside>
      </div>
    </div>
  );
};
