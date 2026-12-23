import { describe, expect, it } from 'vitest';
import { ALL_HIRAGANA, HIRAGANA_BASIC, HIRAGANA_DAKUTEN, HIRAGANA_YOUON } from '../data/hiragana';
import { ALL_KATAKANA, KATAKANA_BASIC, KATAKANA_DAKUTEN, KATAKANA_LOANWORDS, KATAKANA_YOUON } from '../data/katakana';
import { getStrokeData, STROKE_ATTRIBUTION } from '../data/strokes';
import { VOCAB_CATEGORIES, VOCABULARY_ITEMS } from '../data/vocabulary';
import { CONVERSATION_EXERCISES, DIALOGUE_SCENARIOS, GREETING_EXPRESSIONS, ROLEPLAY_SCENARIOS } from '../data/conversation';
import { CULTURE_TOPICS } from '../data/culture';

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

describe('Kana Curriculum Integrity Audit', () => {
  it('covers all 46 Basic Hiragana with exact characters and romaji readings without duplicates', () => {
    expect(HIRAGANA_BASIC).toHaveLength(46);
    const actualPairs = HIRAGANA_BASIC.map((k) => [k.char, k.romaji]);
    expect(actualPairs).toEqual(EXPECTED_HIRAGANA_46);
    const uniqueIds = new Set(ALL_HIRAGANA.map((k) => k.id));
    expect(uniqueIds.size).toBe(ALL_HIRAGANA.length);
  });

  it('covers all 25 Dakuten/Handakuten Hiragana and 33 Youon Hiragana', () => {
    expect(HIRAGANA_DAKUTEN).toHaveLength(25);
    expect(HIRAGANA_YOUON).toHaveLength(33);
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

  it('covers all 25 Dakuten/Handakuten Katakana, Youon, and key loanwords', () => {
    expect(KATAKANA_DAKUTEN).toHaveLength(25);
    expect(KATAKANA_YOUON.length).toBeGreaterThanOrEqual(15);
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

    // Also verify Choonpu ー and small sokuon/youon glyphs exist
    for (const ch of ['っ', 'ゃ', 'ゅ', 'ょ', 'ッ', 'ャ', 'ュ', 'ョ', 'ー']) {
      expect(getStrokeData(ch), `Missing stroke data for ${ch}`).not.toBeNull();
    }
  });
});

describe('Vocabulary, Conversation & Culture Content QA', () => {
  it('covers all 15 required vocabulary categories across 3 units', () => {
    expect(VOCAB_CATEGORIES).toHaveLength(15);
    for (const cat of VOCAB_CATEGORIES) {
      const count = VOCABULARY_ITEMS.filter((v) => v.category === cat.id).length;
      expect(count, `Category ${cat.id} should have >= 5 curated entries`).toBeGreaterThanOrEqual(5);
    }
  });

  it('includes greetings, 9 situational dialogues, interactive exercises, and roleplays', () => {
    expect(GREETING_EXPRESSIONS.length).toBeGreaterThanOrEqual(7);
    expect(DIALOGUE_SCENARIOS).toHaveLength(9);
    expect(CONVERSATION_EXERCISES.length).toBeGreaterThanOrEqual(8);
    expect(ROLEPLAY_SCENARIOS.length).toBeGreaterThanOrEqual(2);
    for (const ex of CONVERSATION_EXERCISES) {
      expect(ex.correctAnswer.length).toBeGreaterThan(0);
      expect(ex.explanationId.length).toBeGreaterThan(10);
    }
  });

  it('ensures every culture topic has verified HTTPS references, mini quizzes, and regional notices where required', () => {
    expect(CULTURE_TOPICS.length).toBeGreaterThanOrEqual(7);
    const wasteTopic = CULTURE_TOPICS.find((t) => t.section === 'waste');
    expect(wasteTopic).toBeDefined();
    expect(wasteTopic!.regionNotice).toBeTruthy();
    expect(wasteTopic!.references.some((r) => r.url.includes('yokohama') || r.url.includes('shibuya'))).toBe(true);

    const workplaceTopics = CULTURE_TOPICS.filter((t) => t.section === 'workplace');
    expect(workplaceTopics.length).toBeGreaterThanOrEqual(3);

    for (const topic of CULTURE_TOPICS) {
      expect(topic.references.length).toBeGreaterThanOrEqual(1);
      for (const ref of topic.references) {
        expect(ref.url.startsWith('https://')).toBe(true);
        expect(ref.title.length).toBeGreaterThan(3);
      }
      expect(topic.miniQuiz.length).toBeGreaterThanOrEqual(1);
      for (const q of topic.miniQuiz) {
        expect(q.correctIndex).toBeGreaterThanOrEqual(0);
        expect(q.correctIndex).toBeLessThan(q.options.length);
      }
    }
  });
});
