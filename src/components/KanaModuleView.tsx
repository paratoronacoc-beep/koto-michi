import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeftRight,
  ArrowRight,
  BookOpen,
  Check,
  GraduationCap,
  Grid,
  PenTool,
  Plus,
  Sparkles,
} from 'lucide-react';
import type { KanaItem, KanaScript, SoundRule } from '../types';
import { KATAKANA_LOANWORDS } from '../data/katakana';
import { useApp } from '../context/AppContext';
import { MASTERY_LABELS } from '../services/srs';
import { computeKanaScriptProgress, getModificationLabel } from '../services/kanaProgress';
import { AudioButton } from './AudioButton';
import { StrokeOrderPlayer } from './StrokeOrderPlayer';
import { KanaQuizStudio, type QuizMode } from './KanaQuizStudio';
import { KanaLessonFlow } from './KanaLessonFlow';

interface KanaModuleViewProps {
  script: KanaScript;
  title: string;
  japaneseTitle: string;
  lead: string;
  basic: KanaItem[];
  dakutenOnly: KanaItem[];
  handakuten: KanaItem[];
  youonBasic: KanaItem[];
  voicedYouon: KanaItem[];
  special: KanaItem[];
  soundRules: SoundRule[];
}

type ModuleTab = 'lessons' | 'chart' | 'rules' | 'quiz';
type ChartGroupTab = 'basic' | 'dakuten' | 'handakuten' | 'youon' | 'voiced-youon' | 'special' | 'compare';

const BASIC_ROW_ORDER = ['a', 'ka', 'sa', 'ta', 'na', 'ha', 'ma', 'ya', 'ra', 'wa'];
const DAKUTEN_ONLY_ROW_ORDER = ['ga', 'za', 'da', 'ba'];

// Maps each basic row into the standard 5 vowel columns (a, i, u, e, o)
function toFiveCols(rowItems: KanaItem[], rowKey: string): (KanaItem | null)[] {
  if (rowKey === 'ya') {
    return [rowItems[0] ?? null, null, rowItems[1] ?? null, null, rowItems[2] ?? null];
  }
  if (rowKey === 'wa') {
    return [rowItems[0] ?? null, null, null, rowItems[1] ?? null, rowItems[2] ?? null];
  }
  return [0, 1, 2, 3, 4].map((idx) => rowItems[idx] ?? null);
}

