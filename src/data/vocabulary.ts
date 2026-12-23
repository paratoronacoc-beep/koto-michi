import type { VocabItem } from '../types';
import { VOCAB_CATEGORIES, VOCAB_UNITS } from './vocab/categories';
import { VOCAB_PART_1 } from './vocab/part1';
import { VOCAB_PART_2 } from './vocab/part2';
import { VOCAB_PART_3 } from './vocab/part3';

export { VOCAB_CATEGORIES, VOCAB_UNITS };

/**
 * Curated beginner Japanese vocabulary corpus (260 verified entries across 26 categories and 10 units).
 * Modularized into part1/part2/part3 so it scales cleanly toward 500–1,000 entries.
 */
export const VOCABULARY_ITEMS: VocabItem[] = [
  ...VOCAB_PART_1,
  ...VOCAB_PART_2,
  ...VOCAB_PART_3,
];
