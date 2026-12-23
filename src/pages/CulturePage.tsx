import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Briefcase,
  CheckCircle2,
  Compass,
  ExternalLink,
  Globe2,
  Home,
  MapPin,
  Recycle,
  RotateCcw,
  ShieldAlert,
  TrainFront,
  XCircle,
} from 'lucide-react';
import { CULTURE_SIMULATIONS, CULTURE_TOPICS } from '../data/culture';
import type { CultureSectionId } from '../types';
import { useApp } from '../context/AppContext';
import { AudioButton } from '../components/AudioButton';

type AcademyTab = CultureSectionId | 'simulations';

const SECTION_META: { id: AcademyTab; label: string; icon: React.FC<{ size?: number }> }[] = [
  { id: 'daily-life', label: 'Kehidupan Harian (5)', icon: Home },
  { id: 'basic', label: 'Etika Sosial (5)', icon: Globe2 },
  { id: 'waste', label: 'Pemilahan Sampah (4)', icon: Recycle },
  { id: 'transportation', label: 'Transportasi (3)', icon: TrainFront },
  { id: 'disaster', label: 'Siaga Bencana (3)', icon: ShieldAlert },
  { id: 'workplace', label: 'Budaya Kerja (6)', icon: Briefcase },
  { id: 'simulations', label: 'Simulasi Interaktif (7)', icon: Compass },
];

