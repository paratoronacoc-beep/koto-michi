import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  Layers,
  Plus,
  RotateCcw,
  Search,
  Shuffle,
  Sparkles,
  Star,
  Volume2,
  XCircle,
} from 'lucide-react';
import { VOCAB_CATEGORIES, VOCAB_UNITS, VOCABULARY_ITEMS } from '../data/vocabulary';
import type { VocabCategoryId, VocabItem } from '../types';
import { useApp } from '../context/AppContext';
import { AudioButton } from '../components/AudioButton';
import type { ReviewRating } from '../services/srs';

const FORMALITY_LABELS: Record<VocabItem['formality'], { label: string; cls: string }> = {
  formal: { label: 'Formal / Kantor', cls: 'tag-indigo' },
  polite: { label: 'Sopan', cls: 'tag-matcha' },
  casual: { label: 'Kasual', cls: 'tag-amber' },
  neutral: { label: 'Netral', cls: '' },
};

type VocabTab = 'units' | 'categories' | 'favorites' | 'difficult' | 'practice';
type PracticeMode =
  | 'flashcard'
  | 'jp-to-id'
  | 'id-to-jp'
  | 'reading'
  | 'listening'
  | 'fill-blank'
  | 'random';
type PracticeScope = 'unit' | 'category' | 'favorites' | 'difficult' | 'all';

