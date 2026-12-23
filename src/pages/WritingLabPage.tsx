import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eraser,
  Eye,
  EyeOff,
  Grid,
  Info,
  Redo2,
  RefreshCw,
  Undo2,
} from 'lucide-react';
import { HIRAGANA_BASIC, HIRAGANA_DAKUTEN } from '../data/hiragana';
import { KATAKANA_BASIC, KATAKANA_DAKUTEN } from '../data/katakana';
import { getStrokeData } from '../data/strokes';
import {
  evaluateHandwriting,
  getStrokeStartAndDirection,
  type Point2D,
  type WritingEvaluation,
} from '../services/writingEvaluator';
import { useApp } from '../context/AppContext';
import type { KanaItem, KanaScript } from '../types';
import { AudioButton } from '../components/AudioButton';
import { StrokeOrderPlayer } from '../components/StrokeOrderPlayer';

type WritingMode = 'guided' | 'practice' | 'test';
type CharFilter = 'basic' | 'dakuten';

interface DrawnStroke {
  points: Point2D[]; // Normalized to 0..109 KanjiVG coordinates
  pressures: number[];
}

export const WritingLabPage: React.FC = () => {
  const { state, recordWritingAttempt, setLastVisited } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();

  const allSingleKana = useMemo<KanaItem[]>(
    () => [...HIRAGANA_BASIC, ...HIRAGANA_DAKUTEN, ...KATAKANA_BASIC, ...KATAKANA_DAKUTEN],
    [],
  );

  const initialCharParam = searchParams.get('char');
  const initialItem = useMemo(() => {
    if (initialCharParam) {
      const found = allSingleKana.find((k) => k.char === initialCharParam);
      if (found) return found;
    }
    return HIRAGANA_BASIC[0];
  }, [initialCharParam, allSingleKana]);

  const [script, setScript] = useState<KanaScript>(initialItem.script);
  const [charFilter, setCharFilter] = useState<CharFilter>(
    initialItem.group === 'basic' ? 'basic' : 'dakuten',
  );
  const [selectedChar, setSelectedChar] = useState<string>(initialItem.char);
  const [mode, setMode] = useState<WritingMode>('guided');
  const [showGrid, setShowGrid] = useState(true);
  const [showExampleOverlay, setShowExampleOverlay] = useState(false);

  const [strokes, setStrokes] = useState<DrawnStroke[]>([]);
  const [redoStack, setRedoStack] = useState<DrawnStroke[]>([]);
  const [evaluation, setEvaluation] = useState<WritingEvaluation | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const activeStrokeRef = useRef<DrawnStroke | null>(null);
  const isDrawingRef = useRef(false);

  useEffect(() => {
    setLastVisited('/menulis', 'Kana Writing Lab');
  }, [setLastVisited]);

  const activeList = useMemo(() => {
    if (script === 'hiragana') {
      return charFilter === 'basic' ? HIRAGANA_BASIC : HIRAGANA_DAKUTEN;
    }
    return charFilter === 'basic' ? KATAKANA_BASIC : KATAKANA_DAKUTEN;
  }, [script, charFilter]);

  const currentItem = useMemo(
    () => activeList.find((k) => k.char === selectedChar) ?? activeList[0],
    [activeList, selectedChar],
  );

  const strokeData = useMemo(() => getStrokeData(currentItem.char), [currentItem.char]);
  const currentIndex = activeList.findIndex((k) => k.char === currentItem.char);

  const guidedStrokeMeta = useMemo(() => {
    if (!strokeData) return null;
    const idx = Math.min(strokes.length, strokeData.strokes.length - 1);
    return {
      index: idx,
      path: strokeData.strokes[idx],
      info: getStrokeStartAndDirection(strokeData.strokes[idx]),
      numberPos: strokeData.numbers[idx],
      allDone: strokes.length >= strokeData.strokes.length,
    };
  }, [strokeData, strokes.length]);

  const selectCharacter = (item: KanaItem) => {
    setSelectedChar(item.char);
    setStrokes([]);
    setRedoStack([]);
    setEvaluation(null);
    setShowExampleOverlay(false);
    setSearchParams({ char: item.char }, { replace: true });
  };

  const handleScriptSwitch = (nextScript: KanaScript) => {
    setScript(nextScript);
    const list =
      nextScript === 'hiragana'
        ? charFilter === 'basic'
          ? HIRAGANA_BASIC
          : HIRAGANA_DAKUTEN
        : charFilter === 'basic'
          ? KATAKANA_BASIC
          : KATAKANA_DAKUTEN;
    selectCharacter(list[0]);
  };

  const handleFilterSwitch = (nextFilter: CharFilter) => {
    setCharFilter(nextFilter);
    const list =
      script === 'hiragana'
        ? nextFilter === 'basic'
          ? HIRAGANA_BASIC
          : HIRAGANA_DAKUTEN
        : nextFilter === 'basic'
          ? KATAKANA_BASIC
          : KATAKANA_DAKUTEN;
    selectCharacter(list[0]);
  };

  // High-DPI canvas redraw
  const redrawCanvas = useCallback(
    (committed: DrawnStroke[], active: DrawnStroke | null) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      const width = Math.max(1, Math.round(rect.width * dpr));
      const height = Math.max(1, Math.round(rect.height * dpr));

      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, rect.width, rect.height);

      const scaleX = rect.width / 109;
      const scaleY = rect.height / 109;
      const inkColor =
        getComputedStyle(document.documentElement).getPropertyValue('--ink-primary').trim() ||
        '#1c2127';

      const drawOne = (stroke: DrawnStroke) => {
        const pts = stroke.points;
        if (pts.length === 0) return;

        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.strokeStyle = inkColor;

        if (pts.length === 1) {
          ctx.fillStyle = inkColor;
          ctx.beginPath();
          ctx.arc(pts[0].x * scaleX, pts[0].y * scaleY, 4.5, 0, Math.PI * 2);
          ctx.fill();
          return;
        }

        const avgPressure =
          stroke.pressures.length > 0
            ? stroke.pressures.reduce((a, b) => a + b, 0) / stroke.pressures.length
            : 0.5;
        const baseWidth = Math.max(6.5, Math.min(13, rect.width * 0.026 * (0.75 + avgPressure * 0.6)));
        ctx.lineWidth = baseWidth;

        ctx.beginPath();
        ctx.moveTo(pts[0].x * scaleX, pts[0].y * scaleY);
        for (let i = 1; i < pts.length - 1; i++) {
          const midX = ((pts[i].x + pts[i + 1].x) / 2) * scaleX;
          const midY = ((pts[i].y + pts[i + 1].y) / 2) * scaleY;
          ctx.quadraticCurveTo(pts[i].x * scaleX, pts[i].y * scaleY, midX, midY);
        }
        const last = pts[pts.length - 1];
        ctx.lineTo(last.x * scaleX, last.y * scaleY);
        ctx.stroke();
      };

      committed.forEach(drawOne);
      if (active) drawOne(active);
      ctx.restore();
    },
    [],
  );

  useEffect(() => {
    redrawCanvas(strokes, activeStrokeRef.current);
  }, [strokes, redrawCanvas, state.settings.theme]);

  useEffect(() => {
    const onResize = () => redrawCanvas(strokes, activeStrokeRef.current);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [strokes, redrawCanvas]);

  const toCanvasCoords = (e: React.PointerEvent<HTMLCanvasElement>): Point2D => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 109;
    const y = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 109;
    return {
      x: Math.max(0, Math.min(109, x)),
      y: Math.max(0, Math.min(109, y)),
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    e.preventDefault();
    e.currentTarget.setPointerCapture?.(e.pointerId);
    const pt = toCanvasCoords(e);
    const pressure = e.pressure > 0 ? e.pressure : 0.5;
    isDrawingRef.current = true;
    activeStrokeRef.current = { points: [pt], pressures: [pressure] };
    redrawCanvas(strokes, activeStrokeRef.current);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || !activeStrokeRef.current) return;
    e.preventDefault();
    const pt = toCanvasCoords(e);
    const prev = activeStrokeRef.current.points[activeStrokeRef.current.points.length - 1];
    if (Math.hypot(pt.x - prev.x, pt.y - prev.y) < 0.7) return;
    activeStrokeRef.current.points.push(pt);
    activeStrokeRef.current.pressures.push(e.pressure > 0 ? e.pressure : 0.5);
    redrawCanvas(strokes, activeStrokeRef.current);
  };

  const finishStroke = () => {
    if (!isDrawingRef.current || !activeStrokeRef.current) return;
    isDrawingRef.current = false;
    const finished = activeStrokeRef.current;
    activeStrokeRef.current = null;
    if (finished.points.length > 0) {
      setStrokes((prev) => [...prev, finished]);
      setRedoStack([]);
      setEvaluation(null);
    }
  };

  const handleUndo = () => {
    if (strokes.length === 0) return;
    const last = strokes[strokes.length - 1];
    setStrokes((prev) => prev.slice(0, -1));
    setRedoStack((prev) => [...prev, last]);
    setEvaluation(null);
  };

  const handleRedo = () => {
    if (redoStack.length === 0) return;
    const restored = redoStack[redoStack.length - 1];
    setRedoStack((prev) => prev.slice(0, -1));
    setStrokes((prev) => [...prev, restored]);
    setEvaluation(null);
  };

  const handleClear = () => {
    setStrokes([]);
    setRedoStack([]);
    setEvaluation(null);
  };

  const handleTryAgain = () => {
    handleClear();
    if (mode === 'test') {
      setShowExampleOverlay(false);
    }
  };

  const handleEvaluate = () => {
    if (!strokeData) return;
    const res = evaluateHandwriting(
      strokes.map((s) => s.points),
      strokeData.strokes,
    );
    setEvaluation(res);
    setShowExampleOverlay(true);
    if (strokes.length > 0) {
      recordWritingAttempt(currentItem.char, res.overallScore);
    }
  };

  const charStat = state.writingStats[currentItem.char];

  return (
    <div className="stack-lg">
      <header className="page-header">
        <div>
          <div className="page-kicker">
            <span className="jp">かきかた練習</span> · Fitur Prioritas · Data KanjiVG (CC BY-SA 3.0)
          </div>
          <h1>Kana Writing Lab</h1>
          <p className="page-lead">
            Berlatih menulis Hiragana &amp; Katakana langsung menggunakan mouse, layar sentuh, atau stylus dengan panduan urutan goresan terverifikasi dan perbandingan geometris yang transparan.
          </p>
        </div>

        <div className="segmented" role="tablist" aria-label="Mode latihan menulis">
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'guided'}
            className={`segmented-btn${mode === 'guided' ? ' active' : ''}`}
            onClick={() => {
              setMode('guided');
              handleClear();
            }}
          >
            1. Terpandu (Guided)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'practice'}
            className={`segmented-btn${mode === 'practice' ? ' active' : ''}`}
            onClick={() => {
              setMode('practice');
              handleClear();
            }}
          >
            2. Latihan (Practice)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'test'}
            className={`segmented-btn${mode === 'test' ? ' active' : ''}`}
            onClick={() => {
              setMode('test');
              handleClear();
              setShowExampleOverlay(false);
            }}
          >
            3. Uji Ingatan (Test)
          </button>
        </div>
      </header>

      {/* Main Split: Left Canvas Workbench + Right Reference & Picker */}
      <div className="editorial-split">
        {/* Left: Interactive Canvas Studio */}
        <section className="surface stack-md" aria-label="Area kanvas tulis tangan">
          <div className="row-between" style={{ flexWrap: 'wrap' }}>
            <div className="row-wrap">
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() =>
                  selectCharacter(activeList[(currentIndex - 1 + activeList.length) % activeList.length])
                }
                aria-label="Karakter sebelumnya"
              >
                <ChevronLeft size={15} aria-hidden="true" />
              </button>

              <div>
                <div className="row-wrap">
                  {mode === 'test' && !evaluation && !showExampleOverlay ? (
                    <span className="tag tag-vermilion">Mode Uji — Tulis dari Ingatan</span>
                  ) : (
                    <span className="jp-kana" style={{ fontSize: '2rem', fontWeight: 700, lineHeight: 1 }}>
                      {currentItem.char}
                    </span>
                  )}
                  <span className="mono" style={{ fontSize: '1.35rem', fontWeight: 700, color: 'var(--accent-indigo)' }}>
                    {currentItem.romaji}
                  </span>
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                  {currentItem.rowLabel} · {strokeData?.strokes.length ?? 0} goresan
                  {charStat ? ` · Terbaik: ${charStat.bestScore}% (${charStat.attempts}×)` : ''}
                </div>
              </div>

              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => selectCharacter(activeList[(currentIndex + 1) % activeList.length])}
                aria-label="Karakter berikutnya"
              >
                <ChevronRight size={15} aria-hidden="true" />
              </button>
            </div>

            <AudioButton text={currentItem.char} label="Dengar" />
          </div>

          {/* Interactive Square Canvas + SVG Guides */}
          <div className="writing-board-wrap">
            {/* Guide Overlay Layer */}
            <svg className="writing-board-guide" viewBox="0 0 109 109" aria-hidden="true">
              {showGrid && (
                <>
                  <line x1="54.5" y1="0" x2="54.5" y2="109" stroke="var(--border-hairline)" strokeWidth="0.9" strokeDasharray="3 3" />
                  <line x1="0" y1="54.5" x2="109" y2="54.5" stroke="var(--border-hairline)" strokeWidth="0.9" strokeDasharray="3 3" />
                  <rect x="9" y="9" width="91" height="91" fill="none" stroke="var(--border-hairline)" strokeWidth="0.6" strokeDasharray="2 3" />
                </>
              )}

              {/* Mode 1 Guided: show soft complete character + active next stroke with start & direction */}
              {mode === 'guided' && strokeData && (
                <>
                  <g fill="none" stroke="var(--border-strong)" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" opacity="0.34">
                    {strokeData.strokes.map((d, i) => (
                      <path key={`g-base-${i}`} d={d} />
                    ))}
                  </g>
                  {guidedStrokeMeta && !guidedStrokeMeta.allDone && (
                    <g>
                      <path
                        d={guidedStrokeMeta.path}
                        fill="none"
                        stroke="var(--accent-indigo)"
                        strokeWidth="4.4"
                        strokeDasharray="4 4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        opacity="0.72"
                      />
                      <circle
                        cx={guidedStrokeMeta.info.start.x}
                        cy={guidedStrokeMeta.info.start.y}
                        r="3.6"
                        fill="var(--accent-vermilion)"
                      />
                      <g
                        transform={`translate(${guidedStrokeMeta.info.start.x}, ${guidedStrokeMeta.info.start.y}) rotate(${guidedStrokeMeta.info.angleDeg})`}
                      >
                        <path
                          d="M5,-2.8 L10.5,0 L5,2.8"
                          fill="none"
                          stroke="var(--accent-vermilion)"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </g>
                      {guidedStrokeMeta.numberPos && (
                        <text
                          x={guidedStrokeMeta.numberPos[0]}
                          y={guidedStrokeMeta.numberPos[1]}
                          fontSize="9"
                          fontWeight="700"
                          fontFamily="var(--font-mono)"
                          fill="var(--accent-vermilion)"
                        >
                          {guidedStrokeMeta.index + 1}
                        </text>
                      )}
                    </g>
                  )}
                </>
              )}

              {/* Show Example comparison overlay (available in all modes) */}
              {showExampleOverlay && strokeData && (
                <g fill="none" stroke="var(--accent-vermilion)" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" opacity="0.48">
                  {strokeData.strokes.map((d, i) => (
                    <path key={`ex-${i}`} d={d} />
                  ))}
                </g>
              )}
            </svg>

            {/* Freehand Pointer Canvas */}
            <canvas
              ref={canvasRef}
              id="kana-writing-canvas"
              className="writing-board-canvas"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={finishStroke}
              onPointerCancel={finishStroke}
              aria-label={`Kanvas latihan menulis karakter ${currentItem.romaji}`}
            />
          </div>

          {/* Stroke status bar */}
          <div className="row-between" style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>
            <span>
              Goresan ditulis: <strong className="mono">{strokes.length}</strong> /{' '}
              <strong className="mono">{strokeData?.strokes.length ?? 0}</strong>
            </span>
            <span>
              {mode === 'guided' &&
                guidedStrokeMeta &&
                (guidedStrokeMeta.allDone
                  ? 'Semua goresan selesai ditulis — klik Periksa Tulisan!'
                  : `Ikuti goresan #${guidedStrokeMeta.index + 1} dari titik merah.`)}
              {mode === 'practice' && 'Tulis bebas sambil memperhatikan proporsi kotak.'}
              {mode === 'test' && `Tulis ${script === 'hiragana' ? 'Hiragana' : 'Katakana'} untuk bunyi "${currentItem.romaji}".`}
            </span>
          </div>

          {/* Complete Writing Controls */}
          <div className="row-wrap" style={{ justifyContent: 'center' }}>
            <button
              type="button"
              className="btn btn-primary"
              onClick={handleEvaluate}
              disabled={strokes.length === 0}
              id="btn-evaluate-writing"
            >
              <CheckCircle2 size={16} aria-hidden="true" />
              <span>Periksa Tulisan</span>
            </button>

            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={handleUndo}
              disabled={strokes.length === 0}
              aria-label="Undo goresan terakhir"
            >
              <Undo2 size={15} aria-hidden="true" />
              <span>Undo</span>
            </button>

            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={handleRedo}
              disabled={redoStack.length === 0}
              aria-label="Redo goresan"
            >
              <Redo2 size={15} aria-hidden="true" />
              <span>Redo</span>
            </button>

            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={handleClear}
              disabled={strokes.length === 0 && !evaluation}
            >
              <Eraser size={15} aria-hidden="true" />
              <span>Hapus</span>
            </button>

            <button type="button" className="btn btn-secondary btn-sm" onClick={handleTryAgain}>
              <RefreshCw size={15} aria-hidden="true" />
              <span>Coba Lagi</span>
            </button>

            <button
              type="button"
              className={`btn btn-sm ${showExampleOverlay ? 'btn-vermilion' : 'btn-ghost'}`}
              onClick={() => setShowExampleOverlay((v) => !v)}
            >
              {showExampleOverlay ? <EyeOff size={15} aria-hidden="true" /> : <Eye size={15} aria-hidden="true" />}
              <span>{showExampleOverlay ? 'Sembunyikan Contoh' : 'Tampilkan Contoh'}</span>
            </button>

            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => setShowGrid((v) => !v)}
            >
              <Grid size={15} aria-hidden="true" />
              <span>{showGrid ? 'Garis Bantu: Aktif' : 'Garis Bantu: Mati'}</span>
            </button>
          </div>

          {/* Honest Geometric Writing Feedback Panel */}
          {evaluation && (
            <div
              className={`callout ${
                evaluation.overallScore >= 75
                  ? 'matcha'
                  : evaluation.overallScore >= 50
                    ? 'amber'
                    : 'vermilion'
              }`}
            >
              <div className="stack-sm" style={{ width: '100%' }}>
                <div className="row-between" style={{ flexWrap: 'wrap' }}>
                  <div>
                    <strong style={{ fontSize: '1rem' }}>
                      {evaluation.gradeLabel} — Skor Kecocokan Pola: {evaluation.overallScore}/100
                    </strong>
                    <div style={{ fontSize: '0.84rem', marginTop: 2 }}>{evaluation.summaryId}</div>
                  </div>
                  <span className="tag mono">
                    Posisi tengah: {evaluation.centeringScore}%
                  </span>
                </div>

                {evaluation.strokeDiagnostics.length > 0 && (
                  <div className="stack-sm" style={{ marginTop: 6 }}>
                    {evaluation.strokeDiagnostics.map((d) => (
                      <div
                        key={d.strokeNumber}
                        className="surface-subtle row-between"
                        style={{ padding: '8px 12px', fontSize: '0.82rem', background: 'var(--bg-surface)' }}
                      >
                        <span>
                          <strong>Goresan #{d.strokeNumber}:</strong> {d.feedbackId}
                        </span>
                        <span className={`tag mono ${d.directionOk && d.score >= 65 ? 'tag-matcha' : 'tag-vermilion'}`}>
                          {d.score}%
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                <div className="row-wrap" style={{ fontSize: '0.76rem', color: 'var(--ink-secondary)', marginTop: 4 }}>
                  <Info size={14} style={{ flexShrink: 0 }} aria-hidden="true" />
                  <span>{evaluation.honestNoteId}</span>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* Right: Reference Stroke Animator + Character Picker */}
        <aside className="stack-md">
          {/* Animated Stroke Order Model */}
          <section className="surface stack-sm">
            <div className="row-between">
              <h3>Contoh Urutan Goresan</h3>
              {mode === 'test' && !evaluation && !showExampleOverlay && (
                <span className="tag tag-amber">Disembunyikan (Mode Uji)</span>
              )}
            </div>

            {mode === 'test' && !evaluation && !showExampleOverlay ? (
              <div className="surface-subtle stack-sm" style={{ textAlign: 'center', padding: 20 }}>
                <p style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                  Tulis karakter untuk <strong>&ldquo;{currentItem.romaji}&rdquo;</strong> terlebih dahulu, lalu tekan <strong>Periksa Tulisan</strong> atau <strong>Tampilkan Contoh</strong> untuk membandingkan.
                </p>
                <p style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
                  Petunjuk kata: {currentItem.exampleWord.romaji} ({currentItem.exampleWord.meaningId})
                </p>
              </div>
            ) : (
              <>
                <StrokeOrderPlayer char={currentItem.char} size={184} />
                <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
                  <strong>Tips bentuk:</strong> {currentItem.mnemonicId}
                </p>
              </>
            )}
          </section>

          {/* Character Selector */}
          <section className="surface stack-md" aria-label="Pilih karakter untuk dilatih">
            <div className="row-between" style={{ flexWrap: 'wrap' }}>
              <div className="segmented">
                <button
                  type="button"
                  className={`segmented-btn${script === 'hiragana' ? ' active' : ''}`}
                  onClick={() => handleScriptSwitch('hiragana')}
                >
                  Hiragana
                </button>
                <button
                  type="button"
                  className={`segmented-btn${script === 'katakana' ? ' active' : ''}`}
                  onClick={() => handleScriptSwitch('katakana')}
                >
                  Katakana
                </button>
              </div>

              <div className="segmented">
                <button
                  type="button"
                  className={`segmented-btn${charFilter === 'basic' ? ' active' : ''}`}
                  onClick={() => handleFilterSwitch('basic')}
                >
                  46 Dasar
                </button>
                <button
                  type="button"
                  className={`segmented-btn${charFilter === 'dakuten' ? ' active' : ''}`}
                  onClick={() => handleFilterSwitch('dakuten')}
                >
                  Dakuten (25)
                </button>
              </div>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(5, minmax(0, 1fr))',
                gap: 6,
                maxHeight: 280,
                overflowY: 'auto',
                paddingRight: 2,
              }}
            >
              {activeList.map((item) => {
                const stat = state.writingStats[item.char];
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`kana-cell${item.char === currentItem.char ? ' selected' : ''}${stat && stat.bestScore >= 75 ? ' mastered' : stat ? ' learning' : ''}`}
                    style={{ minHeight: 54, padding: '6px 2px' }}
                    onClick={() => selectCharacter(item)}
                  >
                    <span className="kana-cell-glyph" style={{ fontSize: '1.35rem' }}>
                      {item.char}
                    </span>
                    <span className="kana-cell-romaji" style={{ fontSize: '0.66rem' }}>
                      {item.romaji}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
};
