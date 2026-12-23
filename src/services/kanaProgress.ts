import type { KanaItem, KanaScript, SrsCardRecord } from '../types';
import {
  ALL_HIRAGANA,
  HIRAGANA_BASIC,
  HIRAGANA_DAKUTEN_ONLY,
  HIRAGANA_HANDAKUTEN,
  HIRAGANA_SPECIAL,
  HIRAGANA_VOICED_YOUON,
  HIRAGANA_YOUON_BASIC,
} from '../data/hiragana';
import {
  ALL_KATAKANA,
  KATAKANA_BASIC,
  KATAKANA_DAKUTEN_ONLY,
  KATAKANA_HANDAKUTEN,
  KATAKANA_SPECIAL,
  KATAKANA_VOICED_YOUON,
  KATAKANA_YOUON_BASIC,
} from '../data/katakana';

export interface KanaGroupStats {
  total: number;
  newCount: number;
  learning: number;
  review: number;
  mastered: number;
  started: number;
  percentStarted: number;
  percentMastered: number;
}

export interface KanaScriptProgress {
  script: KanaScript;
  basic: KanaGroupStats;
  dakuten: KanaGroupStats;
  handakuten: KanaGroupStats;
  youonBasic: KanaGroupStats;
  voicedYouon: KanaGroupStats; // 12 standard voiced & semi-voiced yōon (excludes 3 rare D-row)
  youonAllStandard: KanaGroupStats; // 33 standard yōon (21 + 12)
  advanced: KanaGroupStats; // optional: rare D-row yōon + special/foreign kana
  coreTotal: KanaGroupStats; // 104 core items (46 + 20 + 5 + 33)
}

export function computeKanaGroupStats(
  items: KanaItem[],
  srsCards: Record<string, SrsCardRecord>,
): KanaGroupStats {
  let newCount = 0;
  let learning = 0;
  let review = 0;
  let mastered = 0;

  for (const item of items) {
    // Strictly inspect this exact character's own SRS record — never infer variation mastery from base character!
    const card = srsCards[item.id];
    if (!card || card.mastery === 'new') {
      newCount++;
    } else if (card.mastery === 'learning') {
      learning++;
    } else if (card.mastery === 'review') {
      review++;
    } else if (card.mastery === 'mastered') {
      mastered++;
    }
  }

  const total = items.length;
  const started = learning + review + mastered;
  return {
    total,
    newCount,
    learning,
    review,
    mastered,
    started,
    percentStarted: total > 0 ? Math.round((started / total) * 100) : 0,
    percentMastered: total > 0 ? Math.round((mastered / total) * 100) : 0,
  };
}

export function computeKanaScriptProgress(
  script: KanaScript,
  srsCards: Record<string, SrsCardRecord>,
): KanaScriptProgress {
  const basicItems = script === 'hiragana' ? HIRAGANA_BASIC : KATAKANA_BASIC;
  const dakutenItems = script === 'hiragana' ? HIRAGANA_DAKUTEN_ONLY : KATAKANA_DAKUTEN_ONLY;
  const handakutenItems = script === 'hiragana' ? HIRAGANA_HANDAKUTEN : KATAKANA_HANDAKUTEN;
  const youonBasicItems = script === 'hiragana' ? HIRAGANA_YOUON_BASIC : KATAKANA_YOUON_BASIC;
  const allVoicedYouon = script === 'hiragana' ? HIRAGANA_VOICED_YOUON : KATAKANA_VOICED_YOUON;
  const standardVoicedYouon = allVoicedYouon.filter((i) => !i.isRare);
  const rareVoicedYouon = allVoicedYouon.filter((i) => i.isRare);
  const specialItems = script === 'hiragana' ? HIRAGANA_SPECIAL : KATAKANA_SPECIAL;

  const youonAllStandardItems = [...youonBasicItems, ...standardVoicedYouon];
  const advancedItems = [...rareVoicedYouon, ...specialItems];
  const coreItems = [...basicItems, ...dakutenItems, ...handakutenItems, ...youonAllStandardItems];

  return {
    script,
    basic: computeKanaGroupStats(basicItems, srsCards),
    dakuten: computeKanaGroupStats(dakutenItems, srsCards),
    handakuten: computeKanaGroupStats(handakutenItems, srsCards),
    youonBasic: computeKanaGroupStats(youonBasicItems, srsCards),
    voicedYouon: computeKanaGroupStats(standardVoicedYouon, srsCards),
    youonAllStandard: computeKanaGroupStats(youonAllStandardItems, srsCards),
    advanced: computeKanaGroupStats(advancedItems, srsCards),
    coreTotal: computeKanaGroupStats(coreItems, srsCards),
  };
}

export function getModificationLabel(mod?: KanaItem['modification']): string {
  switch (mod) {
    case 'dakuten':
      return 'Dakuten (゛)';
    case 'handakuten':
      return 'Handakuten (゜)';
    case 'youon':
      return 'Yōon Dasar';
    case 'dakuten-youon':
      return 'Dakuten Yōon (゛)';
    case 'handakuten-youon':
      return 'Handakuten Yōon (゜)';
    case 'foreign':
      return 'Kombinasi Bunyi Asing';
    case 'special':
      return 'Kana Khusus';
    default:
      return 'Karakter Dasar';
  }
}

export function findKanaByChar(char: string): KanaItem | undefined {
  return ALL_HIRAGANA.find((k) => k.char === char) ?? ALL_KATAKANA.find((k) => k.char === char);
}
