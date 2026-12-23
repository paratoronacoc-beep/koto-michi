import React, { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from 'lucide-react';
import { getStrokeData } from '../data/strokes';
import { getStrokeStartAndDirection } from '../services/writingEvaluator';

interface StrokeOrderPlayerProps {
  char: string;
  size?: number;
  compact?: boolean;
  showCredit?: boolean;
}

const SMALL_KANA_SET = new Set(['ゃ', 'ゅ', 'ょ', 'ぁ', 'ぃ', 'ぅ', 'ぇ', 'ぉ', 'っ', 'ャ', 'ュ', 'ョ', 'ァ', 'ィ', 'ゥ', 'ェ', 'ォ', 'ッ']);

const SingleGlyphStrokeSvg: React.FC<{
  glyph: string;
  size: number;
  // -1 = all completed, -2 = none drawn yet (ghost only), 0..N-1 = animate up to activeStep
  activeStep: number;
  showNumbers: boolean;
  strokeOffset?: number;
}> = ({ glyph, size, activeStep, showNumbers, strokeOffset = 0 }) => {
  const data = getStrokeData(glyph);

  const strokeMeta = useMemo(() => {
    if (!data) return [];
    return data.strokes.map((d) => getStrokeStartAndDirection(d));
  }, [data]);

  if (!data) {
    return (
      <div
        role="img"
        aria-label={`Referensi bentuk karakter ${glyph} (tanpa data urutan goresan KanjiVG)`}
        style={{
          width: size,
          height: size,
          display: 'grid',
          placeItems: 'center',
          border: '1px dashed var(--border-strong)',
          borderRadius: 10,
          background: 'var(--bg-canvas)',
          position: 'relative',
          flexShrink: 0,
        }}
      >
        <span className="jp-kyokasho" style={{ fontSize: size * 0.56, lineHeight: 1 }}>
          {glyph}
        </span>
      </div>
    );
  }

  return (
    <svg
      viewBox="0 0 109 109"
      width={size}
      height={size}
      role="img"
      aria-label={`Diagram urutan goresan ${glyph} (${data.strokes.length} goresan)`}
      style={{
        background: 'var(--bg-canvas)',
        border: '1px solid var(--border-strong)',
        borderRadius: 10,
        display: 'block',
        flexShrink: 0,
      }}
    >
      {/* Workbook crosshair guide grid */}
      <line x1="54.5" y1="0" x2="54.5" y2="109" stroke="var(--border-hairline)" strokeWidth="0.9" strokeDasharray="3 3" />
      <line x1="0" y1="54.5" x2="109" y2="54.5" stroke="var(--border-hairline)" strokeWidth="0.9" strokeDasharray="3 3" />
      <rect x="10" y="10" width="89" height="89" fill="none" stroke="var(--border-hairline)" strokeWidth="0.6" strokeDasharray="2 3" />

      {/* Ghost complete character reference */}
      <g fill="none" stroke="var(--border-hairline)" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round">
        {data.strokes.map((d, idx) => (
          <path key={`ghost-${idx}`} d={d} />
        ))}
      </g>

      {/* Rendered strokes up to activeStep */}
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        {data.strokes.map((d, idx) => {
          if (activeStep === -2) return null;
          const isAll = activeStep === -1;
          const isCompleted = isAll || idx < activeStep;
          const isCurrent = !isAll && idx === activeStep;
          if (!isCompleted && !isCurrent) return null;

          return (
            <path
              key={`stroke-${idx}-${activeStep}`}
              d={d}
              stroke={isCurrent ? 'var(--accent-indigo)' : 'var(--ink-primary)'}
              strokeWidth={isCurrent ? 4.8 : 4.2}
              pathLength={100}
              style={
                isCurrent
                  ? {
                      strokeDasharray: 100,
                      strokeDashoffset: 0,
                      animation: 'km-draw-stroke 0.78s ease-out forwards',
                    }
                  : undefined
              }
            />
          );
        })}
      </g>

      {/* Start point dot & direction chevron */}
      {strokeMeta.map((meta, idx) => {
        const isCurrent = activeStep === idx;
        const showDot = activeStep === -1 || isCurrent;
        if (!showDot) return null;

        return (
          <g key={`dir-${idx}`}>
            <circle
              cx={meta.start.x}
              cy={meta.start.y}
              r={isCurrent ? 3.2 : 2.1}
              fill="var(--accent-vermilion)"
            />
            {isCurrent && (
              <>
                <circle
                  cx={meta.end.x}
                  cy={meta.end.y}
                  r={2.4}
                  fill="var(--accent-matcha)"
                  opacity="0.9"
                />
                <g transform={`translate(${meta.start.x}, ${meta.start.y}) rotate(${meta.angleDeg})`}>
                  <path d="M4.5,-2.6 L9.5,0 L4.5,2.6" fill="none" stroke="var(--accent-vermilion)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </g>
              </>
            )}
          </g>
        );
      })}

      {/* Official KanjiVG stroke numbers */}
      {showNumbers &&
        data.numbers.map(([x, y], idx) => {
          const isCurrent = activeStep === idx;
          return (
            <text
              key={`num-${idx}`}
              x={x}
              y={y}
              fontSize={isCurrent ? '9.5' : '7.5'}
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={isCurrent ? 'var(--accent-vermilion)' : 'var(--ink-muted)'}
            >
              {strokeOffset + idx + 1}
            </text>
          );
        })}

      <style>{`
        @keyframes km-draw-stroke {
          from { stroke-dashoffset: 100; }
          to { stroke-dashoffset: 0; }
        }
      `}</style>
    </svg>
  );
};

export const StrokeOrderPlayer: React.FC<StrokeOrderPlayerProps> = ({
  char,
  size = 188,
  compact = false,
  showCredit = true,
}) => {
  const glyphEntries = useMemo(() => {
    const arr = Array.from(char);
    let runningOffset = 0;
    return arr.map((g, index) => {
      const data = getStrokeData(g);
      const count = data?.strokes.length ?? 0;
      const startIndex = runningOffset;
      runningOffset += count;
      return {
        glyph: g,
        data,
        count,
        startIndex,
        isSmallTrailing: index > 0 && SMALL_KANA_SET.has(g),
      };
    });
  }, [char]);

  const missingGlyphs = glyphEntries.filter((e) => !e.data).map((e) => e.glyph);
  const allHaveStrokeData = missingGlyphs.length === 0;
  const totalStrokes = allHaveStrokeData
    ? glyphEntries.reduce((acc, e) => acc + e.count, 0)
    : 0;

  const [playback, setPlayback] = useState<{ forChar: string; playing: boolean; step: number }>({
    forChar: char,
    playing: false,
    step: -1,
  });
  const [showNumbers, setShowNumbers] = useState(true);

  const playing = playback.forChar === char ? playback.playing : false;
  const step = playback.forChar === char ? playback.step : -1;

  useEffect(() => {
    if (!playing || totalStrokes === 0) return;
    const timer = setInterval(() => {
      setPlayback((prev) => {
        const curStep = prev.forChar === char ? prev.step : -1;
        if (curStep < 0) return { forChar: char, playing: true, step: 0 };
        if (curStep + 1 >= totalStrokes) {
          return { forChar: char, playing: false, step: -1 };
        }
        return { forChar: char, playing: true, step: curStep + 1 };
      });
    }, 950);
    return () => clearInterval(timer);
  }, [playing, totalStrokes, char]);

  const handlePlayReplay = () => {
    if (totalStrokes === 0) return;
    setPlayback({ forChar: char, playing: true, step: 0 });
  };

  const handlePrev = () => {
    setPlayback((prev) => {
      const curStep = prev.forChar === char ? prev.step : -1;
      return { forChar: char, playing: false, step: curStep <= 0 ? -1 : curStep - 1 };
    });
  };

  const handleNext = () => {
    setPlayback((prev) => {
      const curStep = prev.forChar === char ? prev.step : -1;
      const nextStep = curStep < 0 ? 0 : curStep + 1 >= totalStrokes ? -1 : curStep + 1;
      return { forChar: char, playing: false, step: nextStep };
    });
  };

  const baseGlyphSize = glyphEntries.length > 1 ? Math.round(size * 0.68) : size;

  return (
    <div className="stack-sm" style={{ alignItems: compact ? 'flex-start' : 'center' }}>
      <div className="row-wrap" style={{ justifyContent: 'center', alignItems: 'flex-end', gap: 8 }}>
        {glyphEntries.map((entry, idx) => {
          let localStep = -1;
          if (step >= 0 && allHaveStrokeData) {
            if (step < entry.startIndex) localStep = -2;
            else if (step >= entry.startIndex + entry.count) localStep = -1;
            else localStep = step - entry.startIndex;
          }
          const boxSize = entry.isSmallTrailing ? Math.round(baseGlyphSize * 0.8) : baseGlyphSize;
          return (
            <SingleGlyphStrokeSvg
              key={`${entry.glyph}-${idx}`}
              glyph={entry.glyph}
              size={boxSize}
              activeStep={localStep}
              showNumbers={showNumbers}
              strokeOffset={allHaveStrokeData ? entry.startIndex : 0}
            />
          );
        })}
      </div>

      {totalStrokes > 0 ? (
        <div className="row-wrap" style={{ justifyContent: 'center' }}>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={
              playing
                ? () => setPlayback({ forChar: char, playing: false, step })
                : handlePlayReplay
            }
          >
            {playing ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}
            <span>{playing ? 'Jeda' : 'Animasi Goresan'}</span>
          </button>

          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={handlePrev}
            aria-label="Goresan sebelumnya"
            title="Langkah sebelumnya"
          >
            <ChevronLeft size={14} aria-hidden="true" />
          </button>
          <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--ink-secondary)', minWidth: 68, textAlign: 'center' }}>
            {step === -1 ? `${totalStrokes} goresan` : `${step + 1} / ${totalStrokes}`}
          </span>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={handleNext}
            aria-label="Goresan berikutnya"
            title="Langkah berikutnya"
          >
            <ChevronRight size={14} aria-hidden="true" />
          </button>

          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => setPlayback({ forChar: char, playing: false, step: -1 })}
            aria-label="Tampilkan hasil lengkap"
            title="Lihat karakter penuh"
          >
            <RotateCcw size={14} aria-hidden="true" />
          </button>

          {!compact && (
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => setShowNumbers((v) => !v)}
            >
              {showNumbers ? 'Sembunyikan Nomor' : 'Tampilkan Nomor'}
            </button>
          )}
        </div>
      ) : (
        <p style={{ fontSize: '0.76rem', color: 'var(--ink-secondary)', textAlign: 'center', maxWidth: 280 }}>
          Data urutan goresan KanjiVG belum tersedia untuk <strong>{missingGlyphs.join(' / ')}</strong>. Referensi bentuk ditampilkan secara jujur tanpa mengarang nomor goresan.
        </p>
      )}

      {showCredit && totalStrokes > 0 && (
        <p style={{ fontSize: '0.72rem', color: 'var(--ink-muted)', textAlign: 'center' }}>
          Titik merah = awal &amp; arah tarikan · Titik hijau = akhir · Data stroke:{' '}
          <a href="https://kanjivg.tagaini.net" target="_blank" rel="noreferrer">
            KanjiVG
          </a>{' '}
          (CC BY-SA 3.0)
        </p>
      )}
    </div>
  );
};
