import React, { useEffect, useMemo, useState } from 'react';
import { Check, CheckCircle2, Eye, EyeOff, Plus, Search, Sparkles, XCircle } from 'lucide-react';
import { VOCAB_CATEGORIES, VOCABULARY_ITEMS } from '../data/vocabulary';
import type { VocabCategoryId, VocabItem } from '../types';
import { useApp } from '../context/AppContext';
import { AudioButton } from '../components/AudioButton';

const FORMALITY_LABELS: Record<VocabItem['formality'], { label: string; cls: string }> = {
  formal: { label: 'Formal / Kantor', cls: 'tag-indigo' },
  polite: { label: 'Sopan', cls: 'tag-matcha' },
  casual: { label: 'Kasual', cls: 'tag-amber' },
  neutral: { label: 'Netral', cls: '' },
};

export const VocabularyPage: React.FC = () => {
  const { state, enrollInSrs, recordQuizAnswer, updateSettings, setLastVisited } = useApp();
  const [unitFilter, setUnitFilter] = useState<'all' | 1 | 2 | 3>('all');
  const [selectedCategory, setSelectedCategory] = useState<VocabCategoryId>('greetings');
  const [searchQuery, setSearchQuery] = useState('');
  const [mode, setMode] = useState<'learn' | 'quiz'>('learn');

  // Vocabulary quick quiz state
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizSelected, setQuizSelected] = useState<string | null>(null);
  const [quizScore, setQuizScore] = useState({ correct: 0, total: 0 });

  useEffect(() => {
    setLastVisited('/kosakata', 'Kosakata Dasar');
  }, [setLastVisited]);

  const visibleCategories = useMemo(
    () =>
      unitFilter === 'all'
        ? VOCAB_CATEGORIES
        : VOCAB_CATEGORIES.filter((c) => c.unit === unitFilter),
    [unitFilter],
  );

  const activeCategoryMeta =
    VOCAB_CATEGORIES.find((c) => c.id === selectedCategory) ?? VOCAB_CATEGORIES[0];

  const items = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (q) {
      return VOCABULARY_ITEMS.filter(
        (item) =>
          item.japanese.includes(q) ||
          item.kana.includes(q) ||
          item.romaji.toLowerCase().includes(q) ||
          item.meaningId.toLowerCase().includes(q),
      );
    }
    return VOCABULARY_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory, searchQuery]);

  const currentQuizItem = items[quizIndex % Math.max(1, items.length)];

  const quizOptions = useMemo(() => {
    if (!currentQuizItem) return [];
    const hashStr = (s: string) => {
      let h = 2166136261;
      for (let i = 0; i < s.length; i++) {
        h ^= s.charCodeAt(i);
        h = Math.imul(h, 16777619);
      }
      return h >>> 0;
    };
    const others = VOCABULARY_ITEMS.filter((v) => v.id !== currentQuizItem.id)
      .sort((a, b) => hashStr(`${currentQuizItem.id}-${a.id}`) - hashStr(`${currentQuizItem.id}-${b.id}`))
      .slice(0, 3);
    return [currentQuizItem, ...others].sort(
      (a, b) => hashStr(`opt-${currentQuizItem.id}-${a.id}`) - hashStr(`opt-${currentQuizItem.id}-${b.id}`),
    );
  }, [currentQuizItem]);

  const handleEnrollCategory = () => {
    items.forEach((item) => enrollInSrs(item.id, 'vocab'));
  };

  const handleQuizAnswer = (pickedId: string) => {
    if (!currentQuizItem || quizSelected) return;
    setQuizSelected(pickedId);
    const ok = pickedId === currentQuizItem.id;
    recordQuizAnswer(currentQuizItem.id, 'vocab', ok);
    setQuizScore((s) => ({ total: s.total + 1, correct: s.correct + (ok ? 1 : 0) }));
  };

  const studiedTotal = VOCABULARY_ITEMS.filter((v) => Boolean(state.srsCards[v.id])).length;

  return (
    <div className="stack-lg">
      <header className="page-header">
        <div>
          <div className="page-kicker">
            <span className="jp">きほんごい</span> · 15 Kategori Pemula dalam 3 Unit Bertahap
          </div>
          <h1>Kosakata Dasar Bahasa Jepang</h1>
          <p className="page-lead">
            Disusun bertahap agar pemula tidak kewalahan. Setiap entri memuat penulisan Jepang, bacaan kana, romaji yang dapat disembunyikan, konteks pemakaian alami, catatan formalitas, dan contoh kalimat.
          </p>
        </div>

        <div className="row-wrap">
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => updateSettings({ showRomaji: !state.settings.showRomaji })}
          >
            {state.settings.showRomaji ? <EyeOff size={15} aria-hidden="true" /> : <Eye size={15} aria-hidden="true" />}
            <span>{state.settings.showRomaji ? 'Sembunyikan Romaji' : 'Tampilkan Romaji'}</span>
          </button>

          <div className="segmented">
            <button
              type="button"
              className={`segmented-btn${mode === 'learn' ? ' active' : ''}`}
              onClick={() => setMode('learn')}
            >
              Daftar Kata ({studiedTotal}/{VOCABULARY_ITEMS.length} SRS)
            </button>
            <button
              type="button"
              className={`segmented-btn${mode === 'quiz' ? ' active' : ''}`}
              onClick={() => {
                setMode('quiz');
                setQuizIndex(0);
                setQuizSelected(null);
              }}
            >
              <Sparkles size={13} style={{ marginRight: 4, verticalAlign: -2 }} aria-hidden="true" />
              Kuis Kategori
            </button>
          </div>
        </div>
      </header>

      {/* Unit & Category Selector */}
      <section className="surface stack-md" aria-label="Filter unit dan kategori kosakata">
        <div className="row-between" style={{ flexWrap: 'wrap' }}>
          <div className="segmented">
            {([
              { id: 'all' as const, label: 'Semua 15 Kategori' },
              { id: 1 as const, label: 'Unit 1: Dasar Awal' },
              { id: 2 as const, label: 'Unit 2: Keseharian' },
              { id: 3 as const, label: 'Unit 3: Aktivitas & Kerja' },
            ]).map((u) => (
              <button
                key={String(u.id)}
                type="button"
                className={`segmented-btn${unitFilter === u.id ? ' active' : ''}`}
                onClick={() => {
                  setUnitFilter(u.id);
                  if (u.id !== 'all') {
                    const first = VOCAB_CATEGORIES.find((c) => c.unit === u.id);
                    if (first) setSelectedCategory(first.id);
                  }
                }}
              >
                {u.label}
              </button>
            ))}
          </div>

          <label style={{ position: 'relative', minWidth: 240 }}>
            <span className="sr-only">Cari kosakata</span>
            <Search
              size={16}
              style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--ink-muted)' }}
              aria-hidden="true"
            />
            <input
              type="search"
              className="input"
              style={{ width: '100%', paddingLeft: 36, minHeight: 38 }}
              placeholder="Cari kana, romaji, atau arti..."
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
                setQuizIndex(0);
                setQuizSelected(null);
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

      {mode === 'learn' ? (
        <section className="stack-md">
          <div className="row-between" style={{ flexWrap: 'wrap' }}>
            <div>
              <h2>
                {searchQuery
                  ? `Hasil Pencarian "${searchQuery}" (${items.length})`
                  : `${activeCategoryMeta.title} — ${activeCategoryMeta.japaneseTitle}`}
              </h2>
              {!searchQuery && (
                <p style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)', marginTop: 2 }}>
                  Unit {activeCategoryMeta.unit} · {activeCategoryMeta.description}
                </p>
              )}
            </div>
            {items.length > 0 && (
              <button type="button" className="btn btn-secondary btn-sm" onClick={handleEnrollCategory}>
                <Plus size={14} aria-hidden="true" />
                <span>Masukkan Semua ke Ulasan SRS</span>
              </button>
            )}
          </div>

          {items.length === 0 ? (
            <div className="surface" style={{ textAlign: 'center', padding: 32 }}>
              <p style={{ color: 'var(--ink-secondary)' }}>Tidak ada kosakata yang cocok dengan pencarian Anda.</p>
            </div>
          ) : (
            <div className="two-col-grid">
              {items.map((item) => {
                const inSrs = Boolean(state.srsCards[item.id]);
                const formality = FORMALITY_LABELS[item.formality];
                return (
                  <article key={item.id} className="surface stack-sm">
                    <div className="row-between" style={{ alignItems: 'flex-start' }}>
                      <div>
                        <div className="jp" style={{ fontSize: '1.45rem', fontWeight: 700 }}>
                          {item.japanese}
                        </div>
                        <div style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)' }}>
                          <span className="jp">{item.kana}</span>
                          {state.settings.showRomaji && (
                            <span className="mono" style={{ marginLeft: 8, color: 'var(--accent-indigo)' }}>
                              {item.romaji}
                            </span>
                          )}
                        </div>
                      </div>
                      <AudioButton text={item.kana} compact />
                    </div>

                    <div style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--ink-primary)' }}>
                      {item.meaningId}
                    </div>

                    <div className="row-wrap">
                      <span className="tag">{item.partOfSpeech}</span>
                      <span className={`tag ${formality.cls}`}>{formality.label}</span>
                    </div>

                    <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
                      {item.usageNoteId}
                    </p>

                    <div className="surface-subtle row-between" style={{ alignItems: 'flex-start' }}>
                      <div className="stack-sm" style={{ gap: 2 }}>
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
                      <span style={{ fontSize: '0.74rem', color: 'var(--ink-muted)' }}>Unit {item.unit}</span>
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        disabled={inSrs}
                        onClick={() => enrollInSrs(item.id, 'vocab')}
                      >
                        {inSrs ? <Check size={14} aria-hidden="true" /> : <Plus size={14} aria-hidden="true" />}
                        <span>{inSrs ? 'Aktif di SRS' : 'Tambah ke SRS'}</span>
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      ) : currentQuizItem ? (
        <section className="surface stack-md" style={{ maxWidth: 680, margin: '0 auto', width: '100%' }}>
          <div className="row-between">
            <span className="tag tag-indigo">Kuis Kosakata · {activeCategoryMeta.title}</span>
            <span className="mono" style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
              Benar: {quizScore.correct}/{quizScore.total}
            </span>
          </div>

          <div style={{ textAlign: 'center', padding: '16px 0' }}>
            <div className="jp" style={{ fontSize: '2.25rem', fontWeight: 700 }}>
              {currentQuizItem.japanese}
            </div>
            <div style={{ fontSize: '0.9rem', color: 'var(--ink-secondary)', marginTop: 4 }}>
              {currentQuizItem.kana}
              {state.settings.showRomaji && ` · ${currentQuizItem.romaji}`}
            </div>
            <div style={{ marginTop: 10 }}>
              <AudioButton text={currentQuizItem.kana} label="Dengarkan" />
            </div>
          </div>

          <div className="quiz-options">
            {quizOptions.map((opt) => {
              let cls = 'quiz-option';
              if (quizSelected) {
                if (opt.id === currentQuizItem.id) cls += ' correct';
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
                  <span>{opt.meaningId}</span>
                </button>
              );
            })}
          </div>

          {quizSelected && (
            <div className={`callout ${quizSelected === currentQuizItem.id ? 'matcha' : 'vermilion'}`}>
              {quizSelected === currentQuizItem.id ? (
                <CheckCircle2 size={20} color="var(--accent-matcha)" aria-hidden="true" />
              ) : (
                <XCircle size={20} color="var(--accent-vermilion)" aria-hidden="true" />
              )}
              <div className="stack-sm" style={{ flex: 1 }}>
                <strong>
                  {quizSelected === currentQuizItem.id
                    ? 'Tepat!'
                    : `Jawaban benar: ${currentQuizItem.meaningId}`}
                </strong>
                <p style={{ fontSize: '0.86rem' }}>{currentQuizItem.usageNoteId}</p>
                <p style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>
                  Contoh: <span className="jp">{currentQuizItem.example.japanese}</span> — {currentQuizItem.example.meaningId}
                </p>
                <div>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => {
                      setQuizSelected(null);
                      setQuizIndex((i) => i + 1);
                    }}
                  >
                    Kata Berikutnya
                  </button>
                </div>
              </div>
            </div>
          )}
        </section>
      ) : null}
    </div>
  );
};
