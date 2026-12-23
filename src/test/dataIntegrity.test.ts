import { describe, expect, it } from 'vitest';
import { ALL_HIRAGANA, HIRAGANA_BASIC, HIRAGANA_DAKUTEN, HIRAGANA_YOUON } from '../data/hiragana';
import { ALL_KATAKANA, KATAKANA_BASIC, KATAKANA_DAKUTEN, KATAKANA_LOANWORDS, KATAKANA_YOUON } from '../data/katakana';
import { getStrokeData, STROKE_ATTRIBUTION } from '../data/strokes';
import { VOCAB_CATEGORIES, VOCAB_UNITS, VOCABULARY_ITEMS } from '../data/vocabulary';
import { CONVERSATION_EXERCISES, DIALOGUE_SCENARIOS, GREETING_EXPRESSIONS, ROLEPLAY_SCENARIOS } from '../data/conversation';
import { GRAMMAR_POINTS } from '../data/grammar';
import { CULTURE_SIMULATIONS, CULTURE_TOPICS } from '../data/culture';

const EXPECTED_HIRAGANA_46: [string, string][] = [
  ['あ', 'a'], ['い', 'i'], ['う', 'u'], ['え', 'e'], ['お', 'o'],
  ['か', 'ka'], ['き', 'ki'], ['く', 'ku'], ['け', 'ke'], ['こ', 'ko'],
  ['さ', 'sa'], ['し', 'shi'], ['す', 'su'], ['せ', 'se'], ['そ', 'so'],
  ['た', 'ta'], ['ち', 'chi'], ['つ', 'tsu'], ['て', 'te'], ['と', 'to'],
  ['な', 'na'], ['に', 'ni'], ['ぬ', 'nu'], ['ね', 'ne'], ['の', 'no'],
  ['は', 'ha'], ['ひ', 'hi'], ['ふ', 'fu'], ['へ', 'he'], ['ほ', 'ho'],
  ['ま', 'ma'], ['み', 'mi'], ['む', 'mu'], ['め', 'me'], ['も', 'mo'],
  ['や', 'ya'], ['ゆ', 'yu'], ['よ', 'yo'],
  ['ら', 'ra'], ['り', 'ri'], ['る', 'ru'], ['れ', 're'], ['ろ', 'ro'],
  ['わ', 'wa'], ['を', 'o'], ['ん', 'n'],
];

const EXPECTED_KATAKANA_46: [string, string][] = [
  ['ア', 'a'], ['イ', 'i'], ['ウ', 'u'], ['エ', 'e'], ['オ', 'o'],
  ['カ', 'ka'], ['キ', 'ki'], ['ク', 'ku'], ['ケ', 'ke'], ['コ', 'ko'],
  ['サ', 'sa'], ['シ', 'shi'], ['ス', 'su'], ['セ', 'se'], ['ソ', 'so'],
  ['タ', 'ta'], ['チ', 'chi'], ['ツ', 'tsu'], ['テ', 'te'], ['ト', 'to'],
  ['ナ', 'na'], ['ニ', 'ni'], ['ヌ', 'nu'], ['ネ', 'ne'], ['ノ', 'no'],
  ['ハ', 'ha'], ['ヒ', 'hi'], ['フ', 'fu'], ['ヘ', 'he'], ['ホ', 'ho'],
  ['マ', 'ma'], ['ミ', 'mi'], ['ム', 'mu'], ['メ', 'me'], ['モ', 'mo'],
  ['ヤ', 'ya'], ['ユ', 'yu'], ['ヨ', 'yo'],
  ['ラ', 'ra'], ['リ', 'ri'], ['ル', 'ru'], ['レ', 're'], ['ロ', 'ro'],
  ['ワ', 'wa'], ['ヲ', 'o'], ['ン', 'n'],
];

