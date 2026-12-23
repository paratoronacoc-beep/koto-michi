import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  Globe2,
  MessageSquare,
  PenTool,
  RotateCcw,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { HIRAGANA_BASIC } from '../data/hiragana';
import { KATAKANA_BASIC } from '../data/katakana';
import { VOCABULARY_ITEMS } from '../data/vocabulary';
import { CULTURE_TOPICS } from '../data/culture';
import { getTodayKey } from '../services/storage';

export const DashboardPage: React.FC = () => {
  const { state, dueCards, todayActivity, consistentDaysCount } = useApp();

  const stats = useMemo(() => {
    const hStarted = HIRAGANA_BASIC.filter((k) => Boolean(state.srsCards[k.id])).length;
    const hMastered = HIRAGANA_BASIC.filter((k) => state.srsCards[k.id]?.mastery === 'mastered').length;
    const kStarted = KATAKANA_BASIC.filter((k) => Boolean(state.srsCards[k.id])).length;
    const kMastered = KATAKANA_BASIC.filter((k) => state.srsCards[k.id]?.mastery === 'mastered').length;
    const vocabStudied = VOCABULARY_ITEMS.filter((v) => Boolean(state.srsCards[v.id])).length;
    const writtenCount = Object.keys(state.writingStats).length;
    const cultureDone = Object.keys(state.completedCultureQuizzes).length;
    return { hStarted, hMastered, kStarted, kMastered, vocabStudied, writtenCount, cultureDone };
  }, [state]);

  const todayActions =
    todayActivity.reviewsCompleted +
    todayActivity.quizAnswered +
    todayActivity.charactersWritten;
  const dailyPct = Math.min(100, Math.round((todayActions / Math.max(1, state.settings.dailyGoal)) * 100));

  // Context-aware next step recommendation
  const nextRecommendation = useMemo(() => {
    if (dueCards.length >= 5) {
      return {
        kicker: 'Prioritas Ingatan (FSRS)',
        title: `Selesaikan ${dueCards.length} Ulasan Jatuh Tempo`,
        body: 'Meninjau ulang karakter tepat sebelum terlupa adalah cara paling efisien memperkuat ingatan jangka panjang.',
        to: '/ulasan',
        cta: 'Mulai Daily Review',
      };
    }
    if (stats.hStarted < 15) {
      return {
        kicker: 'Tahap 1 · Fondasi Aksara',
        title: 'Mulai Hiragana Dasar (Vokal あ–お & Baris K–S)',
        body: 'Kenali bunyi, mnemonik visual, dan urutan goresan 15 karakter Hiragana pertama sebelum lanjut ke kuis pengenalan.',
        to: '/hiragana',
        cta: 'Buka Modul Hiragana',
      };
    }
    if (stats.writtenCount < 5) {
      return {
        kicker: 'Latihan Motorik & Memori',
        title: 'Latih Goresan di Kana Writing Lab',
        body: 'Menulis langsung membantu otak membedakan karakter mirip seperti ぬ/め dan シ/ツ jauh lebih cepat daripada sekadar membaca.',
        to: '/menulis',
        cta: 'Buka Writing Lab',
      };
    }
    if (stats.kStarted < 15) {
      return {
        kicker: 'Tahap 2 · Kata Serapan',
        title: 'Lanjut ke Katakana (ア–ン)',
        body: 'Kuasai Katakana untuk langsung membaca kata harian seperti コーヒー, テレビ, コンビニ, dan nama negara.',
        to: '/katakana',
        cta: 'Buka Modul Katakana',
      };
    }
    if (stats.vocabStudied < 15) {
      return {
        kicker: 'Tahap 3 · Perbendaharaan Kata',
        title: 'Pelajari Kosakata Dasar & Perkenalan Diri',
        body: 'Gabungkan kemampuan membaca Kana Anda dengan 15 kategori kosakata pemula dan pembuat naskah perkenalan diri.',
        to: '/kosakata',
        cta: 'Buka Kosakata Dasar',
      };
    }
    return {
      kicker: 'Tahap Lanjutan · Konteks Nyata',
      title: 'Praktik Percakapan & Budaya Kerja Jepang',
      body: 'Latih dialog situasional, roleplay kafe/kantor, sistem pemilahan sampah, hingga etika Hō-Ren-Sō.',
      to: '/percakapan',
      cta: 'Buka Modul Percakapan',
    };
  }, [dueCards.length, stats]);

  // Last 7 days gentle consistency dots
  const last7Days = useMemo(() => {
    const days: { key: string; label: string; active: boolean; count: number }[] = [];
    const dayNames = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
    const now = new Date();
    for (let i = 6; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(now.getDate() - i);
      const key = getTodayKey(d);
      const log = state.activityLog[key];
      const count = log
        ? log.reviewsCompleted + log.quizAnswered + log.charactersWritten
        : 0;
      days.push({
        key,
        label: dayNames[d.getDay()],
        active: count > 0,
        count,
      });
    }
    return days;
  }, [state.activityLog]);

  // Row-by-row summary of Basic Hiragana & Katakana
  const kanaRowLedger = useMemo(() => {
    const rows = [
      { row: 'a', hLabel: 'あ–お', kLabel: 'ア–オ' },
      { row: 'ka', hLabel: 'か–こ', kLabel: 'カ–コ' },
      { row: 'sa', hLabel: 'さ–そ', kLabel: 'サ–ソ' },
      { row: 'ta', hLabel: 'た–と', kLabel: 'タ–ト' },
      { row: 'na', hLabel: 'な–の', kLabel: 'ナ–ノ' },
      { row: 'ha', hLabel: 'は–ほ', kLabel: 'ハ–ホ' },
      { row: 'ma', hLabel: 'ま–も', kLabel: 'マ–モ' },
      { row: 'ya', hLabel: 'や–よ', kLabel: 'ヤ–ヨ' },
      { row: 'ra', hLabel: 'ら–ろ', kLabel: 'ラ–ロ' },
      { row: 'wa', hLabel: 'わ–ん', kLabel: 'ワ–ン' },
    ];
    return rows.map((r) => {
      const hChars = HIRAGANA_BASIC.filter((c) => c.row === r.row);
      const kChars = KATAKANA_BASIC.filter((c) => c.row === r.row);
      const hDone = hChars.filter((c) => Boolean(state.srsCards[c.id])).length;
      const kDone = kChars.filter((c) => Boolean(state.srsCards[c.id])).length;
      return {
        ...r,
        hDone,
        hTotal: hChars.length,
        kDone,
        kTotal: kChars.length,
      };
    });
  }, [state.srsCards]);

  return (
    <div className="stack-lg">
      <header className="page-header">
        <div>
          <div className="page-kicker">
            <span className="jp">ことみち</span> · Ringkasan Belajar
          </div>
          <h1>Selamat datang di KotoMichi</h1>
          <p className="page-lead">
            Belajar bahasa dan budaya Jepang secara bertahap, tenang, dan terukur — langsung di perangkat Anda tanpa perlu akun.
          </p>
        </div>

        <div className="row-wrap">
          <Link to={state.lastVisited.path} className="btn btn-secondary">
            <span>Lanjutkan: {state.lastVisited.label}</span>
          </Link>
          <Link to={dueCards.length > 0 ? '/ulasan' : '/jalur'} className="btn btn-primary">
            {dueCards.length > 0 ? (
              <>
                <RotateCcw size={16} aria-hidden="true" />
                <span>Ulasan Hari Ini ({dueCards.length})</span>
              </>
            ) : (
              <>
                <Compass size={16} aria-hidden="true" />
                <span>Buka Jalur Belajar</span>
              </>
            )}
          </Link>
        </div>
      </header>

      {/* Unified Editorial Metric Strip */}
      <section aria-label="Ringkasan kemampuan utama" className="metric-strip">
        <div className="metric-cell">
          <span className="metric-label">Hiragana Dasar</span>
          <span className="metric-value">
            {stats.hStarted} / {HIRAGANA_BASIC.length}
          </span>
          <span className="metric-note">{stats.hMastered} dikuasai jangka panjang</span>
        </div>
        <div className="metric-cell">
          <span className="metric-label">Katakana Dasar</span>
          <span className="metric-value">
            {stats.kStarted} / {KATAKANA_BASIC.length}
          </span>
          <span className="metric-note">{stats.kMastered} dikuasai jangka panjang</span>
        </div>
        <div className="metric-cell">
          <span className="metric-label">Ulasan Hari Ini</span>
          <span className="metric-value" style={{ color: dueCards.length > 0 ? 'var(--accent-vermilion)' : 'var(--accent-matcha)' }}>
            {dueCards.length}
          </span>
          <span className="metric-note">
            {dueCards.length > 0 ? 'Siap ditinjau di Pusat Ulasan' : 'Semua jadwal FSRS terkejar'}
          </span>
        </div>
        <div className="metric-cell">
          <span className="metric-label">Latihan Menulis</span>
          <span className="metric-value">{stats.writtenCount}</span>
          <span className="metric-note">karakter pernah dilatih di Writing Lab</span>
        </div>
      </section>

      {/* Main Asymmetric Editorial Layout */}
      <div className="editorial-split">
        <div className="stack-lg">
          {/* Contextual Next Recommendation */}
          <section className="surface stack-md" aria-labelledby="rec-heading">
            <div className="row-between">
              <span className="tag tag-indigo">{nextRecommendation.kicker}</span>
              <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                {state.totalXp} XP
              </span>
            </div>
            <div>
              <h2 id="rec-heading" style={{ marginBottom: 8 }}>
                {nextRecommendation.title}
              </h2>
              <p style={{ color: 'var(--ink-secondary)' }}>{nextRecommendation.body}</p>
            </div>
            <div className="row-wrap">
              <Link to={nextRecommendation.to} className="btn btn-primary">
                <span>{nextRecommendation.cta}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link to="/jalur" className="btn btn-ghost">
                Lihat seluruh peta belajar
              </Link>
            </div>
          </section>

          {/* Workbook-style Kana Mastery Ledger */}
          <section className="surface stack-md" aria-labelledby="ledger-heading">
            <div className="row-between">
              <div>
                <h2 id="ledger-heading">Peta Kemajuan Baris Hiragana &amp; Katakana</h2>
                <p style={{ fontSize: '0.85rem', color: 'var(--ink-secondary)', marginTop: 2 }}>
                  Pantau baris karakter mana yang sudah dipelajari dan mana yang perlu disentuh berikutnya.
                </p>
              </div>
              <Link to="/progres" className="btn btn-ghost btn-sm">
                Detail Analitik
              </Link>
            </div>

            <div style={{ overflowX: 'auto', maxWidth: '100%' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.84rem' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border-strong)', color: 'var(--ink-muted)', textAlign: 'left' }}>
                    <th style={{ padding: '8px 4px' }}>Baris</th>
                    <th style={{ padding: '8px 4px' }}>Hiragana</th>
                    <th style={{ padding: '8px 4px' }}>Progres</th>
                    <th style={{ padding: '8px 4px' }}>Katakana</th>
                    <th style={{ padding: '8px 4px' }}>Progres</th>
                  </tr>
                </thead>
                <tbody>
                  {kanaRowLedger.map((r) => (
                    <tr key={r.row} style={{ borderBottom: '1px solid var(--border-hairline)' }}>
                      <td style={{ padding: '8px 4px', fontWeight: 700, textTransform: 'uppercase', fontSize: '0.74rem', color: 'var(--ink-muted)' }}>
                        {r.row}
                      </td>
                      <td className="jp-kana" style={{ padding: '8px 4px', fontSize: '0.96rem', whiteSpace: 'nowrap' }}>
                        {r.hLabel}
                      </td>
                      <td style={{ padding: '8px 4px', width: '25%' }}>
                        <div className="row-wrap" style={{ gap: 6, flexWrap: 'nowrap' }}>
                          <div className="progress-track" style={{ flex: 1, minWidth: 28 }}>
                            <div className="progress-fill" style={{ width: `${(r.hDone / r.hTotal) * 100}%` }} />
                          </div>
                          <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--ink-secondary)' }}>
                            {r.hDone}/{r.hTotal}
                          </span>
                        </div>
                      </td>
                      <td className="jp-kana" style={{ padding: '8px 4px', fontSize: '0.96rem', whiteSpace: 'nowrap' }}>
                        {r.kLabel}
                      </td>
                      <td style={{ padding: '8px 4px', width: '25%' }}>
                        <div className="row-wrap" style={{ gap: 6, flexWrap: 'nowrap' }}>
                          <div className="progress-track" style={{ flex: 1, minWidth: 28 }}>
                            <div className="progress-fill vermilion" style={{ width: `${(r.kDone / r.kTotal) * 100}%` }} />
                          </div>
                          <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--ink-secondary)' }}>
                            {r.kDone}/{r.kTotal}
                          </span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>

        {/* Right Editorial Rail */}
        <aside className="stack-md">
          {/* Daily Goal & Gentle Consistency */}
          <section className="surface stack-md" aria-labelledby="daily-goal-heading">
            <div className="row-between">
              <h3 id="daily-goal-heading">Target Belajar Hari Ini</h3>
              <span className="mono" style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--accent-indigo)' }}>
                {todayActions} / {state.settings.dailyGoal} aksi
              </span>
            </div>
            <div className="progress-track" style={{ height: 10 }}>
              <div
                className={`progress-fill${dailyPct >= 100 ? ' matcha' : ''}`}
                style={{ width: `${dailyPct}%` }}
              />
            </div>
            <p style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>
              {dailyPct >= 100
                ? 'Target harian tercapai! Istirahat yang cukup juga membantu otak mengonsolidasi ingatan.'
                : 'Setiap ulasan flashcard, jawaban kuis, atau goresan Writing Lab dihitung ke target hari ini.'}
            </p>

            {state.settings.showConsistency && (
              <>
                <hr className="divider" style={{ margin: '8px 0' }} />
                <div className="row-between">
                  <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--ink-secondary)' }}>
                    Ritme 7 Hari Terakhir
                  </span>
                  <span className="tag tag-matcha">{consistentDaysCount} hari aktif</span>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 6 }}>
                  {last7Days.map((d) => (
                    <div
                      key={d.key}
                      title={`${d.key}: ${d.count} aktivitas`}
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: 4,
                        padding: '6px 2px',
                        borderRadius: 6,
                        background: d.active ? 'var(--accent-matcha-soft)' : 'var(--bg-subtle)',
                        border: `1px solid ${d.active ? 'var(--accent-matcha-border)' : 'var(--border-hairline)'}`,
                      }}
                    >
                      <span style={{ fontSize: '0.68rem', color: 'var(--ink-muted)' }}>{d.label}</span>
                      {d.active ? (
                        <CheckCircle2 size={15} color="var(--accent-matcha)" aria-hidden="true" />
                      ) : (
                        <span style={{ width: 15, height: 15, display: 'inline-block', borderRadius: '50%', border: '1.5px solid var(--border-strong)' }} />
                      )}
                    </div>
                  ))}
                </div>
                <p style={{ fontSize: '0.74rem', color: 'var(--ink-muted)' }}>
                  Tanpa hukuman jika melewatkan hari — Anda bisa mematikan tampilan ritme ini di Pengaturan.
                </p>
              </>
            )}
          </section>

          {/* Direct Practical Entry Points */}
          <section className="surface stack-sm" aria-labelledby="shortcuts-heading">
            <h3 id="shortcuts-heading" style={{ marginBottom: 4 }}>
              Ruang Praktik Cepat
            </h3>
            <Link to="/menulis" className="surface-subtle row-between" style={{ textDecoration: 'none', color: 'inherit' }}>
              <div className="row-wrap">
                <PenTool size={17} color="var(--accent-vermilion)" aria-hidden="true" />
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>Kana Writing Lab</div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>Latihan menulis &amp; urutan goresan</div>
                </div>
              </div>
              <ArrowRight size={15} color="var(--ink-muted)" aria-hidden="true" />
            </Link>

            <Link to="/percakapan" className="surface-subtle row-between" style={{ textDecoration: 'none', color: 'inherit' }}>
              <div className="row-wrap">
                <MessageSquare size={17} color="var(--accent-indigo)" aria-hidden="true" />
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>Perkenalan &amp; Dialog</div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>Self Intro Builder &amp; 9 skenario</div>
                </div>
              </div>
              <ArrowRight size={15} color="var(--ink-muted)" aria-hidden="true" />
            </Link>

            <Link to="/budaya" className="surface-subtle row-between" style={{ textDecoration: 'none', color: 'inherit' }}>
              <div className="row-wrap">
                <Globe2 size={17} color="var(--accent-matcha)" aria-hidden="true" />
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>Budaya, Sampah &amp; Kerja</div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
                    {stats.cultureDone}/{CULTURE_TOPICS.length} topik selesai kuis
                  </div>
                </div>
              </div>
              <ArrowRight size={15} color="var(--ink-muted)" aria-hidden="true" />
            </Link>

            <Link to="/kosakata" className="surface-subtle row-between" style={{ textDecoration: 'none', color: 'inherit' }}>
              <div className="row-wrap">
                <BookOpen size={17} color="var(--accent-amber)" aria-hidden="true" />
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>Kosakata Dasar (15 Tema)</div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
                    {stats.vocabStudied}/{VOCABULARY_ITEMS.length} kata aktif di ulasan
                  </div>
                </div>
              </div>
              <ArrowRight size={15} color="var(--ink-muted)" aria-hidden="true" />
            </Link>
          </section>
        </aside>
      </div>
    </div>
  );
};