function hashStr(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function maskExampleSentence(item: VocabItem): { masked: string; targetToken: string } {
  const sentence = item.example.kana;
  // Find best matchable stem in the kana sentence
  const primaryKana = item.kana
    .split(/[・/〜（(]/)[0]
    .replace(/〜/g, '')
    .trim();
  if (primaryKana && sentence.includes(primaryKana)) {
    return {
      masked: sentence.replace(primaryKana, '[ _____ ]'),
      targetToken: primaryKana,
    };
  }
  const primaryJp = item.japanese
    .split(/[・/〜（(]/)[0]
    .replace(/〜/g, '')
    .trim();
  if (primaryJp && item.example.japanese.includes(primaryJp)) {
    return {
      masked: item.example.japanese.replace(primaryJp, '[ _____ ]'),
      targetToken: primaryJp,
    };
  }
  // Fallback: mask first segment before space or particle
  return {
    masked: `[ _____ ] — (${item.example.meaningId})`,
    targetToken: item.kana,
  };
}

export const VocabularyPage: React.FC = () => {
  const {
    state,
    todayActivity,
    enrollInSrs,
    recordSrsReview,
    recordQuizAnswer,
    toggleFavoriteVocab,
    markVocabUnitComplete,
    updateSettings,
    setLastVisited,
    speakJapanese,
  } = useApp();

  const [tab, setTab] = useState<VocabTab>('units');
  const [selectedUnit, setSelectedUnit] = useState<number>(1);
  const [selectedCategory, setSelectedCategory] = useState<VocabCategoryId>('greetings');
  const [levelFilter, setLevelFilter] = useState<'all' | 'A1' | 'A1+' | 'A2'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Practice Studio State
  const [practiceMode, setPracticeMode] = useState<PracticeMode>('flashcard');
  const [practiceScope, setPracticeScope] = useState<PracticeScope>('unit');
  const [practiceSeed, setPracticeSeed] = useState<number>(1);
  const [practiceIndex, setPracticeIndex] = useState<number>(0);
  const [flashFlipped, setFlashFlipped] = useState<boolean>(false);
  const [quizSelected, setQuizSelected] = useState<string | null>(null);
  const [quizScore, setQuizScore] = useState<{ correct: number; total: number }>({
    correct: 0,
    total: 0,
  });

  useEffect(() => {
    setLastVisited('/kosakata', 'Kosakata Dasar (260 Kata)');
  }, [setLastVisited]);

  const favoriteSet = useMemo(() => new Set(state.favoriteVocabIds), [state.favoriteVocabIds]);

  const favoriteItems = useMemo(
    () => VOCABULARY_ITEMS.filter((v) => favoriteSet.has(v.id)),
    [favoriteSet],
  );

  const difficultItems = useMemo(() => {
    return VOCABULARY_ITEMS.filter((v) => {
      const card = state.srsCards[v.id];
      return card && (card.mistakeCount > 0 || card.lapses > 0);
    }).sort((a, b) => {
      const ca = state.srsCards[a.id];
      const cb = state.srsCards[b.id];
      return (cb?.mistakeCount ?? 0) + (cb?.lapses ?? 0) * 2 - ((ca?.mistakeCount ?? 0) + (ca?.lapses ?? 0) * 2);
    });
  }, [state.srsCards]);

  const activeUnitMeta =
    VOCAB_UNITS.find((u) => u.unit === selectedUnit) ?? VOCAB_UNITS[0];

  const unitItems = useMemo(
    () => VOCABULARY_ITEMS.filter((item) => item.unit === selectedUnit),
    [selectedUnit],
  );

  const visibleCategories = useMemo(
    () =>
      levelFilter === 'all'
        ? VOCAB_CATEGORIES
        : VOCAB_CATEGORIES.filter((c) => c.level === levelFilter),
    [levelFilter],
  );

  const activeCategoryMeta =
    VOCAB_CATEGORIES.find((c) => c.id === selectedCategory) ?? VOCAB_CATEGORIES[0];

  const categoryOrSearchItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (q) {
      return VOCABULARY_ITEMS.filter(
        (item) =>
          item.japanese.toLowerCase().includes(q) ||
          item.kana.toLowerCase().includes(q) ||
          item.romaji.toLowerCase().includes(q) ||
          item.meaningId.toLowerCase().includes(q) ||
          item.partOfSpeech.toLowerCase().includes(q),
      );
    }
    return VOCABULARY_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory, searchQuery]);

  // Practice Pool based on scope
  const practicePool = useMemo(() => {
    let base: VocabItem[];
    if (practiceScope === 'unit') base = unitItems;
    else if (practiceScope === 'category') {
      base = VOCABULARY_ITEMS.filter((v) => v.category === selectedCategory);
    } else if (practiceScope === 'favorites') {
      base = favoriteItems.length > 0 ? favoriteItems : unitItems;
    } else if (practiceScope === 'difficult') {
      base = difficultItems.length > 0 ? difficultItems : unitItems;
    } else {
      base = VOCABULARY_ITEMS;
    }
    const ordered = [...base].sort(
      (a, b) => hashStr(`${practiceSeed}-${a.id}`) - hashStr(`${practiceSeed}-${b.id}`),
    );
    return practiceMode === 'random' ? ordered.slice(0, Math.min(12, ordered.length)) : ordered;
  }, [practiceScope, practiceMode, practiceSeed, unitItems, selectedCategory, favoriteItems, difficultItems]);

  const currentPracticeItem =
    practicePool[practiceIndex % Math.max(1, practicePool.length)] ?? VOCABULARY_ITEMS[0];

  // For random challenge, rotate question style deterministically per question index
  const effectiveQuizMode: Exclude<PracticeMode, 'flashcard' | 'random'> = useMemo(() => {
    if (practiceMode !== 'random') {
      return practiceMode === 'flashcard' ? 'jp-to-id' : practiceMode;
    }
    const modes: Exclude<PracticeMode, 'flashcard' | 'random'>[] = [
      'jp-to-id',
      'id-to-jp',
      'reading',
      'fill-blank',
      'listening',
    ];
    return modes[practiceIndex % modes.length];
  }, [practiceMode, practiceIndex]);

  const quizOptions = useMemo(() => {
    if (!currentPracticeItem) return [];
    const sameCategory = VOCABULARY_ITEMS.filter(
      (v) => v.id !== currentPracticeItem.id && v.category === currentPracticeItem.category,
    );
    const otherPool = VOCABULARY_ITEMS.filter((v) => v.id !== currentPracticeItem.id);
    const distractors = (sameCategory.length >= 3 ? sameCategory : otherPool)
      .sort(
        (a, b) =>
          hashStr(`d-${practiceSeed}-${currentPracticeItem.id}-${a.id}`) -
          hashStr(`d-${practiceSeed}-${currentPracticeItem.id}-${b.id}`),
      )
      .slice(0, 3);
    return [currentPracticeItem, ...distractors].sort(
      (a, b) =>
        hashStr(`o-${practiceSeed}-${currentPracticeItem.id}-${a.id}`) -
        hashStr(`o-${practiceSeed}-${currentPracticeItem.id}-${b.id}`),
    );
  }, [currentPracticeItem, practiceSeed]);

  const studiedTotal = useMemo(
    () => VOCABULARY_ITEMS.filter((v) => Boolean(state.srsCards[v.id])).length,
    [state.srsCards],
  );
  const masteredTotal = useMemo(
    () => VOCABULARY_ITEMS.filter((v) => state.srsCards[v.id]?.mastery === 'mastered').length,
    [state.srsCards],
  );

  const vocabTodayCount = todayActivity.vocabStudied ?? 0;
  const vocabDailyGoal = state.settings.dailyVocabGoal || 10;
  const vocabGoalPct = Math.min(100, Math.round((vocabTodayCount / Math.max(1, vocabDailyGoal)) * 100));

  const startPractice = (scope: PracticeScope, mode: PracticeMode) => {
    setPracticeScope(scope);
    setPracticeMode(mode);
    setPracticeIndex(0);
    setFlashFlipped(false);
    setQuizSelected(null);
    setQuizScore({ correct: 0, total: 0 });
    setPracticeSeed((s) => s + 1);
    setTab('practice');
  };

  const handleEnrollList = (list: VocabItem[]) => {
    list.forEach((item) => enrollInSrs(item.id, 'vocab'));
  };

  const handleFlashRate = (rating: ReviewRating) => {
    if (!currentPracticeItem) return;
    recordSrsReview(currentPracticeItem.id, 'vocab', rating);
    setFlashFlipped(false);
    setPracticeIndex((i) => i + 1);
  };

  const handleQuizAnswer = (pickedId: string) => {
    if (!currentPracticeItem || quizSelected) return;
    setQuizSelected(pickedId);
    const ok = pickedId === currentPracticeItem.id;
    recordQuizAnswer(currentPracticeItem.id, 'vocab', ok);
    setQuizScore((s) => ({ total: s.total + 1, correct: s.correct + (ok ? 1 : 0) }));
  };

  const renderVocabCard = (item: VocabItem) => {
    const card = state.srsCards[item.id];
    const inSrs = Boolean(card);
    const isFav = favoriteSet.has(item.id);
    const formality = FORMALITY_LABELS[item.formality];
    const hasDistinctKanji = Boolean(item.kanji && item.kanji !== item.kana);

    return (
      <article key={item.id} className="surface stack-sm">
        <div className="row-between" style={{ alignItems: 'flex-start' }}>
          <div style={{ minWidth: 0 }}>
            <div className="jp" style={{ fontSize: '1.45rem', fontWeight: 700, lineHeight: 1.25 }}>
              {item.japanese}
            </div>
            <div style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)', marginTop: 2 }}>
              <span className="jp">{item.kana}</span>
              {state.settings.showRomaji && (
                <span className="mono" style={{ marginLeft: 8, color: 'var(--accent-indigo)' }}>
                  {item.romaji}
                </span>
              )}
            </div>
          </div>
          <div className="row" style={{ gap: 6, flexShrink: 0 }}>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              aria-label={isFav ? `Hapus ${item.kana} dari favorit` : `Simpan ${item.kana} ke favorit`}
              aria-pressed={isFav}
              onClick={() => toggleFavoriteVocab(item.id)}
              style={{
                padding: '6px 8px',
                color: isFav ? 'var(--accent-amber)' : 'var(--ink-muted)',
              }}
            >
              <Star size={16} fill={isFav ? 'currentColor' : 'none'} aria-hidden="true" />
            </button>
            <AudioButton text={item.kana} compact />
          </div>
        </div>

        <div style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--ink-primary)' }}>
          {item.meaningId}
        </div>

        <div className="row-wrap">
          <span className="tag">{item.partOfSpeech}</span>
          <span className={`tag ${formality.cls}`}>{formality.label}</span>
          {item.level && <span className="tag">{item.level}</span>}
          {hasDistinctKanji && <span className="tag">Kanji</span>}
          {card && card.mistakeCount > 0 && (
            <span className="tag tag-vermilion">Perlu Ulang ({card.mistakeCount}x salah)</span>
          )}
        </div>

        <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>{item.usageNoteId}</p>

        <div className="surface-subtle row-between" style={{ alignItems: 'flex-start' }}>
          <div className="stack-sm" style={{ gap: 2, minWidth: 0 }}>
            <div className="jp" style={{ fontSize: '0.92rem', fontWeight: 600 }}>
              {item.example.japanese}
            </div>
            {state.settings.showRomaji && (
              <div className="mono" style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
                {item.example.romaji}
              </div>
            )}
            <div style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>
              {item.example.meaningId}
            </div>
          </div>
          <AudioButton text={item.example.kana} compact />
        </div>

        <div className="row-between" style={{ marginTop: 4 }}>
          <span style={{ fontSize: '0.74rem', color: 'var(--ink-muted)' }}>
            Unit {item.unit} · {VOCAB_CATEGORIES.find((c) => c.id === item.category)?.title}
          </span>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            disabled={inSrs}
            onClick={() => enrollInSrs(item.id, 'vocab')}
          >
            {inSrs ? <Check size={14} aria-hidden="true" /> : <Plus size={14} aria-hidden="true" />}
            <span>
              {inSrs
                ? card?.mastery === 'mastered'
                  ? 'Dikuasai (SRS)'
                  : 'Aktif di SRS'
                : 'Tambah ke SRS'}
            </span>
          </button>
        </div>
      </article>
    );
  };

  const blankSentence = useMemo(
    () => (currentPracticeItem ? maskExampleSentence(currentPracticeItem) : { masked: '', targetToken: '' }),
    [currentPracticeItem],
  );

  return (
    <div className="stack-lg">
      <header className="page-header">
        <div>
          <div className="page-kicker">
            <span className="jp">きほんごい</span> · {VOCABULARY_ITEMS.length} Kosakata Terkurasi ·{' '}
            {VOCAB_CATEGORIES.length} Kategori · {VOCAB_UNITS.length} Unit Bertahap
          </div>
          <h1>Kosakata Bahasa Jepang Pemula</h1>
          <p className="page-lead">
            Pelajari {VOCABULARY_ITEMS.length} kosakata terkurasi dari A1 hingga A2 secara bertahap. Terintegrasi langsung dengan penjadwalan Spaced Repetition (FSRS), flashcard, kuis kalimat, kata favorit, dan kata sulit.
          </p>
        </div>

        <div className="row-wrap">
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => updateSettings({ showRomaji: !state.settings.showRomaji })}
          >
            {state.settings.showRomaji ? (
              <EyeOff size={15} aria-hidden="true" />
            ) : (
              <Eye size={15} aria-hidden="true" />
            )}
            <span>{state.settings.showRomaji ? 'Sembunyikan Romaji' : 'Tampilkan Romaji'}</span>
          </button>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => startPractice('all', 'random')}
          >
            <Shuffle size={15} aria-hidden="true" />
            <span>Tantangan Acak</span>
          </button>
        </div>
      </header>

      {/* Daily Vocab Goal + Progress Ledger */}
      <section className="surface" aria-label="Target kosakata harian">
        <div className="row-between" style={{ flexWrap: 'wrap', gap: 16 }}>
          <div style={{ flex: '1 1 260px', minWidth: 0 }}>
            <div className="row-between" style={{ marginBottom: 6 }}>
              <span style={{ fontSize: '0.84rem', fontWeight: 600 }}>
                Target Kosakata Hari Ini
              </span>
              <span className="mono" style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>
                {vocabTodayCount}/{vocabDailyGoal} kata ({vocabGoalPct}%)
              </span>
            </div>
            <div className="progress-track">
              <div
                className={`progress-fill${vocabGoalPct >= 100 ? ' matcha' : ' indigo'}`}
                style={{ width: `${vocabGoalPct}%` }}
              />
            </div>
          </div>

          <div className="row-wrap" style={{ gap: 16 }}>
            <div>
              <div style={{ fontSize: '0.72rem', color: 'var(--ink-muted)', textTransform: 'uppercase' }}>
                Aktif di SRS
              </div>
              <div className="mono" style={{ fontWeight: 700, fontSize: '1.05rem' }}>
                {studiedTotal}/{VOCABULARY_ITEMS.length}
              </div>
            </div>
            <div>
              <div style={{ fontSize: '0.72rem', color: 'var(--ink-muted)', textTransform: 'uppercase' }}>
                Dikuasai
              </div>
              <div className="mono" style={{ fontWeight: 700, fontSize: '1.05rem', color: 'var(--accent-matcha)' }}>
                {masteredTotal}
              </div>
            </div>
            <div>
              <div style={{ fontSize: '0.72rem', color: 'var(--ink-muted)', textTransform: 'uppercase' }}>
                Unit Selesai
              </div>
              <div className="mono" style={{ fontWeight: 700, fontSize: '1.05rem' }}>
                {state.completedVocabUnits.length}/{VOCAB_UNITS.length}
              </div>
            </div>
            <div>
              <div style={{ fontSize: '0.72rem', color: 'var(--ink-muted)', textTransform: 'uppercase' }}>
                Favorit
              </div>
              <div className="mono" style={{ fontWeight: 700, fontSize: '1.05rem', color: 'var(--accent-amber)' }}>
                {favoriteItems.length}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Vocabulary Navigation Tabs */}
      <div className="segmented" role="tablist" aria-label="Bagian modul kosakata">
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'units'}
          className={`segmented-btn${tab === 'units' ? ' active' : ''}`}
          onClick={() => setTab('units')}
        >
          <Layers size={14} style={{ marginRight: 5, verticalAlign: -2 }} aria-hidden="true" />
          Jalur 10 Unit
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'categories'}
          className={`segmented-btn${tab === 'categories' ? ' active' : ''}`}
          onClick={() => setTab('categories')}
        >
          <BookOpen size={14} style={{ marginRight: 5, verticalAlign: -2 }} aria-hidden="true" />
          26 Kategori &amp; Cari
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'favorites'}
          className={`segmented-btn${tab === 'favorites' ? ' active' : ''}`}
          onClick={() => setTab('favorites')}
        >
          <Star size={14} style={{ marginRight: 5, verticalAlign: -2 }} aria-hidden="true" />
          Favorit ({favoriteItems.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'difficult'}
          className={`segmented-btn${tab === 'difficult' ? ' active' : ''}`}
          onClick={() => setTab('difficult')}
        >
          <AlertTriangle size={14} style={{ marginRight: 5, verticalAlign: -2 }} aria-hidden="true" />
          Kata Sulit ({difficultItems.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'practice'}
          className={`segmented-btn${tab === 'practice' ? ' active' : ''}`}
          onClick={() => setTab('practice')}
        >
          <Sparkles size={14} style={{ marginRight: 5, verticalAlign: -2 }} aria-hidden="true" />
          Flashcard &amp; Kuis
        </button>
      </div>

      {/* TAB 1: 10-UNIT LEARNING PATH */}
      {tab === 'units' && (
        <div className="stack-md">
          <div className="row-wrap" aria-label="Pilih Unit Kosakata">
            {VOCAB_UNITS.map((u) => {
              const done = state.completedVocabUnits.includes(u.unit);
              const active = selectedUnit === u.unit;
              return (
                <button
                  key={u.unit}
                  type="button"
                  className={`btn btn-sm ${active ? 'btn-primary' : 'btn-secondary'}`}
                  onClick={() => setSelectedUnit(u.unit)}
                >
                  {done && <CheckCircle2 size={14} aria-hidden="true" />}
                  <span>Unit {u.unit}</span>
                  <span style={{ opacity: 0.78, fontSize: '0.72rem' }}>({u.level})</span>
                </button>
              );
            })}
          </div>

          <section className="surface stack-md">
            <div className="row-between" style={{ alignItems: 'flex-start', flexWrap: 'wrap' }}>
              <div style={{ maxWidth: 680 }}>
                <div className="row-wrap" style={{ marginBottom: 6 }}>
                  <span className="tag tag-indigo">Level {activeUnitMeta.level}</span>
                  <span className="tag">{unitItems.length} Kata</span>
                  <span className="tag jp">{activeUnitMeta.japaneseTitle}</span>
                  {state.completedVocabUnits.includes(activeUnitMeta.unit) && (
                    <span className="tag tag-matcha">Unit Selesai</span>
                  )}
                </div>
                <h2>{activeUnitMeta.title}</h2>
                <p style={{ fontSize: '0.9rem', color: 'var(--ink-secondary)', marginTop: 4 }}>
                  <strong>Tujuan belajar:</strong> {activeUnitMeta.objective}
                </p>
              </div>

              <div className="row-wrap">
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => handleEnrollList(unitItems)}
                >
                  <Plus size={14} aria-hidden="true" />
                  <span>Masukkan Unit ke SRS</span>
                </button>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => startPractice('unit', 'flashcard')}
                >
                  <span>Flashcard Unit</span>
                </button>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => startPractice('unit', 'jp-to-id')}
                >
                  <span>Kuis Unit</span>
                </button>
                {!state.completedVocabUnits.includes(activeUnitMeta.unit) && (
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => markVocabUnitComplete(activeUnitMeta.unit)}
                  >
                    <CheckCircle2 size={14} aria-hidden="true" />
                    <span>Tandai Selesai</span>
                  </button>
                )}
              </div>
            </div>
          </section>

          <div className="two-col-grid">{unitItems.map(renderVocabCard)}</div>
        </div>
      )}

      {/* TAB 2: 26 CATEGORIES & SEARCH */}
      {tab === 'categories' && (
        <div className="stack-md">
          <section className="surface stack-md" aria-label="Filter kategori dan pencarian kosakata">
            <div className="row-between" style={{ flexWrap: 'wrap' }}>
              <div className="segmented">
                {(['all', 'A1', 'A1+', 'A2'] as const).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    className={`segmented-btn${levelFilter === lvl ? ' active' : ''}`}
                    onClick={() => setLevelFilter(lvl)}
                  >
                    {lvl === 'all' ? `Semua (${VOCAB_CATEGORIES.length})` : `Level ${lvl}`}
                  </button>
                ))}
              </div>

              <label style={{ position: 'relative', minWidth: 240, flex: '0 1 320px' }}>
                <span className="sr-only">Cari kosakata</span>
                <Search
                  size={16}
                  style={{
                    position: 'absolute',
                    left: 12,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: 'var(--ink-muted)',
                  }}
                  aria-hidden="true"
                />
                <input
                  type="search"
                  className="input"
                  style={{ width: '100%', paddingLeft: 36, minHeight: 38 }}
                  placeholder="Cari kanji, kana, romaji, atau arti..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </label>
            </div>

            <div className="row-wrap">
              {visibleCategories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  className={`btn btn-sm ${!searchQuery && selectedCategory === cat.id ? 'btn-primary' : 'btn-secondary'}`}
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory(cat.id);
                  }}
                >
                  <span>{cat.title}</span>
                  <span className="jp" style={{ opacity: 0.78, fontSize: '0.72rem' }}>
                    {cat.japaneseTitle}
                  </span>
                </button>
              ))}
            </div>
          </section>

          <div className="row-between" style={{ flexWrap: 'wrap' }}>
            <div>
              <h2>
                {searchQuery
                  ? `Hasil Pencarian "${searchQuery}" (${categoryOrSearchItems.length})`
                  : `${activeCategoryMeta.title} — ${activeCategoryMeta.japaneseTitle}`}
              </h2>
              {!searchQuery && (
                <p style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)', marginTop: 2 }}>
                  Unit {activeCategoryMeta.unit} · Level {activeCategoryMeta.level} ·{' '}
                  {activeCategoryMeta.description}
                </p>
              )}
            </div>
            {categoryOrSearchItems.length > 0 && (
              <div className="row-wrap">
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => handleEnrollList(categoryOrSearchItems)}
                >
                  <Plus size={14} aria-hidden="true" />
                  <span>Semua ke SRS</span>
                </button>
                {!searchQuery && (
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => startPractice('category', 'jp-to-id')}
                  >
                    <Sparkles size={14} aria-hidden="true" />
                    <span>Kuis Kategori</span>
                  </button>
                )}
              </div>
            )}
          </div>

          {categoryOrSearchItems.length === 0 ? (
            <div className="surface" style={{ textAlign: 'center', padding: 32 }}>
              <p style={{ color: 'var(--ink-secondary)' }}>
                Tidak ada kosakata yang cocok dengan pencarian Anda.
              </p>
            </div>
          ) : (
            <div className="two-col-grid">{categoryOrSearchItems.map(renderVocabCard)}</div>
          )}
        </div>
      )}

      {/* TAB 3: FAVORITE WORDS */}
      {tab === 'favorites' && (
        <section className="stack-md">
          <div className="row-between" style={{ flexWrap: 'wrap' }}>
            <div>
              <h2>Kosakata Favorit ({favoriteItems.length})</h2>
              <p style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                Tandai bintang pada kata mana pun untuk membentuk daftar belajar pribadi Anda.
              </p>
            </div>
            {favoriteItems.length > 0 && (
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => startPractice('favorites', 'flashcard')}
              >
                <Sparkles size={14} aria-hidden="true" />
                <span>Latih Favorit</span>
              </button>
            )}
          </div>

          {favoriteItems.length === 0 ? (
            <div className="surface" style={{ textAlign: 'center', padding: 36 }}>
              <p style={{ color: 'var(--ink-secondary)' }}>
                Belum ada kosakata favorit. Klik ikon bintang di pojok kartu kosakata untuk menyimpannya di sini.
              </p>
            </div>
          ) : (
            <div className="two-col-grid">{favoriteItems.map(renderVocabCard)}</div>
          )}
        </section>
      )}

      {/* TAB 4: DIFFICULT WORDS */}
      {tab === 'difficult' && (
        <section className="stack-md">
          <div className="row-between" style={{ flexWrap: 'wrap' }}>
            <div>
              <h2>Kata yang Perlu Diulang ({difficultItems.length})</h2>
              <p style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                Daftar otomatis dari kosakata yang pernah keliru saat kuis atau lupa saat ulasan SRS.
              </p>
            </div>
            {difficultItems.length > 0 && (
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => startPractice('difficult', 'flashcard')}
              >
                <RotateCcw size={14} aria-hidden="true" />
                <span>Drill Kata Sulit</span>
              </button>
            )}
          </div>

          {difficultItems.length === 0 ? (
            <div className="surface" style={{ textAlign: 'center', padding: 36 }}>
              <p style={{ color: 'var(--ink-secondary)' }}>
                Belum ada kata sulit yang tercatat. Kerjakan kuis atau flashcard terlebih dahulu—kata yang keliru akan muncul otomatis di sini.
              </p>
            </div>
          ) : (
            <div className="two-col-grid">{difficultItems.map(renderVocabCard)}</div>
          )}
        </section>
      )}

      {/* TAB 5: PRACTICE & FLASHCARD STUDIO */}
      {tab === 'practice' && currentPracticeItem && (
        <section className="stack-md">
          <div className="surface stack-md">
            <div className="row-between" style={{ flexWrap: 'wrap' }}>
              <div>
                <div style={{ fontSize: '0.74rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--ink-muted)', marginBottom: 6 }}>
                  Mode Latihan
                </div>
                <div className="row-wrap">
                  {([
                    { id: 'flashcard', label: 'Flashcard SRS' },
                    { id: 'jp-to-id', label: 'Jepang → Indonesia' },
                    { id: 'id-to-jp', label: 'Indonesia → Jepang' },
                    { id: 'reading', label: 'Kuis Baca (Kana)' },
                    { id: 'listening', label: 'Kuis Dengar' },
                    { id: 'fill-blank', label: 'Lengkapi Kalimat' },
                    { id: 'random', label: 'Tantangan Acak' },
                  ] as const).map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      className={`btn btn-sm ${practiceMode === m.id ? 'btn-primary' : 'btn-secondary'}`}
                      onClick={() => {
                        setPracticeMode(m.id);
                        setPracticeIndex(0);
                        setFlashFlipped(false);
                        setQuizSelected(null);
                        setQuizScore({ correct: 0, total: 0 });
                      }}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div style={{ fontSize: '0.74rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--ink-muted)', marginBottom: 6 }}>
                  Cakupan Materi
                </div>
                <select
                  className="select"
                  aria-label="Cakupan materi latihan kosakata"
                  value={practiceScope}
                  onChange={(e) => {
                    setPracticeScope(e.target.value as PracticeScope);
                    setPracticeIndex(0);
                    setFlashFlipped(false);
                    setQuizSelected(null);
                  }}
                >
                  <option value="unit">Unit {selectedUnit} ({unitItems.length} kata)</option>
                  <option value="category">Kategori: {activeCategoryMeta.title}</option>
                  <option value="all">Semua 260 Kosakata</option>
                  {favoriteItems.length > 0 && (
                    <option value="favorites">Favorit ({favoriteItems.length} kata)</option>
                  )}
                  {difficultItems.length > 0 && (
                    <option value="difficult">Kata Sulit ({difficultItems.length} kata)</option>
                  )}
                </select>
              </div>
            </div>
          </div>

          {practiceMode === 'flashcard' ? (
            <div className="surface stack-md" style={{ maxWidth: 680, margin: '0 auto', width: '100%' }}>
              <div className="row-between">
                <span className="tag tag-indigo">
                  Flashcard SRS · Kartu {(practiceIndex % practicePool.length) + 1}/{practicePool.length}
                </span>
                <AudioButton text={currentPracticeItem.kana} label="Putar Audio" />
              </div>

              <div
                style={{
                  textAlign: 'center',
                  padding: '28px 16px',
                  border: '1px dashed var(--border-strong)',
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--bg-subtle)',
                }}
              >
                <div className="jp" style={{ fontSize: '2.5rem', fontWeight: 700 }}>
                  {currentPracticeItem.japanese}
                </div>
                {flashFlipped ? (
                  <div className="stack-sm" style={{ marginTop: 14 }}>
                    <div style={{ fontSize: '1.05rem', color: 'var(--accent-indigo)', fontWeight: 600 }}>
                      <span className="jp">{currentPracticeItem.kana}</span>
                      {state.settings.showRomaji && ` · ${currentPracticeItem.romaji}`}
                    </div>
                    <div style={{ fontSize: '1.25rem', fontWeight: 700 }}>
                      {currentPracticeItem.meaningId}
                    </div>
                    <p style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)', maxWidth: 500, margin: '0 auto' }}>
                      {currentPracticeItem.usageNoteId}
                    </p>
                    <div className="surface" style={{ textAlign: 'left', marginTop: 8 }}>
                      <div className="jp" style={{ fontWeight: 600 }}>{currentPracticeItem.example.japanese}</div>
                      <div style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
                        {currentPracticeItem.example.meaningId}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div style={{ marginTop: 18 }}>
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => setFlashFlipped(true)}
                    >
                      Lihat Arti &amp; Bacaan
                    </button>
                  </div>
                )}
              </div>

              {flashFlipped && (
                <div className="stack-sm">
                  <div style={{ fontSize: '0.8rem', color: 'var(--ink-muted)', textAlign: 'center' }}>
                    Nilai daya ingat Anda untuk menjadwalkan ulasan FSRS berikutnya:
                  </div>
                  <div className="row-wrap" style={{ justifyContent: 'center' }}>
                    <button type="button" className="btn btn-secondary btn-sm" onClick={() => handleFlashRate(1)}>
                      Ulangi (Lupa)
                    </button>
                    <button type="button" className="btn btn-secondary btn-sm" onClick={() => handleFlashRate(2)}>
                      Sulit
                    </button>
                    <button type="button" className="btn btn-primary btn-sm" onClick={() => handleFlashRate(3)}>
                      Baik (Ingat)
                    </button>
                    <button type="button" className="btn btn-secondary btn-sm" onClick={() => handleFlashRate(4)}>
                      Mudah
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="surface stack-md" style={{ maxWidth: 700, margin: '0 auto', width: '100%' }}>
              <div className="row-between">
                <span className="tag tag-indigo">
                  {practiceMode === 'random' ? 'Tantangan Acak · ' : ''}
                  {effectiveQuizMode === 'jp-to-id' && 'Jepang → Indonesia'}
                  {effectiveQuizMode === 'id-to-jp' && 'Indonesia → Jepang'}
                  {effectiveQuizMode === 'reading' && 'Kuis Baca Kana'}
                  {effectiveQuizMode === 'listening' && 'Kuis Mendengar'}
                  {effectiveQuizMode === 'fill-blank' && 'Lengkapi Kalimat'}
                </span>
                <span className="mono" style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
                  Soal {(practiceIndex % practicePool.length) + 1}/{practicePool.length} · Benar:{' '}
                  {quizScore.correct}/{quizScore.total}
                </span>
              </div>

              <div style={{ textAlign: 'center', padding: '16px 8px' }}>
                {effectiveQuizMode === 'jp-to-id' && (
                  <>
                    <div className="jp" style={{ fontSize: '2.2rem', fontWeight: 700 }}>
                      {currentPracticeItem.japanese}
                    </div>
                    <div style={{ fontSize: '0.9rem', color: 'var(--ink-secondary)', marginTop: 4 }}>
                      {currentPracticeItem.kana}
                      {state.settings.showRomaji && ` · ${currentPracticeItem.romaji}`}
                    </div>
                    <div style={{ marginTop: 10 }}>
                      <AudioButton text={currentPracticeItem.kana} label="Dengarkan" />
                    </div>
                  </>
                )}

                {effectiveQuizMode === 'id-to-jp' && (
                  <>
                    <div style={{ fontSize: '0.8rem', color: 'var(--ink-muted)', marginBottom: 4 }}>
                      Pilih kosakata Jepang yang tepat untuk arti berikut:
                    </div>
                    <div style={{ fontSize: '1.55rem', fontWeight: 700 }}>
                      {currentPracticeItem.meaningId}
                    </div>
                    <div className="tag" style={{ marginTop: 8 }}>
                      {currentPracticeItem.partOfSpeech}
                    </div>
                  </>
                )}

                {effectiveQuizMode === 'reading' && (
                  <>
                    <div style={{ fontSize: '0.8rem', color: 'var(--ink-muted)', marginBottom: 4 }}>
                      Bagaimana bacaan kana yang tepat?
                    </div>
                    <div className="jp" style={{ fontSize: '2.3rem', fontWeight: 700 }}>
                      {currentPracticeItem.japanese}
                    </div>
                    <div style={{ fontSize: '0.9rem', color: 'var(--ink-secondary)', marginTop: 4 }}>
                      Arti: {currentPracticeItem.meaningId}
                    </div>
                  </>
                )}

                {effectiveQuizMode === 'listening' && (
                  <div className="stack-sm" style={{ alignItems: 'center' }}>
                    <div style={{ fontSize: '0.85rem', color: 'var(--ink-secondary)' }}>
                      Putar audio lalu pilih kata yang Anda dengar:
                    </div>
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => speakJapanese(currentPracticeItem.kana)}
                    >
                      <Volume2 size={18} aria-hidden="true" />
                      <span>Putar Pengucapan Jepang</span>
                    </button>
                  </div>
                )}

                {effectiveQuizMode === 'fill-blank' && (
                  <div className="stack-sm">
                    <div style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
                      Lengkapi bagian kosong pada kalimat berikut:
                    </div>
                    <div className="jp" style={{ fontSize: '1.35rem', fontWeight: 700 }}>
                      {blankSentence.masked}
                    </div>
                    <div style={{ fontSize: '0.9rem', color: 'var(--ink-secondary)' }}>
                      Terjemahan: “{currentPracticeItem.example.meaningId}”
                    </div>
                  </div>
                )}
              </div>

              <div className="quiz-options">
                {quizOptions.map((opt) => {
                  let cls = 'quiz-option';
                  if (quizSelected) {
                    if (opt.id === currentPracticeItem.id) cls += ' correct';
                    else if (opt.id === quizSelected) cls += ' incorrect';
                  }
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      className={cls}
                      disabled={Boolean(quizSelected)}
                      onClick={() => handleQuizAnswer(opt.id)}
                    >
                      {effectiveQuizMode === 'jp-to-id' || effectiveQuizMode === 'listening' ? (
                        <span>
                          {opt.meaningId}
                          {effectiveQuizMode === 'listening' && (
                            <span className="jp" style={{ display: 'block', fontSize: '0.82rem', opacity: 0.78 }}>
                              {opt.japanese}
                            </span>
                          )}
                        </span>
                      ) : effectiveQuizMode === 'reading' ? (
                        <span className="jp" style={{ fontSize: '1.05rem', fontWeight: 600 }}>
                          {opt.kana}
                        </span>
                      ) : (
                        <span>
                          <span className="jp" style={{ fontSize: '1.05rem', fontWeight: 600 }}>
                            {opt.japanese}
                          </span>
                          <span style={{ display: 'block', fontSize: '0.78rem', opacity: 0.78 }}>
                            {opt.kana}
                            {state.settings.showRomaji ? ` · ${opt.romaji}` : ''}
                          </span>
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {quizSelected && (
                <div className={`callout ${quizSelected === currentPracticeItem.id ? 'matcha' : 'vermilion'}`}>
                  {quizSelected === currentPracticeItem.id ? (
                    <CheckCircle2 size={20} color="var(--accent-matcha)" aria-hidden="true" />
                  ) : (
                    <XCircle size={20} color="var(--accent-vermilion)" aria-hidden="true" />
                  )}
                  <div className="stack-sm" style={{ flex: 1 }}>
                    <strong>
                      {quizSelected === currentPracticeItem.id
                        ? 'Tepat!'
                        : `Jawaban benar: ${currentPracticeItem.japanese} (${currentPracticeItem.kana}) — ${currentPracticeItem.meaningId}`}
                    </strong>
                    <p style={{ fontSize: '0.86rem' }}>{currentPracticeItem.usageNoteId}</p>
                    <p style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>
                      Contoh: <span className="jp">{currentPracticeItem.example.japanese}</span> —{' '}
                      {currentPracticeItem.example.meaningId}
                    </p>
                    <div>
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() => {
                          setQuizSelected(null);
                          setPracticeIndex((i) => i + 1);
                        }}
                      >
                        Soal Berikutnya
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </section>
      )}
    </div>
  );
};
