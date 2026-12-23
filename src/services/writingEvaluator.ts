export interface Point2D {
  x: number;
  y: number;
}

export interface StrokeDiagnostic {
  strokeNumber: number;
  score: number;
  directionOk: boolean;
  startDistance: number;
  endDistance: number;
  shapeDistance: number;
  feedbackId: string;
}

export interface WritingEvaluation {
  overallScore: number;
  gradeLabel: 'Sangat Baik' | 'Cukup Baik' | 'Perlu Diperbaiki' | 'Ulangi Latihan';
  expectedStrokes: number;
  drawnStrokes: number;
  centeringScore: number;
  summaryId: string;
  strokeDiagnostics: StrokeDiagnostic[];
  honestNoteId: string;
}

const SAMPLE_COUNT = 24;

function dist(a: Point2D, b: Point2D): number {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

/**
 * Pure SVG path parser supporting KanjiVG commands (M, m, L, l, H, h, V, v, C, c, S, s, Q, q, Z, z)
 * Samples curves into dense polylines in the native 109x109 KanjiVG coordinate space.
 */
export function parseSvgPathToPoints(d: string, curveSteps = 14): Point2D[] {
  const tokens = d.match(/[a-zA-Z]|[-+]?(?:\d*\.\d+|\d+\.?)(?:[eE][-+]?\d+)?/g);
  if (!tokens) return [];

  const points: Point2D[] = [];
  let i = 0;
  let cmd = '';
  let cx = 0;
  let cy = 0;
  let startX = 0;
  let startY = 0;
  let prevCtrlX = 0;
  let prevCtrlY = 0;
  let prevCmd = '';

  const readNum = () => parseFloat(tokens[i++]);
  const isCommand = (t: string) => /^[a-zA-Z]$/.test(t);

  while (i < tokens.length) {
    if (isCommand(tokens[i])) {
      cmd = tokens[i++];
    }

    switch (cmd) {
      case 'M':
      case 'm': {
        const x = readNum();
        const y = readNum();
        cx = cmd === 'm' ? cx + x : x;
        cy = cmd === 'm' ? cy + y : y;
        startX = cx;
        startY = cy;
        points.push({ x: cx, y: cy });
        // Subsequent coordinate pairs after M/m are treated as L/l
        cmd = cmd === 'm' ? 'l' : 'L';
        prevCmd = 'M';
        break;
      }
      case 'L':
      case 'l': {
        const x = readNum();
        const y = readNum();
        const nx = cmd === 'l' ? cx + x : x;
        const ny = cmd === 'l' ? cy + y : y;
        for (let s = 1; s <= 6; s++) {
          const t = s / 6;
          points.push({ x: cx + (nx - cx) * t, y: cy + (ny - cy) * t });
        }
        cx = nx;
        cy = ny;
        prevCmd = 'L';
        break;
      }
      case 'H':
      case 'h': {
        const x = readNum();
        const nx = cmd === 'h' ? cx + x : x;
        for (let s = 1; s <= 4; s++) {
          const t = s / 4;
          points.push({ x: cx + (nx - cx) * t, y: cy });
        }
        cx = nx;
        prevCmd = 'H';
        break;
      }
      case 'V':
      case 'v': {
        const y = readNum();
        const ny = cmd === 'v' ? cy + y : y;
        for (let s = 1; s <= 4; s++) {
          const t = s / 4;
          points.push({ x: cx, y: cy + (ny - cy) * t });
        }
        cy = ny;
        prevCmd = 'V';
        break;
      }
      case 'C':
      case 'c': {
        const x1 = readNum();
        const y1 = readNum();
        const x2 = readNum();
        const y2 = readNum();
        const x = readNum();
        const y = readNum();
        const ax1 = cmd === 'c' ? cx + x1 : x1;
        const ay1 = cmd === 'c' ? cy + y1 : y1;
        const ax2 = cmd === 'c' ? cx + x2 : x2;
        const ay2 = cmd === 'c' ? cy + y2 : y2;
        const ax = cmd === 'c' ? cx + x : x;
        const ay = cmd === 'c' ? cy + y : y;

        for (let s = 1; s <= curveSteps; s++) {
          const t = s / curveSteps;
          const mt = 1 - t;
          const px =
            mt * mt * mt * cx +
            3 * mt * mt * t * ax1 +
            3 * mt * t * t * ax2 +
            t * t * t * ax;
          const py =
            mt * mt * mt * cy +
            3 * mt * mt * t * ay1 +
            3 * mt * t * t * ay2 +
            t * t * t * ay;
          points.push({ x: px, y: py });
        }
        prevCtrlX = ax2;
        prevCtrlY = ay2;
        cx = ax;
        cy = ay;
        prevCmd = 'C';
        break;
      }
      case 'S':
      case 's': {
        const x2 = readNum();
        const y2 = readNum();
        const x = readNum();
        const y = readNum();
        const ax1 = prevCmd === 'C' || prevCmd === 'S' ? 2 * cx - prevCtrlX : cx;
        const ay1 = prevCmd === 'C' || prevCmd === 'S' ? 2 * cy - prevCtrlY : cy;
        const ax2 = cmd === 's' ? cx + x2 : x2;
        const ay2 = cmd === 's' ? cy + y2 : y2;
        const ax = cmd === 's' ? cx + x : x;
        const ay = cmd === 's' ? cy + y : y;

        for (let s = 1; s <= curveSteps; s++) {
          const t = s / curveSteps;
          const mt = 1 - t;
          const px =
            mt * mt * mt * cx +
            3 * mt * mt * t * ax1 +
            3 * mt * t * t * ax2 +
            t * t * t * ax;
          const py =
            mt * mt * mt * cy +
            3 * mt * mt * t * ay1 +
            3 * mt * t * t * ay2 +
            t * t * t * ay;
          points.push({ x: px, y: py });
        }
        prevCtrlX = ax2;
        prevCtrlY = ay2;
        cx = ax;
        cy = ay;
        prevCmd = 'S';
        break;
      }
      case 'Q':
      case 'q': {
        const x1 = readNum();
        const y1 = readNum();
        const x = readNum();
        const y = readNum();
        const ax1 = cmd === 'q' ? cx + x1 : x1;
        const ay1 = cmd === 'q' ? cy + y1 : y1;
        const ax = cmd === 'q' ? cx + x : x;
        const ay = cmd === 'q' ? cy + y : y;
        for (let s = 1; s <= curveSteps; s++) {
          const t = s / curveSteps;
          const mt = 1 - t;
          points.push({
            x: mt * mt * cx + 2 * mt * t * ax1 + t * t * ax,
            y: mt * mt * cy + 2 * mt * t * ay1 + t * t * ay,
          });
        }
        prevCtrlX = ax1;
        prevCtrlY = ay1;
        cx = ax;
        cy = ay;
        prevCmd = 'Q';
        break;
      }
      case 'Z':
      case 'z': {
        points.push({ x: startX, y: startY });
        cx = startX;
        cy = startY;
        prevCmd = 'Z';
        break;
      }
      default: {
        i++;
        break;
      }
    }
  }
  return points;
}

export function resamplePolyline(rawPoints: Point2D[], count = SAMPLE_COUNT): Point2D[] {
  if (rawPoints.length === 0) return [];
  if (rawPoints.length === 1) {
    return Array.from({ length: count }, () => ({ ...rawPoints[0] }));
  }

  let totalLen = 0;
  for (let i = 1; i < rawPoints.length; i++) {
    totalLen += dist(rawPoints[i - 1], rawPoints[i]);
  }
  if (totalLen < 0.001) {
    return Array.from({ length: count }, () => ({ ...rawPoints[0] }));
  }

  const interval = totalLen / (count - 1);
  const resampled: Point2D[] = [{ ...rawPoints[0] }];
  let accumulated = 0;
  let prev = rawPoints[0];

  for (let i = 1; i < rawPoints.length; i++) {
    const curr = rawPoints[i];
    let segLen = dist(prev, curr);

    while (accumulated + segLen >= interval && resampled.length < count) {
      const ratio = (interval - accumulated) / segLen;
      const nx = prev.x + (curr.x - prev.x) * ratio;
      const ny = prev.y + (curr.y - prev.y) * ratio;
      const pt = { x: nx, y: ny };
      resampled.push(pt);
      prev = pt;
      segLen = dist(prev, curr);
      accumulated = 0;
    }
    accumulated += segLen;
    prev = curr;
  }

  while (resampled.length < count) {
    resampled.push({ ...rawPoints[rawPoints.length - 1] });
  }
  return resampled;
}

function directionCosine(a: Point2D[], b: Point2D[]): number {
  const va = { x: a[a.length - 1].x - a[0].x, y: a[a.length - 1].y - a[0].y };
  const vb = { x: b[b.length - 1].x - b[0].x, y: b[b.length - 1].y - b[0].y };
  const lenA = Math.hypot(va.x, va.y);
  const lenB = Math.hypot(vb.x, vb.y);

  // For looped strokes (like あ stroke 3 or の), compare sequential segment tangents instead
  if (lenA < 10 || lenB < 10) {
    let dotSum = 0;
    let validSegments = 0;
    for (let i = 1; i < Math.min(a.length, b.length); i++) {
      const da = { x: a[i].x - a[i - 1].x, y: a[i].y - a[i - 1].y };
      const db = { x: b[i].x - b[i - 1].x, y: b[i].y - b[i - 1].y };
      const la = Math.hypot(da.x, da.y);
      const lb = Math.hypot(db.x, db.y);
      if (la > 0.1 && lb > 0.1) {
        dotSum += (da.x * db.x + da.y * db.y) / (la * lb);
        validSegments++;
      }
    }
    return validSegments > 0 ? dotSum / validSegments : 0.5;
  }

  const endToEndCos = (va.x * vb.x + va.y * vb.y) / (lenA * lenB);

  // Also check tangent progression so curved strokes with wrong direction are detected
  let tangentSum = 0;
  let validSegs = 0;
  for (let i = 1; i < Math.min(a.length, b.length); i++) {
    const da = { x: a[i].x - a[i - 1].x, y: a[i].y - a[i - 1].y };
    const db = { x: b[i].x - b[i - 1].x, y: b[i].y - b[i - 1].y };
    const la = Math.hypot(da.x, da.y);
    const lb = Math.hypot(db.x, db.y);
    if (la > 0.1 && lb > 0.1) {
      tangentSum += (da.x * db.x + da.y * db.y) / (la * lb);
      validSegs++;
    }
  }
  const avgTangent = validSegs > 0 ? tangentSum / validSegs : endToEndCos;
  return endToEndCos * 0.55 + avgTangent * 0.45;
}

export function getStrokeStartAndDirection(pathD: string): {
  start: Point2D;
  end: Point2D;
  angleDeg: number;
} {
  const pts = parseSvgPathToPoints(pathD, 12);
  if (pts.length === 0) {
    return { start: { x: 54.5, y: 54.5 }, end: { x: 54.5, y: 54.5 }, angleDeg: 0 };
  }
  const start = pts[0];
  const next = pts[Math.min(3, pts.length - 1)];
  const end = pts[pts.length - 1];
  const angleDeg = (Math.atan2(next.y - start.y, next.x - start.x) * 180) / Math.PI;
  return { start, end, angleDeg };
}

/**
 * Evaluates user strokes (already normalized to 0..109 coordinate space)
 * against official KanjiVG SVG stroke paths.
 */
export function evaluateHandwriting(
  userStrokes: Point2D[][],
  referencePaths: string[],
): WritingEvaluation {
  const honestNoteId =
    'Penilaian ini membandingkan urutan, arah, titik awal/akhir, dan jarak bentuk terhadap pola KanjiVG. Gunakan sebagai panduan latihan bersama pembandingan visual contoh karakter — bukan pengganti penilaian guru kaligrafi.';

  const expected = referencePaths.length;
  const drawn = userStrokes.length;

  if (drawn === 0) {
    return {
      overallScore: 0,
      gradeLabel: 'Ulangi Latihan',
      expectedStrokes: expected,
      drawnStrokes: 0,
      centeringScore: 0,
      summaryId: 'Kanvas masih kosong. Silakan tulis karakter terlebih dahulu sesuai urutan goresan.',
      strokeDiagnostics: [],
      honestNoteId,
    };
  }

  const refPolylines = referencePaths.map((d) => resamplePolyline(parseSvgPathToPoints(d), SAMPLE_COUNT));
  const userPolylines = userStrokes.map((pts) => resamplePolyline(pts, SAMPLE_COUNT));

  // Evaluate overall character position / centering in 109x109 box
  const allRef = refPolylines.flat();
  const allUser = userPolylines.flat();
  const centroid = (pts: Point2D[]) => ({
    x: pts.reduce((acc, p) => acc + p.x, 0) / Math.max(1, pts.length),
    y: pts.reduce((acc, p) => acc + p.y, 0) / Math.max(1, pts.length),
  });
  const refCenter = centroid(allRef);
  const userCenter = centroid(allUser);
  const centerDelta = dist(refCenter, userCenter);
  const centeringScore = Math.max(0, Math.min(100, Math.round(100 - Math.max(0, centerDelta - 5) * 2.4)));

  const diagnostics: StrokeDiagnostic[] = [];
  const compareCount = Math.min(expected, drawn);

  for (let i = 0; i < compareCount; i++) {
    const refPts = refPolylines[i];
    const usrPts = userPolylines[i];

    const startDist = dist(usrPts[0], refPts[0]);
    const endDist = dist(usrPts[usrPts.length - 1], refPts[refPts.length - 1]);

    let shapeDistSum = 0;
    for (let k = 0; k < SAMPLE_COUNT; k++) {
      shapeDistSum += dist(usrPts[k], refPts[k]);
    }
    const avgShapeDist = shapeDistSum / SAMPLE_COUNT;

    const dirCos = directionCosine(usrPts, refPts);
    const directionOk = dirCos >= 0.25;

    // Weighted subscores (in 109x109 coordinate space, ~12px is comfortable tolerance)
    const startScore = Math.max(0, 100 - Math.max(0, startDist - 6) * 2.5);
    const endScore = Math.max(0, 100 - Math.max(0, endDist - 7) * 2.3);
    const shapeScore = Math.max(0, 100 - Math.max(0, avgShapeDist - 6) * 2.4);
    const dirScore = directionOk ? Math.min(100, Math.round((dirCos + 0.15) * 90)) : 15;

    let strokeScore = Math.round(
      shapeScore * 0.42 + dirScore * 0.28 + startScore * 0.16 + endScore * 0.14,
    );
    if (!directionOk) {
      strokeScore = Math.min(strokeScore, 42);
    }

    let feedbackId = 'Arah dan posisi goresan sudah baik.';
    if (!directionOk) {
      feedbackId = 'Arah goresan tampak terbalik atau menyimpang — putar ulang animasi untuk melihat arah tarikan.';
    } else if (startDist > 22) {
      feedbackId = 'Titik awal goresan agak bergeser dari posisi contoh.';
    } else if (avgShapeDist > 20) {
      feedbackId = 'Bentuk atau panjang goresan masih perlu disesuaikan dengan proporsi contoh.';
    } else if (endDist > 22) {
      feedbackId = 'Titik akhir goresan kurang tepat; perhatikan panjang tarikan.';
    }

    diagnostics.push({
      strokeNumber: i + 1,
      score: Math.max(0, Math.min(100, strokeScore)),
      directionOk,
      startDistance: Math.round(startDist),
      endDistance: Math.round(endDist),
      shapeDistance: Math.round(avgShapeDist),
      feedbackId,
    });
  }

  const avgStrokeScore =
    diagnostics.length > 0
      ? diagnostics.reduce((acc, d) => acc + d.score, 0) / diagnostics.length
      : 0;

  const strokeCountDiff = Math.abs(expected - drawn);
  const countPenalty = strokeCountDiff * 18;
  const overallScore = Math.max(
    0,
    Math.min(100, Math.round(avgStrokeScore * 0.85 + centeringScore * 0.15 - countPenalty)),
  );

  let gradeLabel: WritingEvaluation['gradeLabel'] = 'Ulangi Latihan';
  if (overallScore >= 82 && strokeCountDiff === 0) {
    gradeLabel = 'Sangat Baik';
  } else if (overallScore >= 64 && strokeCountDiff === 0) {
    gradeLabel = 'Cukup Baik';
  } else if (overallScore >= 42) {
    gradeLabel = 'Perlu Diperbaiki';
  }

  let summaryId: string;
  if (strokeCountDiff > 0) {
    summaryId = `Jumlah goresan belum sesuai: Anda menulis ${drawn} goresan, sedangkan karakter ini memiliki ${expected} goresan.`;
  } else if (diagnostics.some((d) => !d.directionOk)) {
    const wrongDirs = diagnostics
      .filter((d) => !d.directionOk)
      .map((d) => `#${d.strokeNumber}`)
      .join(', ');
    summaryId = `Jumlah goresan sudah tepat (${expected}), namun arah goresan ${wrongDirs} tampak berbeda dari panduan.`;
  } else if (overallScore >= 82) {
    summaryId = `Urutan, arah, dan proporsi ${expected} goresan Anda sudah sangat rapi dan seimbang di area kanvas.`;
  } else if (overallScore >= 64) {
    summaryId = `Struktur ${expected} goresan sudah tepat. Aktifkan "Tampilkan Contoh" untuk merapikan proporsi lekukan.`;
  } else {
    summaryId = 'Coba perhatikan lagi titik mulai dan panjang tiap goresan pada mode Terpandu.';
  }

  return {
    overallScore,
    gradeLabel,
    expectedStrokes: expected,
    drawnStrokes: drawn,
    centeringScore,
    summaryId,
    strokeDiagnostics: diagnostics,
    honestNoteId,
  };
}
