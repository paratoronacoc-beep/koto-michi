import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Timer } from 'lucide-react';
import { getFlameRank, resolveFlameState, type StreakSummary } from '../services/streak';
import { formatDateKeyId, formatDurationId } from '../services/dateUtils';
import { StreakFlameEmblem, StreakMiniFlame } from './StreakFlameEmblem';

interface StreakHeroCardProps {
  streakSummary: StreakSummary;
  timeZone: string;
  unlockedAchievementsCount: number;
  totalAchievementsCount: number;
}

export const StreakHeroCard: React.FC<StreakHeroCardProps> = ({
  streakSummary,
  timeZone,
  unlockedAchievementsCount,
  totalAchievementsCount,
}) => {
  const flameState = resolveFlameState(
    streakSummary.currentStreak,
    streakSummary.todayQualified,
    streakSummary.todayFocusedSeconds,
  );
  const rank = getFlameRank(streakSummary.currentStreak);
  const remainingMinutes = Math.max(
    1,
    streakSummary.targetMinutes - streakSummary.todayFocusedMinutes,
  );

  return (
    <section
      className={`streak-hero stack-md${flameState === 'blazing' ? ' is-blazing' : ''}`}
      aria-labelledby="streak-hero-heading"
    >
      <div className="streak-hero-ribbon" aria-hidden="true" />

      {/* Top Stage: Prominent Living Flame Centerpiece + Daily Fuel Gauge */}
      <div className="streak-hero-stage">
        {/* Left: Medallion + Streak Numeral + Rank Stamp */}
        <div className="streak-focal-group">
          <StreakFlameEmblem
            currentStreak={streakSummary.currentStreak}
            todayProgressPct={streakSummary.todayProgressPct}
            todayQualified={streakSummary.todayQualified}
            todayFocusedSeconds={streakSummary.todayFocusedSeconds}
            size={104}
          />

          <div className="stack-sm" style={{ gap: 6, minWidth: 0, flex: 1 }}>
            <div className="row-wrap" style={{ gap: 8, alignItems: 'center' }}>
              <span
                style={{
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.09em',
                  color: 'var(--ink-muted)',
                }}
              >
                CURRENT STREAK · {timeZone}
              </span>
              <span className="streak-rank-stamp" title={`Peringkat Api: ${rank.label}`}>
                <span className="jp">{rank.jp}</span>
                <span>{rank.label}</span>
              </span>
            </div>

            <div className="streak-number-row">
              <h2 id="streak-hero-heading" className="streak-count-value">
                {streakSummary.currentStreak}
              </h2>
              <span className="streak-unit-label">HARI</span>
            </div>

            <div className={`streak-status-pill ${flameState}`} role="status">
              <span className="streak-live-dot" aria-hidden="true" />
              <span>
                {flameState === 'blazing'
                  ? `Api Menyala Penuh · Target ${streakSummary.targetMinutes}m Tercapai`
                  : flameState === 'kindling'
                    ? `Api Menyala · ${remainingMinutes} menit lagi untuk kunci hari ini`
                    : `Siap Dinyalakan · Capai ${streakSummary.targetMinutes} menit fokus hari ini`}
              </span>
            </div>
          </div>
        </div>

        {/* Right: Daily Focus Fuel Bar + Telemetry + Action CTA */}
        <div className="streak-fuel-card">
          <div className="row-between" style={{ gap: 8 }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--ink-primary)' }}>
              Bahan Bakar Fokus Hari Ini
            </span>
            <span
              className="mono"
              style={{
                fontSize: '0.84rem',
                fontWeight: 800,
                color: streakSummary.todayQualified
                  ? 'var(--accent-matcha)'
                  : 'var(--accent-vermilion)',
              }}
            >
              {formatDurationId(streakSummary.todayFocusedSeconds)} / {streakSummary.targetMinutes}m (
              {streakSummary.todayProgressPct}%)
            </span>
          </div>

          <div
            className="streak-fuel-track"
            role="progressbar"
            aria-valuenow={streakSummary.todayProgressPct}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Progres target fokus harian"
          >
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

          {streakSummary.todayQualified ? (
            <div
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: 7,
                fontSize: '0.79rem',
                color: 'var(--accent-matcha)',
                lineHeight: 1.45,
              }}
            >
              <CheckCircle2 size={15} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
              <span>
                Target harian terpenuhi! Konsistensi Anda hari ini telah tercatat secara sah.
              </span>
            </div>
          ) : (
            <div className="row-between" style={{ gap: 8, flexWrap: 'wrap' }}>
              <span style={{ fontSize: '0.74rem', color: 'var(--ink-secondary)' }}>
                Dihitung dari sesi belajar nyata, bukan sekadar membuka halaman.
              </span>
              <Link to="/fokus" className="btn btn-vermilion btn-sm">
                <Timer size={14} aria-hidden="true" />
                <span>Nyalakan Streak</span>
                <ArrowRight size={13} aria-hidden="true" />
              </Link>
            </div>
          )}

          <div className="streak-telemetry-row">
            <div className="streak-telemetry-item">
              <span className="streak-telemetry-label">Rekor</span>
              <span className="streak-telemetry-val mono">{streakSummary.longestStreak} hari</span>
            </div>
            <div className="streak-telemetry-item">
              <span className="streak-telemetry-label">Hari Aktif</span>
              <span className="streak-telemetry-val mono">{streakSummary.totalActiveDays} hari</span>
            </div>
            <div className="streak-telemetry-item">
              <span className="streak-telemetry-label">Terakhir Belajar</span>
              <span className="streak-telemetry-val">
                {streakSummary.lastStudyDateKey
                  ? formatDateKeyId(streakSummary.lastStudyDateKey)
                  : 'Belum ada'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Connected Weekly Ritual Stamp Track (Mon–Sun) */}
      <div className="stack-sm" style={{ paddingTop: 4 }}>
        <div className="row-between" style={{ flexWrap: 'wrap', gap: 8 }}>
          <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--ink-secondary)' }}>
            Jejak Api Minggu Ini (Senin–Minggu)
          </span>
          <Link to="/progres" className="btn btn-ghost btn-sm" style={{ minHeight: 28, fontSize: '0.76rem' }}>
            <span>
              Statistik &amp; {unlockedAchievementsCount}/{totalAchievementsCount} Pencapaian
            </span>
            <ArrowRight size={13} aria-hidden="true" />
          </Link>
        </div>

        <div className="streak-week-rail" role="list" aria-label="Kalender aktivitas minggu ini">
          {streakSummary.weeklyCalendar.map((day, idx) => {
            const prevDay = idx > 0 ? streakSummary.weeklyCalendar[idx - 1] : null;
            const linkLit =
              Boolean(prevDay && prevDay.status === 'completed') &&
              (day.status === 'completed' || day.status === 'today');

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
                role="listitem"
                className={`streak-day-node ${day.status}${linkLit ? ' link-lit' : ''}`}
                style={{ animationDelay: `${idx * 45}ms` }}
                title={`${day.dayName} (${day.dateKey}): ${day.focusedMinutes} menit`}
              >
                <div className="streak-day-stamp">
                  {day.status === 'completed' ? (
                    <StreakMiniFlame active size={22} />
                  ) : day.status === 'today' ? (
                    <span
                      className="mono"
                      style={{
                        fontSize: '0.72rem',
                        fontWeight: 800,
                        color: 'var(--accent-vermilion)',
                      }}
                    >
                      {day.focusedMinutes > 0 ? `${day.focusedMinutes}m` : `${streakSummary.todayProgressPct}%`}
                    </span>
                  ) : day.status === 'partial' ? (
                    <span
                      className="mono"
                      style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--accent-amber)' }}
                    >
                      {day.focusedMinutes}m
                    </span>
                  ) : (
                    <span style={{ color: 'var(--ink-muted)', fontSize: '0.8rem' }}>·</span>
                  )}
                </div>
                <span className="streak-day-short">{day.dayShort}</span>
                <span className="streak-day-sub">{statusLabel}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
