import rawStrokeData from './strokeOrder.json';
import type { StrokeCharData, StrokeDataset } from '../types';

export const STROKE_DATASET = rawStrokeData as unknown as StrokeDataset;

export function getStrokeData(char: string): StrokeCharData | null {
  if (!char) return null;
  // For multi-character combinations (e.g. きゃ), return first character or allow caller to look up each glyph
  return STROKE_DATASET.characters[char] ?? null;
}

export function hasStrokeData(char: string): boolean {
  return Boolean(STROKE_DATASET.characters[char]);
}

export const STROKE_ATTRIBUTION = STROKE_DATASET._meta;
