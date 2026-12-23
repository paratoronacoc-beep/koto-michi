import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Circle, Clock } from 'lucide-react';
import { LEARNING_PATH_STAGES } from '../data/curriculum';
import { HIRAGANA_BASIC } from '../data/hiragana';
import { KATAKANA_BASIC } from '../data/katakana';
import { CULTURE_TOPICS } from '../data/culture';
import { useApp } from '../context/AppContext';

export const LearningPathPage: React.FC = () => {
  const { state, toggleLessonComplete, setLastVisited } = useApp();

  useEffect(() => {
    setLastVisited('/jalur', 'Jalur Belajar Bertahap');
  }, [setLastVisited]);

  const isLessonAutoComplete = (lessonId: string, check?: { type: string; key: string }): boolean => {
    if (state.completedLessons.includes(lessonId)) return true;
    if (!check) return false;
    if (check.type === 'kana-row') {
      if (check.key === 'h-unit-1-3') {
        const subset = HIRAGANA_BASIC.filter((k) => k.unitOrder <= 3);
        return subset.every((k) => Boolean(state.srsCards[k.id]));
      }
      if (check.key === 'h-unit-4-6') {
        const subset = HIRAGANA_BASIC.filter((k) => k.unitOrder >= 4 && k.unitOrder <= 6);
        return subset.every((k) => Boolean(state.srsCards[k.id]));
      }
      if (check.key === 'h-unit-7-10') {
        const subset = HIRAGANA_BASIC.filter((k) => k.unitOrder >= 7 && k.unitOrder <= 10);
        return subset.every((k) => Boolean(state.srsCards[k.id]));
      }
      if (check.key === 'k-unit-1-3') {
        const subset = KATAKANA_BASIC.filter((k) => k.unitOrder <= 3);
        return subset.every((k) => Boolean(state.srsCards[k.id]));
      }
      if (check.key === 'k-unit-4-6') {
        const subset = KATAKANA_BASIC.filter((k) => k.unitOrder >= 4 && k.unitOrder <= 6);
        return subset.every((k) => Boolean(state.srsCards[k.id]));
      }
      if (check.key === 'k-unit-7-10') {
        const subset = KATAKANA_BASIC.filter((k) => k.unitOrder >= 7 && k.unitOrder <= 10);
        return subset.every((k) => Boolean(state.srsCards[k.id]));
      }
    }
    if (check.type === 'culture-section') {
      const sectionTopics = CULTURE_TOPICS.filter((t) => t.section === check.key);
      return sectionTopics.length > 0 && sectionTopics.every((t) => Boolean(state.completedCultureQuizzes[t.id]));
    }
    return false;
  };

  const totalLessons = LEARNING_PATH_STAGES.reduce((acc, s) => acc + s.lessons.length, 0);
  const completedCount = LEARNING_PATH_STAGES.reduce(
    (acc, stage) =>
      acc + stage.lessons.filter((l) => isLessonAutoComplete(l.id, l.targetCheck)).length,
    0,
  );
  const overallPct = Math.round((completedCount / Math.max(1, totalLessons)) * 100);

  return (
    <div className="stack-lg">
      <header className="page-header">
        <div>
          <div className="page-kicker">Kurikulum Terstruktur · Pemula Nol hingga Praktis</div>
          <h1>Jalur Belajar (Learning Path)</h1>
          <p className="page-lead">
            Ikuti urutan belajar dari pengenalan aksara Hiragana &amp; Katakana, kosakata bertahap, tata bahasa dasar, percakapan nyata, hingga budaya hidup &amp; kerja di Jepang.
          </p>
        </div>

        <div className="surface-subtle" style={{ minWidth: 220 }}>
          <div className="row-between" style={{ marginBottom: 6 }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 700 }}>Progres Jalur</span>
            <span className="mono" style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--accent-indigo)' }}>
              {completedCount}/{totalLessons} ({overallPct}%)
            </span>
          </div>
          <div className="progress-track">
            <div className="progress-fill matcha" style={{ width: `${overallPct}%` }} />
          </div>
        </div>
      </header>

      <div className="stack-md">
        {LEARNING_PATH_STAGES.map((stage) => {
          const doneInStage = stage.lessons.filter((l) =>
            isLessonAutoComplete(l.id, l.targetCheck),
          ).length;
          const stagePct = Math.round((doneInStage / stage.lessons.length) * 100);

          return (
            <section key={stage.id} className="surface stack-md" aria-labelledby={`stage-${stage.id}`}>
              <div className="row-between" style={{ flexWrap: 'wrap' }}>
                <div className="stack-sm" style={{ gap: 4 }}>
                  <div className="row-wrap">
                    <span className="tag tag-indigo">Tahap {stage.order}</span>
                    <span className="jp" style={{ fontWeight: 700, color: 'var(--ink-secondary)' }}>
                      {stage.japaneseLabel}
                    </span>
                    <span className="tag">
                      <Clock size={12} aria-hidden="true" /> ~{stage.estimatedMinutes} menit
                    </span>
                  </div>
                  <h2 id={`stage-${stage.id}`}>{stage.title}</h2>
                  <p style={{ color: 'var(--ink-secondary)', fontSize: '0.9rem', maxWidth: '72ch' }}>
                    {stage.description}
                  </p>
                </div>

                <Link to={stage.route} className="btn btn-primary btn-sm">
                  <span>Buka Modul</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>

              <div className="progress-track">
                <div
                  className={`progress-fill${stagePct === 100 ? ' matcha' : ''}`}
                  style={{ width: `${stagePct}%` }}
                />
              </div>

              <div className="stack-sm">
                {stage.lessons.map((lesson) => {
                  const done = isLessonAutoComplete(lesson.id, lesson.targetCheck);
                  return (
                    <div
                      key={lesson.id}
                      className="surface-subtle row-between"
                      style={{
                        background: done ? 'var(--accent-matcha-soft)' : 'var(--bg-subtle)',
                        borderColor: done ? 'var(--accent-matcha-border)' : 'var(--border-hairline)',
                        flexWrap: 'wrap',
                      }}
                    >
                      <div className="row-wrap" style={{ alignItems: 'flex-start', flex: 1, minWidth: 220 }}>
                        <button
                          type="button"
                          className="btn btn-ghost btn-icon"
                          style={{ minWidth: 32, width: 32, height: 32 }}
                          onClick={() => toggleLessonComplete(lesson.id)}
                          aria-label={done ? `Tandai ${lesson.title} belum selesai` : `Tandai ${lesson.title} selesai`}
                          title={done ? 'Selesai (klik untuk ubah)' : 'Tandai selesai'}
                        >
                          {done ? (
                            <CheckCircle2 size={20} color="var(--accent-matcha)" aria-hidden="true" />
                          ) : (
                            <Circle size={20} color="var(--ink-muted)" aria-hidden="true" />
                          )}
                        </button>
                        <div>
                          <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>{lesson.title}</div>
                          <div style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>
                            {lesson.summary}
                          </div>
                        </div>
                      </div>

                      <Link to={lesson.route} className="btn btn-secondary btn-sm">
                        <span>Mulai</span>
                        <ArrowRight size={14} aria-hidden="true" />
                      </Link>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
