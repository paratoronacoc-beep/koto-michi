import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BookmarkPlus,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eraser,
  Eye,
  EyeOff,
  Info,
  PenTool,
  PlusCircle,
  Sparkles,
  Undo2,
  XCircle,
} from 'lucide-react';
import {
  KANJI_BY_CHAR,
  KANJI_ITEMS,
  KANJI_UNITS,
  getKanjiByUnit,
} from '../data/kanji';
import { useApp } from '../context/AppContext';
import type { KanjiItem, KanjiLevel } from '../types';
import { AudioButton } from '../components/AudioButton';

type KanjiTab = 'learn' | 'practice' | 'writing';
type KanjiExerciseMode =
  | 'recognition'
  | 'meaning'
  | 'reading'
  | 'vocab-completion'
  | 'context';

interface KanjiQuizQuestion {
  id: string;
  kanjiId: string;
  mode: KanjiExerciseMode;
  promptId: string;
  promptJp: string;
  options: string[];
  correctIndex: number;
  explanationId: string;
}

const MODE_LABELS: { id: KanjiExerciseMode; label: string; desc: string }[] = [
  { id: 'recognition', label: '1. Pengenalan Kanji', desc: 'Pilih kanji dari arti & bacaan' },
  { id: 'meaning', label: '2. Kanji → Arti', desc: 'Tebak arti bahasa Indonesia' },
  { id: 'reading', label: '3. Bacaan (On/Kun)', desc: 'Pilih cara baca yang benar' },
  { id: 'vocab-completion', label: '4. Lengkapi Kosakata', desc: 'Pilih kanji pembentuk kata' },
  { id: 'context', label: '5. Kanji dalam Kalimat', desc: 'Pahami kanji di konteks kalimat' },
];

function buildKanjiQuestions(
  pool: KanjiItem[],
  mode: KanjiExerciseMode,
  count: number,
  seed: number,
): KanjiQuizQuestion[] {
  const source = pool.length >= 4 ? pool : KANJI_ITEMS;
  const rotated = source.map((_, i) => source[(i + seed) % source.length]);
  const selected = rotated.slice(0, Math.min(count, rotated.length));

  return selected.map((item, idx) => {
    const distractors = KANJI_ITEMS.filter((other) => other.id !== item.id)
      .slice((idx * 7 + seed) % (KANJI_ITEMS.length - 5))
      .concat(KANJI_ITEMS.filter((other) => other.id !== item.id));

    const uniquePick = (extract: (k: KanjiItem) => string, correctVal: string): string[] => {
      const seen = new Set<string>([correctVal]);
      const opts = [correctVal];
      for (const candidate of distractors) {
        const val = extract(candidate);
        if (val && !seen.has(val)) {
          seen.add(val);
          opts.push(val);
          if (opts.length === 4) break;
        }
      }
      // Deterministic permutation based on idx + seed
      const shift = (idx + seed) % opts.length;
      return [...opts.slice(shift), ...opts.slice(0, shift)];
    };

    const primaryReading = item.kunyomi[0] || item.onyomi[0] || item.exampleVocab[0]?.kana || '';
    const vocab = item.exampleVocab[0];

    if (mode === 'recognition') {
      const options = uniquePick((k) => k.char, item.char);
      return {
        id: `kq-rec-${item.id}-${seed}`,
        kanjiId: item.id,
        mode,
        promptId: `Pilih karakter Kanji yang berarti "${item.meaningId}"`,
        promptJp: primaryReading,
        options,
        correctIndex: options.indexOf(item.char),
        explanationId: `${item.char} berarti "${item.meaningId}" (On: ${item.onyomi.join('・') || '—'} / Kun: ${item.kunyomi.join('・') || '—'}). Contoh: ${vocab.japanese} (${vocab.kana} = ${vocab.meaningId}).`,
      };
    }

    if (mode === 'meaning') {
      const options = uniquePick((k) => k.meaningId, item.meaningId);
      return {
        id: `kq-mean-${item.id}-${seed}`,
        kanjiId: item.id,
        mode,
        promptId: 'Apa arti utama karakter Kanji berikut?',
        promptJp: item.char,
        options,
        correctIndex: options.indexOf(item.meaningId),
        explanationId: `${item.char} berarti "${item.meaningId}". Mnemonik: ${item.mnemonicId}`,
      };
    }

    if (mode === 'reading') {
      const targetRead = item.exampleVocab[0].kana;
      const options = uniquePick((k) => k.exampleVocab[0].kana, targetRead);
      return {
        id: `kq-read-${item.id}-${seed}`,
        kanjiId: item.id,
        mode,
        promptId: `Bagaimana cara membaca kosakata 「${vocab.japanese}」 (${vocab.meaningId})?`,
        promptJp: vocab.japanese,
        options,
        correctIndex: options.indexOf(targetRead),
        explanationId: `${vocab.japanese} dibaca ${vocab.kana} (${vocab.romaji}), yang berarti "${vocab.meaningId}".`,
      };
    }

    if (mode === 'vocab-completion') {
      const masked = vocab.japanese.replace(item.char, '□');
      const options = uniquePick((k) => k.char, item.char);
      return {
        id: `kq-vcomp-${item.id}-${seed}`,
        kanjiId: item.id,
        mode,
        promptId: `Lengkapi kanji yang tepat untuk kata "${vocab.meaningId}" (${vocab.kana}):`,
        promptJp: masked,
        options,
        correctIndex: options.indexOf(item.char),
        explanationId: `Kata lengkapnya adalah ${vocab.japanese} (${vocab.kana}) yang berarti "${vocab.meaningId}".`,
      };
    }

    // context mode
    const maskedSentence = item.exampleSentence.japanese.replace(item.char, '（　）');
    const options = uniquePick((k) => k.char, item.char);
    return {
      id: `kq-ctx-${item.id}-${seed}`,
      kanjiId: item.id,
      mode,
      promptId: `Pilih Kanji yang melengkapi kalimat: "${item.exampleSentence.meaningId}"`,
      promptJp: maskedSentence,
      options,
      correctIndex: options.indexOf(item.char),
      explanationId: `Kalimat lengkap: ${item.exampleSentence.japanese} (${item.exampleSentence.kana}) — "${item.exampleSentence.meaningId}".`,
    };
  });
}