export const CulturePage: React.FC = () => {
  const { state, recordCultureQuiz, recordCultureScenario, setLastVisited } = useApp();
  const [activeTab, setActiveTab] = useState<AcademyTab>('daily-life');
  const [selectedTopicId, setSelectedTopicId] = useState<string>(CULTURE_TOPICS[0].id);

  // Per-topic in-article interactive scenario & mini quiz
  const [scenarioPick, setScenarioPick] = useState<number | null>(null);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  // Dedicated 7-Simulation Hub state
  const [selectedSimId, setSelectedSimId] = useState<string>(CULTURE_SIMULATIONS[0].id);
  const [simStepIndex, setSimStepIndex] = useState<number>(0);
  const [simPickedOption, setSimPickedOption] = useState<number | null>(null);
  const [simScore, setSimScore] = useState<number>(0);
  const [simFinished, setSimFinished] = useState<boolean>(false);

  useEffect(() => {
    setLastVisited('/budaya', 'Japanese Culture Academy');
  }, [setLastVisited]);

  const sectionTopics = useMemo(
    () =>
      activeTab === 'simulations'
        ? []
        : CULTURE_TOPICS.filter((t) => t.section === activeTab),
    [activeTab],
  );

  const topic = useMemo(
    () => sectionTopics.find((t) => t.id === selectedTopicId) ?? sectionTopics[0],
    [sectionTopics, selectedTopicId],
  );

  const activeSim = useMemo(
    () => CULTURE_SIMULATIONS.find((s) => s.id === selectedSimId) ?? CULTURE_SIMULATIONS[0],
    [selectedSimId],
  );

  const handleSelectTab = (tab: AcademyTab) => {
    setActiveTab(tab);
    if (tab !== 'simulations') {
      const first = CULTURE_TOPICS.find((t) => t.section === tab);
      if (first) setSelectedTopicId(first.id);
    }
    setScenarioPick(null);
    setQuizAnswers({});
    setQuizSubmitted(false);
  };

  const handleSelectTopic = (id: string) => {
    setSelectedTopicId(id);
    setScenarioPick(null);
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

  const handleSelectSimulation = (simId: string) => {
    setSelectedSimId(simId);
    setSimStepIndex(0);
    setSimPickedOption(null);
    setSimScore(0);
    setSimFinished(false);
  };

  const handleSimOptionClick = (optIdx: number) => {
    if (simPickedOption !== null) return;
    setSimPickedOption(optIdx);
    const step = activeSim.steps[simStepIndex];
    if (step?.options[optIdx]?.isCorrect) {
      setSimScore((s) => s + 1);
    }
  };

  const handleSimNext = () => {
    const nextIdx = simStepIndex + 1;
    if (nextIdx >= activeSim.steps.length) {
      setSimFinished(true);
      recordCultureScenario(activeSim.id, simScore, activeSim.steps.length);
    } else {
      setSimStepIndex(nextIdx);
      setSimPickedOption(null);
    }
  };

  const savedResult = topic ? state.completedCultureQuizzes[topic.id] : undefined;
  const completedArticlesCount = CULTURE_TOPICS.filter((t) =>
    Boolean(state.completedCultureQuizzes[t.id]),
  ).length;
  const completedSimsCount = CULTURE_SIMULATIONS.filter((s) =>
    Boolean(state.completedCultureScenarios[s.id]),
  ).length;

  return (
    <div className="stack-lg">
      <header className="page-header">
        <div>
          <div className="page-kicker">
            <span className="jp">にほんぶんかアカデミー</span> · {CULTURE_TOPICS.length} Materi Bersumber Resmi ·{' '}
            {CULTURE_SIMULATIONS.length} Simulasi Interaktif
          </div>
          <h1>Japanese Culture Academy</h1>
          <p className="page-lead">
            Pusat pembelajaran budaya, etika sosial, pemilahan sampah, transportasi, kesiapsiagaan bencana, dan dunia kerja Jepang. Seluruh materi memisahkan fakta resmi dari kebiasaan umum serta mencantumkan rujukan primer (JNTO, MOFA, JMA, Tokyo Bousai, JASSO, MHLW, dan pemerintah kota Jepang).
          </p>
        </div>

        <div className="row-wrap">
          <span className="tag tag-matcha">
            Artikel Kuis: {completedArticlesCount}/{CULTURE_TOPICS.length}
          </span>
          <span className="tag tag-indigo">
            Simulasi Selesai: {completedSimsCount}/{CULTURE_SIMULATIONS.length}
          </span>
        </div>
      </header>

      {/* Academy Category Tabs */}
      <div className="tabs" role="tablist" aria-label="Kategori Japanese Culture Academy">
        {SECTION_META.map((sec) => {
          const Icon = sec.icon;
          return (
            <button
              key={sec.id}
              type="button"
              role="tab"
              aria-selected={activeTab === sec.id}
              className={`tab-btn${activeTab === sec.id ? ' active' : ''}`}
              onClick={() => handleSelectTab(sec.id)}
            >
              <Icon size={16} />
              <span>{sec.label}</span>
            </button>
          );
        })}
      </div>

      {/* ================================================================= */}
      {/* DEDICATED 7 INTERACTIVE SIMULATIONS VIEW                          */}
      {/* ================================================================= */}
      {activeTab === 'simulations' ? (
        <section className="stack-lg" aria-label="Pusat Simulasi Budaya Interaktif">
          <div className="row-wrap">
            {CULTURE_SIMULATIONS.map((sim) => {
              const saved = state.completedCultureScenarios[sim.id];
              return (
                <button
                  key={sim.id}
                  type="button"
                  className={`btn btn-sm ${sim.id === activeSim.id ? 'btn-primary' : 'btn-secondary'}`}
                  onClick={() => handleSelectSimulation(sim.id)}
                >
                  {saved && <CheckCircle2 size={14} aria-hidden="true" />}
                  <span>{sim.badge}</span>
                </button>
              );
            })}
          </div>

          <article className="surface stack-md">
            <div className="row-between" style={{ flexWrap: 'wrap' }}>
              <div className="row-wrap">
                <span className="tag tag-indigo">{activeSim.badge}</span>
                <span className="tag">{activeSim.steps.length} Skenario</span>
                {state.completedCultureScenarios[activeSim.id] && (
                  <span className="tag tag-matcha">
                    Skor Terakhir: {state.completedCultureScenarios[activeSim.id].score}/
                    {state.completedCultureScenarios[activeSim.id].total}
                  </span>
                )}
              </div>
              {!simFinished && (
                <span className="mono" style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
                  Langkah {simStepIndex + 1}/{activeSim.steps.length} · Benar: {simScore}
                </span>
              )}
            </div>

            <div>
              <h2>{activeSim.title}</h2>
              <p style={{ color: 'var(--ink-secondary)', marginTop: 4 }}>{activeSim.description}</p>
            </div>

            {activeSim.regionNotice && (
              <div className="callout vermilion">
                <MapPin size={18} style={{ flexShrink: 0, marginTop: 2 }} color="var(--accent-vermilion)" aria-hidden="true" />
                <div style={{ fontSize: '0.86rem' }}>
                  <strong>Catatan Wilayah:</strong> {activeSim.regionNotice}
                </div>
              </div>
            )}

            {simFinished ? (
              <div className="callout matcha">
                <CheckCircle2 size={22} color="var(--accent-matcha)" aria-hidden="true" />
                <div className="stack-sm" style={{ flex: 1 }}>
                  <strong>
                    Simulasi selesai! Skor Anda: {simScore}/{activeSim.steps.length}
                  </strong>
                  <p style={{ fontSize: '0.88rem' }}>
                    {simScore === activeSim.steps.length
                      ? 'Sempurna! Anda memahami pengambilan keputusan budaya secara tepat dan realistis.'
                      : 'Bagus! Anda dapat mengulangi simulasi ini kapan saja untuk memantapkan bagian yang masih keliru.'}
                  </p>
                  <div className="row-wrap">
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => handleSelectSimulation(activeSim.id)}
                    >
                      <RotateCcw size={14} aria-hidden="true" />
                      <span>Ulangi Simulasi</span>
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="surface-subtle stack-md">
                {activeSim.steps[simStepIndex].contextNote && (
                  <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                    {activeSim.steps[simStepIndex].contextNote}
                  </div>
                )}
                <h3 style={{ fontSize: '1.05rem', lineHeight: 1.5 }}>
                  {activeSim.steps[simStepIndex].prompt}
                </h3>

                <div className="stack-sm">
                  {activeSim.steps[simStepIndex].options.map((opt, idx) => {
                    let cls = 'quiz-option';
                    if (simPickedOption !== null) {
                      if (opt.isCorrect) cls += ' correct';
                      else if (simPickedOption === idx) cls += ' incorrect';
                    }
                    return (
                      <button
                        key={idx}
                        type="button"
                        className={cls}
                        style={{ textAlign: 'left', justifyContent: 'flex-start' }}
                        disabled={simPickedOption !== null}
                        onClick={() => handleSimOptionClick(idx)}
                      >
                        <span>{opt.label}</span>
                      </button>
                    );
                  })}
                </div>

                {simPickedOption !== null && (
                  <div
                    className={`callout ${
                      activeSim.steps[simStepIndex].options[simPickedOption]?.isCorrect
                        ? 'matcha'
                        : 'vermilion'
                    }`}
                  >
                    {activeSim.steps[simStepIndex].options[simPickedOption]?.isCorrect ? (
                      <CheckCircle2 size={20} color="var(--accent-matcha)" aria-hidden="true" />
                    ) : (
                      <XCircle size={20} color="var(--accent-vermilion)" aria-hidden="true" />
                    )}
                    <div className="stack-sm" style={{ flex: 1 }}>
                      <strong>
                        {activeSim.steps[simStepIndex].options[simPickedOption]?.isCorrect
                          ? 'Keputusan Tepat!'
                          : 'Perlu Diperhatikan:'}
                      </strong>
                      <p style={{ fontSize: '0.88rem' }}>
                        {activeSim.steps[simStepIndex].options[simPickedOption]?.explanation}
                      </p>
                      <div>
                        <button type="button" className="btn btn-primary btn-sm" onClick={handleSimNext}>
                          {simStepIndex + 1 >= activeSim.steps.length
                            ? 'Lihat Ringkasan Simulasi'
                            : 'Skenario Berikutnya'}
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </article>
        </section>
      ) : (
        /* ================================================================= */
        /* ARTICLE READER VIEW (6 CATEGORIES × 26 VERIFIED ARTICLES)         */
        /* ================================================================= */
        <>
          <div className="row-wrap" aria-label="Pilih topik artikel budaya">
            {sectionTopics.map((t, index) => {
              const done = Boolean(state.completedCultureQuizzes[t.id]);
              return (
                <button
                  key={t.id}
                  type="button"
                  className={`btn btn-sm ${t.id === topic?.id ? 'btn-primary' : 'btn-secondary'}`}
                  onClick={() => handleSelectTopic(t.id)}
                >
                  {done && <CheckCircle2 size={14} aria-hidden="true" />}
                  <span>
                    {index + 1}. {t.title}
                  </span>
                </button>
              );
            })}
          </div>

          {topic && (
            <article className="stack-lg">
              {/* Header & Main Explanation */}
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
                      Mini Kuis: {savedResult.score}/{savedResult.total}
                    </span>
                  )}
                </div>

                <div>
                  <h2>{topic.title}</h2>
                  <p style={{ color: 'var(--ink-secondary)', marginTop: 4 }}>{topic.subtitle}</p>
                </div>

                {topic.learningObjective && (
                  <div className="surface-subtle" style={{ fontSize: '0.88rem' }}>
                    <strong>Tujuan Pembelajaran:</strong> {topic.learningObjective}
                  </div>
                )}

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

                <p style={{ fontSize: '0.92rem', fontWeight: 500, color: 'var(--ink-primary)' }}>
                  {topic.summary}
                </p>

                <div className="stack-sm">
                  {topic.explanation.map((para, idx) => (
                    <p key={idx} style={{ fontSize: '0.94rem', lineHeight: 1.72 }}>
                      {para}
                    </p>
                  ))}
                </div>
              </section>

              {/* Real-Life Context + Case Study */}
              <div className="two-col-grid">
                <section className="surface stack-sm">
                  <h3>Konteks Kehidupan Nyata</h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--ink-secondary)' }}>
                    {topic.realLifeContext}
                  </p>

                  {topic.checklist && topic.checklist.length > 0 && (
                    <>
                      <hr className="divider" style={{ margin: '10px 0' }} />
                      <h4 style={{ fontSize: '0.9rem' }}>Checklist Praktis</h4>
                      <ul
                        style={{
                          margin: 0,
                          paddingLeft: 20,
                          display: 'flex',
                          flexDirection: 'column',
                          gap: 6,
                          fontSize: '0.86rem',
                        }}
                      >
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
                  <ul
                    style={{
                      margin: 0,
                      paddingLeft: 18,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 8,
                      fontSize: '0.88rem',
                    }}
                  >
                    {topic.dos.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </section>

                <section className="surface stack-sm" style={{ borderTop: '3px solid var(--accent-vermilion)' }}>
                  <h3 style={{ color: 'var(--accent-vermilion)' }}>Yang Sebaiknya Dihindari (Don&apos;ts)</h3>
                  <ul
                    style={{
                      margin: 0,
                      paddingLeft: 18,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 8,
                      fontSize: '0.88rem',
                    }}
                  >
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
                          {state.settings.showRomaji && <span className="mono"> ({v.romaji})</span>} —{' '}
                          {v.meaningId}
                        </div>
                      </div>
                      <AudioButton text={v.kana} compact />
                    </div>
                  ))}
                </div>
              </section>

              {/* In-Article Interactive Scenario */}
              {topic.interactiveScenario && (
                <section className="surface stack-md" style={{ borderLeft: '4px solid var(--accent-indigo)' }}>
                  <div className="row-between">
                    <h3>Skenario Interaktif: Apa Keputusan Anda?</h3>
                    <span className="tag tag-indigo">Latihan Situasi</span>
                  </div>
                  <p style={{ fontSize: '0.92rem', fontWeight: 500 }}>
                    {topic.interactiveScenario.prompt}
                  </p>
                  <div className="stack-sm">
                    {topic.interactiveScenario.options.map((opt, idx) => {
                      let cls = 'quiz-option';
                      if (scenarioPick !== null) {
                        if (opt.isRecommended) cls += ' correct';
                        else if (scenarioPick === idx) cls += ' incorrect';
                      }
                      return (
                        <button
                          key={idx}
                          type="button"
                          className={cls}
                          style={{ textAlign: 'left', justifyContent: 'flex-start' }}
                          onClick={() => setScenarioPick(idx)}
                        >
                          <span>{opt.label}</span>
                        </button>
                      );
                    })}
                  </div>
                  {scenarioPick !== null && (
                    <div
                      className={`callout ${
                        topic.interactiveScenario.options[scenarioPick]?.isRecommended
                          ? 'matcha'
                          : 'vermilion'
                      }`}
                    >
                      {topic.interactiveScenario.options[scenarioPick]?.isRecommended ? (
                        <CheckCircle2 size={18} color="var(--accent-matcha)" aria-hidden="true" />
                      ) : (
                        <XCircle size={18} color="var(--accent-vermilion)" aria-hidden="true" />
                      )}
                      <div style={{ fontSize: '0.88rem' }}>
                        {topic.interactiveScenario.options[scenarioPick]?.feedback}
                      </div>
                    </div>
                  )}
                </section>
              )}

              {/* Mini Quiz */}
              <section className="surface stack-md">
                <div className="row-between">
                  <div>
                    <h3>Mini Kuis Pemahaman Budaya</h3>
                    <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
                      Uji pemahaman praktis Anda terhadap topik ini.
                    </p>
                  </div>
                  {quizSubmitted && (
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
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
                      <div style={{ fontWeight: 600, fontSize: '0.94rem' }}>
                        {qIdx + 1}. {q.question}
                      </div>
                      <div className="stack-sm">
                        {q.options.map((opt, optIdx) => {
                          let cls = 'quiz-option';
                          if (quizSubmitted) {
                            if (optIdx === q.correctIndex) cls += ' correct';
                            else if (chosen === optIdx) cls += ' incorrect';
                          } else if (chosen === optIdx) {
                            cls += ' selected';
                          }
                          return (
                            <button
                              key={optIdx}
                              type="button"
                              className={cls}
                              style={{ textAlign: 'left', justifyContent: 'flex-start' }}
                              disabled={quizSubmitted}
                              onClick={() => setQuizAnswers((prev) => ({ ...prev, [key]: optIdx }))}
                            >
                              <span>{opt}</span>
                            </button>
                          );
                        })}
                      </div>

                      {quizSubmitted && (
                        <div className={`callout ${chosen === q.correctIndex ? 'matcha' : 'vermilion'}`}>
                          {chosen === q.correctIndex ? (
                            <CheckCircle2 size={18} color="var(--accent-matcha)" aria-hidden="true" />
                          ) : (
                            <XCircle size={18} color="var(--accent-vermilion)" aria-hidden="true" />
                          )}
                          <div style={{ fontSize: '0.84rem' }}>{q.explanation}</div>
                        </div>
                      )}
                    </div>
                  );
                })}

                {!quizSubmitted && (
                  <div>
                    <button
                      type="button"
                      className="btn btn-primary"
                      disabled={topic.miniQuiz.some((_, i) => quizAnswers[`${topic.id}-${i}`] === undefined)}
                      onClick={handleSubmitMiniQuiz}
                    >
                      Periksa Jawaban Mini Kuis
                    </button>
                  </div>
                )}
              </section>

              {/* Verified Official References */}
              <section className="surface stack-sm">
                <h3 style={{ fontSize: '0.98rem' }}>Referensi &amp; Sumber Kredibel</h3>
                <ul
                  style={{
                    margin: 0,
                    paddingLeft: 18,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 8,
                    fontSize: '0.84rem',
                  }}
                >
                  {topic.references.map((ref, idx) => (
                    <li key={idx}>
                      <a
                        href={ref.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontWeight: 600 }}
                      >
                        <span>
                          {ref.title} — {ref.organization}
                        </span>
                        <ExternalLink size={13} aria-hidden="true" />
                      </a>
                      <span style={{ color: 'var(--ink-muted)', marginLeft: 6 }}>
                        (Diakses: {ref.accessedAt})
                      </span>
                      {ref.scopeNote && (
                        <div style={{ fontSize: '0.78rem', color: 'var(--ink-secondary)' }}>
                          Catatan cakupan: {ref.scopeNote}
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              </section>
            </article>
          )}
        </>
      )}
    </div>
  );
};