export const KanaModuleView: React.FC<KanaModuleViewProps> = ({
  script,
  title,
  japaneseTitle,
  lead,
  basic,
  dakutenOnly,
  handakuten,
  youonBasic,
  voicedYouon,
  special,
  soundRules,
}) => {
  const { state, enrollInSrs } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();

  const urlTab = searchParams.get('tab') as ModuleTab | null;
  const urlGroup = searchParams.get('group') as ChartGroupTab | null;
  const urlLesson = searchParams.get('lesson');
  const urlQuizMode = searchParams.get('mode') as QuizMode | null;

  const [activeTab, setActiveTab] = useState<ModuleTab>(
    urlTab && ['lessons', 'chart', 'rules', 'quiz'].includes(urlTab) ? urlTab : 'chart',
  );
  const [chartGroup, setChartGroup] = useState<ChartGroupTab>(
    urlGroup &&
      ['basic', 'dakuten', 'handakuten', 'youon', 'voiced-youon', 'special', 'compare'].includes(urlGroup)
      ? urlGroup
      : 'basic',
  );
  const [selected, setSelected] = useState<KanaItem>(basic[0]);
  const [requestedQuizMode, setRequestedQuizMode] = useState<QuizMode | undefined>(urlQuizMode ?? undefined);

  const progress = useMemo(
    () => computeKanaScriptProgress(script, state.srsCards),
    [script, state.srsCards],
  );

  const standardVoicedYouon = useMemo(() => voicedYouon.filter((i) => !i.isRare), [voicedYouon]);
  const rareVoicedYouon = useMemo(() => voicedYouon.filter((i) => i.isRare), [voicedYouon]);

  const selectedCard = state.srsCards[selected.id];

  const handleTabSwitch = (nextTab: ModuleTab) => {
    setActiveTab(nextTab);
    const nextParams = new URLSearchParams(searchParams);
    nextParams.set('tab', nextTab);
    if (nextTab !== 'lessons') nextParams.delete('lesson');
    setSearchParams(nextParams, { replace: true });
  };

  const handleChartGroupSwitch = (nextGroup: ChartGroupTab) => {
    setChartGroup(nextGroup);
    if (nextGroup === 'basic') setSelected(basic[0]);
    else if (nextGroup === 'dakuten') setSelected(dakutenOnly[0]);
    else if (nextGroup === 'handakuten') setSelected(handakuten[0]);
    else if (nextGroup === 'youon') setSelected(youonBasic[0]);
    else if (nextGroup === 'voiced-youon') setSelected(standardVoicedYouon[0]);
    else if (nextGroup === 'special' && special[0]) setSelected(special[0]);
  };

  const handleEnrollRow = (rowKey: string, items: KanaItem[]) => {
    items
      .filter((k) => k.row === rowKey)
      .forEach((k) => enrollInSrs(k.id, k.script));
  };

  const handleEnrollGroup = (items: KanaItem[]) => {
    items.filter((i) => !i.isRare).forEach((k) => enrollInSrs(k.id, k.script));
  };

  const handleInspectFromLesson = (item: KanaItem) => {
    setSelected(item);
    if (item.group === 'basic') setChartGroup('basic');
    else if (item.group === 'dakuten') setChartGroup('dakuten');
    else if (item.group === 'handakuten') setChartGroup('handakuten');
    else if (item.group === 'youon') setChartGroup('youon');
    else if (item.group === 'voiced-youon') setChartGroup('voiced-youon');
    else setChartGroup('special');
    handleTabSwitch('chart');
  };

  const handleJumpToQuiz = (mode?: string) => {
    if (mode) setRequestedQuizMode(mode as QuizMode);
    handleTabSwitch('quiz');
  };

  // Direct comparison rows (K/G, S/Z, T/D, and 3-way H/B/P)
  const comparisonSections = useMemo(() => {
    const getRow = (list: KanaItem[], row: string) => list.filter((i) => i.row === row);
    const vowels = ['A', 'I', 'U', 'E', 'O'];
    const buildRows = (baseRowKey: string, dakRowKey: string, handRowKey?: string) => {
      const bItems = getRow(basic, baseRowKey);
      const dItems = getRow(dakutenOnly, dakRowKey);
      const hItems = handRowKey ? getRow(handakuten, handRowKey) : [];
      return vowels.map((v, idx) => ({
        vowel: v,
        basic: bItems[idx],
        dakuten: dItems[idx],
        handakuten: hItems[idx] ?? null,
      }));
    };

    return [
      { id: 'hbp', title: 'Baris H → B (゛) → P (゜) — Perbandingan 3 Jalur', rows: buildRows('ha', 'ba', 'pa') },
      { id: 'kg', title: 'Baris K → G (゛)', rows: buildRows('ka', 'ga') },
      { id: 'sz', title: 'Baris S → Z (゛)', rows: buildRows('sa', 'za') },
      { id: 'td', title: 'Baris T → D (゛) — Perhatikan ぢ/づ', rows: buildRows('ta', 'da') },
    ];
  }, [basic, dakutenOnly, handakuten]);

  const renderInspector = () => (
    <aside
      className="surface stack-md"
      aria-label="Detail karakter terpilih"
      style={{ position: 'sticky', top: 20 }}
    >
      <div className="row-between" style={{ flexWrap: 'wrap', gap: 6 }}>
        <div className="row-wrap" style={{ gap: 6 }}>
          <span className={`tag ${script === 'hiragana' ? 'tag-indigo' : 'tag-vermilion'}`}>
            {selected.rowLabel}
          </span>
          <span className="tag">{getModificationLabel(selected.modification)}</span>
        </div>
        <span className="tag">
          Status: {MASTERY_LABELS[selectedCard?.mastery ?? 'new']}
        </span>
      </div>

      <div className="row-between" style={{ alignItems: 'center', gap: 16 }}>
        <div className="jp-kana" style={{ fontSize: selected.char.length > 1 ? '3.4rem' : '4.4rem', lineHeight: 1.05 }}>
          {selected.char}
        </div>
        <div className="stack-sm" style={{ flex: 1 }}>
          <div className="mono" style={{ fontSize: '1.55rem', fontWeight: 700, color: 'var(--accent-indigo)' }}>
            {selected.romaji}
          </div>
          {selected.counterpart && (
            <div style={{ fontSize: '0.8rem', color: 'var(--ink-secondary)' }}>
              Padanan {script === 'hiragana' ? 'Katakana' : 'Hiragana'}:{' '}
              <strong className="jp-kana" style={{ fontSize: '1.05rem' }}>{selected.counterpart}</strong>
            </div>
          )}
          <AudioButton text={selected.char} label="Dengar Pelafalan" showFullControls />
        </div>
      </div>

      {/* Base Character -> Modified Transformation Badge */}
      {selected.baseCharacter && (
        <div className="surface-subtle row-between" style={{ padding: '10px 12px' }}>
          <div className="row-wrap" style={{ gap: 8, alignItems: 'center' }}>
            <span style={{ fontSize: '0.76rem', color: 'var(--ink-muted)', fontWeight: 700 }}>ASAL KARAKTER:</span>
            <span className="jp-kana" style={{ fontSize: '1.3rem', fontWeight: 700 }}>
              {selected.baseCharacter}
            </span>
            <span className="mono" style={{ fontSize: '0.8rem', color: 'var(--ink-secondary)' }}>
              ({selected.baseRomaji})
            </span>
            <ArrowRight size={14} color="var(--ink-muted)" aria-hidden="true" />
            <span className="jp-kana" style={{ fontSize: '1.35rem', fontWeight: 700, color: 'var(--accent-indigo)' }}>
              {selected.char}
            </span>
            <span className="mono" style={{ fontSize: '0.8rem', fontWeight: 700 }}>
              ({selected.romaji})
            </span>
          </div>
        </div>
      )}

      {(selected.isRare || selected.isAdvanced) && (
        <div className="callout amber" style={{ fontSize: '0.8rem', padding: '8px 12px' }}>
          <AlertTriangle size={15} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
          <span>
            {selected.isRare
              ? 'Bentuk langka / tidak umum di teks Jepang modern. Disajikan sebagai pengetahuan tambahan (opsional).'
              : 'Materi lanjutan / kata serapan (opsional — tidak menjadi syarat menyelesaikan modul dasar).'}
          </span>
        </div>
      )}

      <div className="stack-sm">
        <div style={{ fontSize: '0.88rem' }}>
          <strong>Pelafalan:</strong> {selected.pronunciationId}
        </div>
        <div className="surface-subtle" style={{ fontSize: '0.85rem' }}>
          <strong>Tips Mengingat (Mnemonik):</strong> {selected.mnemonicId}
        </div>
        {selected.notesId && (
          <div className="callout amber" style={{ fontSize: '0.82rem', padding: '10px 12px' }}>
            <AlertTriangle size={16} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
            <span>{selected.notesId}</span>
          </div>
        )}
      </div>

      {/* Example Word */}
      <div className="surface-subtle row-between">
        <div>
          <div style={{ fontSize: '0.74rem', color: 'var(--ink-muted)', fontWeight: 700 }}>CONTOH KATA</div>
          <div className="jp" style={{ fontSize: '1.22rem', fontWeight: 700 }}>
            {selected.exampleWord.kana}
          </div>
          <div style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
            {state.settings.showRomaji && <span className="mono">{selected.exampleWord.romaji} · </span>}
            {selected.exampleWord.meaningId}
          </div>
        </div>
        <AudioButton text={selected.exampleWord.kana} compact />
      </div>

      {selected.confusableWith && selected.confusableWith.length > 0 && (
        <div style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>
          <strong>Sering tertukar dengan:</strong>{' '}
          {selected.confusableWith.map((ch) => (
            <span key={ch} className="tag jp-kana" style={{ marginLeft: 4, fontSize: '0.95rem' }}>
              {ch}
            </span>
          ))}
        </div>
      )}

      {/* Authentic KanjiVG Stroke Order Visualization */}
      <div>
        <div style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--ink-muted)', marginBottom: 8 }}>
          URUTAN GORESAN (STROKE ORDER)
        </div>
        <StrokeOrderPlayer char={selected.char} size={172} />
      </div>

      <div className="row-wrap">
        <Link
          to={`/menulis?char=${encodeURIComponent(selected.char)}`}
          className="btn btn-primary"
          style={{ flex: 1 }}
        >
          <PenTool size={15} aria-hidden="true" />
          <span>Latih Tulis {selected.char}</span>
        </Link>

        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => enrollInSrs(selected.id, selected.script)}
          disabled={Boolean(selectedCard)}
        >
          {selectedCard ? <Check size={15} aria-hidden="true" /> : <Plus size={15} aria-hidden="true" />}
          <span>{selectedCard ? 'Di Ulasan' : 'Masuk SRS'}</span>
        </button>
      </div>
    </aside>
  );

  const renderThreeWayTable = (
    rows: { vowel: string; basic: KanaItem; dakuten: KanaItem; handakuten: KanaItem | null }[],
    showHandakutenCol: boolean,
  ) => (
    <div style={{ overflowX: 'auto', maxWidth: '100%' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 300, fontSize: '0.88rem' }}>
        <thead>
          <tr style={{ borderBottom: '2px solid var(--border-strong)', textAlign: 'left' }}>
            <th style={{ padding: '8px 6px', fontSize: '0.76rem', color: 'var(--ink-muted)' }}>Vokal</th>
            <th style={{ padding: '8px 6px' }}>Basic</th>
            <th style={{ padding: '8px 6px', color: 'var(--accent-indigo)' }}>Dakuten (゛)</th>
            {showHandakutenCol && (
              <th style={{ padding: '8px 6px', color: 'var(--accent-vermilion)' }}>Handakuten (゜)</th>
            )}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.vowel} style={{ borderBottom: '1px solid var(--border-hairline)' }}>
              <td className="mono" style={{ padding: '8px 6px', fontWeight: 700, color: 'var(--ink-muted)' }}>
                {r.vowel}
              </td>
              <td style={{ padding: '8px 6px' }}>
                <button
                  type="button"
                  className={`btn btn-ghost btn-sm${selected.id === r.basic.id ? ' active' : ''}`}
                  style={{ padding: '4px 8px', border: selected.id === r.basic.id ? '1px solid var(--accent-indigo)' : undefined }}
                  onClick={() => setSelected(r.basic)}
                >
                  <span className="jp-kana" style={{ fontSize: '1.35rem' }}>{r.basic.char}</span>
                  <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--ink-secondary)' }}>({r.basic.romaji})</span>
                </button>
              </td>
              <td style={{ padding: '8px 6px' }}>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  style={{ padding: '4px 8px', border: selected.id === r.dakuten.id ? '1px solid var(--accent-indigo)' : undefined }}
                  onClick={() => setSelected(r.dakuten)}
                >
                  <span className="jp-kana" style={{ fontSize: '1.35rem', color: 'var(--accent-indigo)' }}>{r.dakuten.char}</span>
                  <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--ink-secondary)' }}>({r.dakuten.romaji})</span>
                </button>
              </td>
              {showHandakutenCol && r.handakuten && (
                <td style={{ padding: '8px 6px' }}>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    style={{ padding: '4px 8px', border: selected.id === r.handakuten.id ? '1px solid var(--accent-vermilion)' : undefined }}
                    onClick={() => r.handakuten && setSelected(r.handakuten)}
                  >
                    <span className="jp-kana" style={{ fontSize: '1.35rem', color: 'var(--accent-vermilion)' }}>{r.handakuten.char}</span>
                    <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--ink-secondary)' }}>({r.handakuten.romaji})</span>
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  return (
    <div className="stack-lg">
      <header className="page-header">
        <div>
          <div className="row-wrap" style={{ marginBottom: 6 }}>
            <div className="page-kicker" style={{ margin: 0 }}>
              <span className="jp">{japaneseTitle}</span> · Sistem Kana Lengkap V2.1
            </div>
            <Link
              to={script === 'hiragana' ? '/katakana' : '/hiragana'}
              className="btn btn-ghost btn-sm"
              style={{ minHeight: 28, padding: '2px 8px', fontSize: '0.76rem' }}
            >
              <ArrowLeftRight size={13} aria-hidden="true" />
              <span>Buka {script === 'hiragana' ? 'Katakana' : 'Hiragana'}</span>
            </Link>
          </div>
          <h1>{title}</h1>
          <p className="page-lead">{lead}</p>
        </div>

        {/* Granular Independent Mastery Panel */}
        <div className="surface-subtle stack-sm" style={{ minWidth: 260, maxWidth: 340 }}>
          <div className="row-between">
            <span style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--ink-muted)' }}>
              PENGUASAAN KANA MANDIRI (SRS)
            </span>
            <span className="mono" style={{ fontSize: '0.78rem', fontWeight: 700 }}>
              Inti: {progress.coreTotal.started}/{progress.coreTotal.total}
            </span>
          </div>
          {[
            { label: 'Dasar', stat: progress.basic },
            { label: 'Dakuten (゛)', stat: progress.dakuten },
            { label: 'Handakuten (゜)', stat: progress.handakuten },
            { label: 'Yōon & Voiced', stat: progress.youonAllStandard },
            { label: 'Lanjutan (Ops.)', stat: progress.advanced },
          ].map((row) => (
            <div key={row.label} style={{ display: 'grid', gap: 3 }}>
              <div className="row-between" style={{ fontSize: '0.74rem' }}>
                <span>{row.label}</span>
                <span className="mono" style={{ color: 'var(--ink-secondary)' }}>
                  {row.stat.started}/{row.stat.total} ({row.stat.mastered} dikuasai)
                </span>
              </div>
              <div className="progress-track" style={{ height: 5 }}>
                <div
                  className={`progress-fill ${script === 'katakana' ? 'vermilion' : ''}`}
                  style={{ width: `${row.stat.percentStarted}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </header>

      {/* Main Module Tabs */}
      <div className="tabs" role="tablist" aria-label={`Bagian modul ${title}`}>
        {([
          { id: 'lessons' as ModuleTab, label: 'Pelajaran Bertahap (9)' },
          { id: 'chart' as ModuleTab, label: 'Tabel Kana Lengkap (6 Kelompok)' },
          { id: 'rules' as ModuleTab, label: 'Aturan Bunyi & Contoh' },
          { id: 'quiz' as ModuleTab, label: 'Studio Kuis (12 Mode)' },
        ]).map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            className={`tab-btn${activeTab === tab.id ? ' active' : ''}`}
            onClick={() => handleTabSwitch(tab.id)}
          >
            {tab.id === 'lessons' && <GraduationCap size={15} aria-hidden="true" />}
            {tab.id === 'chart' && <Grid size={15} aria-hidden="true" />}
            {tab.id === 'rules' && <BookOpen size={15} aria-hidden="true" />}
            {tab.id === 'quiz' && <Sparkles size={15} aria-hidden="true" />}
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* TAB 1: PROGRESSIVE 9-LESSON COURSE */}
      {activeTab === 'lessons' && (
        <KanaLessonFlow
          script={script}
          initialLessonId={urlLesson}
          onJumpToQuiz={handleJumpToQuiz}
          onInspectChar={handleInspectFromLesson}
        />
      )}

      {/* TAB 2: UPGRADED 6-GROUP KANA CHART + DIRECT COMPARISON TABLE */}
      {activeTab === 'chart' && (
        <div className="stack-md">
          {/* 6-Group + Comparison Switcher */}
          <div className="surface-subtle stack-sm">
            <div className="row-between" style={{ flexWrap: 'wrap', gap: 8 }}>
              <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--ink-muted)' }}>
                KELOMPOK TABEL {title.toUpperCase()}
              </span>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                style={{ minHeight: 28, fontSize: '0.78rem' }}
                onClick={() => handleTabSwitch('lessons')}
              >
                <GraduationCap size={14} aria-hidden="true" />
                <span>Belum paham ゛ / ゜ / Yōon? Buka 9 Pelajaran Bertahap →</span>
              </button>
            </div>
            <div className="row-wrap" role="tablist" aria-label="Filter kelompok Kana Chart">
              {([
                { id: 'basic' as ChartGroupTab, label: `1. Basic (${basic.length})` },
                { id: 'dakuten' as ChartGroupTab, label: `2. Dakuten (${dakutenOnly.length})` },
                { id: 'handakuten' as ChartGroupTab, label: `3. Handakuten (${handakuten.length})` },
                { id: 'youon' as ChartGroupTab, label: `4. Yōon Dasar (${youonBasic.length})` },
                { id: 'voiced-youon' as ChartGroupTab, label: `5. Voiced Yōon (${standardVoicedYouon.length}+${rareVoicedYouon.length})` },
                { id: 'special' as ChartGroupTab, label: `6. Khusus & Asing (${special.length})` },
                { id: 'compare' as ChartGroupTab, label: 'Perbandingan Langsung' },
              ]).map((g) => (
                <button
                  key={g.id}
                  type="button"
                  role="tab"
                  aria-selected={chartGroup === g.id}
                  className={`btn btn-sm ${chartGroup === g.id ? 'btn-primary' : 'btn-secondary'}`}
                  onClick={() => handleChartGroupSwitch(g.id)}
                >
                  {g.label}
                </button>
              ))}
            </div>
          </div>

          <div className="editorial-split">
            <div className="surface stack-md">
              {/* GROUP 1: BASIC 46 */}
              {chartGroup === 'basic' && (
                <>
                  <div className="row-between" style={{ flexWrap: 'wrap' }}>
                    <div>
                      <h2>1. Basic Kana — Tabel Gojūon ({basic.length} Karakter)</h2>
                      <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
                        Klik karakter mana saja untuk melihat pelafalan, mnemonik, contoh kata, padanan aksara, dan animasi urutan goresan.
                      </p>
                    </div>
                    <div className="row-wrap" style={{ fontSize: '0.74rem', color: 'var(--ink-muted)' }}>
                      <span style={{ color: 'var(--accent-amber)' }}>● Belajar</span>
                      <span style={{ color: 'var(--accent-indigo)' }}>● Ulasan</span>
                      <span style={{ color: 'var(--accent-matcha)' }}>● Dikuasai</span>
                    </div>
                  </div>

                  <div className="kana-matrix">
                    <div className="kana-row-label">Vokal</div>
                    {['A', 'I', 'U', 'E', 'O'].map((v) => (
                      <div key={v} className="mono" style={{ textAlign: 'center', fontSize: '0.75rem', fontWeight: 700, color: 'var(--ink-muted)', paddingBottom: 4 }}>
                        {v}
                      </div>
                    ))}

                    {BASIC_ROW_ORDER.map((rowKey) => {
                      const rowItems = basic.filter((k) => k.row === rowKey);
                      const cols = toFiveCols(rowItems, rowKey);
                      const allInSrs = rowItems.every((k) => Boolean(state.srsCards[k.id]));
                      return (
                        <React.Fragment key={rowKey}>
                          <div className="kana-row-label" style={{ flexDirection: 'column', alignItems: 'flex-start', justifyContent: 'center', gap: 3 }}>
                            <span style={{ textTransform: 'uppercase' }}>{rowKey}</span>
                            <button
                              type="button"
                              className="btn btn-ghost"
                              style={{ minHeight: 22, padding: '0 4px', fontSize: '0.68rem' }}
                              onClick={() => handleEnrollRow(rowKey, basic)}
                              disabled={allInSrs}
                              title={`Masukkan baris ${rowKey} ke antrean ulasan FSRS`}
                            >
                              {allInSrs ? '✓ SRS' : '+ SRS'}
                            </button>
                          </div>
                          {cols.map((item, idx) =>
                            item ? (
                              <button
                                key={item.id}
                                type="button"
                                className={`kana-cell ${state.srsCards[item.id]?.mastery ?? ''}${selected.id === item.id ? ' selected' : ''}`}
                                onClick={() => setSelected(item)}
                                aria-label={`${item.char} (${item.romaji})`}
                              >
                                <span className="kana-cell-glyph">{item.char}</span>
                                {state.settings.showRomaji && (
                                  <span className="kana-cell-romaji">{item.romaji}</span>
                                )}
                              </button>
                            ) : (
                              <div key={`${rowKey}-empty-${idx}`} className="kana-cell-empty" aria-hidden="true" />
                            ),
                          )}
                        </React.Fragment>
                      );
                    })}
                  </div>
                </>
              )}

              {/* GROUP 2: DAKUTEN (20) */}
              {chartGroup === 'dakuten' && (
                <>
                  <div className="row-between" style={{ flexWrap: 'wrap', gap: 8 }}>
                    <div>
                      <h2>2. Dakuten (濁点 / ゛) — {dakutenOnly.length} Karakter Bersuara</h2>
                      <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)', marginTop: 4 }}>
                        Dua goresan kecil <strong>゛</strong> di kanan atas mengubah konsonan baris K→G, S→Z, T→D, dan H→B. Setiap karakter memiliki status penguasaan SRS sendiri.
                      </p>
                    </div>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => handleEnrollGroup(dakutenOnly)}
                      disabled={dakutenOnly.every((k) => Boolean(state.srsCards[k.id]))}
                    >
                      <Plus size={14} aria-hidden="true" />
                      <span>Masukkan 20 Dakuten ke SRS</span>
                    </button>
                  </div>

                  <div className="kana-matrix">
                    <div className="kana-row-label">Baris</div>
                    {['A', 'I', 'U', 'E', 'O'].map((v) => (
                      <div key={v} className="mono" style={{ textAlign: 'center', fontSize: '0.75rem', fontWeight: 700, color: 'var(--ink-muted)' }}>
                        {v}
                      </div>
                    ))}

                    {DAKUTEN_ONLY_ROW_ORDER.map((rowKey) => {
                      const rowItems = dakutenOnly.filter((k) => k.row === rowKey);
                      const allInSrs = rowItems.every((k) => Boolean(state.srsCards[k.id]));
                      return (
                        <React.Fragment key={rowKey}>
                          <div className="kana-row-label" style={{ flexDirection: 'column', alignItems: 'flex-start', justifyContent: 'center', gap: 3 }}>
                            <span style={{ textTransform: 'uppercase' }}>{rowKey}</span>
                            <button
                              type="button"
                              className="btn btn-ghost"
                              style={{ minHeight: 22, padding: '0 4px', fontSize: '0.68rem' }}
                              onClick={() => handleEnrollRow(rowKey, dakutenOnly)}
                              disabled={allInSrs}
                            >
                              {allInSrs ? '✓ SRS' : '+ SRS'}
                            </button>
                          </div>
                          {rowItems.map((item) => (
                            <button
                              key={item.id}
                              type="button"
                              className={`kana-cell ${state.srsCards[item.id]?.mastery ?? ''}${selected.id === item.id ? ' selected' : ''}`}
                              onClick={() => setSelected(item)}
                            >
                              <span className="kana-cell-glyph">{item.char}</span>
                              {state.settings.showRomaji && (
                                <span className="kana-cell-romaji">{item.romaji}</span>
                              )}
                            </button>
                          ))}
                        </React.Fragment>
                      );
                    })}
                  </div>
                </>
              )}

              {/* GROUP 3: HANDAKUTEN (5) + 3-WAY COMPARISON */}
              {chartGroup === 'handakuten' && (
                <>
                  <div className="row-between" style={{ flexWrap: 'wrap', gap: 8 }}>
                    <div>
                      <h2>3. Handakuten (半濁点 / ゜) — {handakuten.length} Karakter Baris P</h2>
                      <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)', marginTop: 4 }}>
                        Tanda lingkaran kecil <strong>゜ (maru)</strong> khusus diterapkan pada baris H untuk menghasilkan bunyi letup P.
                      </p>
                    </div>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => handleEnrollGroup(handakuten)}
                      disabled={handakuten.every((k) => Boolean(state.srsCards[k.id]))}
                    >
                      <Plus size={14} aria-hidden="true" />
                      <span>Masukkan 5 Handakuten ke SRS</span>
                    </button>
                  </div>

                  <div className="kana-matrix">
                    <div className="kana-row-label">Baris</div>
                    {['A', 'I', 'U', 'E', 'O'].map((v) => (
                      <div key={v} className="mono" style={{ textAlign: 'center', fontSize: '0.75rem', fontWeight: 700, color: 'var(--ink-muted)' }}>
                        {v}
                      </div>
                    ))}
                    <div className="kana-row-label">PA</div>
                    {handakuten.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        className={`kana-cell ${state.srsCards[item.id]?.mastery ?? ''}${selected.id === item.id ? ' selected' : ''}`}
                        onClick={() => setSelected(item)}
                      >
                        <span className="kana-cell-glyph">{item.char}</span>
                        {state.settings.showRomaji && (
                          <span className="kana-cell-romaji">{item.romaji}</span>
                        )}
                      </button>
                    ))}
                  </div>

                  <div className="stack-sm" style={{ marginTop: 8 }}>
                    <h3>Perbandingan Langsung: Baris H · Dakuten (B) · Handakuten (P)</h3>
                    {renderThreeWayTable(comparisonSections[0].rows, true)}
                  </div>
                </>
              )}

              {/* GROUP 4: BASIC YŌON (21) */}
              {chartGroup === 'youon' && (
                <>
                  <div className="row-between" style={{ flexWrap: 'wrap', gap: 8 }}>
                    <div>
                      <h2>4. Yōon Dasar ({youonBasic.length} Kombinasi)</h2>
                      <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)', marginTop: 4 }}>
                        Kombinasi huruf dasar bervokal &ldquo;i&rdquo; diikuti{' '}
                        <span className="jp">{script === 'hiragana' ? 'ゃ・ゅ・ょ' : 'ャ・ュ・ョ'}</span> kecil menjadi <strong>1 ketukan bunyi</strong>.
                      </p>
                    </div>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => handleEnrollGroup(youonBasic)}
                      disabled={youonBasic.every((k) => Boolean(state.srsCards[k.id]))}
                    >
                      <Plus size={14} aria-hidden="true" />
                      <span>Masukkan 21 Yōon ke SRS</span>
                    </button>
                  </div>

                  <div className="youon-grid">
                    {youonBasic.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        className={`kana-cell ${state.srsCards[item.id]?.mastery ?? ''}${selected.id === item.id ? ' selected' : ''}`}
                        onClick={() => setSelected(item)}
                      >
                        <span className="kana-cell-glyph" style={{ fontSize: '1.5rem' }}>{item.char}</span>
                        {state.settings.showRomaji && (
                          <span className="kana-cell-romaji">{item.romaji}</span>
                        )}
                      </button>
                    ))}
                  </div>
                </>
              )}

              {/* GROUP 5: VOICED & SEMI-VOICED YŌON (12 standard + 3 rare D-row) */}
              {chartGroup === 'voiced-youon' && (
                <>
                  <div className="row-between" style={{ flexWrap: 'wrap', gap: 8 }}>
                    <div>
                      <h2>5. Voiced &amp; Semi-Voiced Yōon ({standardVoicedYouon.length} Standar)</h2>
                      <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)', marginTop: 4 }}>
                        Gabungan huruf Dakuten (<span className="jp">{script === 'hiragana' ? 'ぎ・じ・び' : 'ギ・ジ・ビ'}</span>) dan Handakuten (<span className="jp">{script === 'hiragana' ? 'ぴ' : 'ピ'}</span>) dengan{' '}
                        <span className="jp">{script === 'hiragana' ? 'ゃ・ゅ・ょ' : 'ャ・ュ・ョ'}</span> kecil.
                      </p>
                    </div>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => handleEnrollGroup(standardVoicedYouon)}
                      disabled={standardVoicedYouon.every((k) => Boolean(state.srsCards[k.id]))}
                    >
                      <Plus size={14} aria-hidden="true" />
                      <span>Masukkan {standardVoicedYouon.length} ke SRS</span>
                    </button>
                  </div>

                  <div className="youon-grid">
                    {standardVoicedYouon.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        className={`kana-cell ${state.srsCards[item.id]?.mastery ?? ''}${selected.id === item.id ? ' selected' : ''}`}
                        onClick={() => setSelected(item)}
                      >
                        <span className="kana-cell-glyph" style={{ fontSize: '1.5rem' }}>{item.char}</span>
                        {state.settings.showRomaji && (
                          <span className="kana-cell-romaji">{item.romaji}</span>
                        )}
                      </button>
                    ))}
                  </div>

                  {/* Dedicated Rare D-Row Callout */}
                  <div className="surface-subtle stack-sm" style={{ marginTop: 8 }}>
                    <div className="row-wrap">
                      <span className="tag tag-amber">Bentuk Langka / Tidak Umum</span>
                      <strong style={{ fontSize: '0.88rem' }}>
                        Yōon Baris D ({rareVoicedYouon.map((r) => r.char).join('・')})
                      </strong>
                    </div>
                    <p style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>
                      Dalam bahasa Jepang standar modern, bunyinya sama dengan{' '}
                      <span className="jp">{script === 'hiragana' ? 'じゃ・じゅ・じょ' : 'ジャ・ジュ・ジョ'}</span> dan sangat jarang digunakan. Disajikan terpisah sebagai referensi lanjutan.
                    </p>
                    <div className="youon-grid">
                      {rareVoicedYouon.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          className={`kana-cell ${state.srsCards[item.id]?.mastery ?? ''}${selected.id === item.id ? ' selected' : ''}`}
                          onClick={() => setSelected(item)}
                        >
                          <span className="kana-cell-glyph" style={{ fontSize: '1.45rem' }}>{item.char}</span>
                          {state.settings.showRomaji && (
                            <span className="kana-cell-romaji">{item.romaji}</span>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {/* GROUP 6: SPECIAL & FOREIGN SOUNDS */}
              {chartGroup === 'special' && (
                <>
                  <div className="row-between" style={{ flexWrap: 'wrap', gap: 8 }}>
                    <div>
                      <h2>
                        6. {script === 'hiragana' ? 'Kana Khusus Hiragana' : 'Kana Khusus & Kombinasi Bunyi Asing Katakana'} ({special.length})
                      </h2>
                      <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)', marginTop: 4 }}>
                        {script === 'hiragana'
                          ? 'Mencakup sokuon (っ kecil) dan karakter langka ゔ (opsional — tidak menjadi syarat lulus modul dasar).'
                          : 'Mencakup ッ (sokuon), ー (chōonpu), ヴ, dan 15 kombinasi penulisan kata serapan (ファ–ヴォ). Ini merupakan kombinasi bunyi serapan, bukan karakter dasar tambahan.'}
                      </p>
                    </div>
                    <span className="tag tag-amber">Opsional · Lanjutan</span>
                  </div>

                  <div className="youon-grid">
                    {special.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        className={`kana-cell ${state.srsCards[item.id]?.mastery ?? ''}${selected.id === item.id ? ' selected' : ''}`}
                        onClick={() => setSelected(item)}
                      >
                        <span className="kana-cell-glyph" style={{ fontSize: '1.45rem' }}>{item.char}</span>
                        {state.settings.showRomaji && (
                          <span className="kana-cell-romaji">{item.romaji}</span>
                        )}
                      </button>
                    ))}
                  </div>
                </>
              )}

              {/* DIRECT COMPARISON MATRIX */}
              {chartGroup === 'compare' && (
                <div className="stack-lg">
                  <div>
                    <h2>Tabel Perbandingan Langsung: Basic · Dakuten (゛) · Handakuten (゜)</h2>
                    <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)', marginTop: 4 }}>
                      Klik karakter mana pun di dalam tabel untuk langsung membuka detail pelafalan, contoh kata, dan animasi urutan goresannya di panel kanan.
                    </p>
                  </div>
                  {comparisonSections.map((sec) => (
                    <div key={sec.id} className="stack-sm">
                      <h3 style={{ fontSize: '0.96rem' }}>{sec.title}</h3>
                      {renderThreeWayTable(sec.rows, sec.id === 'hbp')}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {renderInspector()}
          </div>
        </div>
      )}

      {/* TAB 3: SOUND RULES (+ LOANWORDS FOR KATAKANA) */}
      {activeTab === 'rules' && (
        <div className="stack-lg">
          {soundRules.map((rule) => (
            <section key={rule.id} className="surface stack-md">
              <div>
                <span className="tag tag-indigo jp">{rule.japaneseLabel}</span>
                <h2 style={{ marginTop: 8 }}>{rule.title}</h2>
                <p style={{ color: 'var(--ink-secondary)', marginTop: 4 }}>{rule.summary}</p>
              </div>
              <div className="stack-sm">
                {rule.explanation.map((p, idx) => (
                  <p key={idx} style={{ fontSize: '0.92rem' }}>
                    {p}
                  </p>
                ))}
              </div>
              <div className="two-col-grid">
                {rule.examples.map((ex, idx) => (
                  <div key={idx} className="surface-subtle row-between" style={{ alignItems: 'flex-start' }}>
                    <div className="stack-sm" style={{ gap: 2 }}>
                      <div className="jp" style={{ fontSize: '1.15rem', fontWeight: 700 }}>
                        {ex.japanese}
                      </div>
                      <div className="mono" style={{ fontSize: '0.8rem', color: 'var(--accent-indigo)' }}>
                        {ex.romaji} — {ex.meaningId}
                      </div>
                      <p style={{ fontSize: '0.8rem', color: 'var(--ink-secondary)' }}>{ex.noteId}</p>
                    </div>
                    <AudioButton text={ex.japanese.split(' vs ')[0]} compact />
                  </div>
                ))}
              </div>
            </section>
          ))}

          {script === 'katakana' && (
            <section className="surface stack-md">
              <div>
                <span className="tag tag-vermilion jp">外来語 (がいらいご)</span>
                <h2 style={{ marginTop: 8 }}>Kata Serapan Populer dalam Kehidupan Sehari-hari</h2>
                <p style={{ color: 'var(--ink-secondary)', marginTop: 4 }}>
                  Pahami cara pembacaan, asal kata, serta pergeseran makna (<em>false friends</em>) kata serapan Katakana di Jepang.
                </p>
              </div>
              <div className="two-col-grid">
                {KATAKANA_LOANWORDS.map((word) => (
                  <div key={word.japanese} className="surface-subtle stack-sm">
                    <div className="row-between">
                      <div>
                        <div className="jp" style={{ fontSize: '1.3rem', fontWeight: 700 }}>
                          {word.japanese}
                        </div>
                        <div className="mono" style={{ fontSize: '0.82rem', color: 'var(--accent-vermilion)' }}>
                          {word.romaji} · {word.meaningId}
                        </div>
                      </div>
                      <AudioButton text={word.japanese} compact />
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>Asal: {word.origin}</div>
                    <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>{word.contextId}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      )}

      {/* TAB 4: 12-MODE QUIZ STUDIO */}
      {activeTab === 'quiz' && <KanaQuizStudio script={script} initialMode={requestedQuizMode} />}
    </div>
  );
};
