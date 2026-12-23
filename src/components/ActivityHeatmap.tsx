import React, { useMemo, useState } from 'react';
import { formatDateKeyId } from '../services/dateUtils';
import type { DayFocusSummary } from '../services/streak';

interface ActivityHeatmapProps {
  days: DayFocusSummary[];
  targetMinutes: number;
  title?: string;
}

const INTENSITY_LABELS: Record<0 | 1 | 2 | 3, string> = {
  0: 'Tidak belajar',
  1: 'Belajar sebentar',
  2: 'Target tercapai',
  3: 'Melebihi target (≥150%)',
};

export const ActivityHeatmap: React.FC<ActivityHeatmapProps> = ({
  days,
  targetMinutes,
  title = 'Peta Aktivitas Belajar (12 Minggu Terakhir)',
}) => {
  const [selectedDay, setSelectedDay] = useState<DayFocusSummary | null>(null);

  // Organize flat list into weekly columns of 7 days for GitHub-style contribution layout
  const weeks = useMemo(() => {
    const cols: DayFocusSummary[][] = [];
    for (let i = 0; i < days.length; i += 7) {
      cols.push(days.slice(i, i + 7));
    }
    return cols;
  }, [days]);

  const activeInfo = selectedDay ?? days[days.length - 1] ?? null;

  return (
    <div className="stack-md">
      <div className="row-between" style={{ flexWrap: 'wrap' }}>
        <div>
          <h3>{title}</h3>
          <p style={{ fontSize: '0.8rem', color: 'var(--ink-secondary)', marginTop: 2 }}>
            Target harian: <strong>{targetMinutes} menit</strong>. Klik kotak tanggal untuk melihat rincian waktu.
          </p>
        </div>

        <div className="row-wrap" style={{ fontSize: '0.72rem', color: 'var(--ink-muted)' }}>
          <span>Kurang</span>
          {([0, 1, 2, 3] as const).map((lvl) => (
            <span
              key={lvl}
              className={`heatmap-cell heatmap-lvl-${lvl}`}
              style={{ width: 13, height: 13, display: 'inline-block' }}
              title={INTENSITY_LABELS[lvl]}
            />
          ))}
          <span>Lebih</span>
        </div>
      </div>

      <div style={{ overflowX: 'auto', maxWidth: '100%', paddingBottom: 4 }}>
        <div
          className="heatmap-grid"
          role="grid"
          aria-label="Heatmap aktivitas belajar harian"
          style={{
            display: 'grid',
            gridAutoFlow: 'column',
            gridTemplateRows: 'repeat(7, 15px)',
            gridAutoColumns: '15px',
            gap: 4,
            width: 'max-content',
          }}
        >
          {weeks.flat().map((day) => {
            const isSelected = activeInfo?.dateKey === day.dateKey;
            return (
              <button
                key={day.dateKey}
                type="button"
                className={`heatmap-cell heatmap-lvl-${day.intensity}${isSelected ? ' selected' : ''}`}
                onClick={() => setSelectedDay(day)}
                title={`${formatDateKeyId(day.dateKey)} — ${day.focusedMinutes} menit (${INTENSITY_LABELS[day.intensity]})`}
                aria-label={`${formatDateKeyId(day.dateKey)}: ${day.focusedMinutes} menit, ${INTENSITY_LABELS[day.intensity]}`}
              />
            );
          })}
        </div>
      </div>

      {activeInfo && (
        <div className="surface-subtle row-between" style={{ fontSize: '0.82rem', flexWrap: 'wrap' }}>
          <span>
            <strong>{formatDateKeyId(activeInfo.dateKey)}</strong> —{' '}
            <span className="mono">{activeInfo.focusedMinutes} menit</span> fokus
          </span>
          <span
            className={`tag ${
              activeInfo.intensity >= 2 ? 'tag-matcha' : activeInfo.intensity === 1 ? 'tag-amber' : ''
            }`}
          >
            {INTENSITY_LABELS[activeInfo.intensity]}
          </span>
        </div>
      )}
    </div>
  );
};
