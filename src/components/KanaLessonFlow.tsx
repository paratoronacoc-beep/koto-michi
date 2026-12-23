import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Info,
  PenTool,
  Plus,
  Sparkles,
  XCircle,
} from 'lucide-react';
import type { KanaItem, KanaScript } from '../types';
import { getKanaLessons } from '../data/kanaLessons';
import { useApp } from '../context/AppContext';
import { MASTERY_LABELS } from '../services/srs';
import { getModificationLabel } from '../services/kanaProgress';
import { AudioButton } from './AudioButton';

interface KanaLessonFlowProps {
  script: KanaScript;
  initialLessonId?: string | null;
  onJumpToQuiz: (quizMode?: string) => void;
  onInspectChar: (item: KanaItem) => void;
}

export const KanaLessonFlow: React.FC<KanaLessonFlowProps> = ({
  script,
  initialLessonId,
  onJumpToQuiz,
  onInspectChar,
}) => {
  const { state, enrollInSrs, toggleLessonComplete } = useApp();
  const lessons = useMemo(() => getKanaLessons(script), [script]);

  const initialIdx = useMemo(() => {
    if (!initialLessonId) return 0;
    const found = lessons.findIndex((l) => l.id === initialLessonId);
    return found >= 0 ? found : 0;
  }, [lessons, initialLessonId]);

  const [activeIndex, setActiveIndex] = useState(initialIdx);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  // Keep index valid if script switches
  const safeIndex = Math.min(activeIndex, lessons.length - 1);
  const lesson = lessons[safeIndex];
  const isCompleted = state.completedLessons.includes(lesson.id);

  const completedCount = lessons.filter((l) => state.completedLessons.includes(l.id)).length;
  const requiredLessons = lessons.filter((l) => !l.isOptional);
  const requiredCompleted = requiredLessons.filter((l) => state.completedLessons.includes(l.id)).length;

  const nonRareFeatured = lesson.featuredItems.filter((i) => !i.isRare);
  const allFeaturedEnrolled =
    nonRareFeatured.length > 0 && nonRareFeatured.every((item) => Boolean(state.srsCards[item.id]));

  const handleEnrollLessonChars = () => {
    nonRareFeatured.forEach((item) => enrollInSrs(item.id, item.script));
  };

  return (
    <div className="stack-lg">
      {/* Lesson Progress & Horizontal Step Strip */}
      <section className="surface stack-md" aria-label="Daftar pelajaran bertahap">
        <div className="row-between" style={{ flexWrap: 'wrap', gap: 10 }}>
          <div>
            <div className="row-wrap">
              <span className={`tag ${script === 'hiragana' ? 'tag-indigo' : 'tag-vermilion'}`}>
                <BookOpen size={13} aria-hidden="true" />
                <span>Kurikulum Bertahap ({lessons.length} Pelajaran)</span>
              </span>
              <span className="mono" style={{ fontSize: '0.8rem', color: 'var(--ink-secondary)' }}>
                Wajib: {requiredCompleted}/{requiredLessons.length} · Total: {completedCount}/{lessons.length}
              </span>
            </div>
            <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)', marginTop: 6 }}>
              Pelajari perubahan bunyi Dakuten (゛), Handakuten (゜), kombinasi Yōon, hingga bunyi khusus selangkah demi selangkah.
            </p>
          </div>
        </div>

        <div className="row-wrap" role="tablist" aria-label="Pilih pelajaran">
          {lessons.map((l, idx) => {
            const done = state.completedLessons.includes(l.id);
            const isActive = idx === safeIndex;
            return (
              <button
                key={l.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`btn btn-sm ${isActive ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => setActiveIndex(idx)}
              >
                {done && <Check size={13} aria-hidden="true" />}
                <span>
                  {l.lessonNumber}. {l.categoryLabel}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Active Lesson Workbook Sheet */}
      <article className="surface stack-lg">
        <header className="row-between" style={{ flexWrap: 'wrap', gap: 12, alignItems: 'flex-start' }}>
          <div className="stack-sm" style={{ flex: 1, minWidth: 240 }}>
            <div className="row-wrap">
              <span className="tag tag-indigo">Pelajaran {lesson.lessonNumber} / {lessons.length}</span>
              <span className="tag jp">{lesson.japaneseSubtitle}</span>
              {lesson.isOptional && <span className="tag tag-amber">Opsional · Lanjutan</span>}
            </div>
            <h2>{lesson.title}</h2>
            <p style={{ fontSize: '0.9rem', color: 'var(--ink-secondary)' }}>
              <strong>Tujuan belajar:</strong> {lesson.objectiveId}
            </p>
          </div>

          <button
            type="button"
            className={`btn ${isCompleted ? 'btn-secondary' : 'btn-primary'}`}
            onClick={() => toggleLessonComplete(lesson.id)}
          >
            <CheckCircle2 size={16} aria-hidden="true" />
            <span>{isCompleted ? 'Pelajaran Selesai' : 'Tandai Selesai'}</span>
          </button>
        </header>

        {/* Core Explanations */}
        <div className="stack-sm">
          {lesson.explanationParagraphs.map((para, i) => (
            <p key={i} style={{ fontSize: '0.94rem', lineHeight: 1.65 }}>
              {para}
            </p>
          ))}
        </div>

        {lesson.keyHighlights && lesson.keyHighlights.length > 0 && (
          <div className="surface-subtle stack-sm">
            <strong style={{ fontSize: '0.86rem' }}>Poin Kunci Pelajaran:</strong>
            <ul style={{ margin: 0, paddingLeft: 20, display: 'grid', gap: 6, fontSize: '0.88rem' }}>
              {lesson.keyHighlights.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
        )}

        {lesson.callout && (
          <div className={`callout ${lesson.callout.tone}`}>
            {lesson.callout.tone === 'vermilion' || lesson.callout.tone === 'amber' ? (
              <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
            ) : (
              <Info size={18} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
            )}
            <div className="stack-sm" style={{ gap: 4 }}>
              <strong>{lesson.callout.title}</strong>
              <p style={{ fontSize: '0.87rem' }}>{lesson.callout.body}</p>
            </div>
          </div>
        )}

        {/* Transformation Pairs: Base + Mark -> Modified */}
        {lesson.transformPairs && lesson.transformPairs.length > 0 && (
          <section className="stack-sm">
            <h3>Perubahan Bentuk &amp; Bunyi</h3>
            <div className="two-col-grid">
              {lesson.transformPairs.map((pair) => (
                <div
                  key={`${pair.baseChar}-${pair.modifiedChar}`}
                  className="surface-subtle stack-sm"
                  style={{ gap: 8 }}
                >
                  <div className="row-between" style={{ gap: 8 }}>
                    <div className="row-wrap" style={{ alignItems: 'center', gap: 10 }}>
                      <div style={{ textAlign: 'center' }}>
                        <div className="jp-kana" style={{ fontSize: '1.85rem', lineHeight: 1.1 }}>
                          {pair.baseChar}
                        </div>
                        <div className="mono" style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
                          {pair.baseRomaji}
                        </div>
                      </div>
                      <span className="tag" style={{ fontSize: '0.8rem' }}>
                        + {pair.mark}
                      </span>
                      <ArrowRight size={15} color="var(--ink-muted)" aria-hidden="true" />
                      <div style={{ textAlign: 'center' }}>
                        <div
                          className="jp-kana"
                          style={{
                            fontSize: '2.05rem',
                            lineHeight: 1.1,
                            color: pair.mark === '゜' ? 'var(--accent-vermilion)' : 'var(--accent-indigo)',
                            fontWeight: 700,
                          }}
                        >
                          {pair.modifiedChar}
                        </div>
                        <div className="mono" style={{ fontSize: '0.8rem', fontWeight: 700 }}>
                          {pair.modifiedRomaji}
                        </div>
                      </div>
                    </div>

                    <div className="row-wrap" style={{ gap: 4 }}>
                      <AudioButton text={pair.baseChar} compact label={`Dengar ${pair.baseChar}`} />
                      <AudioButton text={pair.modifiedChar} compact label={`Dengar ${pair.modifiedChar}`} />
                    </div>
                  </div>
                  {pair.note && (
                    <p style={{ fontSize: '0.79rem', color: 'var(--ink-secondary)' }}>{pair.note}</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 3-Way Direct Comparison Table: Basic | Dakuten | Handakuten */}
        {lesson.threeWayRows && lesson.threeWayRows.length > 0 && (
          <section className="stack-sm">
            <h3>Tabel Perbandingan Langsung: Dasar · Dakuten (゛) · Handakuten (゜)</h3>
            <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
              Bandingkan posisi tanda dua goresan (゛) dan lingkaran kecil (゜) di sudut kanan atas pada baris H.
            </p>
            <div style={{ overflowX: 'auto', maxWidth: '100%' }}>
              <table
                style={{
                  width: '100%',
                  borderCollapse: 'collapse',
                  minWidth: 320,
                  fontSize: '0.9rem',
                }}
              >
                <thead>
                  <tr style={{ borderBottom: '2px solid var(--border-strong)', textAlign: 'left' }}>
                    <th style={{ padding: '10px 8px', color: 'var(--ink-muted)', fontSize: '0.78rem' }}>Vokal</th>
                    <th style={{ padding: '10px 8px' }}>Dasar (Polos)</th>
                    <th style={{ padding: '10px 8px', color: 'var(--accent-indigo)' }}>Dakuten (゛)</th>
                    <th style={{ padding: '10px 8px', color: 'var(--accent-vermilion)' }}>Handakuten (゜)</th>
                  </tr>
                </thead>
                <tbody>
                  {lesson.threeWayRows.map((row) => (
                    <tr key={row.vowel} style={{ borderBottom: '1px solid var(--border-hairline)' }}>
                      <td className="mono" style={{ padding: '10px 8px', fontWeight: 700, color: 'var(--ink-muted)' }}>
                        {row.vowel}
                      </td>
                      <td style={{ padding: '10px 8px' }}>
                        <div className="row-wrap" style={{ gap: 6 }}>
                          <span className="jp-kana" style={{ fontSize: '1.45rem', fontWeight: 700 }}>{row.basicChar}</span>
                          <span className="mono" style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>({row.basicRomaji})</span>
                          <AudioButton text={row.basicChar} compact />
                        </div>
                      </td>
                      <td style={{ padding: '10px 8px' }}>
                        <div className="row-wrap" style={{ gap: 6 }}>
                          <span className="jp-kana" style={{ fontSize: '1.45rem', fontWeight: 700, color: 'var(--accent-indigo)' }}>{row.dakutenChar}</span>
                          <span className="mono" style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>({row.dakutenRomaji})</span>
                          <AudioButton text={row.dakutenChar} compact />
                        </div>
                      </td>
                      <td style={{ padding: '10px 8px' }}>
                        <div className="row-wrap" style={{ gap: 6 }}>
                          <span className="jp-kana" style={{ fontSize: '1.45rem', fontWeight: 700, color: 'var(--accent-vermilion)' }}>{row.handakutenChar}</span>
                          <span className="mono" style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>({row.handakutenRomaji})</span>
                          <AudioButton text={row.handakutenChar} compact />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Small vs Normal Kana Comparison (Lesson 8) */}
        {lesson.smallVsNormal && lesson.smallVsNormal.length > 0 && (
          <section className="stack-sm">
            <h3>Perbandingan Penting: Kana Normal (2 Ketukan) vs Kana Kecil (1 Ketukan)</h3>
            <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
              Putar audio kedua sisi untuk merasakan langsung perbedaan ritme dua ketukan terpisah dan satu kombinasi yōon yang menyatu.
            </p>
            <div className="two-col-grid">
              {lesson.smallVsNormal.map((pair) => (
                <div key={pair.smallKana} className="surface-subtle stack-sm">
                  <div className="row-between" style={{ gap: 8, flexWrap: 'wrap' }}>
                    <div className="row-wrap" style={{ gap: 8 }}>
                      <div>
                        <span className="tag" style={{ fontSize: '0.7rem' }}>{pair.normalMora}</span>
                        <div className="jp-kana" style={{ fontSize: '1.7rem', fontWeight: 700, marginTop: 2 }}>
                          {pair.normalKana}
                        </div>
                        <div className="mono" style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                          {pair.normalRomaji}
                        </div>
                      </div>
                      <AudioButton text={pair.normalKana} compact />
                    </div>

                    <span style={{ fontWeight: 700, color: 'var(--ink-muted)', fontSize: '0.82rem' }}>vs</span>

                    <div className="row-wrap" style={{ gap: 8 }}>
                      <div>
                        <span className="tag tag-indigo" style={{ fontSize: '0.7rem' }}>{pair.smallMora}</span>
                        <div className="jp-kana" style={{ fontSize: '1.7rem', fontWeight: 700, color: 'var(--accent-indigo)', marginTop: 2 }}>
                          {pair.smallKana}
                        </div>
                        <div className="mono" style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--accent-indigo)' }}>
                          {pair.smallRomaji}
                        </div>
                      </div>
                      <AudioButton text={pair.smallKana} compact />
                    </div>
                  </div>
                  <p style={{ fontSize: '0.8rem', color: 'var(--ink-secondary)' }}>{pair.noteId}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Featured Characters with SRS Enroll & Writing Links */}
        <section className="stack-sm">
          <div className="row-between" style={{ flexWrap: 'wrap', gap: 8 }}>
            <div>
              <h3>Karakter dalam Pelajaran Ini ({lesson.featuredItems.length})</h3>
              <p style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>
                Klik karakter untuk membuka detail lengkap &amp; urutan goresan, atau masukkan langsung ke antrean SRS.
              </p>
            </div>
            {nonRareFeatured.length > 0 && (
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={handleEnrollLessonChars}
                disabled={allFeaturedEnrolled}
              >
                {allFeaturedEnrolled ? <Check size={14} aria-hidden="true" /> : <Plus size={14} aria-hidden="true" />}
                <span>
                  {allFeaturedEnrolled ? 'Semua Sudah di SRS' : `Masukkan ${nonRareFeatured.length} Huruf ke SRS`}
                </span>
              </button>
            )}
          </div>

          <div className="two-col-grid">
            {lesson.featuredItems.map((item) => {
              const card = state.srsCards[item.id];
              return (
                <div key={item.id} className="surface-subtle stack-sm" style={{ gap: 6 }}>
                  <div className="row-between" style={{ gap: 8 }}>
                    <div className="row-wrap" style={{ gap: 10 }}>
                      <span className="jp-kana" style={{ fontSize: '1.9rem', fontWeight: 700, lineHeight: 1.1 }}>
                        {item.char}
                      </span>
                      <div>
                        <div className="mono" style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--accent-indigo)' }}>
                          {item.romaji}
                        </div>
                        <div style={{ fontSize: '0.74rem', color: 'var(--ink-muted)' }}>
                          {getModificationLabel(item.modification)}
                          {item.counterpart ? ` · Padanan: ${item.counterpart}` : ''}
                        </div>
                      </div>
                    </div>

                    <div className="row-wrap" style={{ gap: 4 }}>
                      <span className="tag" style={{ fontSize: '0.7rem' }}>
                        {MASTERY_LABELS[card?.mastery ?? 'new']}
                      </span>
                      <AudioButton text={item.char} compact />
                    </div>
                  </div>

                  <div style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>
                    Contoh: <strong className="jp">{item.exampleWord.kana}</strong>{' '}
                    {state.settings.showRomaji && <span className="mono">({item.exampleWord.romaji})</span>} — {item.exampleWord.meaningId}
                  </div>

                  <div className="row-wrap" style={{ gap: 6 }}>
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={() => onInspectChar(item)}
                    >
                      Lihat Detail &amp; Goresan
                    </button>
                    <Link
                      to={`/menulis?char=${encodeURIComponent(item.char)}`}
                      className="btn btn-ghost btn-sm"
                    >
                      <PenTool size={13} aria-hidden="true" />
                      <span>Latih Tulis</span>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Rare D-Row Yōon Section (if present, e.g. Lesson 8) */}
        {lesson.rareItems && lesson.rareItems.length > 0 && (
          <section className="callout amber" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
            <div className="row-wrap">
              <AlertTriangle size={17} aria-hidden="true" />
              <strong>Pengetahuan Tambahan: Yōon Baris D Langka ({lesson.rareItems.map((r) => r.char).join('・')})</strong>
            </div>
            <p style={{ fontSize: '0.84rem', marginTop: 4 }}>
              Kombinasi ini sangat jarang ditemui pada teks Jepang modern karena pelafalannya identik dengan{' '}
              <span className="jp">{script === 'hiragana' ? 'じゃ・じゅ・じょ' : 'ジャ・ジュ・ジョ'}</span>. Tidak wajib dihafal di tahap awal, namun baik diketahui saat menjumpai ejaan historis atau nama daerah.
            </p>
            <div className="row-wrap" style={{ marginTop: 8 }}>
              {lesson.rareItems.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => onInspectChar(r)}
                >
                  <span className="jp-kana" style={{ fontSize: '1.1rem' }}>{r.char}</span>
                  <span className="mono" style={{ fontSize: '0.78rem' }}>{r.romaji}</span>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Inline Mini-Check Questions */}
        <section className="stack-md">
          <h3>Cek Pemahaman Pelajaran {lesson.lessonNumber}</h3>
          {lesson.checks.map((q, qIdx) => {
            const chosen = answers[q.id];
            const answered = chosen !== undefined;
            const isCorrect = chosen === q.correctIndex;
            return (
              <div key={q.id} className="surface-subtle stack-sm">
                <div style={{ fontWeight: 700, fontSize: '0.94rem' }}>
                  {qIdx + 1}. {q.prompt}
                </div>
                <div className="quiz-options">
                  {q.options.map((opt, oIdx) => {
                    let cls = 'quiz-option';
                    if (answered) {
                      if (oIdx === q.correctIndex) cls += ' correct';
                      else if (oIdx === chosen) cls += ' incorrect';
                    }
                    return (
                      <button
                        key={oIdx}
                        type="button"
                        className={cls}
                        disabled={answered}
                        onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: oIdx }))}
                      >
                        <span style={{ fontSize: '0.92rem' }}>{opt}</span>
                      </button>
                    );
                  })}
                </div>
                {answered && (
                  <div className={`callout ${isCorrect ? 'matcha' : 'vermilion'}`} style={{ marginTop: 4 }}>
                    {isCorrect ? (
                      <CheckCircle2 size={18} color="var(--accent-matcha)" style={{ flexShrink: 0 }} aria-hidden="true" />
                    ) : (
                      <XCircle size={18} color="var(--accent-vermilion)" style={{ flexShrink: 0 }} aria-hidden="true" />
                    )}
                    <div className="stack-sm" style={{ gap: 2 }}>
                      <strong>{isCorrect ? 'Tepat!' : 'Belum tepat — perhatikan penjelasannya:'}</strong>
                      <p style={{ fontSize: '0.85rem' }}>{q.explanationId}</p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </section>

        {/* Lesson Footer Navigation */}
        <footer className="row-between" style={{ flexWrap: 'wrap', gap: 10, paddingTop: 8, borderTop: '1px solid var(--border-hairline)' }}>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            disabled={safeIndex === 0}
            onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
          >
            <ChevronLeft size={15} aria-hidden="true" />
            <span>Pelajaran Sebelumnya</span>
          </button>

          <div className="row-wrap">
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => onJumpToQuiz(lesson.suggestedQuizMode)}
            >
              <Sparkles size={14} aria-hidden="true" />
              <span>Latihan di Studio Kuis</span>
            </button>

            {safeIndex < lessons.length - 1 ? (
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => {
                  if (!isCompleted) toggleLessonComplete(lesson.id);
                  setActiveIndex((i) => Math.min(lessons.length - 1, i + 1));
                }}
              >
                <span>Lanjut ke Pelajaran {lesson.lessonNumber + 1}</span>
                <ChevronRight size={15} aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => onJumpToQuiz('mixed-kana')}
              >
                <span>Mulai Tantangan Kuis Campuran</span>
                <ChevronRight size={15} aria-hidden="true" />
              </button>
            )}
          </div>
        </footer>
      </article>
    </div>
  );
};
