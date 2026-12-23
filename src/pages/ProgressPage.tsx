import React, { useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Award, CheckCircle2, PenTool, RotateCcw } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ALL_HIRAGANA, HIRAGANA_BASIC } from '../data/hiragana';
import { ALL_KATAKANA, KATAKANA_BASIC } from '../data/katakana';
import { VOCABULARY_ITEMS } from '../data/vocabulary';
import { LEARNING_MILESTONES } from '../data/curriculum';
import { getTroubleCards } from '../services/srs';
import { getTodayKey } from '../services/storage';

export const ProgressPage: React.FC = () => {
  const { state, setLastVisited } = useApp();

  useEffect(() => {
    setLastVisited('/progres', 'Progres & Analitik');
  }, [setLastVisited]);

  const analytics = useMemo(() => {
    const hStarted = HIRAGANA_BASIC.filter((k) => Boolean(state.srsCards[k.id])).length;
    const hMastered = ALL_HIRAGANA.filter((k) => state.srsCards[k.id]?.mastery === 'mastered').length;
    const kStarted = KATAKANA_BASIC.filter((k) => Boolean(state.srsCards[k.id])).length;
    const kMastered = ALL_KATAKANA.filter((k) => state.srsCards[k.id]?.mastery === 'mastered').length;
    const vocabStudied = VOCABULARY_ITEMS.filter((v) => Boolean(state.srsCards[v.id])).length;
    const vocabMastered = VOCABULARY_ITEMS.filter((v) => state.srsCards[v.id]?.mastery === 'mastered').length;

    const writingValues = Object.values(state.writingStats);
    const writtenUnique = writingValues.length;
    const writingAvg =
      writtenUnique > 0
        ? Math.round(writingValues.reduce((acc, s) => acc + s.averageScore, 0) / writtenUnique)
        : 0;

    let totalQuizAnswered = 0;
    let totalQuizCorrect = 0;
    let totalReviews = 0;
    Object.values(state.activityLog).forEach((day) => {
      totalQuizAnswered += day.quizAnswered;
      totalQuizCorrect += day.quizCorrect;
      totalReviews += day.reviewsCompleted;
    });
    const quizAccuracy =
      totalQuizAnswered > 0 ? Math.round((totalQuizCorrect / totalQuizAnswered) * 100) : 0;

    const cultureQuizzesPassed = Object.values(state.completedCultureQuizzes).filter(
      (q) => q.score >= Math.ceil(q.total / 2),
    ).length;

    return {
      hStarted,
      hMastered,
      kStarted,
      kMastered,
      vocabStudied,
      vocabMastered,
      writtenUnique,
      writingAvg,
      totalQuizAnswered,
      totalQuizCorrect,
      quizAccuracy,
      totalReviews,
      cultureQuizzesPassed,
    };
  }, [state]);

  const troubleItems = useMemo(() => {
    const cards = getTroubleCards(state.srsCards, 12);
    const allLookup = new Map<string, { display: string; reading: string; charForWrite?: string }>();
    [...ALL_HIRAGANA, ...ALL_KATAKANA].forEach((k) => {
      allLookup.set(k.id, {
        display: k.char,
        reading: k.romaji,
        charForWrite: Array.from(k.char)[0],
      });
    });
    VOCABULARY_ITEMS.forEach((v) => {
      allLookup.set(v.id, { display: v.japanese, reading: `${v.romaji} · ${v.meaningId}` });
    });

    return cards
      .map((card) => {
        const meta = allLookup.get(card.itemId);
        if (!meta) return null;
        const attempts = card.correctCount + card.mistakeCount;
        const acc = attempts > 0 ? Math.round((card.correctCount / attempts) * 100) : 0;
        return { card, meta, acc };
      })
      .filter((x): x is NonNullable<typeof x> => Boolean(x));
  }, [state.srsCards]);

  const last14Days = useMemo(() => {
    const rows: {
      date: string;
      reviews: number;
      quiz: number;
      written: number;
      xp: number;
    }[] = [];
    const now = new Date();
    for (let i = 0; i < 14; i++) {
      const d = new Date(now);
      d.setDate(now.getDate() - i);
      const key = getTodayKey(d);
      const entry = state.activityLog[key];
      if (entry) {
        rows.push({
          date: key,
          reviews: entry.reviewsCompleted,
          quiz: entry.quizAnswered,
          written: entry.charactersWritten,
          xp: entry.xpEarned,
        });
      }
    }
    return rows;
  }, [state.activityLog]);

  return (
    <div className="stack-lg">
      <header className="page-header">
        <div>
          <div className="page-kicker">Analitik Kemampuan Nyata · Tanpa Statistik Semu</div>
          <h1>Progres &amp; Analitik Belajar</h1>
          <p className="page-lead">
            Pantau penguasaan karakter Hiragana &amp; Katakana, akurasi latihan, rata-rata skor menulis, daftar item rawan keliru, pencapaian belajar, dan riwayat aktivitas Anda.
          </p>
        </div>

        <div className="row-wrap">
          <Link to="/ulasan" className="btn btn-primary btn-sm">
            <RotateCcw size={15} aria-hidden="true" />
            <span>Buka Pusat Ulasan</span>
          </Link>
        </div>
      </header>

      {/* Core Metric Strip */}
      <section className="metric-strip" aria-label="Ringkasan statistik penguasaan">
        <div className="metric-cell">
          <span className="metric-label">Akurasi Kuis</span>
          <span className="metric-value">
            {analytics.totalQuizAnswered > 0 ? `${analytics.quizAccuracy}%` : '—'}
          </span>
          <span className="metric-note">
            {analytics.totalQuizCorrect}/{analytics.totalQuizAnswered} jawaban tepat
          </span>
        </div>
        <div className="metric-cell">
          <span className="metric-label">Kana Dikuasai (Mastered)</span>
          <span className="metric-value" style={{ color: 'var(--accent-matcha)' }}>
            {analytics.hMastered + analytics.kMastered}
          </span>
          <span className="metric-note">
            Hiragana: {analytics.hMastered} · Katakana: {analytics.kMastered}
          </span>
        </div>
        <div className="metric-cell">
          <span className="metric-label">Skor Rata-rata Menulis</span>
          <span className="metric-value">
            {analytics.writtenUnique > 0 ? `${analytics.writingAvg}%` : '—'}
          </span>
          <span className="metric-note">{analytics.writtenUnique} karakter pernah dilatih</span>
        </div>
        <div className="metric-cell">
          <span className="metric-label">Kosakata Aktif</span>
          <span className="metric-value">
            {analytics.vocabStudied} / {VOCABULARY_ITEMS.length}
          </span>
          <span className="metric-note">{analytics.vocabMastered} dikuasai · {state.totalXp} XP</span>
        </div>
      </section>

      <div className="editorial-split">
        <div className="stack-lg">
          {/* Trouble Items */}
          <section className="surface stack-md" aria-labelledby="trouble-heading">
            <div className="row-between">
              <div>
                <h2 id="trouble-heading">Karakter &amp; Kosakata yang Sering Keliru</h2>
                <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
                  Item dengan tingkat kesalahan tertinggi otomatis dijadwalkan lebih sering oleh FSRS.
                </p>
              </div>
              <Link to="/ulasan" className="btn btn-secondary btn-sm">
                Latih Sekarang
              </Link>
            </div>

            {troubleItems.length === 0 ? (
              <p className="surface-subtle" style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                Belum ada catatan item bermasalah. Mulai kuis Hiragana, Katakana, atau Ulasan Harian agar sistem dapat mendeteksi karakter yang perlu perhatian ekstra.
              </p>
            ) : (
              <div className="two-col-grid">
                {troubleItems.map(({ card, meta, acc }) => (
                  <div key={card.itemId} className="surface-subtle row-between">
                    <div>
                      <div className="jp-kana" style={{ fontSize: '1.5rem', fontWeight: 700 }}>
                        {meta.display}
                      </div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--ink-secondary)' }}>
                        <span className="mono">{meta.reading}</span> · Akurasi {acc}% ({card.mistakeCount}× salah)
                      </div>
                    </div>
                    {meta.charForWrite && (
                      <Link
                        to={`/menulis?char=${encodeURIComponent(meta.charForWrite)}`}
                        className="btn btn-ghost btn-sm"
                        title="Latih menulis karakter ini"
                      >
                        <PenTool size={14} aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Writing Lab Progress Table */}
          <section className="surface stack-md" aria-labelledby="writing-progress-heading">
            <div className="row-between">
              <h2 id="writing-progress-heading">Kemajuan Kana Writing Lab</h2>
              <Link to="/menulis" className="btn btn-ghost btn-sm">
                Buka Writing Lab
              </Link>
            </div>
            {Object.keys(state.writingStats).length === 0 ? (
              <p className="surface-subtle" style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                Belum ada riwayat tulisan tangan. Coba tulis beberapa huruf di Kana Writing Lab untuk melihat skor terbaik dan rata-rata Anda.
              </p>
            ) : (
              <div className="three-col-grid">
                {Object.values(state.writingStats)
                  .sort((a, b) => b.lastPracticed.localeCompare(a.lastPracticed))
                  .slice(0, 18)
                  .map((ws) => (
                    <Link
                      key={ws.char}
                      to={`/menulis?char=${encodeURIComponent(ws.char)}`}
                      className="surface-subtle row-between"
                      style={{ textDecoration: 'none', color: 'inherit' }}
                    >
                      <span className="jp-kana" style={{ fontSize: '1.8rem' }}>
                        {ws.char}
                      </span>
                      <div style={{ textAlign: 'right' }}>
                        <div className="mono" style={{ fontWeight: 700, fontSize: '0.9rem', color: ws.bestScore >= 75 ? 'var(--accent-matcha)' : 'var(--accent-amber)' }}>
                          Terbaik {ws.bestScore}%
                        </div>
                        <div style={{ fontSize: '0.74rem', color: 'var(--ink-muted)' }}>
                          Rata {ws.averageScore}% · {ws.attempts}×
                        </div>
                      </div>
                    </Link>
                  ))}
              </div>
            )}
          </section>

          {/* Activity History */}
          <section className="surface stack-md" aria-labelledby="history-heading">
            <h2 id="history-heading">Riwayat Aktivitas (14 Hari Terakhir)</h2>
            {last14Days.length === 0 ? (
              <p className="surface-subtle" style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                Belum ada aktivitas tercatat. Setiap latihan akan tersimpan lokal di browser Anda.
              </p>
            ) : (
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.86rem' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--border-strong)', textAlign: 'left', color: 'var(--ink-muted)' }}>
                      <th style={{ padding: '8px 6px' }}>Tanggal</th>
                      <th style={{ padding: '8px 6px' }}>Ulasan SRS</th>
                      <th style={{ padding: '8px 6px' }}>Soal Kuis</th>
                      <th style={{ padding: '8px 6px' }}>Tulis Kana</th>
                      <th style={{ padding: '8px 6px' }}>XP</th>
                    </tr>
                  </thead>
                  <tbody>
                    {last14Days.map((row) => (
                      <tr key={row.date} style={{ borderBottom: '1px solid var(--border-hairline)' }}>
                        <td className="mono" style={{ padding: '8px 6px' }}>{row.date}</td>
                        <td className="mono" style={{ padding: '8px 6px' }}>{row.reviews}</td>
                        <td className="mono" style={{ padding: '8px 6px' }}>{row.quiz}</td>
                        <td className="mono" style={{ padding: '8px 6px' }}>{row.written}</td>
                        <td className="mono" style={{ padding: '8px 6px', fontWeight: 700, color: 'var(--accent-indigo)' }}>
                          +{row.xp}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>

        {/* Right Rail: Milestones */}
        <aside className="surface stack-md">
          <div className="row-between">
            <h3>Pencapaian Belajar (Milestones)</h3>
            <Award size={18} color="var(--accent-indigo)" aria-hidden="true" />
          </div>
          <p style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>
            Pencapaian diberikan berdasarkan kemampuan nyata yang sudah Anda latih — tanpa mekanisme hukuman.
          </p>

          <div className="stack-sm">
            {LEARNING_MILESTONES.map((ms) => {
              const unlocked = ms.check({
                hiraganaStarted: analytics.hStarted,
                hiraganaMastered: analytics.hMastered,
                katakanaStarted: analytics.kStarted,
                katakanaMastered: analytics.kMastered,
                writtenUnique: analytics.writtenUnique,
                vocabStudied: analytics.vocabStudied,
                cultureQuizzesPassed: analytics.cultureQuizzesPassed,
                totalReviews: analytics.totalReviews + analytics.totalQuizAnswered,
              });
              return (
                <div
                  key={ms.id}
                  className="surface-subtle row-between"
                  style={{
                    background: unlocked ? 'var(--accent-matcha-soft)' : 'var(--bg-subtle)',
                    borderColor: unlocked ? 'var(--accent-matcha-border)' : 'var(--border-hairline)',
                    opacity: unlocked ? 1 : 0.72,
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>{ms.title}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--ink-secondary)' }}>{ms.description}</div>
                  </div>
                  {unlocked && <CheckCircle2 size={18} color="var(--accent-matcha)" style={{ flexShrink: 0 }} aria-hidden="true" />}
                </div>
              );
            })}
          </div>
        </aside>
      </div>
    </div>
  );
};
