import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Flame,
  Pause,
  Play,
  RotateCcw,
  Square,
  Trash2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { StudyCategoryId, StudySession, TimerMode } from '../types';
import {
  finalizeTimerSnapshot,
  getSnapshotElapsedMs,
  pauseTimerSnapshot,
  POMODORO_PRESETS,
  resumeTimerSnapshot,
  startTimerSnapshot,
  STUDY_CATEGORIES,
} from '../services/timer';
import { formatDateKeyId, formatDurationId } from '../services/dateUtils';
import { StreakFlameEmblem, StreakMiniFlame } from '../components/StreakFlameEmblem';

const MOTIVATIONAL_QUOTES = [
  { jp: '継続は力なり', romaji: 'Keizoku wa chikara nari', id: 'Konsistensi adalah kekuatan sejati.' },
  { jp: '千里の道も一歩から', romaji: 'Senri no michi mo ippo kara', id: 'Perjalanan seribu mil dimulai dari satu langkah.' },
  { jp: '七転び八起き', romaji: 'Nanakorobi yaoki', id: 'Jatuh tujuh kali, bangkit delapan kali.' },
  { jp: '日々是好日', romaji: 'Nichinichi kore kōjitsu', id: 'Setiap hari adalah hari yang baik untuk belajar.' },
];

function formatClock(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  return hrs > 0 ? `${pad(hrs)}:${pad(mins)}:${pad(secs)}` : `${pad(mins)}:${pad(secs)}`;
}

