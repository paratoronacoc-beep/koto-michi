import { describe, expect, it } from 'vitest';
import { createInitialCard, getTroubleCards, isCardDue, previewIntervals, reviewCard } from '../services/srs';
import { evaluateHandwriting, parseSvgPathToPoints } from '../services/writingEvaluator';
import { exportProgressJson, validateAndParseImport } from '../services/dataTransfer';
import { createDefaultProgressState } from '../services/storage';
import { getStrokeData } from '../data/strokes';

describe('FSRS Spaced Repetition Service', () => {
  it('progresses card state from new -> learning/review -> mastered over spaced reviews', () => {
    const t0 = new Date('2026-12-23T08:00:00.000Z');
    let card = createInitialCard('h-a', 'hiragana', t0);
    expect(card.mastery).toBe('new');
    expect(isCardDue(card, t0)).toBe(true);

    // First review: Good
    card = reviewCard(card, 3, t0);
    expect(card.reps).toBe(1);
    expect(card.correctCount).toBe(1);
    expect(['learning', 'review']).toContain(card.mastery);

    // Simulate subsequent spaced "Easy" reviews until mastered
    let cursor = new Date(card.due);
    for (let i = 0; i < 4; i++) {
      card = reviewCard(card, 4, cursor);
      cursor = new Date(card.due);
    }
    expect(card.mastery).toBe('mastered');
    expect(card.stability).toBeGreaterThanOrEqual(14);
  });

  it('tracks mistakes and ranks trouble cards higher after Again ratings', () => {
    const now = new Date('2026-12-23T08:00:00.000Z');
    const c1 = reviewCard(createInitialCard('k-shi', 'katakana', now), 1, now);
    const c2 = reviewCard(createInitialCard('k-a', 'katakana', now), 4, now);
    const trouble = getTroubleCards({ 'k-shi': c1, 'k-a': c2 });
    expect(trouble.map((c) => c.itemId)).toEqual(['k-shi']);

    const previews = previewIntervals(c1, now);
    expect(previews[1]).toBeTruthy();
    expect(previews[4]).toBeTruthy();
  });
});

describe('KanjiVG Geometric Handwriting Evaluator', () => {
  it('scores an accurately traced KanjiVG character highly (Sangat Baik)', () => {
    const data = getStrokeData('ア')!;
    const perfectUserStrokes = data.strokes.map((d) => parseSvgPathToPoints(d, 16));
    const result = evaluateHandwriting(perfectUserStrokes, data.strokes);

    expect(result.overallScore).toBeGreaterThanOrEqual(90);
    expect(result.gradeLabel).toBe('Sangat Baik');
    expect(result.strokeDiagnostics.every((d) => d.directionOk)).toBe(true);
  });

  it('detects reversed stroke direction and penalizes it honestly', () => {
    const data = getStrokeData('ア')!;
    const reversedStrokes = data.strokes.map((d) => parseSvgPathToPoints(d, 16).reverse());
    const result = evaluateHandwriting(reversedStrokes, data.strokes);

    expect(result.strokeDiagnostics.some((d) => !d.directionOk)).toBe(true);
    expect(result.overallScore).toBeLessThan(65);
  });

  it('reports mismatch when stroke count is wrong or canvas is empty', () => {
    const data = getStrokeData('あ')!; // 3 strokes
    const emptyRes = evaluateHandwriting([], data.strokes);
    expect(emptyRes.overallScore).toBe(0);

    const onlyOneStroke = [parseSvgPathToPoints(data.strokes[0], 12)];
    const partialRes = evaluateHandwriting(onlyOneStroke, data.strokes);
    expect(partialRes.drawnStrokes).toBe(1);
    expect(partialRes.expectedStrokes).toBe(3);
    expect(partialRes.summaryId).toContain('Jumlah goresan belum sesuai');
  });
});

describe('Data Transfer Security & Validation', () => {
  it('exports and re-imports valid progress cleanly', () => {
    const base = createDefaultProgressState();
    base.totalXp = 250;
    base.srsCards['h-a'] = createInitialCard('h-a', 'hiragana');
    const json = exportProgressJson(base);

    const imported = validateAndParseImport(json);
    expect(imported.ok).toBe(true);
    expect(imported.data?.totalXp).toBe(250);
    expect(imported.data?.srsCards['h-a']).toBeDefined();
  });

  it('rejects malformed JSON, oversized payloads, and prototype pollution payloads', () => {
    expect(validateAndParseImport('{invalid').ok).toBe(false);
    expect(validateAndParseImport('').ok).toBe(false);

    const oversized = 'a'.repeat(2 * 1024 * 1024 + 50);
    expect(validateAndParseImport(oversized).ok).toBe(false);

    const protoAttack = '{"app":"kotomichi","data":{"__proto__":{"polluted":true}}}';
    expect(validateAndParseImport(protoAttack).ok).toBe(false);

    const foreignApp = '{"app":"other-app","data":{}}';
    expect(validateAndParseImport(foreignApp).ok).toBe(false);
  });
});
