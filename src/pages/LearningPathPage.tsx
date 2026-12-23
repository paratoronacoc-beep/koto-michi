import React, { useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Circle, Clock } from 'lucide-react';
import { LEARNING_PATH_STAGES } from '../data/curriculum';
import {
  HIRAGANA_BASIC,
  HIRAGANA_DAKUTEN_ONLY,
  HIRAGANA_HANDAKUTEN,
  HIRAGANA_VOICED_YOUON,
  HIRAGANA_YOUON_BASIC,
} from '../data/hiragana';
import {
  KATAKANA_BASIC,
  KATAKANA_DAKUTEN_ONLY,
  KATAKANA_HANDAKUTEN,
  KATAKANA_VOICED_YOUON,
  KATAKANA_YOUON_BASIC,
} from '../data/katakana';
import { CULTURE_TOPICS } from '../data/culture';
import { computeKanaScriptProgress } from '../services/kanaProgress';
import { useApp } from '../context/AppContext';

export const LearningPathPage: React.FC = () => {
  const { state, toggleLessonComplete, setLastVisited } = useApp();

  useEffect(() => {
    setLastVisited('/jalur', 'Jalur Belajar Bertahap');
  }, [setLastVisited]);

  const hiraganaProg = useMemo(
    () => computeKanaScriptProgress('hiragana', state.srsCards),
    [state.srsCards],
  );
  const katakanaProg = useMemo(
    () => computeKanaScriptProgress('katakana', state.srsCards),
    [state.srsCards],
  );

  const isLessonAutoComplete = (lessonId: string, check?: { type: string; key: string }): boolean => {
    if (state.completedLessons.includes(lessonId)) return true;
    if (!check) return false;
    if (check.type === 'kana-row') {
      if (check.key === 'h-unit-1-3') {
        return HIRAGANA_BASIC.filter((k) => k.unitOrder <= 3).every((k) => Boolean(state.srsCards[k.id]));
      }
      if (check.key === 'h-unit-4-6') {
        return HIRAGANA_BASIC.filter((k) => k.unitOrder >= 4 && k.unitOrder <= 6).every((k) => Boolean(state.srsCards[k.id]));
      }
      if (check.key === 'h-unit-7-10') {
        return HIRAGANA_BASIC.filter((k) => k.unitOrder >= 7 && k.unitOrder <= 10).every((k) => Boolean(state.srsCards[k.id]));
      }
      if (check.key === 'h-dakuten') {
        return HIRAGANA_DAKUTEN_ONLY.every((k) => Boolean(state.srsCards[k.id]));
      }
      if (check.key === 'h-handakuten') {
        return HIRAGANA_HANDAKUTEN.every((k) => Boolean(state.srsCards[k.id]));
      }
      if (check.key === 'h-youon') {
        const standard = [...HIRAGANA_YOUON_BASIC, ...HIRAGANA_VOICED_YOUON.filter((i) => !i.isRare)];
        return standard.every((k) => Boolean(state.srsCards[k.id]));
      }
      if (check.key === 'k-unit-1-3') {
        return KATAKANA_BASIC.filter((k) => k.unitOrder <= 3).every((k) => Boolean(state.srsCards[k.id]));
      }
      if (check.key === 'k-unit-4-6') {
        return KATAKANA_BASIC.filter((k) => k.unitOrder >= 4 && k.unitOrder <= 6).every((k) => Boolean(state.srsCards[k.id]));
      }
      if (check.key === 'k-unit-7-10') {
        return KATAKANA_BASIC.filter((k) => k.unitOrder >= 7 && k.unitOrder <= 10).every((k) => Boolean(state.srsCards[k.id]));
      }
      if (check.key === 'k-dakuten-handakuten') {
        return [...KATAKANA_DAKUTEN_ONLY, ...KATAKANA_HANDAKUTEN].every((k) => Boolean(state.srsCards[k.id]));
      }
      if (check.key === 'k-youon') {
        const standard = [...KATAKANA_YOUON_BASIC, ...KATAKANA_VOICED_YOUON.filter((i) => !i.isRare)];
        return standard.every((k) => Boolean(state.srsCards[k.id]));
      }
    }
    if (check.type === 'culture-section') {
      const sectionTopics = CULTURE_TOPICS.filter((t) => t.section === check.key);
      return sectionTopics.length > 0 && sectionTopics.every((t) => Boolean(state.completedCultureQuizzes[t.id]));
    }
    return false;
  };

  // Optional advanced lessons never block core module completion
  const requiredLessons = LEARNING_PATH_STAGES.flatMap((s) => s.lessons.filter((l) => !l.isOptional));
  const completedRequiredCount = requiredLessons.filter((l) => isLessonAutoComplete(l.id, l.targetCheck)).length;
  const overallPct = Math.round((completedRequiredCount / Math.max(1, requiredLessons.length)) * 100);

  return (
    <div className="stack-lg">
      <header className="page-header">
        <div>
          <div className="page-kicker">Kurikulum Terstruktur · Pemula Nol hingga Praktis</div>
          <h1>Jalur Belajar (Learning Path)</h1>
          <p className="page-lead">
            Ikuti urutan belajar dari pengenalan aksara Hiragana &amp; Katakana lengkap (46 dasar, dakuten, handakuten, yōon), kosakata bertahap, tata bahasa dasar, percakapan nyata, hingga budaya hidup &amp; kerja di Jepang.
          </p>
        </div>

        <div className="surface-subtle" style={{ minWidth: 230 }}>
          <div className="row-between" style={{ marginBottom: 6 }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 700 }}>Progres Jalur Inti</span>
            <span className="mono" style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--accent-indigo)' }}>
              {completedRequiredCount}/{requiredLessons.length} ({overallPct}%)
            </span>
          </div>
          <div className="progress-track">
            <div className="progress-fill matcha" style={{ width: `${overallPct}%` }} />
          </div>
          <div style={{ fontSize: '0.72rem', color: 'var(--ink-muted)', marginTop: 4 }}>
            Materi bertanda Opsional tidak menjadi syarat lulus modul dasar.
          </div>
        </div>
      </header>

      <div className="stack-md">
        {LEARNING_PATH_STAGES.map((stage) => {
          const reqInStage = stage.lessons.filter((l) => !l.isOptional);
          const doneInStage = reqInStage.filter((l) =>
            isLessonAutoComplete(l.id, l.targetCheck),
          ).length;
          const stagePct = Math.round((doneInStage / Math.max(1, reqInStage.length)) * 100);
          const kanaProg =
            stage.module === 'hiragana'
              ? hiraganaProg
              : stage.module === 'katakana'
                ? katakanaProg
                : null;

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

              {/* Granular Kana Progress Summary inside Stage 1 & Stage 2 */}
              {kanaProg && (
                <div className="row-wrap" style={{ fontSize: '0.76rem', color: 'var(--ink-secondary)', gap: 8 }}>
                  <span className="tag">Dasar: {kanaProg.basic.started}/{kanaProg.basic.total}</span>
                  <span className="tag">Dakuten (゛): {kanaProg.dakuten.started}/{kanaProg.dakuten.total}</span>
                  <span className="tag">Handakuten (゜): {kanaProg.handakuten.started}/{kanaProg.handakuten.total}</span>
                  <span className="tag">Yōon: {kanaProg.youonAllStandard.started}/{kanaProg.youonAllStandard.total}</span>
                  <span className="tag tag-amber">Lanjutan (Ops.): {kanaProg.advanced.started}/{kanaProg.advanced.total}</span>
                </div>
              )}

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
                          <div className="row-wrap" style={{ gap: 6 }}>
                            <span style={{ fontWeight: 700, fontSize: '0.92rem' }}>{lesson.title}</span>
                            {lesson.isOptional && (
                              <span className="tag tag-amber" style={{ fontSize: '0.68rem' }}>
                                Opsional
                              </span>
                            )}
                          </div>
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
