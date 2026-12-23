import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, Copy, MessageSquare, RotateCcw, Sparkles, XCircle } from 'lucide-react';
import {
  CONVERSATION_EXERCISES,
  DIALOGUE_SCENARIOS,
  GREETING_EXPRESSIONS,
  ROLEPLAY_SCENARIOS,
  SELF_INTRO_HOBBIES,
  SELF_INTRO_REASONS,
  SELF_INTRO_ROLES,
} from '../data/conversation';
import { GRAMMAR_POINTS } from '../data/grammar';
import { useApp } from '../context/AppContext';
import { AudioButton } from '../components/AudioButton';

type ConvTab = 'greetings' | 'self-intro' | 'dialogues' | 'grammar' | 'practice';

export const ConversationPage: React.FC = () => {
  const { state, updateSelfIntro, setLastVisited } = useApp();
  const [searchParams] = useSearchParams();
  const initialTab = (searchParams.get('tab') as ConvTab) || 'greetings';

  const [activeTab, setActiveTab] = useState<ConvTab>(
    ['greetings', 'self-intro', 'dialogues', 'grammar', 'practice'].includes(initialTab)
      ? initialTab
      : 'greetings',
  );
  const [selectedDialogueId, setSelectedDialogueId] = useState(DIALOGUE_SCENARIOS[0].id);
  const [copiedIntro, setCopiedIntro] = useState(false);

  // Self-intro fill-in-the-blank mini check
  const [introBlankAns, setIntroBlankAns] = useState<string | null>(null);

  // Grammar comprehension check answers
  const [grammarAnswers, setGrammarAnswers] = useState<Record<string, number>>({});

  // Interactive conversation exercises state
  const [exerciseIndex, setExerciseIndex] = useState(0);
  const [arrangedTokens, setArrangedTokens] = useState<string[]>([]);
  const [exerciseAnswer, setExerciseAnswer] = useState<string | null>(null);

  // Roleplay state
  const [roleplayId, setRoleplayId] = useState(ROLEPLAY_SCENARIOS[0].id);
  const [roleplayStepIdx, setRoleplayStepIdx] = useState(0);
  const [roleplayChoiceIdx, setRoleplayChoiceIdx] = useState<number | null>(null);

  useEffect(() => {
    setLastVisited('/percakapan', 'Percakapan & Tata Bahasa');
  }, [setLastVisited]);

  const draft = state.selfIntroDraft;
  const roleObj = SELF_INTRO_ROLES.find((r) => r.japanese === draft.role) ?? SELF_INTRO_ROLES[0];
  const hobbyObj = SELF_INTRO_HOBBIES.find((h) => h.japanese === draft.hobby) ?? SELF_INTRO_HOBBIES[0];
  const reasonObj = SELF_INTRO_REASONS.find((r) => r.japanese === draft.reason) ?? SELF_INTRO_REASONS[0];

  const introLines = [
    {
      jp: 'はじめまして。',
      romaji: 'Hajimemashite.',
      id: 'Perkenalkan (senang bertemu pertama kali).',
    },
    {
      jp: `わたしは ${draft.name || 'ブディ'} です。`,
      romaji: `Watashi wa ${draft.name || 'Budi'} desu.`,
      id: `Saya ${draft.name || 'Budi'}.`,
    },
    {
      jp: `${draft.country || 'インドネシア'}の ${draft.originCity || 'ジャカルタ'}から きました。`,
      romaji: `${draft.country === 'インドネシア' ? 'Indoneshia' : draft.country} no ${draft.originCity || 'Jakarta'} kara kimashita.`,
      id: `Saya datang dari ${draft.originCity || 'Jakarta'}, Indonesia.`,
    },
    {
      jp: `${roleObj.japanese}です。`,
      romaji: `${roleObj.romaji} desu.`,
      id: `Saya seorang ${roleObj.meaningId}.`,
    },
    {
      jp: `しゅみは ${hobbyObj.japanese}です。`,
      romaji: `Shumi wa ${hobbyObj.romaji} desu.`,
      id: `Hobi saya ${hobbyObj.meaningId}.`,
    },
    {
      jp: `${reasonObj.japanese}。よろしくおねがいします。`,
      romaji: `${reasonObj.romaji}. Yoroshiku onegaishimasu.`,
      id: `Saya belajar bahasa Jepang ${reasonObj.meaningId}. Mohon bimbingannya / senang berkenalan dengan Anda.`,
    },
  ];

  const fullIntroJapanese = introLines.map((l) => l.jp).join(' ');

  const handleCopyIntro = async () => {
    try {
      await navigator.clipboard.writeText(fullIntroJapanese);
      setCopiedIntro(true);
      setTimeout(() => setCopiedIntro(false), 1800);
    } catch {
      // ignore clipboard restriction
    }
  };

  const activeDialogue =
    DIALOGUE_SCENARIOS.find((d) => d.id === selectedDialogueId) ?? DIALOGUE_SCENARIOS[0];
  const currentExercise = CONVERSATION_EXERCISES[exerciseIndex % CONVERSATION_EXERCISES.length];
  const activeRoleplay =
    ROLEPLAY_SCENARIOS.find((r) => r.id === roleplayId) ?? ROLEPLAY_SCENARIOS[0];
  const activeRoleplayStep = activeRoleplay.steps[roleplayStepIdx];

  const resetExercise = (nextIdx: number) => {
    setExerciseIndex(nextIdx);
    setArrangedTokens([]);
    setExerciseAnswer(null);
  };

  return (
    <div className="stack-lg">
      <header className="page-header">
        <div>
          <div className="page-kicker">
            <span className="jp">かいわ・ぶんぽう</span> · Berbasis Kurikulum A1–A2 (Japan Foundation IRODORI &amp; NHK)
          </div>
          <h1>Percakapan Dasar &amp; Tata Bahasa</h1>
          <p className="page-lead">
            Pelajari salam harian, bangun naskah perkenalan diri pribadi Anda, latih {DIALOGUE_SCENARIOS.length} dialog situasional nyata, pahami {GRAMMAR_POINTS.length} fondasi tata bahasa pemula, dan uji respons lewat latihan serta {ROLEPLAY_SCENARIOS.length} roleplay — 100% offline tanpa AI berbayar.
          </p>
        </div>
      </header>

      <div className="tabs" role="tablist" aria-label="Bagian modul percakapan">
        {([
          { id: 'greetings' as ConvTab, label: `Salam Harian (${GREETING_EXPRESSIONS.length})` },
          { id: 'self-intro' as ConvTab, label: 'Perkenalan & Builder' },
          { id: 'dialogues' as ConvTab, label: `Dialog Situasional (${DIALOGUE_SCENARIOS.length})` },
          { id: 'grammar' as ConvTab, label: `Tata Bahasa Fondasi (${GRAMMAR_POINTS.length})` },
          { id: 'practice' as ConvTab, label: `Latihan & Roleplay (${ROLEPLAY_SCENARIOS.length})` },
        ]).map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            className={`tab-btn${activeTab === tab.id ? ' active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.id === 'practice' && <Sparkles size={15} aria-hidden="true" />}
            {tab.id === 'dialogues' && <MessageSquare size={15} aria-hidden="true" />}
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* TAB 1: GREETINGS */}
      {activeTab === 'greetings' && (
        <div className="two-col-grid">
          {GREETING_EXPRESSIONS.map((g) => (
            <article key={g.id} className="surface stack-sm">
              <div className="row-between" style={{ alignItems: 'flex-start' }}>
                <div>
                  <div className="jp" style={{ fontSize: '1.4rem', fontWeight: 700 }}>
                    {g.japanese}
                  </div>
                  {state.settings.showRomaji && (
                    <div className="mono" style={{ fontSize: '0.84rem', color: 'var(--accent-indigo)' }}>
                      {g.romaji}
                    </div>
                  )}
                </div>
                <AudioButton text={g.kana} compact />
              </div>

              <div className="row-wrap">
                <strong style={{ fontSize: '1rem' }}>{g.meaningId}</strong>
                <span className="tag tag-matcha">{g.politeness}</span>
              </div>

              <div className="surface-subtle stack-sm" style={{ fontSize: '0.84rem' }}>
                <div>
                  <strong>Kapan dipakai:</strong> {g.whenToUse}
                </div>
                <div>
                  <strong>Konteks sosial:</strong> {g.socialContext}
                </div>
                {g.casualAlternative && (
                  <div style={{ color: 'var(--ink-secondary)' }}>
                    <strong>Versi akrab:</strong> <span className="jp">{g.casualAlternative.japanese}</span> (
                    {g.casualAlternative.romaji}) — {g.casualAlternative.note}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      )}

      {/* TAB 2: SELF INTRODUCTION LESSON & BUILDER */}
      {activeTab === 'self-intro' && (
        <div className="editorial-split">
          <section className="surface stack-md" aria-labelledby="builder-heading">
            <div>
              <span className="tag tag-indigo">Interaktif</span>
              <h2 id="builder-heading" style={{ marginTop: 6 }}>
                Self Introduction Builder (Pembuat Perkenalan Diri)
              </h2>
              <p style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)', marginTop: 4 }}>
                Isi informasi Anda untuk menyusun naskah perkenalan diri (自己紹介 / Jikoshōkai) yang alami dan siap diucapkan.
              </p>
            </div>

            <div className="two-col-grid">
              <label className="field">
                <span className="field-label">Nama Anda (mis. Budi / ブディ)</span>
                <input
                  type="text"
                  className="input"
                  value={draft.name}
                  onChange={(e) => updateSelfIntro({ name: e.target.value })}
                  maxLength={40}
                />
              </label>

              <label className="field">
                <span className="field-label">Kota Asal (mis. Jakarta / Bandung)</span>
                <input
                  type="text"
                  className="input"
                  value={draft.originCity}
                  onChange={(e) => updateSelfIntro({ originCity: e.target.value })}
                  maxLength={40}
                />
              </label>

              <label className="field">
                <span className="field-label">Status / Pekerjaan</span>
                <select
                  className="select"
                  value={draft.role}
                  onChange={(e) => updateSelfIntro({ role: e.target.value })}
                >
                  {SELF_INTRO_ROLES.map((r) => (
                    <option key={r.japanese} value={r.japanese}>
                      {r.meaningId} ({r.japanese})
                    </option>
                  ))}
                </select>
              </label>

              <label className="field">
                <span className="field-label">Hobi</span>
                <select
                  className="select"
                  value={draft.hobby}
                  onChange={(e) => updateSelfIntro({ hobby: e.target.value })}
                >
                  {SELF_INTRO_HOBBIES.map((h) => (
                    <option key={h.japanese} value={h.japanese}>
                      {h.meaningId} ({h.japanese})
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="field">
              <span className="field-label">Alasan Belajar Bahasa Jepang</span>
              <select
                className="select"
                value={draft.reason}
                onChange={(e) => updateSelfIntro({ reason: e.target.value })}
              >
                {SELF_INTRO_REASONS.map((r) => (
                  <option key={r.japanese} value={r.japanese}>
                    {r.meaningId}
                  </option>
                ))}
              </select>
            </label>

            {/* Generated Script */}
            <div className="surface-subtle stack-md">
              <div className="row-between" style={{ flexWrap: 'wrap' }}>
                <h3>Naskah Perkenalan Anda</h3>
                <div className="row-wrap">
                  <AudioButton text={fullIntroJapanese} label="Putar Semua" showFullControls />
                  <button type="button" className="btn btn-secondary btn-sm" onClick={handleCopyIntro}>
                    <Copy size={14} aria-hidden="true" />
                    <span>{copiedIntro ? 'Tersalin!' : 'Salin Teks'}</span>
                  </button>
                </div>
              </div>

              <div className="stack-sm">
                {introLines.map((line, idx) => (
                  <div
                    key={idx}
                    className="row-between"
                    style={{
                      padding: '8px 10px',
                      background: 'var(--bg-surface)',
                      borderRadius: 8,
                      border: '1px solid var(--border-hairline)',
                    }}
                  >
                    <div>
                      <div className="jp" style={{ fontSize: '1.05rem', fontWeight: 700 }}>
                        {line.jp}
                      </div>
                      {state.settings.showRomaji && (
                        <div className="mono" style={{ fontSize: '0.78rem', color: 'var(--accent-indigo)' }}>
                          {line.romaji}
                        </div>
                      )}
                      <div style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>{line.id}</div>
                    </div>
                    <AudioButton text={line.jp} compact />
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Right: Structure Explanation & Fill-in-the-Blank Practice */}
          <aside className="stack-md">
            <section className="surface stack-sm">
              <h3>Struktur Pola Perkenalan</h3>
              <p style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)' }}>
                1. <strong>はじめまして</strong> — pembuka wajib pertemuan pertama.
              </p>
              <p style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)' }}>
                2. <strong>わたしは [Nama] です</strong> — menyebut nama secara sopan.
              </p>
              <p style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)' }}>
                3. <strong>インドネシアから きました</strong> — 「から」 = dari, 「きました」 = datang.
              </p>
              <p style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)' }}>
                4. <strong>よろしくおねがいします</strong> — penutup sopan diiringi membungkuk ringan (~30°).
              </p>
            </section>

            <section className="surface stack-sm">
              <h3>Latihan Isi Bagian Kosong</h3>
              <p style={{ fontSize: '0.88rem' }}>
                Lengkapi kalimat &ldquo;Saya datang dari Indonesia&rdquo;:
              </p>
              <div className="surface-subtle jp" style={{ fontSize: '1.1rem', fontWeight: 700, textAlign: 'center' }}>
                インドネシア ___ きました。
              </div>
              <div className="row-wrap">
                {['から', 'を', 'の', 'か'].map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    className={`btn btn-sm ${
                      introBlankAns === opt
                        ? opt === 'から'
                          ? 'btn-primary'
                          : 'btn-vermilion'
                        : 'btn-secondary'
                    }`}
                    onClick={() => setIntroBlankAns(opt)}
                  >
                    <span className="jp">{opt}</span>
                  </button>
                ))}
              </div>
              {introBlankAns && (
                <div className={`callout ${introBlankAns === 'から' ? 'matcha' : 'vermilion'}`} style={{ fontSize: '0.83rem' }}>
                  {introBlankAns === 'から'
                    ? 'Benar! Partikel から berarti "dari" (asal negara/kota).'
                    : 'Belum tepat. Untuk menyatakan asal "dari Indonesia", gunakan partikel から (kara).'}
                </div>
              )}
            </section>
          </aside>
        </div>
      )}

      {/* TAB 3: 9 SITUATIONAL DIALOGUES */}
      {activeTab === 'dialogues' && (
        <div className="editorial-split">
          <div className="stack-md">
            <div className="row-wrap">
              {DIALOGUE_SCENARIOS.map((dlg, idx) => (
                <button
                  key={dlg.id}
                  type="button"
                  className={`btn btn-sm ${dlg.id === activeDialogue.id ? 'btn-primary' : 'btn-secondary'}`}
                  onClick={() => setSelectedDialogueId(dlg.id)}
                >
                  {idx + 1}. {dlg.title}
                </button>
              ))}
            </div>

            <article className="surface stack-md">
              <div className="row-between" style={{ flexWrap: 'wrap' }}>
                <div>
                  <div className="row-wrap">
                    <span className="tag tag-indigo">{activeDialogue.level}</span>
                    <span className="jp" style={{ color: 'var(--ink-secondary)', fontWeight: 600 }}>
                      {activeDialogue.japaneseTitle}
                    </span>
                  </div>
                  <h2 style={{ marginTop: 6 }}>{activeDialogue.title}</h2>
                  <p style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)', marginTop: 2 }}>
                    {activeDialogue.situation}
                  </p>
                </div>
                <AudioButton
                  text={activeDialogue.lines.map((l) => l.kana).join('。 ')}
                  label="Putar Seluruh Dialog"
                />
              </div>

              <div className="stack-sm">
                {activeDialogue.lines.map((line, idx) => (
                  <div key={idx} className="surface-subtle row-between" style={{ alignItems: 'flex-start' }}>
                    <div className="stack-sm" style={{ gap: 3, flex: 1 }}>
                      <div className="row-wrap">
                        <strong style={{ fontSize: '0.82rem', color: 'var(--accent-indigo)' }}>
                          {line.speaker}
                        </strong>
                        <span style={{ fontSize: '0.74rem', color: 'var(--ink-muted)' }}>({line.role})</span>
                      </div>
                      <div className="jp" style={{ fontSize: '1.1rem', fontWeight: 700 }}>
                        {line.japanese}
                      </div>
                      {state.settings.showRomaji && (
                        <div className="mono" style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                          {line.romaji}
                        </div>
                      )}
                      <div style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)' }}>
                        {line.meaningId}
                      </div>
                    </div>
                    <AudioButton text={line.kana} compact />
                  </div>
                ))}
              </div>
            </article>
          </div>

          <aside className="stack-md">
            {activeDialogue.structureNoteId && (
              <section className="callout indigo">
                <div className="stack-sm" style={{ gap: 4 }}>
                  <strong style={{ fontSize: '0.88rem' }}>Pola Struktur Kalimat</strong>
                  <p style={{ fontSize: '0.84rem' }}>{activeDialogue.structureNoteId}</p>
                </div>
              </section>
            )}

            <section className="surface stack-sm">
              <h3>Ungkapan Kunci Dialog Ini</h3>
              {activeDialogue.keyExpressions.map((expr, idx) => (
                <div key={idx} className="surface-subtle stack-sm" style={{ gap: 4 }}>
                  <div className="row-between">
                    <span className="jp" style={{ fontWeight: 700 }}>
                      {expr.japanese}
                    </span>
                    <AudioButton text={expr.kana} compact />
                  </div>
                  <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--accent-indigo)' }}>
                    {expr.romaji}
                  </span>
                  <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>{expr.explanationId}</p>
                </div>
              ))}
            </section>

            <section className="callout amber">
              <div className="stack-sm" style={{ gap: 4 }}>
                <strong style={{ fontSize: '0.88rem' }}>Catatan Budaya &amp; Etika</strong>
                <p style={{ fontSize: '0.84rem' }}>{activeDialogue.culturalTipId}</p>
              </div>
            </section>
          </aside>
        </div>
      )}

      {/* TAB 4: GRAMMAR FUNDAMENTALS */}
      {activeTab === 'grammar' && (
        <div className="stack-md">
          {GRAMMAR_POINTS.map((gp) => {
            const chosen = grammarAnswers[gp.id];
            const answered = typeof chosen === 'number';
            return (
              <article key={gp.id} className="surface stack-md">
                <div className="row-between" style={{ flexWrap: 'wrap' }}>
                  <div>
                    <span className="tag tag-indigo">Unit {gp.unit}</span>
                    <h2 style={{ marginTop: 6 }}>{gp.title}</h2>
                    <p style={{ color: 'var(--ink-secondary)', fontSize: '0.9rem', marginTop: 2 }}>
                      {gp.summaryId}
                    </p>
                  </div>
                  <div className="surface-subtle" style={{ textAlign: 'right' }}>
                    <div className="jp" style={{ fontWeight: 700, fontSize: '1.05rem' }}>
                      {gp.pattern}
                    </div>
                    <div className="mono" style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
                      {gp.romajiPattern}
                    </div>
                  </div>
                </div>

                <div className="stack-sm">
                  {gp.explanationId.map((p, i) => (
                    <p key={i} style={{ fontSize: '0.9rem' }}>
                      {p}
                    </p>
                  ))}
                  <p style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
                    <strong>Catatan kesopanan:</strong> {gp.formalityNote}
                  </p>
                  {gp.linkedTopicNote && (
                    <p style={{ fontSize: '0.82rem', color: 'var(--accent-indigo)' }}>
                      <strong>Kaitan materi:</strong> {gp.linkedTopicNote}
                    </p>
                  )}
                </div>

                <div className="two-col-grid">
                  {gp.examples.map((ex, i) => (
                    <div key={i} className="surface-subtle row-between" style={{ alignItems: 'flex-start' }}>
                      <div>
                        <div className="jp" style={{ fontWeight: 700 }}>
                          {ex.japanese}
                        </div>
                        {state.settings.showRomaji && (
                          <div className="mono" style={{ fontSize: '0.78rem', color: 'var(--accent-indigo)' }}>
                            {ex.romaji}
                          </div>
                        )}
                        <div style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>{ex.meaningId}</div>
                      </div>
                      <AudioButton text={ex.kana} compact />
                    </div>
                  ))}
                </div>

                {/* Mini comprehension check */}
                <div className="surface-subtle stack-sm">
                  <strong style={{ fontSize: '0.88rem' }}>Cek Pemahaman: {gp.checkQuestion.prompt}</strong>
                  <div className="quiz-options">
                    {gp.checkQuestion.options.map((opt, idx) => {
                      let cls = 'quiz-option';
                      if (answered) {
                        if (idx === gp.checkQuestion.correctIndex) cls += ' correct';
                        else if (idx === chosen) cls += ' incorrect';
                      }
                      return (
                        <button
                          key={opt}
                          type="button"
                          className={cls}
                          style={{ minHeight: 44, padding: '10px 12px', fontSize: '0.88rem' }}
                          disabled={answered}
                          onClick={() => setGrammarAnswers((prev) => ({ ...prev, [gp.id]: idx }))}
                        >
                          <span className="jp">{opt}</span>
                        </button>
                      );
                    })}
                  </div>
                  {answered && (
                    <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
                      {chosen === gp.checkQuestion.correctIndex ? '✓ Benar! ' : '✗ Kurang tepat. '}
                      {gp.checkQuestion.explanation}
                    </p>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* TAB 5: INTERACTIVE CONVERSATION PRACTICE & ROLEPLAY */}
      {activeTab === 'practice' && (
        <div className="editorial-split">
          {/* Left: 5-Type Conversation Drills */}
          <section className="surface stack-md">
            <div className="row-between">
              <span className="tag tag-indigo">
                Latihan {(exerciseIndex % CONVERSATION_EXERCISES.length) + 1} / {CONVERSATION_EXERCISES.length} ·{' '}
                {currentExercise.type === 'arrange' && 'Susun Kalimat'}
                {currentExercise.type === 'fill-blank' && 'Lengkapi Percakapan'}
                {currentExercise.type === 'choose-response' && 'Pilih Respons Tepat'}
                {currentExercise.type === 'translate' && 'Terjemahkan'}
                {currentExercise.type === 'listening' && 'Listening Comprehension'}
              </span>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => resetExercise((exerciseIndex + 1) % CONVERSATION_EXERCISES.length)}
              >
                Lewati →
              </button>
            </div>

            <h3>{currentExercise.promptId}</h3>

            {currentExercise.japanesePrompt && (
              <div className="surface-subtle">
                <div className="jp" style={{ fontSize: '1.2rem', fontWeight: 700 }}>
                  {currentExercise.japanesePrompt}
                </div>
                {state.settings.showRomaji && currentExercise.romajiPrompt && (
                  <div className="mono" style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
                    {currentExercise.romajiPrompt}
                  </div>
                )}
              </div>
            )}

            {currentExercise.type === 'listening' && currentExercise.japaneseAudioText && (
              <div className="surface-subtle stack-sm">
                <AudioButton text={currentExercise.japaneseAudioText} label="Putar Audio Kalimat" showFullControls />
                <p style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                  Bantuan teks (jika audio nonaktif): <span className="jp">{currentExercise.kanaPrompt}</span> (
                  {currentExercise.romajiPrompt})
                </p>
              </div>
            )}

            {currentExercise.type === 'arrange' && currentExercise.tokens ? (
              <div className="stack-md">
                <div
                  className="surface-subtle row-wrap"
                  style={{ minHeight: 54, borderStyle: 'dashed', borderColor: 'var(--border-strong)' }}
                >
                  {arrangedTokens.length === 0 ? (
                    <span style={{ fontSize: '0.85rem', color: 'var(--ink-muted)' }}>
                      Klik potongan kata di bawah secara berurutan untuk menyusun kalimat...
                    </span>
                  ) : (
                    arrangedTokens.map((t, i) => (
                      <button
                        key={`${t}-${i}`}
                        type="button"
                        className="btn btn-primary btn-sm jp"
                        onClick={() => {
                          if (exerciseAnswer) return;
                          setArrangedTokens((prev) => prev.filter((_, idx) => idx !== i));
                        }}
                      >
                        {t}
                      </button>
                    ))
                  )}
                </div>

                <div className="row-wrap">
                  {currentExercise.tokens.map((token) => {
                    const used = arrangedTokens.includes(token);
                    return (
                      <button
                        key={token}
                        type="button"
                        className="btn btn-secondary jp"
                        disabled={used || Boolean(exerciseAnswer)}
                        onClick={() => setArrangedTokens((prev) => [...prev, token])}
                      >
                        {token}
                      </button>
                    );
                  })}
                </div>

                <div className="row-wrap">
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    disabled={arrangedTokens.length < currentExercise.tokens.length || Boolean(exerciseAnswer)}
                    onClick={() => setExerciseAnswer(arrangedTokens.join(' '))}
                  >
                    Periksa Susunan
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => {
                      setArrangedTokens([]);
                      setExerciseAnswer(null);
                    }}
                  >
                    <RotateCcw size={14} aria-hidden="true" />
                    <span>Reset</span>
                  </button>
                </div>
              </div>
            ) : currentExercise.options ? (
              <div className="quiz-options">
                {currentExercise.options.map((opt) => {
                  let cls = 'quiz-option';
                  if (exerciseAnswer) {
                    if (opt === currentExercise.correctAnswer) cls += ' correct';
                    else if (opt === exerciseAnswer) cls += ' incorrect';
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      className={cls}
                      disabled={Boolean(exerciseAnswer)}
                      onClick={() => setExerciseAnswer(opt)}
                    >
                      <span className="jp">{opt}</span>
                    </button>
                  );
                })}
              </div>
            ) : null}

            {exerciseAnswer && (
              <div
                className={`callout ${
                  exerciseAnswer === currentExercise.correctAnswer ? 'matcha' : 'vermilion'
                }`}
              >
                {exerciseAnswer === currentExercise.correctAnswer ? (
                  <CheckCircle2 size={20} color="var(--accent-matcha)" aria-hidden="true" />
                ) : (
                  <XCircle size={20} color="var(--accent-vermilion)" aria-hidden="true" />
                )}
                <div className="stack-sm" style={{ flex: 1 }}>
                  <strong>
                    {exerciseAnswer === currentExercise.correctAnswer
                      ? 'Benar!'
                      : `Jawaban yang tepat: ${currentExercise.correctAnswer}`}
                  </strong>
                  <p style={{ fontSize: '0.86rem' }}>{currentExercise.explanationId}</p>
                  <div>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => resetExercise((exerciseIndex + 1) % CONVERSATION_EXERCISES.length)}
                    >
                      Latihan Berikutnya
                    </button>
                  </div>
                </div>
              </div>
            )}
          </section>

          {/* Right: Scenario Roleplay */}
          <aside className="surface stack-md">
            <div className="row-between">
              <h3>Roleplay Berbasis Skenario</h3>
              <span className="tag tag-matcha">Offline</span>
            </div>

            <div className="row-wrap">
              {ROLEPLAY_SCENARIOS.map((rp) => (
                <button
                  key={rp.id}
                  type="button"
                  className={`btn btn-sm ${rp.id === activeRoleplay.id ? 'btn-primary' : 'btn-secondary'}`}
                  onClick={() => {
                    setRoleplayId(rp.id);
                    setRoleplayStepIdx(0);
                    setRoleplayChoiceIdx(null);
                  }}
                >
                  {rp.title}
                </button>
              ))}
            </div>

            <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
              {activeRoleplay.settingId}
            </p>

            {activeRoleplayStep && (
              <div className="stack-md">
                <div className="surface-subtle stack-sm">
                  <div className="row-between">
                    <span className="tag tag-indigo">{activeRoleplayStep.npcSpeaker}</span>
                    <AudioButton text={activeRoleplayStep.npcKana} compact />
                  </div>
                  <div className="jp" style={{ fontSize: '1.1rem', fontWeight: 700 }}>
                    {activeRoleplayStep.npcJapanese}
                  </div>
                  {state.settings.showRomaji && (
                    <div className="mono" style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                      {activeRoleplayStep.npcRomaji}
                    </div>
                  )}
                  <div style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
                    &ldquo;{activeRoleplayStep.npcMeaningId}&rdquo;
                  </div>
                </div>

                <div className="stack-sm">
                  <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--ink-muted)' }}>
                    PILIH RESPONS ANDA:
                  </div>
                  {activeRoleplayStep.choices.map((ch, idx) => {
                    const selected = roleplayChoiceIdx === idx;
                    return (
                      <button
                        key={idx}
                        type="button"
                        className={`quiz-option${
                          roleplayChoiceIdx !== null
                            ? ch.isBest
                              ? ' correct'
                              : selected
                                ? ' incorrect'
                                : ''
                            : ''
                        }`}
                        style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 3 }}
                        onClick={() => setRoleplayChoiceIdx(idx)}
                      >
                        <span className="jp" style={{ fontSize: '0.96rem' }}>
                          {ch.japanese}
                        </span>
                        {state.settings.showRomaji && (
                          <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--ink-muted)' }}>
                            {ch.romaji}
                          </span>
                        )}
                        <span style={{ fontSize: '0.8rem', fontWeight: 400 }}>{ch.meaningId}</span>
                      </button>
                    );
                  })}
                </div>

                {roleplayChoiceIdx !== null && (
                  <div
                    className={`callout ${
                      activeRoleplayStep.choices[roleplayChoiceIdx].isBest ? 'matcha' : 'amber'
                    }`}
                  >
                    <div className="stack-sm" style={{ flex: 1 }}>
                      <p style={{ fontSize: '0.85rem' }}>
                        {activeRoleplayStep.choices[roleplayChoiceIdx].feedbackId}
                      </p>
                      <div className="row-wrap">
                        {roleplayStepIdx + 1 < activeRoleplay.steps.length ? (
                          <button
                            type="button"
                            className="btn btn-primary btn-sm"
                            onClick={() => {
                              setRoleplayStepIdx((s) => s + 1);
                              setRoleplayChoiceIdx(null);
                            }}
                          >
                            Lanjut Giliran Berikutnya →
                          </button>
                        ) : (
                          <button
                            type="button"
                            className="btn btn-secondary btn-sm"
                            onClick={() => {
                              setRoleplayStepIdx(0);
                              setRoleplayChoiceIdx(null);
                            }}
                          >
                            <RotateCcw size={14} aria-hidden="true" />
                            <span>Ulangi Skenario</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </aside>
        </div>
      )}
    </div>
  );
};
