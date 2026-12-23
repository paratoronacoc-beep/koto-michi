import { createEmptyCard, fsrs, Rating, State, type Card, type Grade } from 'ts-fsrs';
import type { MasteryLevel, SrsCardRecord } from '../types';

const scheduler = fsrs({
  request_retention: 0.9,
  maximum_interval: 365,
  enable_fuzz: false,
  enable_short_term: true,
});

export type ReviewRating = 1 | 2 | 3 | 4;

const RATING_MAP: Record<ReviewRating, Grade> = {
  1: Rating.Again,
  2: Rating.Hard,
  3: Rating.Good,
  4: Rating.Easy,
};

export function computeMastery(card: Pick<SrsCardRecord, 'state' | 'reps' | 'stability' | 'lapses'>): MasteryLevel {
  if (card.reps === 0 || card.state === State.New) {
    return 'new';
  }
  if (card.state === State.Learning || card.state === State.Relearning) {
    return 'learning';
  }
  if (card.state === State.Review && card.stability >= 14 && card.reps >= 3) {
    return 'mastered';
  }
  return 'review';
}

export function createInitialCard(
  itemId: string,
  itemType: SrsCardRecord['itemType'],
  now: Date = new Date(),
): SrsCardRecord {
  const empty = createEmptyCard(now);
  return {
    itemId,
    itemType,
    due: empty.due.toISOString(),
    stability: empty.stability,
    difficulty: empty.difficulty,
    elapsed_days: empty.elapsed_days,
    scheduled_days: empty.scheduled_days,
    learning_steps: empty.learning_steps,
    reps: empty.reps,
    lapses: empty.lapses,
    state: empty.state,
    last_review: empty.last_review ? empty.last_review.toISOString() : undefined,
    mastery: 'new',
    correctCount: 0,
    mistakeCount: 0,
  };
}

function toFsrsCard(record: SrsCardRecord): Card {
  return {
    due: new Date(record.due),
    stability: record.stability,
    difficulty: record.difficulty,
    elapsed_days: record.elapsed_days,
    scheduled_days: record.scheduled_days,
    learning_steps: record.learning_steps ?? 0,
    reps: record.reps,
    lapses: record.lapses,
    state: record.state as State,
    last_review: record.last_review ? new Date(record.last_review) : undefined,
  };
}

export function reviewCard(
  record: SrsCardRecord,
  rating: ReviewRating,
  now: Date = new Date(),
): SrsCardRecord {
  const card = toFsrsCard(record);
  const grade = RATING_MAP[rating];
  const outcome = scheduler.next(card, now, grade);
  const next = outcome.card;

  const isSuccess = rating >= 3;
  const updated: SrsCardRecord = {
    itemId: record.itemId,
    itemType: record.itemType,
    due: next.due.toISOString(),
    stability: Number(next.stability.toFixed(4)),
    difficulty: Number(next.difficulty.toFixed(4)),
    elapsed_days: next.elapsed_days,
    scheduled_days: next.scheduled_days,
    learning_steps: next.learning_steps,
    reps: next.reps,
    lapses: next.lapses,
    state: next.state,
    last_review: next.last_review ? next.last_review.toISOString() : now.toISOString(),
    mastery: 'learning',
    correctCount: record.correctCount + (isSuccess ? 1 : 0),
    mistakeCount: record.mistakeCount + (rating === 1 ? 1 : 0),
  };

  updated.mastery = computeMastery(updated);
  return updated;
}

export function formatIntervalId(dueIso: string, now: Date = new Date()): string {
  const diffMs = Math.max(0, new Date(dueIso).getTime() - now.getTime());
  const mins = Math.round(diffMs / 60000);
  if (mins < 1) return '< 1 mnt';
  if (mins < 60) return `${mins} mnt`;
  const hours = Math.round(mins / 60);
  if (hours < 24) return `${hours} jam`;
  const days = Math.round(hours / 24);
  if (days < 30) return `${days} hari`;
  const months = Math.round(days / 30);
  return `${months} bln`;
}

export function previewIntervals(
  record: SrsCardRecord,
  now: Date = new Date(),
): Record<ReviewRating, string> {
  const card = toFsrsCard(record);
  const result = {} as Record<ReviewRating, string>;
  ([1, 2, 3, 4] as ReviewRating[]).forEach((r) => {
    const next = scheduler.next(card, now, RATING_MAP[r]).card;
    result[r] = formatIntervalId(next.due.toISOString(), now);
  });
  return result;
}

export function isCardDue(record: SrsCardRecord, now: Date = new Date()): boolean {
  return new Date(record.due).getTime() <= now.getTime();
}

export function getTroubleCards(cards: Record<string, SrsCardRecord>, limit = 16): SrsCardRecord[] {
  return Object.values(cards)
    .filter((c) => c.mistakeCount > 0 || c.lapses > 0)
    .sort((a, b) => {
      const scoreA = a.mistakeCount * 2 + a.lapses * 3 - a.correctCount * 0.4;
      const scoreB = b.mistakeCount * 2 + b.lapses * 3 - b.correctCount * 0.4;
      return scoreB - scoreA;
    })
    .slice(0, limit);
}

export const MASTERY_LABELS: Record<MasteryLevel, string> = {
  new: 'Baru',
  learning: 'Belajar',
  review: 'Ulasan',
  mastered: 'Dikuasai',
};
