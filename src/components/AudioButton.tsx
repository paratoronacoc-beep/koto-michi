import React from 'react';
import { Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { speechService } from '../services/speech';

interface AudioButtonProps {
  text: string;
  label?: string;
  compact?: boolean;
  showFullControls?: boolean;
  id?: string;
}

export const AudioButton: React.FC<AudioButtonProps> = ({
  text,
  label = 'Dengarkan',
  compact = false,
  showFullControls = false,
  id,
}) => {
  const { state, speechStatus, speakJapanese, updateSettings } = useApp();

  const handlePlay = () => {
    speakJapanese(text, state.settings.audioRate);
  };

  if (!speechStatus.supported) {
    return (
      <span className="tag" title="Browser ini belum mendukung Web Speech API">
        <VolumeX size={14} aria-hidden="true" />
        Audio tidak didukung browser
      </span>
    );
  }

  if (!state.settings.audioEnabled) {
    return (
      <button
        type="button"
        className="btn btn-ghost btn-sm"
        onClick={() => updateSettings({ audioEnabled: true })}
        title="Audio sedang nonaktif di Pengaturan — klik untuk mengaktifkan"
      >
        <VolumeX size={15} aria-hidden="true" />
        {!compact && <span>Aktifkan Audio</span>}
      </button>
    );
  }

  if (!showFullControls) {
    return (
      <button
        id={id}
        type="button"
        className={compact ? 'btn btn-secondary btn-icon' : 'btn btn-secondary btn-sm'}
        onClick={handlePlay}
        aria-label={`Putar pelafalan bahasa Jepang: ${text}`}
        title={
          speechStatus.hasJapaneseVoice
            ? `Putar (${speechStatus.selectedVoiceName})`
            : 'Putar pelafalan (memakai suara bawaan sistem ja-JP)'
        }
      >
        <Volume2 size={16} aria-hidden="true" />
        {!compact && <span>{label}</span>}
      </button>
    );
  }

  return (
    <div className="row-wrap" role="group" aria-label="Kontrol Audio Pelafalan">
      <button
        id={id}
        type="button"
        className="btn btn-secondary btn-sm"
        onClick={handlePlay}
        aria-label={`Putar: ${text}`}
      >
        <Play size={14} aria-hidden="true" />
        <span>{label}</span>
      </button>

      {speechStatus.speaking && !speechStatus.paused && (
        <button
          type="button"
          className="btn btn-ghost btn-sm"
          onClick={() => speechService.pause()}
          aria-label="Jeda audio"
        >
          <Pause size={14} aria-hidden="true" />
          <span>Jeda</span>
        </button>
      )}

      {speechStatus.paused && (
        <button
          type="button"
          className="btn btn-ghost btn-sm"
          onClick={() => speechService.resume()}
          aria-label="Lanjutkan audio"
        >
          <Play size={14} aria-hidden="true" />
          <span>Lanjut</span>
        </button>
      )}

      <button
        type="button"
        className="btn btn-ghost btn-sm"
        onClick={handlePlay}
        aria-label="Putar ulang"
      >
        <RotateCcw size={14} aria-hidden="true" />
        <span>Ulang</span>
      </button>

      <label className="row-wrap" style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
        <span className="sr-only">Kecepatan audio</span>
        <select
          className="select"
          style={{ minHeight: 34, padding: '4px 8px', fontSize: '0.78rem' }}
          value={state.settings.audioRate}
          onChange={(e) => updateSettings({ audioRate: Number(e.target.value) })}
          aria-label="Kecepatan pelafalan"
        >
          <option value={0.65}>0.65× Lambat</option>
          <option value={0.85}>0.85× Belajar</option>
          <option value={1}>1.0× Normal</option>
          <option value={1.15}>1.15× Cepat</option>
        </select>
      </label>
    </div>
  );
};