describe('Kana Curriculum Integrity Audit (V1 Regression)', () => {
  it('covers all 46 Basic Hiragana with exact characters and romaji readings without duplicates', () => {
    expect(HIRAGANA_BASIC).toHaveLength(46);
    const actualPairs = HIRAGANA_BASIC.map((k) => [k.char, k.romaji]);
    expect(actualPairs).toEqual(EXPECTED_HIRAGANA_46);
    const uniqueIds = new Set(ALL_HIRAGANA.map((k) => k.id));
    expect(uniqueIds.size).toBe(ALL_HIRAGANA.length);
  });

  it('covers all 25 Dakuten/Handakuten Hiragana and 36 Youon Hiragana (33 standard + 3 rare D-row)', () => {
    expect(HIRAGANA_DAKUTEN).toHaveLength(25);
    expect(HIRAGANA_YOUON).toHaveLength(36);
    expect(HIRAGANA_YOUON.filter((i) => !i.isRare)).toHaveLength(33);
    for (const item of ALL_HIRAGANA) {
      expect(item.pronunciationId.length).toBeGreaterThan(5);
      expect(item.exampleWord.kana.length).toBeGreaterThan(0);
      expect(item.exampleWord.meaningId.length).toBeGreaterThan(0);
    }
  });

  it('covers all 46 Basic Katakana with exact characters and romaji readings without duplicates', () => {
    expect(KATAKANA_BASIC).toHaveLength(46);
    const actualPairs = KATAKANA_BASIC.map((k) => [k.char, k.romaji]);
    expect(actualPairs).toEqual(EXPECTED_KATAKANA_46);
    const uniqueIds = new Set(ALL_KATAKANA.map((k) => k.id));
    expect(uniqueIds.size).toBe(ALL_KATAKANA.length);
  });

  it('covers all 25 Dakuten/Handakuten Katakana, 36 Youon, and key loanwords', () => {
    expect(KATAKANA_DAKUTEN).toHaveLength(25);
    expect(KATAKANA_YOUON).toHaveLength(36);
    expect(KATAKANA_YOUON.filter((i) => !i.isRare)).toHaveLength(33);
    const loanWords = KATAKANA_LOANWORDS.map((w) => w.japanese);
    expect(loanWords).toEqual(
      expect.arrayContaining(['コーヒー', 'テレビ', 'コンピューター', 'アイスクリーム', 'スマートフォン']),
    );
  });

  it('has verified KanjiVG SVG stroke data for 100% of single Hiragana & Katakana (142 chars) + ー', () => {
    expect(STROKE_ATTRIBUTION.license).toContain('CC BY-SA 3.0');
    const allSingle = [...HIRAGANA_BASIC, ...HIRAGANA_DAKUTEN, ...KATAKANA_BASIC, ...KATAKANA_DAKUTEN];
    expect(allSingle).toHaveLength(142);

    for (const item of allSingle) {
      const sd = getStrokeData(item.char);
      expect(sd, `Missing KanjiVG stroke data for ${item.char}`).not.toBeNull();
      expect(sd!.strokes.length).toBeGreaterThan(0);
      expect(sd!.numbers.length).toBe(sd!.strokes.length);
      for (const pathD of sd!.strokes) {
        expect(pathD.trim().startsWith('M') || pathD.trim().startsWith('m')).toBe(true);
      }
    }

    for (const ch of ['っ', 'ゃ', 'ゅ', 'ょ', 'ッ', 'ャ', 'ュ', 'ョ', 'ー']) {
      expect(getStrokeData(ch), `Missing stroke data for ${ch}`).not.toBeNull();
    }
  });
});

