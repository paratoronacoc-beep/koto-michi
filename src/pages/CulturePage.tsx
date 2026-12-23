import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Briefcase,
  CheckCircle2,
  ExternalLink,
  Globe2,
  MapPin,
  Recycle,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { CULTURE_TOPICS } from '../data/culture';
import type { CultureSectionId } from '../types';
import { useApp } from '../context/AppContext';
import { AudioButton } from '../components/AudioButton';

const SECTION_META: { id: CultureSectionId; label: string; icon: React.FC<{ size?: number }> }[] = [
  { id: 'basic', label: 'Budaya & Etika Dasar', icon: Globe2 },
  { id: 'waste', label: 'Pemilahan Sampah (Bunbetsu)', icon: Recycle },
  { id: 'workplace', label: 'Budaya Kerja, Hō-Ren-Sō & Shūkatsu', icon: Briefcase },
  { id: 'daily-life', label: 'Kehidupan Harian, Gempa & Onsen', icon: ShieldCheck },
];

export const CulturePage: React.FC = () => {
  const { state, recordCultureQuiz, setLastVisited } = useApp();
  const [activeSection, setActiveSection] = useState<CultureSectionId>('basic');
  const [selectedTopicId, setSelectedTopicId] = useState<string>(CULTURE_TOPICS[0].id);

  // Per-topic mini quiz selections
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  useEffect(() => {
    setLastVisited('/budaya', 'Panduan Budaya & Kerja Jepang');
  }, [setLastVisited]);

  const sectionTopics = useMemo(
    () => CULTURE_TOPICS.filter((t) => t.section === activeSection),
    [activeSection],
  );

  const topic = useMemo(
    () => sectionTopics.find((t) => t.id === selectedTopicId) ?? sectionTopics[0],
    [sectionTopics, selectedTopicId],
  );

  const handleSelectSection = (sec: CultureSectionId) => {
    setActiveSection(sec);
    const first = CULTURE_TOPICS.find((t) => t.section === sec);
    if (first) setSelectedTopicId(first.id);
    setQuizAnswers({});
    setQuizSubmitted(false);
  };

  const handleSelectTopic = (id: string) => {
    setSelectedTopicId(id);
    setQuizAnswers({});
    setQuizSubmitted(false);
  };

  const handleSubmitMiniQuiz = () => {
    if (!topic) return;
    let score = 0;
    topic.miniQuiz.forEach((q, idx) => {
      if (quizAnswers[`${topic.id}-${idx}`] === q.correctIndex) score++;
    });
    setQuizSubmitted(true);
    recordCultureQuiz(topic.id, score, topic.miniQuiz.length);
  };

  const savedResult = topic ? state.completedCultureQuizzes[topic.id] : undefined;

  return (
    <div className="stack-lg">
      <header className="page-header">
        <div>
          <div className="page-kicker">
            <span className="jp">にほんのぶんか・くらし</span> · Edukatif, Praktis &amp; Bersumber Resmi
          </div>
          <h1>Panduan Budaya, Kehidupan &amp; Kerja Jepang</h1>
          <p className="page-lead">
            Disusun dengan studi kasus nyata, daftar periksa (<em>checklist</em>), kosakata relevan, mini kuis, penanda perbedaan wilayah, serta tautan sumber resmi dari JNTO, MOFA, JASSO, Japan Foundation, dan pemerintah kota di Jepang.
          </p>
        </div>
      </header>

      {/* Section Tabs */}
      <div className="tabs" role="tablist" aria-label="Kategori panduan budaya Jepang">
        {SECTION_META.map((sec) => {
          const Icon = sec.icon;
          return (
            <button
              key={sec.id}
              type="button"
              role="tab"
              aria-selected={activeSection === sec.id}
              className={`tab-btn${activeSection === sec.id ? ' active' : ''}`}
              onClick={() => handleSelectSection(sec.id)}
            >
              <Icon size={16} />
              <span>{sec.label}</span>
            </button>
          );
        })}
      </div>

      {/* Sub-topic selector when section has multiple topics */}
      {sectionTopics.length > 1 && (
        <div className="row-wrap">
          {sectionTopics.map((t) => {
            const done = Boolean(state.completedCultureQuizzes[t.id]);
            return (
              <button
                key={t.id}
                type="button"
                className={`btn btn-sm ${t.id === topic.id ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => handleSelectTopic(t.id)}
              >
                {done && <CheckCircle2 size={14} aria-hidden="true" />}
                <span>{t.title}</span>
              </button>
            );
          })}
        </div>
      )}

      {topic && (
        <article className="stack-lg">
          {/* Header Banner & Regional/Nuance Notices */}
          <section className="surface stack-md">
            <div className="row-between" style={{ flexWrap: 'wrap' }}>
              <div className="row-wrap">
                <span className="tag tag-indigo jp">{topic.japaneseTerm}</span>
                <span className="mono" style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
                  {topic.reading}
                </span>
              </div>
              {savedResult && (
                <span className="tag tag-matcha">
                  Mini Kuis Lulus: {savedResult.score}/{savedResult.total}
                </span>
              )}
            </div>

            <div>
              <h2>{topic.title}</h2>
              <p style={{ color: 'var(--ink-secondary)', marginTop: 4 }}>{topic.subtitle}</p>
            </div>

            {topic.regionNotice && (
              <div className="callout vermilion">
                <MapPin size={19} style={{ flexShrink: 0, marginTop: 2 }} color="var(--accent-vermilion)" aria-hidden="true" />
                <div style={{ fontSize: '0.88rem' }}>
                  <strong>Penanda Perbedaan Wilayah / Pemerintah Daerah:</strong> {topic.regionNotice}
                </div>
              </div>
            )}

            {topic.factDistinctionNote && (
              <div className="callout amber">
                <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: 2 }} color="var(--accent-amber)" aria-hidden="true" />
                <div style={{ fontSize: '0.86rem' }}>
                  <strong>Catatan Konteks &amp; Keberagaman:</strong> {topic.factDistinctionNote}
                </div>
              </div>
            )}

            <div className="stack-sm">
              {topic.explanation.map((para, idx) => (
                <p key={idx} style={{ fontSize: '0.94rem', lineHeight: 1.7 }}>
                  {para}
                </p>
              ))}
            </div>
          </section>

          {/* Real-Life Context + Case Study */}
          <div className="two-col-grid">
            <section className="surface stack-sm">
              <h3>Konteks Kehidupan Nyata</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--ink-secondary)' }}>{topic.realLifeContext}</p>

              {topic.checklist && topic.checklist.length > 0 && (
                <>
                  <hr className="divider" style={{ margin: '10px 0' }} />
                  <h4 style={{ fontSize: '0.9rem' }}>Checklist Praktis</h4>
                  <ul style={{ margin: 0, paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 6, fontSize: '0.86rem' }}>
                    {topic.checklist.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </>
              )}
            </section>

            <section className="surface stack-sm">
              <span className="tag tag-indigo" style={{ alignSelf: 'flex-start' }}>
                Studi Kasus Nyata
              </span>
              <h3>Contoh Situasi</h3>
              <p style={{ fontSize: '0.88rem' }}>
                <strong>Situasi:</strong> {topic.caseStudy.situation}
              </p>
              <div className="surface-subtle" style={{ fontSize: '0.88rem' }}>
                <strong>Langkah Tepat:</strong> {topic.caseStudy.goodAction}
              </div>
              <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
                <strong>Mengapa penting:</strong> {topic.caseStudy.why}
              </p>
            </section>
          </div>

          {/* Do's and Don'ts */}
          <div className="two-col-grid">
            <section className="surface stack-sm" style={{ borderTop: '3px solid var(--accent-matcha)' }}>
              <h3 style={{ color: 'var(--accent-matcha)' }}>Yang Dianjurkan (Do&apos;s)</h3>
              <ul style={{ margin: 0, paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 8, fontSize: '0.88rem' }}>
                {topic.dos.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </section>

            <section className="surface stack-sm" style={{ borderTop: '3px solid var(--accent-vermilion)' }}>
              <h3 style={{ color: 'var(--accent-vermilion)' }}>Yang Sebaiknya Dihindari (Don&apos;ts)</h3>
              <ul style={{ margin: 0, paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 8, fontSize: '0.88rem' }}>
                {topic.donts.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </section>
          </div>

          {/* Relevant Japanese Vocabulary */}
          <section className="surface stack-md">
            <h3>Kosakata Jepang Terkait Topik Ini</h3>
            <div className="two-col-grid">
              {topic.relevantVocab.map((v, idx) => (
                <div key={idx} className="surface-subtle row-between">
                  <div>
                    <div className="jp" style={{ fontWeight: 700, fontSize: '1.05rem' }}>
                      {v.japanese}
                    </div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>
                      <span className="jp">{v.kana}</span>
                      {state.settings.showRomaji && <span className="mono"> ({v.romaji})</span>} — {v.meaningId}
                    </div>
                  </div>
                  <AudioButton text={v.kana} compact />
                </div>
              ))}
            </div>
          </section>

          {/* Mini Quiz */}
          <section className="surface stack-md" aria-labelledby="culture-quiz-heading">
            <div className="row-between">
              <h3 id="culture-quiz-heading">Mini Kuis Pemahaman ({topic.miniQuiz.length} Soal)</h3>
              {quizSubmitted && (
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => {
                    setQuizAnswers({});
                    setQuizSubmitted(false);
                  }}
                >
                  Ulangi Kuis
                </button>
              )}
            </div>

            {topic.miniQuiz.map((q, qIdx) => {
              const key = `${topic.id}-${qIdx}`;
              const chosen = quizAnswers[key];
              return (
                <div key={key} className="surface-subtle stack-sm">
                  <strong style={{ fontSize: '0.92rem' }}>
                    {qIdx + 1}. {q.question}
                  </strong>
                  <div className="stack-sm">
                    {q.options.map((opt, oIdx) => {
                      let cls = 'quiz-option';
                      if (quizSubmitted) {
                        if (oIdx === q.correctIndex) cls += ' correct';
                        else if (oIdx === chosen) cls += ' incorrect';
                      } else if (chosen === oIdx) {
                        cls += ' selected';
                      }
                      return (
                        <button
                          key={oIdx}
                          type="button"
                          className={cls}
                          style={{
                            minHeight: 44,
                            padding: '10px 14px',
                            fontSize: '0.88rem',
                            borderColor: !quizSubmitted && chosen === oIdx ? 'var(--accent-indigo)' : undefined,
                            background: !quizSubmitted && chosen === oIdx ? 'var(--accent-indigo-soft)' : undefined,
                          }}
                          disabled={quizSubmitted}
                          onClick={() => setQuizAnswers((prev) => ({ ...prev, [key]: oIdx }))}
                        >
                          <span>{opt}</span>
                          {quizSubmitted && oIdx === q.correctIndex && (
                            <CheckCircle2 size={16} color="var(--accent-matcha)" aria-hidden="true" />
                          )}
                          {quizSubmitted && chosen === oIdx && oIdx !== q.correctIndex && (
                            <XCircle size={16} color="var(--accent-vermilion)" aria-hidden="true" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                  {quizSubmitted && (
                    <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
                      <strong>Penjelasan:</strong> {q.explanation}
                    </p>
                  )}
                </div>
              );
            })}

            {!quizSubmitted && (
              <div>
                <button
                  type="button"
                  className="btn btn-primary"
                  disabled={
                    topic.miniQuiz.some((_, i) => typeof quizAnswers[`${topic.id}-${i}`] !== 'number')
                  }
                  onClick={handleSubmitMiniQuiz}
                >
                  Periksa Jawaban Mini Kuis
                </button>
              </div>
            )}
          </section>

          {/* Verified Official Sources */}
          <section className="surface stack-sm" aria-label="Referensi sumber resmi">
            <h3>Sumber Referensi Resmi</h3>
            <ul style={{ margin: 0, paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 8, fontSize: '0.86rem' }}>
              {topic.references.map((ref, idx) => (
                <li key={idx}>
                  <a href={ref.url} target="_blank" rel="noreferrer" className="row-wrap" style={{ display: 'inline-flex', gap: 5 }}>
                    <strong>{ref.title}</strong>
                    <ExternalLink size={13} aria-hidden="true" />
                  </a>{' '}
                  — {ref.organization} (Diakses: {ref.accessedAt})
                  {ref.scopeNote && (
                    <span style={{ display: 'block', fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                      {ref.scopeNote}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </section>
        </article>
      )}
    </div>
  );
};
