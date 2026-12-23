import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, BookOpen, Check, PenTool, Plus, Sparkles } from 'lucide-react';
import type { KanaItem, KanaScript, SoundRule } from '../types';
import { KATAKANA_LOANWORDS } from '../data/katakana';
import { useApp } from '../context/AppContext';
import { MASTERY_LABELS } from '../services/srs';
import { AudioButton } from './AudioButton';
import { StrokeOrderPlayer } from './StrokeOrderPlayer';
import { KanaQuizStudio } from './KanaQuizStudio';

interface KanaModuleViewProps {
  script: KanaScript;
  title: string;
  japaneseTitle: string;
  lead: string;
  basic: KanaItem[];
  dakuten: KanaItem[];
  youon: KanaItem[];
  soundRules: SoundRule[];
}

type ModuleTab = 'basic' | 'dakuten' | 'youon' | 'rules' | 'quiz';

const BASIC_ROW_ORDER = ['a', 'ka', 'sa', 'ta', 'na', 'ha', 'ma', 'ya', 'ra', 'wa'];
const DAKUTEN_ROW_ORDER = ['ga', 'za', 'da', 'ba', 'pa'];

// Maps each row into the standard 5 vowel columns (a, i, u, e, o)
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
  dakuten,
  youon,
  soundRules,
}) => {
  const { state, enrollInSrs } = useApp();
  const [activeTab, setActiveTab] = useState<ModuleTab>('basic');
  const [selected, setSelected] = useState<KanaItem>(basic[0]);

  const basicMasteryStats = useMemo(() => {
    let learning = 0;
    let review = 0;
    let mastered = 0;
    for (const item of basic) {
      const m = state.srsCards[item.id]?.mastery;
      if (m === 'learning') learning++;
      else if (m === 'review') review++;
      else if (m === 'mastered') mastered++;
    }
    return { learning, review, mastered, started: learning + review + mastered };
  }, [basic, state.srsCards]);

  const selectedCard = state.srsCards[selected.id];

  const handleEnrollRow = (rowKey: string, items: KanaItem[]) => {
    items
      .filter((k) => k.row === rowKey)
      .forEach((k) => enrollInSrs(k.id, k.script));
  };

  const renderInspector = () => (
    <aside className="surface stack-md" aria-label="Detail karakter terpilih" style={{ position: 'sticky', top: 20 }}>
      <div className="row-between">
        <span className={`tag ${script === 'hiragana' ? 'tag-indigo' : 'tag-vermilion'}`}>
          {selected.rowLabel}
        </span>
        <span className="tag">
          Status: {MASTERY_LABELS[selectedCard?.mastery ?? 'new']}
        </span>
      </div>

      <div className="row-between" style={{ alignItems: 'center', gap: 16 }}>
        <div className="jp-kana" style={{ fontSize: '4.5rem', lineHeight: 1.05 }}>
          {selected.char}
        </div>
        <div className="stack-sm" style={{ flex: 1 }}>
          <div className="mono" style={{ fontSize: '1.65rem', fontWeight: 700, color: 'var(--accent-indigo)' }}>
            {selected.romaji}
          </div>
          <AudioButton text={selected.char} label="Dengar Pelafalan" showFullControls />
        </div>
      </div>

      <div className="stack-sm">
        <div style={{ fontSize: '0.88rem' }}>
          <strong>Pelafalan:</strong> {selected.pronunciationId}
        </div>
        <div className="surface-subtle" style={{ fontSize: '0.86rem' }}>
          <strong>Tips Mengingat (Mnemonik):</strong> {selected.mnemonicId}
        </div>
        {selected.notesId && (
          <div className="callout amber" style={{ fontSize: '0.83rem', padding: '10px 12px' }}>
            <AlertTriangle size={16} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
            <span>{selected.notesId}</span>
          </div>
        )}
      </div>

      {/* Example Word */}
      <div className="surface-subtle row-between">
        <div>
          <div style={{ fontSize: '0.74rem', color: 'var(--ink-muted)', fontWeight: 700 }}>CONTOH KATA</div>
          <div className="jp" style={{ fontSize: '1.25rem', fontWeight: 700 }}>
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
          to={`/menulis?char=${encodeURIComponent(Array.from(selected.char)[0])}`}
          className="btn btn-primary"
          style={{ flex: 1 }}
        >
          <PenTool size={15} aria-hidden="true" />
          <span>Latih Tulis {Array.from(selected.char)[0]}</span>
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

  return (
    <div className="stack-lg">
      <header className="page-header">
        <div>
          <div className="page-kicker">
            <span className="jp">{japaneseTitle}</span> · 46 Dasar + 25 Dakuten/Handakuten + Youon
          </div>
          <h1>{title}</h1>
          <p className="page-lead">{lead}</p>
        </div>

        <div className="surface-subtle" style={{ minWidth: 230 }}>
          <div className="row-between" style={{ marginBottom: 6 }}>
            <span style={{ fontSize: '0.78rem', fontWeight: 700 }}>Cakupan 46 Dasar</span>
            <span className="mono" style={{ fontSize: '0.82rem', fontWeight: 700 }}>
              {basicMasteryStats.started}/46
            </span>
          </div>
          <div className="progress-track">
            <div
              className={`progress-fill ${script === 'katakana' ? 'vermilion' : ''}`}
              style={{ width: `${(basicMasteryStats.started / 46) * 100}%` }}
            />
          </div>
          <div className="row-wrap" style={{ marginTop: 6, fontSize: '0.72rem', color: 'var(--ink-muted)' }}>
            <span>● Belajar: {basicMasteryStats.learning}</span>
            <span>● Ulasan: {basicMasteryStats.review}</span>
            <span>● Dikuasai: {basicMasteryStats.mastered}</span>
          </div>
        </div>
      </header>

      <div className="tabs" role="tablist" aria-label={`Bagian modul ${title}`}>
        {([
          { id: 'basic' as ModuleTab, label: '46 Karakter Dasar' },
          { id: 'dakuten' as ModuleTab, label: 'Dakuten & Handakuten (25)' },
          { id: 'youon' as ModuleTab, label: `Youon & Kombinasi (${youon.length})` },
          { id: 'rules' as ModuleTab, label: 'Aturan Bunyi & Contoh' },
          { id: 'quiz' as ModuleTab, label: 'Latihan & Kuis (10 Mode)' },
        ]).map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            className={`tab-btn${activeTab === tab.id ? ' active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.id === 'quiz' && <Sparkles size={15} aria-hidden="true" />}
            {tab.id === 'basic' && <BookOpen size={15} aria-hidden="true" />}
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* TAB 1: 46 BASIC KANA MATRIX */}
      {activeTab === 'basic' && (
        <div className="editorial-split">
          <div className="surface stack-md">
            <div className="row-between" style={{ flexWrap: 'wrap' }}>
              <div>
                <h2>Tabel Gojūon ({basic.length} Karakter Dasar)</h2>
                <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
                  Klik karakter mana saja untuk melihat pelafalan, mnemonik, contoh kata, dan animasi urutan goresan.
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
          </div>

          {renderInspector()}
        </div>
      )}

      {/* TAB 2: DAKUTEN & HANDAKUTEN */}
      {activeTab === 'dakuten' && (
        <div className="editorial-split">
          <div className="surface stack-md">
            <div>
              <h2>Dakuten (゛) &amp; Handakuten (゜) — 25 Variasi Bunyi</h2>
              <p style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)', marginTop: 4 }}>
                Tanda petik dua <strong>゛(dakuten)</strong> mengubah baris K→G, S→Z, T→D, dan H→B. Tanda lingkaran kecil <strong>゜(handakuten)</strong> khusus mengubah baris H→P.
              </p>
            </div>

            <div className="kana-matrix">
              <div className="kana-row-label">Baris</div>
              {['A', 'I', 'U', 'E', 'O'].map((v) => (
                <div key={v} className="mono" style={{ textAlign: 'center', fontSize: '0.75rem', fontWeight: 700, color: 'var(--ink-muted)' }}>
                  {v}
                </div>
              ))}

              {DAKUTEN_ROW_ORDER.map((rowKey) => {
                const rowItems = dakuten.filter((k) => k.row === rowKey);
                return (
                  <React.Fragment key={rowKey}>
                    <div className="kana-row-label" style={{ textTransform: 'uppercase' }}>
                      {rowKey}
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
          </div>

          {renderInspector()}
        </div>
      )}

      {/* TAB 3: YOUON */}
      {activeTab === 'youon' && (
        <div className="editorial-split">
          <div className="surface stack-md">
            <div>
              <h2>Youon &amp; Kombinasi Karakter ({youon.length} Kombinasi)</h2>
              <p style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)', marginTop: 4 }}>
                Kombinasi huruf bervokal &ldquo;i&rdquo; diikuti huruf kecil (ゃ/ゅ/ょ atau ャ/ュ/ョ/ァ/ィ/ェ/ォ) yang menyatu menjadi <strong>1 ketukan bunyi</strong>.
              </p>
            </div>

            <div className="youon-grid">
              {youon.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`kana-cell ${state.srsCards[item.id]?.mastery ?? ''}${selected.id === item.id ? ' selected' : ''}`}
                  onClick={() => setSelected(item)}
                >
                  <span className="kana-cell-glyph" style={{ fontSize: '1.55rem' }}>
                    {item.char}
                  </span>
                  {state.settings.showRomaji && (
                    <span className="kana-cell-romaji">{item.romaji}</span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {renderInspector()}
        </div>
      )}

      {/* TAB 4: SOUND RULES (+ LOANWORDS FOR KATAKANA) */}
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

      {/* TAB 5: 10-MODE QUIZ STUDIO */}
      {activeTab === 'quiz' && <KanaQuizStudio script={script} />}
    </div>
  );
};
