import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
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
import {
  ALL_HIRAGANA,
  HIRAGANA_BASIC,
  HIRAGANA_DAKUTEN_ONLY,
  HIRAGANA_HANDAKUTEN,
  HIRAGANA_SPECIAL,
  HIRAGANA_VOICED_YOUON,
  HIRAGANA_YOUON_BASIC,
} from '../data/hiragana';
import {
  ALL_KATAKANA,
  KATAKANA_BASIC,
  KATAKANA_DAKUTEN_ONLY,
  KATAKANA_HANDAKUTEN,
  KATAKANA_SPECIAL,
  KATAKANA_VOICED_YOUON,
  KATAKANA_YOUON_BASIC,
} from '../data/katakana';
import { getStrokeData } from '../data/strokes';
import {
  evaluateHandwriting,
  getStrokeStartAndDirection,
  type Point2D,
  type WritingEvaluation,
} from '../services/writingEvaluator';
import { getModificationLabel } from '../services/kanaProgress';
import { useApp } from '../context/AppContext';
import type { KanaItem, KanaScript } from '../types';
import { AudioButton } from '../components/AudioButton';
import { StrokeOrderPlayer } from '../components/StrokeOrderPlayer';

type WritingMode = 'guided' | 'practice' | 'test';
type CharFilter = 'basic' | 'dakuten' | 'handakuten' | 'youon' | 'special';

interface DrawnStroke {
  points: Point2D[]; // Normalized to 0..109 canvas coordinates
  pressures: number[];
}

interface SelfEvalResult {
  kind: 'multi-glyph' | 'reference-only';
  score: number;
  gradeLabel: string;
  summaryId: string;
  honestNoteId: string;
}

function getListForScriptAndFilter(script: KanaScript, filter: CharFilter): KanaItem[] {
  if (script === 'hiragana') {
    switch (filter) {
      case 'basic':
        return HIRAGANA_BASIC;
      case 'dakuten':
        return HIRAGANA_DAKUTEN_ONLY;
      case 'handakuten':
        return HIRAGANA_HANDAKUTEN;
      case 'youon':
        return [...HIRAGANA_YOUON_BASIC, ...HIRAGANA_VOICED_YOUON.filter((i) => !i.isRare)];
      case 'special':
        return HIRAGANA_SPECIAL;
    }
  } else {
    switch (filter) {
      case 'basic':
        return KATAKANA_BASIC;
      case 'dakuten':
        return KATAKANA_DAKUTEN_ONLY;
      case 'handakuten':
        return KATAKANA_HANDAKUTEN;
      case 'youon':
        return [...KATAKANA_YOUON_BASIC, ...KATAKANA_VOICED_YOUON.filter((i) => !i.isRare)];
      case 'special':
        return KATAKANA_SPECIAL;
    }
  }
}

function inferFilterForItem(item: KanaItem): CharFilter {
  if (item.group === 'basic') return 'basic';
  if (item.group === 'dakuten') return 'dakuten';
  if (item.group === 'handakuten') return 'handakuten';
  if (item.group === 'youon' || item.group === 'voiced-youon') return 'youon';
  return 'special';
}

