import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Plus, RotateCcw } from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  ALL_HIRAGANA,
  HIRAGANA_BASIC,
  HIRAGANA_DAKUTEN_ONLY,
  HIRAGANA_HANDAKUTEN,
} from '../data/hiragana';
import {
  ALL_KATAKANA,
  KATAKANA_BASIC,
  KATAKANA_DAKUTEN_ONLY,
  KATAKANA_HANDAKUTEN,
} from '../data/katakana';
import { VOCABULARY_ITEMS } from '../data/vocabulary';
import { KANJI_ITEMS } from '../data/kanji';
import {
  getTroubleCards,
  MASTERY_LABELS,
  previewIntervals,
  type ReviewRating,
} from '../services/srs';
import { getModificationLabel } from '../services/kanaProgress';
import type { SrsCardRecord } from '../types';
import { AudioButton } from '../components/AudioButton';

type ReviewFilter = 'due' | 'trouble' | 'all';

interface ResolvedReviewItem {
  card: SrsCardRecord;
  frontPrimary: string;
  frontBadge: string;
  modificationBadge?: string;
  baseHint?: string;
  backMain: string;
  backDetail: string;
  exampleText?: string;
  audioText: string;
}

export const ReviewCenterPage: React.FC = () => {
  const { state, dueCards, recordSrsReview, enrollInSrs, setLastVisited } = useApp();
  const [filter, setFilter] = useState<ReviewFilter>('due');
  const [flipped, setFlipped] = useState(false);
  const [reviewedInSession, setReviewedInSession] = useState(0);

  useEffect(() => {
    setLastVisited('/ulasan', 'Pusat Ulasan FSRS');
  }, [setLastVisited]);

  const itemLookup = useMemo(() => {
    const map = new Map<string, Omit<ResolvedReviewItem, 'card'>>();
    for (const k of [...ALL_HIRAGANA, ...ALL_KATAKANA]) {
      map.set(k.id, {
        frontPrimary: k.char,
        frontBadge: `${k.script === 'hiragana' ? 'Hiragana' : 'Katakana'} · ${k.rowLabel}`,
        modificationBadge: getModificationLabel(k.modification),
        baseHint: k.baseCharacter
          ? `Asal: ${k.baseCharacter} (${k.baseRomaji}) → ${k.char} (${k.romaji})`
          : undefined,
        backMain: k.romaji,
        backDetail: `${k.pronunciationId} — Tips: ${k.mnemonicId}`,
        exampleText: `${k.exampleWord.kana} (${k.exampleWord.romaji}) = ${k.exampleWord.meaningId}`,
        audioText: k.char,
      });
    }
    for (const v of VOCABULARY_ITEMS) {
      map.set(v.id, {
        frontPrimary: v.japanese,
        frontBadge: `Kosakata · ${v.partOfSpeech}`,
        backMain: v.meaningId,
        backDetail: `${v.kana} (${v.romaji}) — ${v.usageNoteId}`,
        exampleText: `${v.example.japanese} (${v.example.meaningId})`,
        audioText: v.kana,
      });
    }
    for (const kj of KANJI_ITEMS) {
      const ex = kj.exampleVocab[0];
      map.set(kj.id, {
        frontPrimary: kj.char,
        frontBadge: `Kanji · ${kj.level === 'beginner' ? 'Pemula' : `JLPT ${kj.level}`} · Unit ${kj.unit}`,
        backMain: kj.meaningId,
        backDetail: `On: ${kj.onyomi.join('・') || '—'} | Kun: ${kj.kunyomi.join('・') || '—'} — ${kj.mnemonicId}`,
        exampleText: ex ? `${ex.japanese} (${ex.kana}) = ${ex.meaningId}` : kj.exampleSentence.japanese,
        audioText: ex?.japanese ?? kj.char,
      });
    }
    return map;
  }, []);

  const queue = useMemo<ResolvedReviewItem[]>(() => {
    let cards: SrsCardRecord[];
    if (filter === 'due') {
      cards = dueCards;
    } else if (filter === 'trouble') {
      cards = getTroubleCards(state.srsCards, 30);
    } else {
      cards = Object.values(state.srsCards).sort(
        (a, b) => new Date(a.due).getTime() - new Date(b.due).getTime(),
      );
    }

    const resolved: ResolvedReviewItem[] = [];
    for (const card of cards) {
      const meta = itemLookup.get(card.itemId);
      if (meta) resolved.push({ card, ...meta });
    }
    return resolved;
  }, [filter, dueCards, state.srsCards, itemLookup]);

  const current = queue[0] ?? null;
  const intervals = current ? previewIntervals(current.card) : null;

  const handleRate = (rating: ReviewRating) => {
    if (!current) return;
    recordSrsReview(current.card.itemId, current.card.itemType, rating);
    setReviewedInSession((n) => n + 1);
    setFlipped(false);
  };

  // Keyboard shortcuts for fast review flow
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!current) return;
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.code === 'Space' && !flipped) {
        e.preventDefault();
        setFlipped(true);
      } else if (flipped && ['1', '2', '3', '4'].includes(e.key)) {
        handleRate(Number(e.key) as ReviewRating);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const masteryCounts = useMemo(() => {
    const counts = { new: 0, learning: 0, review: 0, mastered: 0 };
    Object.values(state.srsCards).forEach((c) => {
      counts[c.mastery]++;
    });
    return counts;
  }, [state.srsCards]);

  const enrollStarterPack = (
    kind: 'hiragana' | 'hiragana-dakuten' | 'katakana' | 'katakana-dakuten' | 'vocab' | 'kanji',
  ) => {
    if (kind === 'hiragana') {
      HIRAGANA_BASIC.slice(0, 10).forEach((k) => enrollInSrs(k.id, 'hiragana'));
    } else if (kind === 'hiragana-dakuten') {
      [...HIRAGANA_DAKUTEN_ONLY, ...HIRAGANA_HANDAKUTEN].forEach((k) =>
        enrollInSrs(k.id, 'hiragana'),
      );
    } else if (kind === 'katakana') {
      KATAKANA_BASIC.slice(0, 10).forEach((k) => enrollInSrs(k.id, 'katakana'));
    } else if (kind === 'katakana-dakuten') {
      [...KATAKANA_DAKUTEN_ONLY, ...KATAKANA_HANDAKUTEN].forEach((k) =>
        enrollInSrs(k.id, 'katakana'),
      );
    } else if (kind === 'kanji') {
      KANJI_ITEMS.slice(0, 10).forEach((kj) => enrollInSrs(kj.id, 'kanji'));
    } else {
      VOCABULARY_ITEMS.slice(0, 10).forEach((v) => enrollInSrs(v.id, 'vocab'));
    }
  };

  return (
    <div className="stack-lg">
      <header className="page-header">
        <div>
          <div className="page-kicker">Spaced Repetition · Algoritma FSRS (ts-fsrs)</div>
          <h1>Pusat Ulasan Harian (Daily Review)</h1>
          <p className="page-lead">
            Sistem FSRS melacak setiap karakter dasar, dakuten (゛), handakuten (゜), yōon, dan kosakata secara mandiri. Item yang sering keliru muncul lebih cepat tanpa penalti streak.
          </p>
        </div>

        <div className="segmented" role="tablist" aria-label="Filter antrean ulasan">
          <button
            type="button"
            className={`segmented-btn${filter === 'due' ? ' active' : ''}`}
            onClick={() => {
              setFilter('due');
              setFlipped(false);
            }}
          >
            Jatuh Tempo ({dueCards.length})
          </button>
          <button
            type="button"
            className={`segmented-btn${filter === 'trouble' ? ' active' : ''}`}
            onClick={() => {
              setFilter('trouble');
              setFlipped(false);
            }}
          >
            Sering Salah ({getTroubleCards(state.srsCards, 50).length})
          </button>
          <button
            type="button"
            className={`segmented-btn${filter === 'all' ? ' active' : ''}`}
            onClick={() => {
              setFilter('all');
              setFlipped(false);
            }}
          >
            Semua Aktif ({Object.keys(state.srsCards).length})
          </button>
        </div>
      </header>

      {/* Mastery Breakdown Strip */}
      <section className="metric-strip" aria-label="Distribusi tingkat penguasaan FSRS">
        <div className="metric-cell">
          <span className="metric-label">Baru (New)</span>
          <span className="metric-value">{masteryCounts.new}</span>
          <span className="metric-note">Belum pernah diulas</span>
        </div>
        <div className="metric-cell">
          <span className="metric-label">Belajar (Learning)</span>
          <span className="metric-value" style={{ color: 'var(--accent-amber)' }}>
            {masteryCounts.learning}
          </span>
          <span className="metric-note">Tahap penguatan awal</span>
        </div>
        <div className="metric-cell">
          <span className="metric-label">Ulasan (Review)</span>
          <span className="metric-value" style={{ color: 'var(--accent-indigo)' }}>
            {masteryCounts.review}
          </span>
          <span className="metric-note">Dijadwalkan berkala</span>
        </div>
        <div className="metric-cell">
          <span className="metric-label">Dikuasai (Mastered)</span>
          <span className="metric-value" style={{ color: 'var(--accent-matcha)' }}>
            {masteryCounts.mastered}
          </span>
          <span className="metric-note">Stabilitas memori ≥ 14 hari</span>
        </div>
      </section>

      {current && intervals ? (
        <div className="flashcard-stage">
          <div className="row-wrap" style={{ justifyContent: 'center' }}>
            <span className="tag tag-indigo">{current.frontBadge}</span>
            {current.modificationBadge && <span className="tag">{current.modificationBadge}</span>}
            <span className="tag">Status: {MASTERY_LABELS[current.card.mastery]}</span>
            <span className="mono" style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
              Tersisa: {queue.length} · Selesai sesi ini: {reviewedInSession}
            </span>
          </div>

          <div
            className={current.card.itemType === 'vocab' ? 'jp' : 'jp-kana'}
            style={{
              fontSize:
                current.card.itemType === 'vocab'
                  ? '2.5rem'
                  : current.frontPrimary.length > 1
                    ? '4rem'
                    : '5rem',
              fontWeight: 700,
              margin: '12px 0',
            }}
          >
            {current.frontPrimary}
          </div>

          <AudioButton text={current.audioText} label="Putar Audio" />

          {!flipped ? (
            <div className="stack-sm" style={{ alignItems: 'center' }}>
              <button type="button" className="btn btn-primary" onClick={() => setFlipped(true)}>
                Tampilkan Jawaban (Spasi)
              </button>
              <span style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
                Coba ingat bunyi/artinya terlebih dahulu sebelum membalik kartu.
              </span>
            </div>
          ) : (
            <div className="stack-md" style={{ width: '100%', maxWidth: 560 }}>
              <div className="surface-subtle stack-sm">
                <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--accent-indigo)' }}>
                  {current.backMain}
                </div>
                {current.baseHint && (
                  <div className="mono" style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
                    {current.baseHint}
                  </div>
                )}
                <p style={{ fontSize: '0.9rem' }}>{current.backDetail}</p>
                {current.exampleText && (
                  <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
                    <strong>Contoh:</strong> {current.exampleText}
                  </p>
                )}
                <div className="row-wrap" style={{ justifyContent: 'center', fontSize: '0.75rem', color: 'var(--ink-muted)' }}>
                  <span>Benar: {current.card.correctCount}×</span>
                  <span>·</span>
                  <span>Salah: {current.card.mistakeCount}×</span>
                  <span>·</span>
                  <span>Stabilitas FSRS: {current.card.stability.toFixed(1)} hari</span>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
                {([
                  { r: 1 as ReviewRating, key: '1', label: 'Lupa', color: 'var(--accent-vermilion)' },
                  { r: 2 as ReviewRating, key: '2', label: 'Sulit', color: 'var(--accent-amber)' },
                  { r: 3 as ReviewRating, key: '3', label: 'Baik', color: 'var(--accent-indigo)' },
                  { r: 4 as ReviewRating, key: '4', label: 'Mudah', color: 'var(--accent-matcha)' },
                ]).map((opt) => (
                  <button
                    key={opt.r}
                    type="button"
                    className="btn btn-secondary"
                    style={{ flexDirection: 'column', height: 'auto', padding: '10px 6px', borderColor: opt.color }}
                    onClick={() => handleRate(opt.r)}
                  >
                    <span style={{ color: opt.color, fontWeight: 700 }}>
                      {opt.key}. {opt.label}
                    </span>
                    <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--ink-muted)' }}>
                      {intervals[opt.r]}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="surface stack-md" style={{ textAlign: 'center', padding: '36px 24px' }}>
          <CheckCircle2 size={38} color="var(--accent-matcha)" style={{ margin: '0 auto' }} aria-hidden="true" />
          <h2>
            {Object.keys(state.srsCards).length === 0
              ? 'Belum Ada Materi di Antrean Ulasan'
              : filter === 'due'
                ? 'Semua Ulasan Hari Ini Sudah Selesai!'
                : 'Tidak Ada Item pada Filter Ini'}
          </h2>
          <p style={{ color: 'var(--ink-secondary)', maxWidth: '58ch', margin: '0 auto' }}>
            {Object.keys(state.srsCards).length === 0
              ? 'Tambahkan paket awal di bawah ini, atau buka modul Hiragana, Katakana, dan Kosakata lalu tekan "+ SRS" pada materi yang ingin Anda hafalkan.'
              : 'Kerja bagus! Anda dapat menambahkan paket Dakuten/Handakuten baru ke antrean atau berlatih menulis di Kana Writing Lab.'}
          </p>

          <div className="row-wrap" style={{ justifyContent: 'center', marginTop: 8 }}>
            <button type="button" className="btn btn-primary btn-sm" onClick={() => enrollStarterPack('hiragana')}>
              <Plus size={15} aria-hidden="true" />
              <span>+10 Hiragana Awal (あ–こ)</span>
            </button>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => enrollStarterPack('hiragana-dakuten')}>
              <Plus size={15} aria-hidden="true" />
              <span>+25 Hiragana Dakuten &amp; Handakuten</span>
            </button>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => enrollStarterPack('katakana')}>
              <Plus size={15} aria-hidden="true" />
              <span>+10 Katakana Awal (ア–コ)</span>
            </button>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => enrollStarterPack('katakana-dakuten')}>
              <Plus size={15} aria-hidden="true" />
              <span>+25 Katakana Dakuten &amp; Handakuten</span>
            </button>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => enrollStarterPack('vocab')}>
              <Plus size={15} aria-hidden="true" />
              <span>+10 Kosakata Awal</span>
            </button>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => enrollStarterPack('kanji')}>
              <Plus size={15} aria-hidden="true" />
              <span>+10 Kanji Pemula (一–十)</span>
            </button>
            {filter === 'due' && Object.keys(state.srsCards).length > 0 && (
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => setFilter('all')}>
                <RotateCcw size={15} aria-hidden="true" />
                <span>Latih Semua Kartu Aktif</span>
              </button>
            )}
          </div>

          <div className="row-wrap" style={{ justifyContent: 'center' }}>
            <Link to="/hiragana?tab=lessons" className="btn btn-ghost btn-sm">
              9 Pelajaran Hiragana
            </Link>
            <Link to="/katakana?tab=lessons" className="btn btn-ghost btn-sm">
              9 Pelajaran Katakana
            </Link>
            <Link to="/menulis" className="btn btn-ghost btn-sm">
              Ke Kana Writing Lab
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};