export const KanjiPage: React.FC = () => {
  const {
    state,
    enrollInSrs,
    addPersonalVocab,
    recordMistake,
    recordPracticeActivity,
    recordWritingAttempt,
    setLastVisited,
  } = useApp();

  const [tab, setTab] = useState<KanjiTab>('learn');
  const [levelFilter, setLevelFilter] = useState<KanjiLevel | 'all'>('all');
  const [selectedUnit, setSelectedUnit] = useState<number>(1);
  const [selectedKanjiId, setSelectedKanjiId] = useState<string>(KANJI_ITEMS[0].id);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  // Practice Quiz State
  const [exerciseMode, setExerciseMode] = useState<KanjiExerciseMode>('meaning');
  const [quizSeed, setQuizSeed] = useState(0);
  const [quizIndex, setQuizIndex] = useState(0);
  const [chosenOpt, setChosenOpt] = useState<number | null>(null);
  const [quizCorrect, setQuizCorrect] = useState(0);
  const [quizDone, setQuizDone] = useState(false);

  // Kanji Writing Canvas State (Honest typographic Kyōkasho reference, no fabricated stroke numbers)
  const [strokes, setStrokes] = useState<{ x: number; y: number }[][]>([]);
  const [showGuide, setShowGuide] = useState(true);
  const [writingSavedMsg, setWritingSavedMsg] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const boardWrapRef = useRef<HTMLDivElement | null>(null);
  const activeStrokeRef = useRef<{ x: number; y: number }[] | null>(null);
  const isDrawingRef = useRef(false);

  useEffect(() => {
    setLastVisited('/kanji', 'Kanji Studio');
  }, [setLastVisited]);

  const visibleUnits = useMemo(
    () => (levelFilter === 'all' ? KANJI_UNITS : KANJI_UNITS.filter((u) => u.level === levelFilter)),
    [levelFilter],
  );

  const activeUnitNum = useMemo(
    () => (visibleUnits.some((u) => u.unit === selectedUnit) ? selectedUnit : visibleUnits[0]?.unit ?? 1),
    [visibleUnits, selectedUnit],
  );

  const unitKanji = useMemo(() => getKanjiByUnit(activeUnitNum), [activeUnitNum]);
  const selectedKanji = useMemo(
    () => KANJI_ITEMS.find((k) => k.id === selectedKanjiId) ?? unitKanji[0] ?? KANJI_ITEMS[0],
    [selectedKanjiId, unitKanji],
  );

  const unitMeta = useMemo(
    () => KANJI_UNITS.find((u) => u.unit === activeUnitNum) ?? KANJI_UNITS[0],
    [activeUnitNum],
  );

  const quizQuestions = useMemo(
    () => buildKanjiQuestions(unitKanji, exerciseMode, 8, quizSeed),
    [unitKanji, exerciseMode, quizSeed],
  );
  const currentQ = quizQuestions[quizIndex];

  // Kanji Progress Summary
  const kanjiStats = useMemo(() => {
    const enrolled = KANJI_ITEMS.filter((k) => Boolean(state.srsCards[k.id]));
    const mastered = enrolled.filter((k) => state.srsCards[k.id]?.mastery === 'mastered');
    return {
      total: KANJI_ITEMS.length,
      beginnerTotal: KANJI_ITEMS.filter((k) => k.level === 'beginner').length,
      n5Total: KANJI_ITEMS.filter((k) => k.level === 'N5').length,
      n4Total: KANJI_ITEMS.filter((k) => k.level === 'N4').length,
      enrolled: enrolled.length,
      mastered: mastered.length,
    };
  }, [state.srsCards]);

  const selectKanji = (k: KanjiItem) => {
    setSelectedKanjiId(k.id);
    setSelectedUnit(k.unit);
    setStrokes([]);
    setWritingSavedMsg(null);
  };

  const handleSaveVocabToNotebook = (v: KanjiItem['exampleVocab'][number]) => {
    addPersonalVocab({
      japanese: v.japanese,
      reading: v.kana,
      romaji: v.romaji,
      meaningId: v.meaningId,
      example: selectedKanji.exampleSentence.japanese,
      sourceLabel: `Kanji Studio (${selectedKanji.char})`,
    });
    setSavedNotice(`"${v.japanese}" disimpan ke Buku Kosakata Pribadi.`);
  };

  const handleStartQuiz = (nextMode: KanjiExerciseMode) => {
    setExerciseMode(nextMode);
    setQuizSeed((s) => s + 3);
    setQuizIndex(0);
    setChosenOpt(null);
    setQuizCorrect(0);
    setQuizDone(false);
  };

  const handleAnswerQuiz = (idx: number) => {
    if (!currentQ || chosenOpt !== null) return;
    setChosenOpt(idx);
    const isRight = idx === currentQ.correctIndex;
    if (isRight) {
      setQuizCorrect((c) => c + 1);
    } else {
      recordMistake({
        questionId: currentQ.id,
        category: 'kanji',
        level: selectedKanji.level === 'beginner' ? 'Basic' : selectedKanji.level,
        prompt: `${currentQ.promptId} (${currentQ.promptJp})`,
        correctAnswer: currentQ.options[currentQ.correctIndex],
        userAnswer: currentQ.options[idx],
        explanationId: currentQ.explanationId,
      });
    }
    recordPracticeActivity(1, isRight ? 1 : 0, 5);
  };

  const handleNextQuestion = () => {
    if (quizIndex + 1 >= quizQuestions.length) {
      setQuizDone(true);
    } else {
      setQuizIndex((i) => i + 1);
      setChosenOpt(null);
    }
  };

  // Kanji Writing Canvas Render + ResizeObserver
  const redrawCanvas = useCallback(
    (committed: { x: number; y: number }[][], active: { x: number; y: number }[] | null) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      const w = Math.max(1, Math.round(rect.width * dpr));
      const h = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, rect.width, rect.height);
      const ink =
        getComputedStyle(document.documentElement).getPropertyValue('--ink-primary').trim() ||
        '#1c2127';
      ctx.strokeStyle = ink;
      ctx.fillStyle = ink;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.lineWidth = Math.max(4.5, Math.min(9, rect.width * 0.022));

      const drawStroke = (pts: { x: number; y: number }[]) => {
        if (pts.length === 0) return;
        if (pts.length === 1) {
          ctx.beginPath();
          ctx.arc(pts[0].x * rect.width, pts[0].y * rect.height, 3.2, 0, Math.PI * 2);
          ctx.fill();
          return;
        }
        ctx.beginPath();
        ctx.moveTo(pts[0].x * rect.width, pts[0].y * rect.height);
        for (let i = 1; i < pts.length; i++) {
          ctx.lineTo(pts[i].x * rect.width, pts[i].y * rect.height);
        }
        ctx.stroke();
      };

      committed.forEach(drawStroke);
      if (active) drawStroke(active);
      ctx.restore();
    },
    [],
  );

  useEffect(() => {
    if (tab !== 'writing') return;
    redrawCanvas(strokes, activeStrokeRef.current);
  }, [tab, strokes, redrawCanvas, state.settings.theme]);

  useEffect(() => {
    if (tab !== 'writing') return;
    const onResize = () => redrawCanvas(strokes, activeStrokeRef.current);
    window.addEventListener('resize', onResize);
    window.addEventListener('orientationchange', onResize);
    const wrap = boardWrapRef.current;
    let obs: ResizeObserver | null = null;
    if (wrap && typeof ResizeObserver !== 'undefined') {
      obs = new ResizeObserver(onResize);
      obs.observe(wrap);
    }
    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('orientationchange', onResize);
      obs?.disconnect();
    };
  }, [tab, strokes, redrawCanvas]);

  const toNormPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return {
      x: Math.max(0, Math.min(1, (e.clientX - rect.left) / Math.max(1, rect.width))),
      y: Math.max(0, Math.min(1, (e.clientY - rect.top) / Math.max(1, rect.height))),
    };
  };

  const onPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    e.preventDefault();
    e.currentTarget.setPointerCapture?.(e.pointerId);
    isDrawingRef.current = true;
    activeStrokeRef.current = [toNormPoint(e)];
    redrawCanvas(strokes, activeStrokeRef.current);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || !activeStrokeRef.current) return;
    e.preventDefault();
    activeStrokeRef.current.push(toNormPoint(e));
    redrawCanvas(strokes, activeStrokeRef.current);
  };

  const onPointerUp = () => {
    if (!isDrawingRef.current || !activeStrokeRef.current) return;
    isDrawingRef.current = false;
    const finished = activeStrokeRef.current;
    activeStrokeRef.current = null;
    if (finished.length > 0) {
      setStrokes((prev) => [...prev, finished]);
    }
  };

  const handleSaveKanjiWriting = () => {
    if (strokes.length === 0) return;
    const diff = Math.abs(strokes.length - selectedKanji.strokeCount);
    const score = Math.max(60, 95 - diff * 10);
    recordWritingAttempt(selectedKanji.char, score);
    setWritingSavedMsg(
      diff === 0
        ? `Tercatat (${strokes.length}/${selectedKanji.strokeCount} goresan cocok). Bandingkan proporsi tulisan Anda dengan referensi huruf Kyōkasho.`
        : `Tercatat (${strokes.length} goresan; standar kanji ini ${selectedKanji.strokeCount} goresan). Bandingkan keseimbangan bentuknya dengan siluet referensi.`,
    );
  };

  const currentIdxInUnit = Math.max(0, unitKanji.findIndex((k) => k.id === selectedKanji.id));
  const isEnrolled = Boolean(state.srsCards[selectedKanji.id]);

  return (
    <div className="stack-lg">
      <header className="page-header">
        <div>
          <div className="page-kicker">
            <span className="jp">漢字スタジオ</span> · Pemula ({kanjiStats.beginnerTotal}) · JLPT N5 ({kanjiStats.n5Total}) · JLPT N4 ({kanjiStats.n4Total})
          </div>
          <h1>Kanji Learning Studio</h1>
          <p className="page-lead">
            100 Kanji terkurasi dalam 10 unit bertahap — dipelajari bersama kosakata nyata, kalimat konteks, SRS terjadwal, dan latihan menulis mandiri.
          </p>
        </div>

        <div className="segmented" role="tablist" aria-label="Mode modul Kanji">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'learn'}
            className={`segmented-btn${tab === 'learn' ? ' active' : ''}`}
            onClick={() => setTab('learn')}
          >
            Unit &amp; Detail
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'practice'}
            className={`segmented-btn${tab === 'practice' ? ' active' : ''}`}
            onClick={() => setTab('practice')}
          >
            Latihan (5 Mode)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'writing'}
            className={`segmented-btn${tab === 'writing' ? ' active' : ''}`}
            onClick={() => setTab('writing')}
          >
            Menulis Kanji
          </button>
        </div>
      </header>

      {/* Compact Editorial Progress Strip */}
      <div className="metric-strip" aria-label="Ringkasan progres Kanji">
        <div className="metric-cell">
          <span className="metric-label">Total Kurikulum</span>
          <span className="metric-value">{kanjiStats.total}</span>
          <span className="metric-note">10 unit (Pemula · N5 · N4)</span>
        </div>
        <div className="metric-cell">
          <span className="metric-label">Aktif di SRS</span>
          <span className="metric-value">{kanjiStats.enrolled}</span>
          <span className="metric-note">Masuk jadwal Daily Review</span>
        </div>
        <div className="metric-cell">
          <span className="metric-label">Dikuasai (Mastered)</span>
          <span className="metric-value">{kanjiStats.mastered}</span>
          <span className="metric-note">Teruji melalui ulasan berkala</span>
        </div>
        <div className="metric-cell">
          <span className="metric-label">Unit Aktif</span>
          <span className="metric-value">Unit {activeUnitNum}</span>
          <span className="metric-note">{unitMeta.level === 'beginner' ? 'Pemula' : `JLPT ${unitMeta.level}`}</span>
        </div>
      </div>

      {/* Level Filter + Unit Selector */}
      <section className="surface stack-sm" aria-label="Filter level dan unit Kanji">
        <div className="row-between" style={{ flexWrap: 'wrap', gap: 10 }}>
          <div className="row-wrap">
            {([
              { id: 'all', label: 'Semua (100)' },
              { id: 'beginner', label: 'Pemula (20)' },
              { id: 'N5', label: 'JLPT N5 (40)' },
              { id: 'N4', label: 'JLPT N4 (40)' },
            ] as const).map((lv) => (
              <button
                key={lv.id}
                type="button"
                className={`btn btn-sm ${levelFilter === lv.id ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => {
                  setLevelFilter(lv.id);
                  const first = lv.id === 'all' ? KANJI_UNITS[0] : KANJI_UNITS.find((u) => u.level === lv.id);
                  if (first) {
                    setSelectedUnit(first.unit);
                    const firstK = getKanjiByUnit(first.unit)[0];
                    if (firstK) setSelectedKanjiId(firstK.id);
                  }
                }}
              >
                {lv.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="btn btn-sm btn-secondary"
            onClick={() => {
              unitKanji.forEach((k) => enrollInSrs(k.id, 'kanji'));
              setSavedNotice(`10 Kanji dari ${unitMeta.title} ditambahkan ke jadwal SRS Daily Review.`);
            }}
          >
            <PlusCircle size={15} aria-hidden="true" />
            <span>Masukkan Unit {activeUnitNum} ke SRS</span>
          </button>
        </div>

        <div className="row-wrap" style={{ gap: 6 }}>
          {visibleUnits.map((u) => (
            <button
              key={u.unit}
              type="button"
              className={`btn btn-sm ${activeUnitNum === u.unit ? 'btn-vermilion' : 'btn-ghost'}`}
              onClick={() => {
                setSelectedUnit(u.unit);
                const firstK = getKanjiByUnit(u.unit)[0];
                if (firstK) setSelectedKanjiId(firstK.id);
                setQuizIndex(0);
                setChosenOpt(null);
                setQuizDone(false);
              }}
            >
              <span>Unit {u.unit}</span>
              <span className="tag" style={{ fontSize: '0.66rem', padding: '1px 5px' }}>
                {u.level === 'beginner' ? 'Dasar' : u.level}
              </span>
            </button>
          ))}
        </div>
        <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
          <strong>{unitMeta.title}</strong> ({unitMeta.japaneseTitle}) — {unitMeta.objectiveId}
        </p>
        {savedNotice && (
          <div className="callout matcha" style={{ padding: '8px 12px', fontSize: '0.82rem' }}>
            <CheckCircle2 size={15} aria-hidden="true" />
            <span>{savedNotice}</span>
          </div>
        )}
      </section>

      {/* TAB 1: LEARN BY UNIT */}
      {tab === 'learn' && (
        <div className="landscape-split">
          {/* Left: Unit Kanji Grid */}
          <section className="surface stack-md landscape-scroll-pane" aria-label="Daftar kanji dalam unit">
            <div className="row-between">
              <h2>Karakter Unit {activeUnitNum}</h2>
              <span className="tag">{unitKanji.length} Kanji</span>
            </div>

            <div className="kanji-grid">
              {unitKanji.map((k) => {
                const srs = state.srsCards[k.id];
                return (
                  <button
                    key={k.id}
                    type="button"
                    className={`kanji-tile${k.id === selectedKanji.id ? ' selected' : ''}${
                      srs ? ` ${srs.mastery}` : ''
                    }`}
                    onClick={() => selectKanji(k)}
                  >
                    <span className="kanji-tile-char">{k.char}</span>
                    <span className="kanji-tile-meaning">{k.meaningId}</span>
                  </button>
                );
              })}
            </div>

            <div className="callout" style={{ padding: '10px 14px', fontSize: '0.82rem' }}>
              <Info size={15} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
              <span>
                <strong>Prinsip belajar Kanji:</strong> Bedakan penguasaan karakter tunggal (arti &amp; konsep) dengan penguasaan kosakata majemuk (cara baca nyata di kalimat). Jangan menghafal daftar bacaan terpisah tanpa contoh kata.
              </span>
            </div>
          </section>

          {/* Right: Detailed Kanji Inspector */}
          <section className="surface stack-md landscape-scroll-pane" aria-label="Detail Kanji terpilih">
            <div className="row-between" style={{ alignItems: 'flex-start', flexWrap: 'wrap' }}>
              <div className="row-wrap" style={{ gap: 14, alignItems: 'center' }}>
                <div className="kanji-specimen-box" aria-label={`Karakter kanji ${selectedKanji.char}`}>
                  {selectedKanji.char}
                </div>
                <div className="stack-sm">
                  <div className="row-wrap">
                    <span className="tag tag-indigo">
                      {selectedKanji.level === 'beginner' ? 'Pemula' : `JLPT ${selectedKanji.level}`}
                    </span>
                    <span className="tag mono">{selectedKanji.strokeCount} goresan</span>
                    {isEnrolled && (
                      <span className="tag tag-matcha">
                        SRS: {state.srsCards[selectedKanji.id].mastery}
                      </span>
                    )}
                  </div>
                  <h2 style={{ fontSize: '1.35rem', textTransform: 'capitalize' }}>
                    {selectedKanji.meaningId}
                  </h2>
                  <div className="row-wrap" style={{ gap: 8 }}>
                    <AudioButton
                      text={selectedKanji.exampleVocab[0]?.japanese ?? selectedKanji.char}
                      label="Dengar Kata"
                    />
                    <button
                      type="button"
                      className="btn btn-sm btn-secondary"
                      onClick={() => setTab('writing')}
                    >
                      <PenTool size={14} aria-hidden="true" />
                      <span>Latih Menulis</span>
                    </button>
                    {!isEnrolled && (
                      <button
                        type="button"
                        className="btn btn-sm btn-primary"
                        onClick={() => {
                          enrollInSrs(selectedKanji.id, 'kanji');
                          setSavedNotice(`Kanji ${selectedKanji.char} masuk ke jadwal Daily Review.`);
                        }}
                      >
                        <PlusCircle size={14} aria-hidden="true" />
                        <span>+ SRS</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Readings Grid */}
            <div className="two-col-grid">
              <div className="surface-subtle stack-sm">
                <span className="field-label">Onyomi (音読み · Bacaan Majemuk)</span>
                <div className="jp" style={{ fontSize: '1.08rem', fontWeight: 700, color: 'var(--accent-indigo)' }}>
                  {selectedKanji.onyomi.length > 0 ? selectedKanji.onyomi.join(' ・ ') : '—'}
                </div>
              </div>
              <div className="surface-subtle stack-sm">
                <span className="field-label">Kunyomi (訓読み · Bacaan Asli Jepang)</span>
                <div className="jp" style={{ fontSize: '1.08rem', fontWeight: 700, color: 'var(--accent-matcha)' }}>
                  {selectedKanji.kunyomi.length > 0 ? selectedKanji.kunyomi.join(' ・ ') : '—'}
                </div>
              </div>
            </div>

            {/* Mnemonic & Note */}
            <div className="stack-sm" style={{ fontSize: '0.88rem' }}>
              <p>
                <strong>Bayangan bentuk:</strong> {selectedKanji.mnemonicId}
              </p>
              {selectedKanji.notesId && (
                <p style={{ color: 'var(--ink-secondary)' }}>
                  <strong>Catatan penggunaan:</strong> {selectedKanji.notesId}
                </p>
              )}
            </div>

            {/* Compound Vocabulary (Separated explicitly from individual Kanji) */}
            <div className="stack-sm">
              <h3>Kosakata Nyata Menggunakan {selectedKanji.char}</h3>
              {selectedKanji.exampleVocab.map((v) => (
                <div
                  key={`${selectedKanji.id}-${v.japanese}`}
                  className="surface-subtle row-between"
                  style={{ flexWrap: 'wrap', gap: 8, padding: '10px 12px' }}
                >
                  <div>
                    <div className="row-wrap" style={{ gap: 8 }}>
                      <strong className="jp" style={{ fontSize: '1.06rem' }}>
                        {v.japanese}
                      </strong>
                      <span className="jp" style={{ color: 'var(--ink-secondary)', fontSize: '0.88rem' }}>
                        ({v.kana})
                      </span>
                      {state.settings.showRomaji && (
                        <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                          {v.romaji}
                        </span>
                      )}
                    </div>
                    <div style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>{v.meaningId}</div>
                  </div>
                  <div className="row-wrap">
                    <AudioButton text={v.japanese} compact />
                    <button
                      type="button"
                      className="btn btn-sm btn-ghost"
                      onClick={() => handleSaveVocabToNotebook(v)}
                      title="Simpan ke Buku Kosakata Pribadi"
                    >
                      <BookmarkPlus size={14} aria-hidden="true" />
                      <span>Simpan</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Example Sentence */}
            <div className="callout">
              <div className="stack-sm" style={{ width: '100%' }}>
                <div className="row-between">
                  <span className="field-label">Contoh Kalimat dalam Konteks</span>
                  <AudioButton text={selectedKanji.exampleSentence.japanese} compact />
                </div>
                <div className="jp" style={{ fontSize: '1.05rem', fontWeight: 600 }}>
                  {selectedKanji.exampleSentence.japanese}
                </div>
                <div className="jp" style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
                  {selectedKanji.exampleSentence.kana}
                </div>
                {state.settings.showRomaji && (
                  <div className="mono" style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
                    {selectedKanji.exampleSentence.romaji}
                  </div>
                )}
                <div style={{ fontSize: '0.86rem' }}>{selectedKanji.exampleSentence.meaningId}</div>
              </div>
            </div>

            {/* Related Kanji Jump */}
            {selectedKanji.relatedKanji.length > 0 && (
              <div className="row-wrap" style={{ alignItems: 'center' }}>
                <span className="field-label">Kanji terkait:</span>
                {selectedKanji.relatedKanji.map((relChar) => {
                  const target = KANJI_BY_CHAR.get(relChar);
                  if (!target) return null;
                  return (
                    <button
                      key={relChar}
                      type="button"
                      className="btn btn-sm btn-secondary"
                      onClick={() => selectKanji(target)}
                    >
                      <span className="jp">{target.char}</span>
                      <span>({target.meaningId})</span>
                    </button>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      )}

      {/* TAB 2: 5 EXERCISE MODES */}
      {tab === 'practice' && (
        <section className="surface stack-md" aria-label="Latihan interaktif Kanji">
          <div className="row-wrap">
            {MODE_LABELS.map((m) => (
              <button
                key={m.id}
                type="button"
                className={`btn btn-sm ${exerciseMode === m.id ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => handleStartQuiz(m.id)}
              >
                {m.label}
              </button>
            ))}
          </div>

          {quizDone ? (
            <div className="callout matcha stack-sm">
              <div className="row-between" style={{ width: '100%', flexWrap: 'wrap' }}>
                <div>
                  <h3>Latihan Unit {activeUnitNum} Selesai</h3>
                  <p>
                    Skor Anda: <strong>{quizCorrect}/{quizQuestions.length}</strong> (
                    {Math.round((quizCorrect / Math.max(1, quizQuestions.length)) * 100)}%). Jawaban salah otomatis dicatat di Buku Kesalahan.
                  </p>
                </div>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => handleStartQuiz(exerciseMode)}
                >
                  <Sparkles size={16} aria-hidden="true" />
                  <span>Ulangi Set Baru</span>
                </button>
              </div>
            </div>
          ) : currentQ ? (
            <div className="stack-md">
              <div className="row-between">
                <span className="tag tag-indigo">
                  Soal {quizIndex + 1} / {quizQuestions.length}
                </span>
                <span className="mono" style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
                  Benar: {quizCorrect}
                </span>
              </div>

              <div className="surface-subtle stack-sm" style={{ textAlign: 'center', padding: '20px 16px' }}>
                <p style={{ fontSize: '0.9rem', color: 'var(--ink-secondary)' }}>{currentQ.promptId}</p>
                <div
                  className="jp"
                  style={{
                    fontSize: currentQ.promptJp.length <= 2 ? '3.4rem' : '1.45rem',
                    fontWeight: 700,
                    lineHeight: 1.35,
                  }}
                >
                  {currentQ.promptJp}
                </div>
              </div>

              <div className="quiz-options">
                {currentQ.options.map((opt, idx) => {
                  const isSelected = chosenOpt === idx;
                  const isCorrect = idx === currentQ.correctIndex;
                  let cls = 'quiz-option';
                  if (chosenOpt !== null) {
                    if (isCorrect) cls += ' correct';
                    else if (isSelected) cls += ' incorrect';
                  }
                  return (
                    <button
                      key={`${currentQ.id}-${idx}`}
                      type="button"
                      className={cls}
                      disabled={chosenOpt !== null}
                      onClick={() => handleAnswerQuiz(idx)}
                    >
                      <span className="jp" style={{ fontSize: opt.length <= 2 ? '1.6rem' : '1rem' }}>
                        {opt}
                      </span>
                      {chosenOpt !== null && isCorrect && <CheckCircle2 size={18} aria-hidden="true" />}
                      {chosenOpt !== null && isSelected && !isCorrect && <XCircle size={18} aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>

              {chosenOpt !== null && (
                <div className={`callout ${chosenOpt === currentQ.correctIndex ? 'matcha' : 'vermilion'}`}>
                  <div className="stack-sm" style={{ width: '100%' }}>
                    <strong>
                      {chosenOpt === currentQ.correctIndex ? 'Tepat!' : 'Perlu Diingat Kembali'}
                    </strong>
                    <p style={{ fontSize: '0.88rem' }}>{currentQ.explanationId}</p>
                    <div>
                      <button type="button" className="btn btn-primary btn-sm" onClick={handleNextQuestion}>
                        <span>{quizIndex + 1 >= quizQuestions.length ? 'Lihat Ringkasan' : 'Soal Berikutnya'}</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ) : null}
        </section>
      )}

      {/* TAB 3: KANJI WRITING PRACTICE (6th Exercise Mode — Honest Kyōkasho proportion guide) */}
      {tab === 'writing' && (
        <div className="writing-landscape-grid">
          <section className="surface stack-md" aria-label="Kanvas latihan menulis Kanji">
            <div className="row-between" style={{ flexWrap: 'wrap', gap: 8 }}>
              <div className="row-wrap">
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => selectKanji(unitKanji[(currentIdxInUnit - 1 + unitKanji.length) % unitKanji.length])}
                  aria-label="Kanji sebelumnya"
                >
                  <ChevronLeft size={15} aria-hidden="true" />
                </button>
                <span className="jp-kyokasho" style={{ fontSize: '2rem', fontWeight: 700, lineHeight: 1 }}>
                  {selectedKanji.char}
                </span>
                <div>
                  <strong style={{ textTransform: 'capitalize' }}>{selectedKanji.meaningId}</strong>
                  <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
                    {selectedKanji.strokeCount} goresan standar · Unit {activeUnitNum}
                  </div>
                </div>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => selectKanji(unitKanji[(currentIdxInUnit + 1) % unitKanji.length])}
                  aria-label="Kanji berikutnya"
                >
                  <ChevronRight size={15} aria-hidden="true" />
                </button>
              </div>
              <AudioButton text={selectedKanji.exampleVocab[0]?.japanese ?? selectedKanji.char} label="Dengar" />
            </div>

            <div className="writing-board-wrap" ref={boardWrapRef}>
              <svg className="writing-board-guide" viewBox="0 0 100 100" aria-hidden="true">
                <line x1="50" y1="0" x2="50" y2="100" stroke="var(--border-hairline)" strokeWidth="0.8" strokeDasharray="3 3" />
                <line x1="0" y1="50" x2="100" y2="50" stroke="var(--border-hairline)" strokeWidth="0.8" strokeDasharray="3 3" />
                <rect x="8" y="8" width="84" height="84" fill="none" stroke="var(--border-hairline)" strokeWidth="0.6" strokeDasharray="2 3" />
                {showGuide && (
                  <text
                    x="50"
                    y="75"
                    textAnchor="middle"
                    fontSize="74"
                    className="jp-kyokasho"
                    fill="var(--border-strong)"
                    opacity="0.28"
                  >
                    {selectedKanji.char}
                  </text>
                )}
              </svg>
              <canvas
                ref={canvasRef}
                className="writing-board-canvas"
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={onPointerUp}
                onPointerCancel={onPointerUp}
                aria-label={`Kanvas menulis Kanji ${selectedKanji.char}`}
              />
            </div>

            <div className="row-between" style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>
              <span>
                Goresan ditulis: <strong className="mono">{strokes.length}</strong> /{' '}
                <strong className="mono">{selectedKanji.strokeCount}</strong>
              </span>
              <span>Ikuti kaidah umum Kanji: atas → bawah, kiri → kanan</span>
            </div>

            <div className="row-wrap" style={{ justifyContent: 'center' }}>
              <button
                type="button"
                className="btn btn-primary"
                disabled={strokes.length === 0}
                onClick={handleSaveKanjiWriting}
              >
                <CheckCircle2 size={15} aria-hidden="true" />
                <span>Simpan Latihan</span>
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                disabled={strokes.length === 0}
                onClick={() => setStrokes((prev) => prev.slice(0, -1))}
              >
                <Undo2 size={14} aria-hidden="true" />
                <span>Undo</span>
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                disabled={strokes.length === 0}
                onClick={() => {
                  setStrokes([]);
                  setWritingSavedMsg(null);
                }}
              >
                <Eraser size={14} aria-hidden="true" />
                <span>Hapus</span>
              </button>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setShowGuide((v) => !v)}
              >
                {showGuide ? <EyeOff size={14} aria-hidden="true" /> : <Eye size={14} aria-hidden="true" />}
                <span>{showGuide ? 'Sembunyikan Siluet' : 'Tampilkan Siluet'}</span>
              </button>
            </div>

            {writingSavedMsg && (
              <div className="callout matcha" style={{ fontSize: '0.84rem' }}>
                <CheckCircle2 size={15} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
                <span>{writingSavedMsg}</span>
              </div>
            )}
          </section>

          <aside className="surface stack-md landscape-scroll-pane">
            <h3>Referensi Proporsi &amp; Pilihan Kanji</h3>
            <div className="callout" style={{ fontSize: '0.8rem', padding: '10px 12px' }}>
              <Info size={15} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
              <span>
                Latihan menulis Kanji menggunakan panduan siluet huruf standar pendidikan (Kyōkasho) dan jumlah goresan resmi. Aplikasi tidak mengarang animasi urutan goresan Kanji bila jalur vektornya belum diverifikasi per goresan.
              </span>
            </div>
            <p style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)' }}>
              <strong>Tips mengingat:</strong> {selectedKanji.mnemonicId}
            </p>
            <div className="kanji-grid">
              {unitKanji.map((k) => (
                <button
                  key={k.id}
                  type="button"
                  className={`kanji-tile${k.id === selectedKanji.id ? ' selected' : ''}`}
                  style={{ minHeight: 62, padding: '6px 4px' }}
                  onClick={() => selectKanji(k)}
                >
                  <span className="kanji-tile-char" style={{ fontSize: '1.5rem' }}>
                    {k.char}
                  </span>
                  <span className="kanji-tile-meaning">{k.meaningId}</span>
                </button>
              ))}
            </div>
          </aside>
        </div>
      )}
    </div>
  );
};