export const FocusTimerPage: React.FC = () => {
  const {
    state,
    streakSummary,
    saveStudySession,
    deleteStudySession,
    setActiveTimerSnapshot,
    setLastVisited,
  } = useApp();

  const snapshot = state.activeTimerSnapshot;

  const [mode, setMode] = useState<TimerMode>(snapshot?.mode ?? 'pomodoro');
  const [category, setCategory] = useState<StudyCategoryId>(snapshot?.category ?? 'vocabulary');
  const [pomodoroMinutes, setPomodoroMinutes] = useState<number>(
    snapshot && snapshot.plannedDurationSeconds > 0
      ? Math.round(snapshot.plannedDurationSeconds / 60)
      : 25,
  );
  const [customMinutes, setCustomMinutes] = useState<string>('20');
  const [nowMs, setNowMs] = useState<number>(() => Date.now());
  const [completedSummary, setCompletedSummary] = useState<StudySession | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const lastInteractionRef = useRef<number>(0);
  const snapshotRef = useRef(snapshot);

  useEffect(() => {
    snapshotRef.current = snapshot;
  }, [snapshot]);

  useEffect(() => {
    lastInteractionRef.current = Date.now();
    setLastVisited('/fokus', 'Koto Focus — Study Timer');
  }, [setLastVisited]);

  // Smooth display ticker (purely updates UI; duration is ALWAYS computed from timestamps!)
  useEffect(() => {
    if (!snapshot || snapshot.status !== 'running') return;
    const interval = setInterval(() => {
      const currentNow = Date.now();
      setNowMs(currentNow);

      // Auto-complete Pomodoro when elapsed reaches target
      const active = snapshotRef.current;
      if (active && active.status === 'running' && active.mode === 'pomodoro') {
        const elapsedSec = getSnapshotElapsedMs(active, currentNow) / 1000;
        if (elapsedSec >= active.plannedDurationSeconds) {
          const finished = finalizeTimerSnapshot(active, true, currentNow);
          if (finished) {
            saveStudySession(finished);
            setCompletedSummary(finished);
          } else {
            setActiveTimerSnapshot(null);
          }
        }
      }

      // Reasonable idle detection (only pauses after configured idle minutes, e.g. 10 min)
      const idleLimitMin = state.settings.timerIdleMinutes;
      if (active && active.status === 'running' && idleLimitMin > 0) {
        const idleMs = currentNow - lastInteractionRef.current;
        if (idleMs >= idleLimitMin * 60 * 1000) {
          setActiveTimerSnapshot(pauseTimerSnapshot(active, 'idle', currentNow));
        }
      }
    }, 500);
    return () => clearInterval(interval);
  }, [snapshot, saveStudySession, setActiveTimerSnapshot, state.settings.timerIdleMinutes]);

  // Track user interaction timestamps for non-intrusive idle detection
  useEffect(() => {
    const bump = () => {
      lastInteractionRef.current = Date.now();
    };
    window.addEventListener('pointerdown', bump, { passive: true });
    window.addEventListener('keydown', bump, { passive: true });
    window.addEventListener('scroll', bump, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', bump);
      window.removeEventListener('keydown', bump);
      window.removeEventListener('scroll', bump);
    };
  }, []);

  // Anti-background inflation: pause automatically when tab becomes hidden
  useEffect(() => {
    if (!state.settings.pauseOnHiddenTab) return;
    const onVisibilityChange = () => {
      const active = snapshotRef.current;
      if (document.hidden && active && active.status === 'running') {
        const paused = pauseTimerSnapshot(active, 'background', Date.now());
        setActiveTimerSnapshot(paused);
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => document.removeEventListener('visibilitychange', onVisibilityChange);
  }, [state.settings.pauseOnHiddenTab, setActiveTimerSnapshot]);

  const elapsedMs = snapshot ? getSnapshotElapsedMs(snapshot, nowMs) : 0;
  const elapsedSeconds = Math.floor(elapsedMs / 1000);

  const activeMode = snapshot?.mode ?? mode;
  const activeCategory = snapshot?.category ?? category;
  const plannedSeconds =
    snapshot?.mode === 'pomodoro'
      ? snapshot.plannedDurationSeconds
      : mode === 'pomodoro'
        ? pomodoroMinutes * 60
        : 0;

  const displaySeconds =
    activeMode === 'pomodoro'
      ? Math.max(0, plannedSeconds - elapsedSeconds)
      : elapsedSeconds;

  const ringProgress = useMemo(() => {
    if (activeMode === 'pomodoro' && plannedSeconds > 0) {
      return Math.min(1, elapsedSeconds / plannedSeconds);
    }
    // For stopwatch / open session, fill ring against daily focus goal
    const goalSec = Math.max(60, state.settings.dailyFocusMinutesGoal * 60);
    return Math.min(1, elapsedSeconds / goalSec);
  }, [activeMode, plannedSeconds, elapsedSeconds, state.settings.dailyFocusMinutesGoal]);

  const quote = MOTIVATIONAL_QUOTES[state.studySessions.length % MOTIVATIONAL_QUOTES.length];

  const handleStart = () => {
    lastInteractionRef.current = Date.now();
    setCompletedSummary(null);
    const snap = startTimerSnapshot(mode, category, pomodoroMinutes, state.settings.timeZone);
    setNowMs(snap.startedAtMs);
    setActiveTimerSnapshot(snap);
  };

  const handlePause = () => {
    if (!snapshot) return;
    const now = Date.now();
    setNowMs(now);
    setActiveTimerSnapshot(pauseTimerSnapshot(snapshot, 'manual', now));
  };

  const handleResume = () => {
    if (!snapshot) return;
    const now = Date.now();
    lastInteractionRef.current = now;
    setNowMs(now);
    setActiveTimerSnapshot(resumeTimerSnapshot(snapshot, now));
  };

  const handleFinish = () => {
    if (!snapshot) return;
    const now = Date.now();
    const finished = finalizeTimerSnapshot(snapshot, true, now);
    if (finished) {
      saveStudySession(finished);
      setCompletedSummary(finished);
    } else {
      setActiveTimerSnapshot(null);
    }
  };

  const handleReset = () => {
    setActiveTimerSnapshot(null);
    setCompletedSummary(null);
  };

  const applyCustomPomodoro = () => {
    const parsed = parseInt(customMinutes, 10);
    if (!Number.isNaN(parsed) && parsed >= 1 && parsed <= 180) {
      setPomodoroMinutes(parsed);
    }
  };

  const radius = 104;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - ringProgress);

  const categoryLabel =
    STUDY_CATEGORIES.find((c) => c.id === activeCategory)?.label ?? activeCategory;

  return (
    <div className="stack-lg">
      <header className="page-header">
        <div>
          <div className="page-kicker">
            <span className="jp">集中タイマー</span> · Timestamp-Accurate Focus Tracker
          </div>
          <h1>Koto Focus — Study Timer</h1>
          <p className="page-lead">
            Catat waktu belajar bahasa Jepang Anda secara akurat berdasarkan timestamp nyata. Timer otomatis jeda ketika tab disembunyikan agar data statistik, streak, dan liga tetap jujur.
          </p>
        </div>

        <div className="surface-subtle stack-sm" style={{ minWidth: 245, gap: 6 }}>
          <div className="row-between">
            <span className="row" style={{ gap: 5, fontSize: '0.78rem', fontWeight: 700 }}>
              <StreakMiniFlame
                active={streakSummary.currentStreak > 0 || streakSummary.todayFocusedSeconds > 0}
                size={16}
              />
              <span>Target Harian ({streakSummary.todayKey})</span>
            </span>
            <span className="mono" style={{ fontSize: '0.82rem', fontWeight: 800, color: streakSummary.todayQualified ? 'var(--accent-matcha)' : 'var(--accent-vermilion)' }}>
              {streakSummary.todayFocusedMinutes}/{streakSummary.targetMinutes}m
            </span>
          </div>
          <div className="streak-fuel-track" style={{ height: 9 }}>
            <div
              className={`streak-fuel-fill${streakSummary.todayQualified ? ' qualified' : ''}`}
              style={{
                width: `${
                  streakSummary.todayFocusedSeconds > 0
                    ? Math.max(4, streakSummary.todayProgressPct)
                    : 0
                }%`,
              }}
            />
          </div>
          <div className="row-between" style={{ fontSize: '0.74rem', color: 'var(--ink-muted)' }}>
            <span>Streak: <strong className="mono">{streakSummary.currentStreak} hari</strong></span>
            <span>Zona: {state.settings.timeZone}</span>
          </div>
        </div>
      </header>

      {/* Celebratory Streak Completion Banner */}
      {completedSummary && (
        <section
          className={`streak-hero${streakSummary.todayQualified ? ' is-blazing' : ''}`}
          role="status"
          aria-live="polite"
        >
          <div className="streak-hero-ribbon" aria-hidden="true" />
          <div className="row-wrap" style={{ alignItems: 'center', gap: 18 }}>
            <StreakFlameEmblem
              currentStreak={streakSummary.currentStreak}
              todayProgressPct={streakSummary.todayProgressPct}
              todayQualified={streakSummary.todayQualified}
              todayFocusedSeconds={streakSummary.todayFocusedSeconds}
              size={74}
              autoBurst
            />
            <div className="stack-sm" style={{ flex: 1, minWidth: 220 }}>
              <div className="row-wrap" style={{ gap: 6 }}>
                <CheckCircle2 size={18} color="var(--accent-matcha)" aria-hidden="true" />
                <h2 style={{ fontSize: '1.15rem', color: 'var(--accent-matcha)' }}>
                  Sesi Belajar Selesai &amp; Tersimpan!
                </h2>
              </div>
              <div className="row-wrap" style={{ fontSize: '0.88rem' }}>
                <span className="tag tag-matcha">Durasi: {formatDurationId(completedSummary.focusedSeconds)}</span>
                <span className="tag">
                  Kategori: {STUDY_CATEGORIES.find((c) => c.id === completedSummary.category)?.label}
                </span>
                <span className="tag tag-indigo">
                  Total hari ini: {streakSummary.todayFocusedMinutes}/{streakSummary.targetMinutes}m
                </span>
                <span className="tag tag-vermilion">
                  Streak saat ini: {streakSummary.currentStreak} hari
                </span>
              </div>
              <div className="row-wrap" style={{ marginTop: 4 }}>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => setCompletedSummary(null)}
                >
                  Lanjut Sesi Baru
                </button>
                <Link to="/progres" className="btn btn-secondary btn-sm">
                  Lihat Statistik Belajar
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Background / Idle Pause Alert */}
      {snapshot?.status === 'paused' && snapshot.pausedReason && snapshot.pausedReason !== 'manual' && (
        <div className="callout amber" role="alert">
          <AlertTriangle size={18} color="var(--accent-amber)" style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
          <div className="stack-sm" style={{ flex: 1, fontSize: '0.88rem' }}>
            <strong>
              {snapshot.pausedReason === 'background'
                ? 'Timer dijeda otomatis saat tab berada di latar belakang.'
                : `Timer dijeda otomatis setelah ${state.settings.timerIdleMinutes} menit tanpa aktivitas.`}
            </strong>
            <span>Waktu di latar belakang tidak dihitung. Tekan Lanjutkan jika Anda sudah kembali belajar.</span>
          </div>
        </div>
      )}

      <div className="editorial-split">
        {/* Left: Calm Focus Studio Dial */}
        <section className="surface stack-lg" style={{ alignItems: 'center', textAlign: 'center', padding: '28px 20px' }}>
          {/* Mode Switcher (locked while active session exists to prevent mid-session mismatch) */}
          <div className="segmented" role="tablist" aria-label="Mode Study Timer">
            {([
              { id: 'pomodoro' as TimerMode, label: 'Pomodoro' },
              { id: 'stopwatch' as TimerMode, label: 'Stopwatch' },
              { id: 'open' as TimerMode, label: 'Sesi Bebas (Open)' },
            ]).map((m) => (
              <button
                key={m.id}
                type="button"
                role="tab"
                aria-selected={activeMode === m.id}
                disabled={Boolean(snapshot)}
                className={`segmented-btn${activeMode === m.id ? ' active' : ''}`}
                onClick={() => setMode(m.id)}
              >
                {m.label}
              </button>
            ))}
          </div>

          {/* Pomodoro Preset Selector */}
          {activeMode === 'pomodoro' && !snapshot && (
            <div className="row-wrap" style={{ justifyContent: 'center' }}>
              {POMODORO_PRESETS.map((min) => (
                <button
                  key={min}
                  type="button"
                  className={`btn btn-sm ${pomodoroMinutes === min ? 'btn-primary' : 'btn-secondary'}`}
                  onClick={() => setPomodoroMinutes(min)}
                >
                  {min} menit
                </button>
              ))}
              <div className="row-wrap" style={{ gap: 6 }}>
                <label className="sr-only" htmlFor="custom-pomodoro-input">
                  Durasi kustom (menit)
                </label>
                <input
                  id="custom-pomodoro-input"
                  type="number"
                  min={1}
                  max={180}
                  className="input"
                  style={{ width: 76, minHeight: 34, padding: '4px 8px', fontSize: '0.82rem' }}
                  value={customMinutes}
                  onChange={(e) => setCustomMinutes(e.target.value)}
                />
                <button type="button" className="btn btn-ghost btn-sm" onClick={applyCustomPomodoro}>
                  Atur Kustom
                </button>
              </div>
            </div>
          )}

          {/* Circular SVG Progress Ring + Large Tabular Clock */}
          <div style={{ position: 'relative', width: 244, height: 244, display: 'grid', placeItems: 'center' }}>
            <svg width="244" height="244" viewBox="0 0 244 244" aria-hidden="true">
              <circle
                cx="122"
                cy="122"
                r={radius}
                fill="none"
                stroke="var(--bg-subtle)"
                strokeWidth="10"
              />
              <circle
                cx="122"
                cy="122"
                r={radius}
                fill="none"
                stroke={
                  snapshot?.status === 'running'
                    ? 'var(--accent-indigo)'
                    : snapshot?.status === 'paused'
                      ? 'var(--accent-amber)'
                      : 'var(--border-strong)'
                }
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
                transform="rotate(-90 122 122)"
                style={{ transition: 'stroke-dashoffset 320ms ease' }}
              />
            </svg>

            <div style={{ position: 'absolute', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
              <span
                className={`tag ${
                  snapshot?.status === 'running'
                    ? 'tag-matcha'
                    : snapshot?.status === 'paused'
                      ? 'tag-amber'
                      : ''
                }`}
              >
                {snapshot?.status === 'running'
                  ? 'Sedang Fokus'
                  : snapshot?.status === 'paused'
                    ? 'Dijeda'
                    : 'Siap Mulai'}
              </span>
              <div
                id="focus-timer-readout"
                className="mono"
                style={{ fontSize: '2.75rem', fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.1 }}
              >
                {formatClock(displaySeconds)}
              </div>
              <span style={{ fontSize: '0.8rem', color: 'var(--ink-secondary)', fontWeight: 600 }}>
                {categoryLabel}
              </span>
            </div>
          </div>

          {/* Primary Controls */}
          <div className="row-wrap" style={{ justifyContent: 'center' }}>
            {!snapshot ? (
              <button
                id="btn-timer-start"
                type="button"
                className="btn btn-primary"
                style={{ minWidth: 168 }}
                onClick={handleStart}
              >
                <Play size={16} aria-hidden="true" />
                <span>Mulai Fokus</span>
              </button>
            ) : (
              <>
                {snapshot.status === 'running' ? (
                  <button id="btn-timer-pause" type="button" className="btn btn-secondary" onClick={handlePause}>
                    <Pause size={16} aria-hidden="true" />
                    <span>Jeda</span>
                  </button>
                ) : (
                  <button id="btn-timer-resume" type="button" className="btn btn-primary" onClick={handleResume}>
                    <Play size={16} aria-hidden="true" />
                    <span>Lanjutkan</span>
                  </button>
                )}

                <button
                  id="btn-timer-finish"
                  type="button"
                  className="btn btn-vermilion"
                  onClick={handleFinish}
                  disabled={elapsedSeconds < 1}
                >
                  <Square size={15} aria-hidden="true" />
                  <span>Selesai &amp; Simpan</span>
                </button>

                <button id="btn-timer-reset" type="button" className="btn btn-ghost" onClick={handleReset}>
                  <RotateCcw size={15} aria-hidden="true" />
                  <span>Reset</span>
                </button>
              </>
            )}
          </div>

          {/* Calm Japanese Motivation */}
          <div className="surface-subtle" style={{ width: '100%', maxWidth: 460 }}>
            <div className="jp" style={{ fontSize: '1.05rem', fontWeight: 700 }}>
              「{quote.jp}」
            </div>
            <div className="mono" style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
              {quote.romaji}
            </div>
            <div style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)', marginTop: 2 }}>
              {quote.id}
            </div>
          </div>
        </section>

        {/* Right: Study Category Selector & Transparent Session History */}
        <aside className="stack-md">
          <section className="surface stack-md">
            <div>
              <h3>Kategori Belajar</h3>
              <p style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)', marginTop: 2 }}>
                Waktu tiap kategori dicatat terpisah pada halaman Progres &amp; Statistik.
              </p>
            </div>
            <div className="row-wrap">
              {STUDY_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  disabled={Boolean(snapshot)}
                  className={`btn btn-sm ${activeCategory === cat.id ? 'btn-primary' : 'btn-secondary'}`}
                  onClick={() => setCategory(cat.id)}
                >
                  <span>{cat.label}</span>
                  <span className="jp" style={{ opacity: 0.78, fontSize: '0.72rem' }}>
                    {cat.jpLabel}
                  </span>
                </button>
              ))}
            </div>
          </section>

          <section className="surface stack-md" aria-labelledby="session-history-heading">
            <div className="row-between">
              <h3 id="session-history-heading">
                Riwayat Sesi ({state.studySessions.length})
              </h3>
              <span className="tag">
                <Clock size={12} aria-hidden="true" /> Terverifikasi Lokal
              </span>
            </div>

            {state.studySessions.length === 0 ? (
              <p className="surface-subtle" style={{ fontSize: '0.85rem', color: 'var(--ink-secondary)' }}>
                Belum ada sesi tercatat. Mulai timer di sebelah kiri — setelah selesai, sesi akan langsung masuk ke perhitungan streak, statistik kategori, dan Study League.
              </p>
            ) : (
              <div className="stack-sm" style={{ maxHeight: 360, overflowY: 'auto' }}>
                {state.studySessions.slice(0, 20).map((s) => {
                  const catName =
                    STUDY_CATEGORIES.find((c) => c.id === s.category)?.label ?? s.category;
                  const confirming = deleteConfirmId === s.id;
                  return (
                    <div key={s.id} className="surface-subtle row-between" style={{ flexWrap: 'wrap' }}>
                      <div>
                        <div className="row-wrap" style={{ gap: 6 }}>
                          <strong style={{ fontSize: '0.88rem' }}>{catName}</strong>
                          <span className="tag" style={{ fontSize: '0.68rem', padding: '1px 6px' }}>
                            {s.mode}
                          </span>
                        </div>
                        <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
                          {formatDateKeyId(s.dateKey)} ·{' '}
                          <strong className="mono" style={{ color: 'var(--ink-primary)' }}>
                            {formatDurationId(s.focusedSeconds)}
                          </strong>
                        </div>
                      </div>

                      {!confirming ? (
                        <button
                          type="button"
                          className="btn btn-ghost btn-sm"
                          style={{ color: 'var(--ink-muted)' }}
                          onClick={() => setDeleteConfirmId(s.id)}
                          aria-label={`Hapus sesi ${catName}`}
                          title="Hapus sesi yang salah"
                        >
                          <Trash2 size={14} aria-hidden="true" />
                        </button>
                      ) : (
                        <div className="row-wrap">
                          <button
                            type="button"
                            className="btn btn-vermilion btn-sm"
                            onClick={() => {
                              deleteStudySession(s.id);
                              setDeleteConfirmId(null);
                            }}
                          >
                            Hapus
                          </button>
                          <button
                            type="button"
                            className="btn btn-ghost btn-sm"
                            onClick={() => setDeleteConfirmId(null)}
                          >
                            Batal
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            <div className="row-between" style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
              <span className="row-wrap" style={{ gap: 5 }}>
                <Flame size={14} color="var(--accent-vermilion)" aria-hidden="true" />
                Streak tercapai saat total hari ini ≥ {streakSummary.targetMinutes} menit
              </span>
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
};