describe('V2 Vocabulary, Conversation, Grammar & Culture Academy Content QA', () => {
  it('contains >= 250 curated vocabulary entries (260) across 26 categories & 10 units with zero duplicates and complete fields', () => {
    expect(VOCABULARY_ITEMS.length).toBeGreaterThanOrEqual(250);
    expect(VOCABULARY_ITEMS).toHaveLength(260);
    expect(VOCAB_CATEGORIES).toHaveLength(26);
    expect(VOCAB_UNITS).toHaveLength(10);

    const idSet = new Set<string>();
    const jpSet = new Set<string>();

    for (const cat of VOCAB_CATEGORIES) {
      const count = VOCABULARY_ITEMS.filter((v) => v.category === cat.id).length;
      expect(count, `Category ${cat.id} should have 10 curated entries`).toBe(10);
    }

    for (const item of VOCABULARY_ITEMS) {
      expect(idSet.has(item.id), `Duplicate vocab ID: ${item.id}`).toBe(false);
      expect(jpSet.has(item.japanese), `Duplicate Japanese vocab word: ${item.japanese}`).toBe(false);
      idSet.add(item.id);
      jpSet.add(item.japanese);

      expect(item.japanese.trim().length).toBeGreaterThan(0);
      expect(item.kana.trim().length).toBeGreaterThan(0);
      expect(item.romaji.trim().length).toBeGreaterThan(0);
      expect(item.meaningId.trim().length).toBeGreaterThan(1);
      expect(item.partOfSpeech.trim().length).toBeGreaterThan(1);
      expect(item.usageNoteId.trim().length).toBeGreaterThan(10);
      expect(item.example.japanese.trim().length).toBeGreaterThan(0);
      expect(item.example.kana.trim().length).toBeGreaterThan(0);
      expect(item.example.romaji.trim().length).toBeGreaterThan(0);
      expect(item.example.meaningId.trim().length).toBeGreaterThan(2);
    }

    // Verify key V1 vocabulary IDs are preserved for lossless user migration
    const preservedV1Ids = [
      'v-ohayou', 'v-konnichiwa', 'v-watashi', 'v-gakkou', 'v-eki',
      'v-ikura', 'v-konbini', 'v-byouin', 'v-ikimasu', 'v-oishii',
      'v-okimasu', 'v-otsukaresama', 'v-houkoku', 'v-renraku', 'v-soudan',
    ];
    for (const oldId of preservedV1Ids) {
      expect(idSet.has(oldId), `V1 vocab ID must be preserved: ${oldId}`).toBe(true);
    }
  });

  it('includes >= 10 situational dialogues (15), 12 interactive exercises, 4 roleplays, and 14 grammar fundamentals', () => {
    expect(GREETING_EXPRESSIONS.length).toBeGreaterThanOrEqual(7);
    expect(DIALOGUE_SCENARIOS.length).toBeGreaterThanOrEqual(10);
    expect(DIALOGUE_SCENARIOS).toHaveLength(15);
    expect(CONVERSATION_EXERCISES).toHaveLength(12);
    expect(ROLEPLAY_SCENARIOS).toHaveLength(4);
    expect(GRAMMAR_POINTS).toHaveLength(14);

    for (const dlg of DIALOGUE_SCENARIOS) {
      expect(dlg.lines.length).toBeGreaterThanOrEqual(3);
      expect(dlg.keyExpressions.length).toBeGreaterThanOrEqual(1);
      for (const line of dlg.lines) {
        expect(line.japanese.length).toBeGreaterThan(0);
        expect(line.kana.length).toBeGreaterThan(0);
        expect(line.romaji.length).toBeGreaterThan(0);
        expect(line.meaningId.length).toBeGreaterThan(0);
      }
    }

    for (const ex of CONVERSATION_EXERCISES) {
      expect(ex.correctAnswer.length).toBeGreaterThan(0);
      expect(ex.explanationId.length).toBeGreaterThan(10);
    }

    for (const gp of GRAMMAR_POINTS) {
      expect(gp.examples.length).toBeGreaterThanOrEqual(2);
      expect(gp.checkQuestion.correctIndex).toBeGreaterThanOrEqual(0);
      expect(gp.checkQuestion.correctIndex).toBeLessThan(gp.checkQuestion.options.length);
    }
  });

  it('provides >= 25 source-verified Culture Academy articles (26) across 6 categories plus 7 interactive simulations', () => {
    expect(CULTURE_TOPICS.length).toBeGreaterThanOrEqual(25);
    expect(CULTURE_TOPICS).toHaveLength(26);
    expect(CULTURE_SIMULATIONS).toHaveLength(7);

    const sections = new Set(CULTURE_TOPICS.map((t) => t.section));
    expect(sections).toEqual(
      new Set(['daily-life', 'basic', 'waste', 'transportation', 'disaster', 'workplace']),
    );

    // Preserve all 9 V1 culture topic IDs
    const topicIds = new Set(CULTURE_TOPICS.map((t) => t.id));
    expect(topicIds.size).toBe(CULTURE_TOPICS.length);
    for (const oldId of [
      'culture-ojigi-etiquette',
      'culture-home-dining',
      'culture-public-transit',
      'culture-waste-system',
      'culture-workplace-basics',
      'culture-horenso',
      'culture-shukatsu',
      'culture-daily-living',
      'culture-disaster-onsen',
    ]) {
      expect(topicIds.has(oldId), `V1 culture ID must be preserved: ${oldId}`).toBe(true);
    }

    // All waste topics carry regional disclaimer
    const wasteTopics = CULTURE_TOPICS.filter((t) => t.section === 'waste');
    expect(wasteTopics.length).toBeGreaterThanOrEqual(4);
    for (const wt of wasteTopics) {
      expect(wt.regionNotice).toBeTruthy();
      expect(wt.references.some((r) => r.url.includes('yokohama') || r.url.includes('shibuya'))).toBe(true);
    }

    // Workplace depth (>= 6 articles)
    expect(CULTURE_TOPICS.filter((t) => t.section === 'workplace')).toHaveLength(6);

    for (const topic of CULTURE_TOPICS) {
      expect(topic.learningObjective).toBeTruthy();
      expect(topic.explanation.length).toBeGreaterThanOrEqual(3);
      expect(topic.dos.length).toBeGreaterThanOrEqual(2);
      expect(topic.donts.length).toBeGreaterThanOrEqual(2);
      expect(topic.relevantVocab.length).toBeGreaterThanOrEqual(3);
      expect(topic.interactiveScenario).toBeDefined();
      expect(topic.references.length).toBeGreaterThanOrEqual(1);
      for (const ref of topic.references) {
        expect(ref.url.startsWith('https://')).toBe(true);
        expect(ref.title.length).toBeGreaterThan(3);
        expect(ref.accessedAt.length).toBeGreaterThan(4);
      }
      expect(topic.miniQuiz.length).toBeGreaterThanOrEqual(2);
      for (const q of topic.miniQuiz) {
        expect(q.correctIndex).toBeGreaterThanOrEqual(0);
        expect(q.correctIndex).toBeLessThan(q.options.length);
      }
    }

    // Verify all 7 simulations have valid steps & at least one correct option per step
    for (const sim of CULTURE_SIMULATIONS) {
      expect(sim.steps.length).toBeGreaterThanOrEqual(3);
      for (const step of sim.steps) {
        expect(step.options.some((o) => o.isCorrect)).toBe(true);
        for (const opt of step.options) {
          expect(opt.explanation.length).toBeGreaterThan(10);
        }
      }
    }
  });
});
