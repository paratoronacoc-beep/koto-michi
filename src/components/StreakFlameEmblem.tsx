import React, { useId, useState } from 'react';
import { resolveFlameState } from '../services/streak';

interface StreakFlameEmblemProps {
  currentStreak: number;
  todayProgressPct: number;
  todayQualified: boolean;
  todayFocusedSeconds: number;
  size?: number;
  interactive?: boolean;
  autoBurst?: boolean;
}

export const StreakFlameEmblem: React.FC<StreakFlameEmblemProps> = ({
  currentStreak,
  todayProgressPct,
  todayQualified,
  todayFocusedSeconds,
  size = 96,
  interactive = true,
  autoBurst = false,
}) => {
  const uid = useId().replace(/:/g, '');
  const [burstCount, setBurstCount] = useState(autoBurst ? 1 : 0);

  const flameState = resolveFlameState(currentStreak, todayQualified, todayFocusedSeconds);
  const clampedPct = Math.max(0, Math.min(100, todayProgressPct));

  // Outer SVG daily progress ring geometry (viewBox 120x120)
  const ringR = 52;
  const circumference = 2 * Math.PI * ringR;
  const displayPct = flameState === 'ready' ? 8 : Math.max(6, clampedPct);
  const dashOffset = circumference * (1 - displayPct / 100);

  const triggerBurst = () => {
    if (!interactive) return;
    setBurstCount((c) => c + 1);
  };

  const outerGradId = `km-flame-outer-${uid}`;
  const midGradId = `km-flame-mid-${uid}`;
  const coreGradId = `km-flame-core-${uid}`;
  const ringGradId = `km-ring-grad-${uid}`;
  const haloGradId = `km-halo-grad-${uid}`;

  return (
    <button
      type="button"
      className={`streak-emblem-btn streak-state-${flameState}`}
      style={{ width: size, height: size }}
      onClick={triggerBurst}
      aria-label={
        flameState === 'blazing'
          ? `Api streak menyala penuh, ${currentStreak} hari berturut-turut, target hari ini tercapai`
          : flameState === 'kindling'
            ? `Api streak ${currentStreak} hari, progres fokus hari ini ${clampedPct} persen`
            : 'Api streak siap dinyalakan hari ini'
      }
      title={interactive ? 'Klik untuk menyalakan percikan api' : undefined}
    >
      {/* Radiating ignition ring on click or completion */}
      {burstCount > 0 && (
        <span key={burstCount} className="streak-ignite-ripple" aria-hidden="true" />
      )}

      <svg
        width={size}
        height={size}
        viewBox="0 0 120 120"
        className={`streak-emblem-svg${burstCount > 0 ? ' has-burst' : ''}`}
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={haloGradId} cx="50%" cy="56%" r="48%">
            {flameState === 'blazing' ? (
              <>
                <stop offset="0%" stopColor="#ff9f2e" stopOpacity="0.46" />
                <stop offset="55%" stopColor="#e24724" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#e24724" stopOpacity="0" />
              </>
            ) : flameState === 'kindling' ? (
              <>
                <stop offset="0%" stopColor="#f59e36" stopOpacity="0.34" />
                <stop offset="60%" stopColor="#c94528" stopOpacity="0.12" />
                <stop offset="100%" stopColor="#c94528" stopOpacity="0" />
              </>
            ) : (
              <>
                <stop offset="0%" stopColor="#d96b38" stopOpacity="0.22" />
                <stop offset="65%" stopColor="#b8372a" stopOpacity="0.06" />
                <stop offset="100%" stopColor="#b8372a" stopOpacity="0" />
              </>
            )}
          </radialGradient>

          <linearGradient id={outerGradId} x1="50%" y1="100%" x2="50%" y2="0%">
            {flameState === 'ready' ? (
              <>
                <stop offset="0%" stopColor="#b8372a" stopOpacity="0.38" />
                <stop offset="100%" stopColor="#e67a35" stopOpacity="0.18" />
              </>
            ) : (
              <>
                <stop offset="0%" stopColor="#b8291d" />
                <stop offset="48%" stopColor="#e24a23" />
                <stop offset="100%" stopColor="#ff8c26" />
              </>
            )}
          </linearGradient>

          <linearGradient id={midGradId} x1="50%" y1="100%" x2="50%" y2="0%">
            <stop offset="0%" stopColor="#f27a1a" />
            <stop offset="55%" stopColor="#ffae2e" />
            <stop offset="100%" stopColor="#ffe169" />
          </linearGradient>

          <linearGradient id={coreGradId} x1="50%" y1="100%" x2="50%" y2="0%">
            <stop offset="0%" stopColor="#ffe89c" />
            <stop offset="100%" stopColor="#fffaf0" />
          </linearGradient>

          <linearGradient id={ringGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            {flameState === 'blazing' ? (
              <>
                <stop offset="0%" stopColor="#2f8556" />
                <stop offset="55%" stopColor="#e26b24" />
                <stop offset="100%" stopColor="#f5b335" />
              </>
            ) : (
              <>
                <stop offset="0%" stopColor="#c13c2f" />
                <stop offset="100%" stopColor="#f29b30" />
              </>
            )}
          </linearGradient>
        </defs>

        {/* Ambient Warm Glow Halo */}
        <circle cx="60" cy="60" r="50" fill={`url(#${haloGradId})`} className="streak-halo-pulse" />

        {/* Medallion Track Background */}
        <circle
          cx="60"
          cy="60"
          r={ringR}
          fill="none"
          stroke="var(--border-strong)"
          strokeOpacity="0.34"
          strokeWidth="5.5"
          strokeDasharray={flameState === 'ready' ? '4 5' : undefined}
        />

        {/* Animated Circular Daily Focus Progress Arc */}
        <circle
          cx="60"
          cy="60"
          r={ringR}
          fill="none"
          stroke={`url(#${ringGradId})`}
          strokeWidth="5.5"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          transform="rotate(-90 60 60)"
          className="streak-ring-progress"
        />

        {/* Subtle Inner Medallion Seal Line */}
        <circle
          cx="60"
          cy="60"
          r="43"
          fill="none"
          stroke={flameState === 'blazing' ? '#f09c38' : 'var(--border-hairline)'}
          strokeOpacity={flameState === 'blazing' ? '0.45' : '0.65'}
          strokeWidth="1"
        />

        {/* Hearth Base Glow Line */}
        <ellipse
          cx="60"
          cy="89"
          rx={flameState === 'blazing' ? 19 : 14}
          ry="3.2"
          fill={flameState === 'ready' ? '#c13c2f' : '#f28729'}
          opacity={flameState === 'blazing' ? 0.36 : 0.22}
          className="streak-base-glow"
        />

        {/* Multi-Layer Living Vector Flame */}
        <g key={`flame-pop-${burstCount}`} className={burstCount > 0 ? 'streak-flame-burst' : undefined}>
          {/* Layer 1: Outer Flame Tongue */}
          <path
            className="streak-flame-outer"
            fill={`url(#${outerGradId})`}
            stroke={flameState === 'ready' ? '#c13c2f' : 'none'}
            strokeOpacity={flameState === 'ready' ? '0.55' : '0'}
            strokeWidth={flameState === 'ready' ? '1.6' : '0'}
            strokeDasharray={flameState === 'ready' ? '3 2.5' : undefined}
            d="M60 22
               C64 33, 78 41, 82 56
               C86 70, 77 87, 60 88
               C43 87, 34 71, 38 56
               C41 44, 49 38, 51 31
               C53 38, 57 39, 57 32
               C57 27, 58.5 24, 60 22 Z"
          />

          {/* Layer 2: Golden Mid Tongue (full for kindling/blazing, warm pilot ember for ready) */}
          {flameState === 'ready' ? (
            <path
              className="streak-pilot-ember"
              fill={`url(#${midGradId})`}
              d="M60 61
                 C64 67, 69 72, 69 78
                 C69 83.5, 65 87, 60 87
                 C55 87, 51 83.5, 51 78
                 C51 72, 56 67, 60 61 Z"
            />
          ) : (
            <path
              className="streak-flame-mid"
              fill={`url(#${midGradId})`}
              d="M60 39
                 C65 48, 73 55, 74 66
                 C75 77, 69 86, 60 86.5
                 C51 86, 45 77, 46 66
                 C47 56, 54 50, 56 44
                 C58 48, 59 45, 60 39 Z"
            />
          )}

          {/* Layer 3: Luminous Inner Core */}
          <path
            className="streak-flame-core"
            fill={`url(#${coreGradId})`}
            d={
              flameState === 'ready'
                ? 'M60 71 C62.5 75, 64.5 78, 64.5 81 C64.5 84, 62.5 85.5, 60 85.5 C57.5 85.5, 55.5 84, 55.5 81 C55.5 78, 57.5 75, 60 71 Z'
                : 'M60 56 C64 63, 67 69, 66.5 76 C66 82, 63.5 85, 60 85 C56.5 85, 54 82, 53.5 76 C53 69, 56 63, 60 56 Z'
            }
          />
        </g>

        {/* Floating Glowing Micro-Ember Sparks */}
        <g className="streak-sparks">
          <circle
            cx="47"
            cy="37"
            r={flameState === 'blazing' ? 2.4 : 1.8}
            fill="#ffbe42"
            className="streak-ember streak-ember-1"
          />
          <circle
            cx="74"
            cy="41"
            r={flameState === 'blazing' ? 2.2 : 1.6}
            fill="#ff7b2e"
            className="streak-ember streak-ember-2"
          />
          <circle
            cx="61"
            cy="26"
            r={flameState === 'blazing' ? 2.0 : 1.5}
            fill="#ffe580"
            className="streak-ember streak-ember-3"
          />
          {flameState === 'blazing' && (
            <circle
              cx="53"
              cy="28"
              r="1.7"
              fill="#ff9636"
              className="streak-ember streak-ember-4"
            />
          )}
        </g>
      </svg>
    </button>
  );
};

/** Compact animated SVG flame icon for nav pills, weekly completed stamps, and inline indicators */
export const StreakMiniFlame: React.FC<{ active: boolean; size?: number }> = ({
  active,
  size = 18,
}) => {
  const uid = useId().replace(/:/g, '');
  const gradId = `km-mini-flame-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      className={`streak-mini-flame${active ? ' is-active' : ''}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="50%" y1="100%" x2="50%" y2="0%">
          <stop offset="0%" stopColor={active ? '#c13222' : '#9c8e82'} />
          <stop offset="55%" stopColor={active ? '#ef6824' : '#b8aa9e'} />
          <stop offset="100%" stopColor={active ? '#ffca45' : '#cfc5bc'} />
        </linearGradient>
      </defs>
      <path
        className="streak-mini-outer"
        fill={`url(#${gradId})`}
        d="M12.3 2.4C13.5 5.4 17.4 7.7 18.4 11.7C19.3 15.6 16.9 20.6 12 20.8C7.1 20.6 4.7 15.8 5.7 11.8C6.4 9 8.4 7.4 9.1 5.6C9.6 7.4 10.9 7.6 11 5.6C11 4.2 11.6 3.1 12.3 2.4Z"
      />
      <path
        className="streak-mini-core"
        fill={active ? '#fff3c4' : '#efe9df'}
        d="M12 11.2C13.4 13.4 14.5 15.1 14.3 17.2C14.1 19 13.1 19.9 12 19.9C10.9 19.9 9.9 19 9.7 17.2C9.5 15.1 10.6 13.4 12 11.2Z"
      />
    </svg>
  );
};