export const WritingLabPage: React.FC = () => {
  const { state, recordWritingAttempt, setLastVisited } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();

  const allKana = useMemo<KanaItem[]>(() => [...ALL_HIRAGANA, ...ALL_KATAKANA], []);

  const initialCharParam = searchParams.get('char');
  const initialItem = useMemo(() => {
    if (initialCharParam) {
      const found = allKana.find((k) => k.char === initialCharParam);
      if (found) return found;
    }
    return HIRAGANA_BASIC[0];
  }, [initialCharParam, allKana]);

  const [script, setScript] = useState<KanaScript>(initialItem.script);
  const [charFilter, setCharFilter] = useState<CharFilter>(inferFilterForItem(initialItem));
  const [selectedChar, setSelectedChar] = useState<string>(initialItem.char);
  const [mode, setMode] = useState<WritingMode>('guided');
  const [showGrid, setShowGrid] = useState(true);
  const [showExampleOverlay, setShowExampleOverlay] = useState(false);

  const [strokes, setStrokes] = useState<DrawnStroke[]>([]);
  const [redoStack, setRedoStack] = useState<DrawnStroke[]>([]);
  const [evaluation, setEvaluation] = useState<WritingEvaluation | null>(null);
  const [selfEval, setSelfEval] = useState<SelfEvalResult | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const activeStrokeRef = useRef<DrawnStroke | null>(null);
  const isDrawingRef = useRef(false);

  useEffect(() => {
    setLastVisited('/menulis', 'Kana Writing Lab');
  }, [setLastVisited]);

  const activeList = useMemo(
    () => getListForScriptAndFilter(script, charFilter),
    [script, charFilter],
  );

  const currentItem = useMemo(
    () => activeList.find((k) => k.char === selectedChar) ?? allKana.find((k) => k.char === selectedChar) ?? activeList[0],
    [activeList, allKana, selectedChar],
  );

  const glyphs = useMemo(() => Array.from(currentItem.char), [currentItem.char]);
  const isMultiGlyph = glyphs.length > 1;
  const glyphStrokeList = useMemo(() => glyphs.map((g) => getStrokeData(g)), [glyphs]);
  const allGlyphsHaveKanjiVg = glyphStrokeList.every(Boolean);
  const singleStrokeData = !isMultiGlyph ? glyphStrokeList[0] : null;

  const expectedTotalStrokes = useMemo(() => {
    if (!allGlyphsHaveKanjiVg) return 0;
    return glyphStrokeList.reduce((acc, d) => acc + (d?.strokes.length ?? 0), 0);
  }, [allGlyphsHaveKanjiVg, glyphStrokeList]);

  const currentIndex = Math.max(0, activeList.findIndex((k) => k.char === currentItem.char));

  // Guided step metadata (works for single glyph AND sequentially across 2-glyph Yōon!)
  const guidedStrokeMeta = useMemo(() => {
    if (!allGlyphsHaveKanjiVg || expectedTotalStrokes === 0) return null;
    const clampedIdx = Math.min(strokes.length, expectedTotalStrokes - 1);
    const allDone = strokes.length >= expectedTotalStrokes;

    if (!isMultiGlyph && singleStrokeData) {
      return {
        glyphIdx: 0,
        globalIndex: clampedIdx,
        localIndex: clampedIdx,
        path: singleStrokeData.strokes[clampedIdx],
        info: getStrokeStartAndDirection(singleStrokeData.strokes[clampedIdx]),
        numberPos: singleStrokeData.numbers[clampedIdx],
        allDone,
      };
    }

    // 2-glyph sequential lookup
    const first = glyphStrokeList[0]!;
    const second = glyphStrokeList[1]!;
    if (clampedIdx < first.strokes.length) {
      return {
        glyphIdx: 0,
        globalIndex: clampedIdx,
        localIndex: clampedIdx,
        path: first.strokes[clampedIdx],
        info: getStrokeStartAndDirection(first.strokes[clampedIdx]),
        numberPos: first.numbers[clampedIdx],
        allDone,
      };
    }
    const localIdx = Math.min(clampedIdx - first.strokes.length, second.strokes.length - 1);
    return {
      glyphIdx: 1,
      globalIndex: clampedIdx,
      localIndex: localIdx,
      path: second.strokes[localIdx],
      info: getStrokeStartAndDirection(second.strokes[localIdx]),
      numberPos: second.numbers[localIdx],
      allDone,
    };
  }, [allGlyphsHaveKanjiVg, expectedTotalStrokes, strokes.length, isMultiGlyph, singleStrokeData, glyphStrokeList]);

  const selectCharacter = (item: KanaItem) => {
    setSelectedChar(item.char);
    setStrokes([]);
    setRedoStack([]);
    setEvaluation(null);
    setSelfEval(null);
    setShowExampleOverlay(false);
    setSearchParams({ char: item.char }, { replace: true });
  };

  const handleScriptSwitch = (nextScript: KanaScript) => {
    setScript(nextScript);
    const list = getListForScriptAndFilter(nextScript, charFilter);
    selectCharacter(list[0]);
  };

  const handleFilterSwitch = (nextFilter: CharFilter) => {
    setCharFilter(nextFilter);
    const list = getListForScriptAndFilter(script, nextFilter);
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
          ctx.arc(pts[0].x * scaleX, pts[0].y * scaleY, 4.2, 0, Math.PI * 2);
          ctx.fill();
          return;
        }

        const avgPressure =
          stroke.pressures.length > 0
            ? stroke.pressures.reduce((a, b) => a + b, 0) / stroke.pressures.length
            : 0.5;
        const baseWidth = Math.max(
          isMultiGlyph ? 5.2 : 6.5,
          Math.min(isMultiGlyph ? 10 : 13, rect.width * (isMultiGlyph ? 0.021 : 0.026) * (0.75 + avgPressure * 0.6)),
        );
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
    [isMultiGlyph],
  );

  useEffect(() => {
    redrawCanvas(strokes, activeStrokeRef.current);
  }, [strokes, redrawCanvas, state.settings.theme]);

  const boardWrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onResize = () => redrawCanvas(strokes, activeStrokeRef.current);
    window.addEventListener('resize', onResize);
    window.addEventListener('orientationchange', onResize);

    const wrap = boardWrapRef.current;
    let observer: ResizeObserver | null = null;
    if (wrap && typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(() => {
        redrawCanvas(strokes, activeStrokeRef.current);
      });
      observer.observe(wrap);
    }

    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('orientationchange', onResize);
      observer?.disconnect();
    };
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
      setSelfEval(null);
    }
  };

  const handleUndo = () => {
    if (strokes.length === 0) return;
    const last = strokes[strokes.length - 1];
    setStrokes((prev) => prev.slice(0, -1));
    setRedoStack((prev) => [...prev, last]);
    setEvaluation(null);
    setSelfEval(null);
  };

  const handleRedo = () => {
    if (redoStack.length === 0) return;
    const restored = redoStack[redoStack.length - 1];
    setRedoStack((prev) => prev.slice(0, -1));
    setStrokes((prev) => [...prev, restored]);
    setEvaluation(null);
    setSelfEval(null);
  };

  const handleClear = () => {
    setStrokes([]);
    setRedoStack([]);
    setEvaluation(null);
    setSelfEval(null);
  };

  const handleTryAgain = () => {
    handleClear();
    if (mode === 'test') {
      setShowExampleOverlay(false);
    }
  };

  const handleEvaluate = () => {
    if (strokes.length === 0) return;

    // Class A: Single glyph with authentic KanjiVG stroke evaluation
    if (!isMultiGlyph && singleStrokeData) {
      const res = evaluateHandwriting(
        strokes.map((s) => s.points),
        singleStrokeData.strokes,
      );
      setEvaluation(res);
      setSelfEval(null);
      setShowExampleOverlay(true);
      recordWritingAttempt(currentItem.char, res.overallScore);
      return;
    }

    // Class B: Multi-glyph Yōon / Foreign combinations (transparent stroke count + left/right balance self-comparison)
    if (isMultiGlyph && allGlyphsHaveKanjiVg) {
      const strokeDiff = Math.abs(strokes.length - expectedTotalStrokes);
      const countScore = Math.max(40, 100 - strokeDiff * 15);
      const allPts = strokes.flatMap((s) => s.points);
      const hasLeft = allPts.some((p) => p.x < 55);
      const hasRight = allPts.some((p) => p.x >= 55);
      const balanceBonus = hasLeft && hasRight ? 100 : 55;
      const score = Math.round(countScore * 0.65 + balanceBonus * 0.35);

      const summaryId =
        strokeDiff === 0 && hasLeft && hasRight
          ? `Jumlah goresan cocok (${strokes.length}/${expectedTotalStrokes}) dan proporsi karakter utama (kiri) + kana kecil (kanan bawah) terisi dengan baik.`
          : `Anda menulis ${strokes.length} goresan (referensi gabungan: ${expectedTotalStrokes} goresan). Bandingkan ukuran huruf kecil di kanan bawah dengan overlay merah!`;

      setEvaluation(null);
      setSelfEval({
        kind: 'multi-glyph',
        score,
        gradeLabel: score >= 80 ? 'Latihan Tercatat — Baik' : 'Latihan Tercatat — Perlu Penyesuaian',
        summaryId,
        honestNoteId:
          'Untuk kombinasi 2 karakter (Yōon / kata serapan), pemeriksaan otomatis hanya mengecek jumlah goresan dan pembagian area kiri-kanan. Gunakan overlay contoh merah untuk evaluasi bentuk mandiri secara jujur.',
      });
      setShowExampleOverlay(true);
      recordWritingAttempt(currentItem.char, score);
      return;
    }

    // Class C: Glyphs without KanjiVG data (ヴ / ゔ / ヴァ–ヴォ) — honest self-comparison practice
    setEvaluation(null);
    setSelfEval({
      kind: 'reference-only',
      score: 75,
      gradeLabel: 'Latihan Mandiri Tercatat',
      summaryId: `Anda menyelesaikan ${strokes.length} goresan untuk ${currentItem.char}. Bandingkan hasil tulisan Anda langsung dengan referensi bentuk di kanvas.`,
      honestNoteId:
        'Karakter ヴ / ゔ belum memiliki data jalur stroke KanjiVG, sehingga aplikasi tidak memberikan skor geometris buatan. Evaluasi mandiri dengan referensi bentuk lebih jujur dan bermanfaat.',
    });
    setShowExampleOverlay(true);
    recordWritingAttempt(currentItem.char, 75);
  };

  const charStat = state.writingStats[currentItem.char];
  const isDakutenMark =
    currentItem.modification === 'dakuten' || currentItem.modification === 'dakuten-youon';
  const isHandakutenMark =
    currentItem.modification === 'handakuten' || currentItem.modification === 'handakuten-youon';

  return (
    <div className="stack-lg">
      <header className="page-header">
        <div>
          <div className="page-kicker">
            <span className="jp">かきかた練習</span> · Fitur Prioritas · Dasar, Dakuten, Handakuten, Yōon &amp; Serapan
          </div>
          <h1>Kana Writing Lab</h1>
          <p className="page-lead">
            Berlatih menulis seluruh variasi Hiragana &amp; Katakana (dasar, dakuten ゛, handakuten ゜, Yōon &amp; kombinasi serapan) menggunakan mouse, layar sentuh, atau stylus dengan data stroke KanjiVG terverifikasi.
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
      <div className="writing-landscape-grid">
        {/* Left: Interactive Canvas Studio */}
        <section className="surface stack-md" aria-label="Area kanvas tulis tangan">
          <div className="row-between" style={{ flexWrap: 'wrap', gap: 10 }}>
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
                <div className="row-wrap" style={{ alignItems: 'center' }}>
                  {mode === 'test' && !evaluation && !selfEval && !showExampleOverlay ? (
                    <span className="tag tag-vermilion">Mode Uji — Tulis dari Ingatan</span>
                  ) : (
                    <span className="jp-kana" style={{ fontSize: isMultiGlyph ? '1.8rem' : '2.1rem', fontWeight: 700, lineHeight: 1 }}>
                      {currentItem.char}
                    </span>
                  )}
                  <span className="mono" style={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--accent-indigo)' }}>
                    {currentItem.romaji}
                  </span>
                  <span className="tag" style={{ fontSize: '0.72rem' }}>
                    {getModificationLabel(currentItem.modification)}
                  </span>
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                  {currentItem.rowLabel}
                  {allGlyphsHaveKanjiVg ? ` · ${expectedTotalStrokes} goresan` : ' · Referensi bebas'}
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

          {/* Dedicated Dakuten (゛) / Handakuten (゜) Mark Placement Guide */}
          {(isDakutenMark || isHandakutenMark) && (
            <div className={`callout ${isHandakutenMark ? 'vermilion' : 'indigo'}`} style={{ padding: '10px 14px' }}>
              <Info size={16} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
              <div style={{ fontSize: '0.82rem' }}>
                <div className="row-wrap" style={{ gap: 6, marginBottom: 2 }}>
                  <strong>
                    {isHandakutenMark
                      ? 'Panduan Penempatan Handakuten (゜ / Maru):'
                      : 'Panduan Penempatan Dakuten (゛ / Tenten):'}
                  </strong>
                  {currentItem.baseCharacter && (
                    <span className="tag jp-kana" style={{ fontSize: '0.82rem' }}>
                      {currentItem.baseCharacter} <ArrowRight size={11} style={{ display: 'inline' }} /> {currentItem.char}
                    </span>
                  )}
                </div>
                <span>
                  {isHandakutenMark
                    ? 'Tulis huruf dasarnya lebih dulu, lalu gambar 1 lingkaran kecil (゜) di sudut kanan atas. Bedakan dengan dakuten yang memakai dua goresan terpisah.'
                    : 'Tulis seluruh huruf dasarnya lebih dulu, lalu tambahkan 2 goresan pendek miring (゛) berurutan dari kiri ke kanan di sudut kanan atas.'}
                </span>
              </div>
            </div>
          )}

          {/* Interactive Square Canvas + SVG Guides */}
          <div className="writing-board-wrap" ref={boardWrapRef}>
            {/* Guide Overlay Layer */}
            <svg className="writing-board-guide" viewBox="0 0 109 109" aria-hidden="true">
              {showGrid && (
                <>
                  <line x1="54.5" y1="0" x2="54.5" y2="109" stroke="var(--border-hairline)" strokeWidth="0.9" strokeDasharray="3 3" />
                  <line x1="0" y1="54.5" x2="109" y2="54.5" stroke="var(--border-hairline)" strokeWidth="0.9" strokeDasharray="3 3" />
                  <rect x="9" y="9" width="91" height="91" fill="none" stroke="var(--border-hairline)" strokeWidth="0.6" strokeDasharray="2 3" />
                  {isMultiGlyph && (
                    /* Subtle proportion box for trailing small kana at bottom-right */
                    <rect x="59" y="42" width="41" height="47" fill="none" stroke="var(--accent-indigo)" strokeWidth="0.6" strokeDasharray="2 2" opacity="0.45" />
                  )}
                </>
              )}

              {/* CLASS A: Single Glyph KanjiVG Guided + Example Overlay */}
              {!isMultiGlyph && singleStrokeData && (
                <>
                  {mode === 'guided' && (
                    <>
                      <g fill="none" stroke="var(--border-strong)" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" opacity="0.34">
                        {singleStrokeData.strokes.map((d, i) => (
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
                          <circle cx={guidedStrokeMeta.info.start.x} cy={guidedStrokeMeta.info.start.y} r="3.6" fill="var(--accent-vermilion)" />
                          <g transform={`translate(${guidedStrokeMeta.info.start.x}, ${guidedStrokeMeta.info.start.y}) rotate(${guidedStrokeMeta.info.angleDeg})`}>
                            <path d="M5,-2.8 L10.5,0 L5,2.8" fill="none" stroke="var(--accent-vermilion)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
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
                              {guidedStrokeMeta.globalIndex + 1}
                            </text>
                          )}
                        </g>
                      )}
                    </>
                  )}
                  {showExampleOverlay && (
                    <g fill="none" stroke="var(--accent-vermilion)" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" opacity="0.48">
                      {singleStrokeData.strokes.map((d, i) => (
                        <path key={`ex-${i}`} d={d} />
                      ))}
                    </g>
                  )}
                </>
              )}

              {/* CLASS B: Multi-Glyph KanjiVG (Yōon & Foreign Combos like ぎゃ, ピュ, ファ) */}
              {isMultiGlyph && allGlyphsHaveKanjiVg && glyphStrokeList[0] && glyphStrokeList[1] && (
                <>
                  {mode === 'guided' && (
                    <>
                      <g transform="translate(3, 16) scale(0.56)" fill="none" stroke="var(--border-strong)" strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round" opacity="0.34">
                        {glyphStrokeList[0].strokes.map((d, i) => (
                          <path key={`mg0-${i}`} d={d} />
                        ))}
                      </g>
                      <g transform="translate(60, 44) scale(0.41)" fill="none" stroke="var(--border-strong)" strokeWidth="5.2" strokeLinecap="round" strokeLinejoin="round" opacity="0.34">
                        {glyphStrokeList[1].strokes.map((d, i) => (
                          <path key={`mg1-${i}`} d={d} />
                        ))}
                      </g>
                      {guidedStrokeMeta && !guidedStrokeMeta.allDone && (
                        <g transform={guidedStrokeMeta.glyphIdx === 0 ? 'translate(3, 16) scale(0.56)' : 'translate(60, 44) scale(0.41)'}>
                          <path
                            d={guidedStrokeMeta.path}
                            fill="none"
                            stroke="var(--accent-indigo)"
                            strokeWidth="5.2"
                            strokeDasharray="4 4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            opacity="0.78"
                          />
                          <circle cx={guidedStrokeMeta.info.start.x} cy={guidedStrokeMeta.info.start.y} r="4.2" fill="var(--accent-vermilion)" />
                          {guidedStrokeMeta.numberPos && (
                            <text
                              x={guidedStrokeMeta.numberPos[0]}
                              y={guidedStrokeMeta.numberPos[1]}
                              fontSize="11"
                              fontWeight="700"
                              fontFamily="var(--font-mono)"
                              fill="var(--accent-vermilion)"
                            >
                              {guidedStrokeMeta.globalIndex + 1}
                            </text>
                          )}
                        </g>
                      )}
                    </>
                  )}
                  {showExampleOverlay && (
                    <>
                      <g transform="translate(3, 16) scale(0.56)" fill="none" stroke="var(--accent-vermilion)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" opacity="0.52">
                        {glyphStrokeList[0].strokes.map((d, i) => (
                          <path key={`mex0-${i}`} d={d} />
                        ))}
                      </g>
                      <g transform="translate(60, 44) scale(0.41)" fill="none" stroke="var(--accent-vermilion)" strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round" opacity="0.52">
                        {glyphStrokeList[1].strokes.map((d, i) => (
                          <path key={`mex1-${i}`} d={d} />
                        ))}
                      </g>
                    </>
                  )}
                </>
              )}

              {/* CLASS C: Honest Typographic Reference Silhouette for ヴ / ゔ / ヴァ–ヴォ (No fabricated stroke numbers) */}
              {!allGlyphsHaveKanjiVg && (mode === 'guided' || showExampleOverlay) && (
                <text
                  x="54.5"
                  y="72"
                  textAnchor="middle"
                  fontSize={isMultiGlyph ? '42' : '64'}
                  className="jp-kyokasho"
                  fill={showExampleOverlay ? 'var(--accent-vermilion)' : 'var(--border-strong)'}
                  opacity={showExampleOverlay ? '0.38' : '0.26'}
                >
                  {currentItem.char}
                </text>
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
              aria-label={`Kanvas latihan menulis karakter ${currentItem.char} (${currentItem.romaji})`}
            />
          </div>

          {/* Stroke status bar */}
          <div className="row-between" style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)', flexWrap: 'wrap', gap: 6 }}>
            <span>
              Goresan ditulis: <strong className="mono">{strokes.length}</strong>
              {allGlyphsHaveKanjiVg && (
                <>
                  {' '}
                  / <strong className="mono">{expectedTotalStrokes}</strong>
                </>
              )}
            </span>
            <span>
              {mode === 'guided' &&
                allGlyphsHaveKanjiVg &&
                guidedStrokeMeta &&
                (guidedStrokeMeta.allDone
                  ? 'Semua goresan selesai ditulis — klik Periksa Tulisan!'
                  : `Ikuti goresan #${guidedStrokeMeta.globalIndex + 1} dari titik merah.`)}
              {mode === 'guided' && !allGlyphsHaveKanjiVg && 'Ikuti siluet referensi bentuk — tanpa nomor goresan buatan.'}
              {mode === 'practice' && 'Tulis bebas sambil memperhatikan proporsi dan posisi tanda.'}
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
              <span>{!isMultiGlyph && singleStrokeData ? 'Periksa Tulisan' : 'Bandingkan & Simpan'}</span>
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
              disabled={strokes.length === 0 && !evaluation && !selfEval}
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

          {/* Class A: Honest Geometric Writing Feedback Panel */}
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
                  <span className="tag mono">Posisi tengah: {evaluation.centeringScore}%</span>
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

          {/* Class B & C: Honest Self-Comparison Feedback Panel */}
          {selfEval && (
            <div className={`callout ${selfEval.score >= 75 ? 'matcha' : 'amber'}`}>
              <div className="stack-sm" style={{ width: '100%' }}>
                <strong style={{ fontSize: '0.98rem' }}>{selfEval.gradeLabel}</strong>
                <p style={{ fontSize: '0.85rem' }}>{selfEval.summaryId}</p>
                <div className="row-wrap" style={{ fontSize: '0.76rem', color: 'var(--ink-secondary)' }}>
                  <Info size={14} style={{ flexShrink: 0 }} aria-hidden="true" />
                  <span>{selfEval.honestNoteId}</span>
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
              {mode === 'test' && !evaluation && !selfEval && !showExampleOverlay && (
                <span className="tag tag-amber">Disembunyikan (Mode Uji)</span>
              )}
            </div>

            {mode === 'test' && !evaluation && !selfEval && !showExampleOverlay ? (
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

          {/* Character Selector with 5 Complete V2.1 Groups */}
          <section className="surface stack-md" aria-label="Pilih karakter untuk dilatih">
            <div className="segmented" style={{ width: '100%' }}>
              <button
                type="button"
                className={`segmented-btn${script === 'hiragana' ? ' active' : ''}`}
                style={{ flex: 1 }}
                onClick={() => handleScriptSwitch('hiragana')}
              >
                Hiragana
              </button>
              <button
                type="button"
                className={`segmented-btn${script === 'katakana' ? ' active' : ''}`}
                style={{ flex: 1 }}
                onClick={() => handleScriptSwitch('katakana')}
              >
                Katakana
              </button>
            </div>

            <div className="row-wrap" role="tablist" aria-label="Kelompok karakter latihan menulis">
              {([
                { id: 'basic' as CharFilter, label: 'Dasar (46)' },
                { id: 'dakuten' as CharFilter, label: 'Dakuten (20)' },
                { id: 'handakuten' as CharFilter, label: 'Handakuten (5)' },
                { id: 'youon' as CharFilter, label: 'Yōon (33)' },
                { id: 'special' as CharFilter, label: script === 'hiragana' ? 'Khusus (2)' : 'Serapan (18)' },
              ]).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={charFilter === tab.id}
                  className={`btn btn-sm ${charFilter === tab.id ? 'btn-primary' : 'btn-secondary'}`}
                  onClick={() => handleFilterSwitch(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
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
                    <span className="kana-cell-glyph" style={{ fontSize: item.char.length > 1 ? '1.1rem' : '1.35rem' }}>
                      {item.char}
                    </span>
                    <span className="kana-cell-romaji" style={{ fontSize: '0.64rem' }}>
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
