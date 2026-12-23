import React, { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Download,
  Moon,
  Shield,
  Sun,
  Trash2,
  Upload,
  Volume2,
  AlertTriangle,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { exportProgressJson, validateAndParseImport } from '../services/dataTransfer';
import { STROKE_ATTRIBUTION } from '../data/strokes';

export const SettingsPage: React.FC = () => {
  const {
    state,
    speechStatus,
    updateSettings,
    importProgress,
    resetAllProgress,
    speakJapanese,
    setLastVisited,
  } = useApp();

  const [statusMessage, setStatusMessage] = useState<{ kind: 'matcha' | 'vermilion'; text: string } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setLastVisited('/pengaturan', 'Pengaturan & Data');
  }, [setLastVisited]);

  const handleExport = () => {
    const json = exportProgressJson(state);
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `kotomichi-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMessage({ kind: 'matcha', text: 'Cadangan progres berhasil diunduh sebagai file JSON.' });
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const res = validateAndParseImport(text);
      if (!res.ok || !res.data) {
        setStatusMessage({ kind: 'vermilion', text: res.error ?? 'File tidak valid.' });
      } else {
        importProgress(res.data);
        setStatusMessage({
          kind: 'matcha',
          text: `Progres berhasil dipulihkan (${Object.keys(res.data.srsCards).length} kartu SRS, ${Object.keys(res.data.writingStats).length} data menulis).`,
        });
      }
    } catch {
      setStatusMessage({ kind: 'vermilion', text: 'Gagal membaca file cadangan.' });
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleReset = async () => {
    await resetAllProgress();
    setConfirmReset(false);
    setStatusMessage({ kind: 'matcha', text: 'Seluruh data progres lokal telah dihapus bersih.' });
  };

  return (
    <div className="stack-lg">
      <header className="page-header">
        <div>
          <div className="page-kicker">Preferensi, Privasi &amp; Cadangan Lokal</div>
          <h1>Pengaturan &amp; Pengelolaan Data</h1>
          <p className="page-lead">
            Sesuaikan tampilan, tipografi kana, pelafalan audio, target belajar harian, serta ekspor/impor data lokal Anda. Seluruh data tersimpan di perangkat Anda tanpa pelacakan pihak ketiga.
          </p>
        </div>
      </header>

      {statusMessage && (
        <div className={`callout ${statusMessage.kind}`} role="status">
          {statusMessage.kind === 'matcha' ? (
            <CheckCircle2 size={18} color="var(--accent-matcha)" aria-hidden="true" />
          ) : (
            <AlertTriangle size={18} color="var(--accent-vermilion)" aria-hidden="true" />
          )}
          <span>{statusMessage.text}</span>
        </div>
      )}

      <div className="two-col-grid">
        {/* Appearance & Typography */}
        <section className="surface stack-md">
          <h2>Tampilan &amp; Tipografi</h2>

          <div className="field">
            <span className="field-label">Tema Warna</span>
            <div className="segmented">
              <button
                type="button"
                className={`segmented-btn${state.settings.theme === 'light' ? ' active' : ''}`}
                onClick={() => updateSettings({ theme: 'light' })}
              >
                <Sun size={14} style={{ marginRight: 5, verticalAlign: -2 }} aria-hidden="true" />
                Kertas Washi (Terang)
              </button>
              <button
                type="button"
                className={`segmented-btn${state.settings.theme === 'dark' ? ' active' : ''}`}
                onClick={() => updateSettings({ theme: 'dark' })}
              >
                <Moon size={14} style={{ marginRight: 5, verticalAlign: -2 }} aria-hidden="true" />
                Tinta Sumi (Gelap)
              </button>
            </div>
          </div>

          <div className="field">
            <span className="field-label">Gaya Font Karakter Kana</span>
            <div className="segmented">
              <button
                type="button"
                className={`segmented-btn${state.settings.kanaFontStyle === 'kyokasho' ? ' active' : ''}`}
                onClick={() => updateSettings({ kanaFontStyle: 'kyokasho' })}
              >
                Klee One (Gaya Buku Tulis — Disarankan)
              </button>
              <button
                type="button"
                className={`segmented-btn${state.settings.kanaFontStyle === 'gothic' ? ' active' : ''}`}
                onClick={() => updateSettings({ kanaFontStyle: 'gothic' })}
              >
                Noto Sans JP (Cetak Modern)
              </button>
            </div>
            <p style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
              Klee One menampilkan bentuk tulis tangan asli untuk huruf seperti き dan さ.
            </p>
          </div>

          <label className="row-between" style={{ cursor: 'pointer' }}>
            <div>
              <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>Tampilkan Romaji secara default</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                Matikan jika Anda ingin memaksa mata membaca Hiragana &amp; Katakana murni.
              </div>
            </div>
            <input
              type="checkbox"
              checked={state.settings.showRomaji}
              onChange={(e) => updateSettings({ showRomaji: e.target.checked })}
              style={{ width: 20, height: 20 }}
            />
          </label>

          <div className="field">
            <span className="field-label">Bahasa Antarmuka</span>
            <input type="text" className="input" value="Bahasa Indonesia (Utama)" disabled />
          </div>
        </section>

        {/* Audio & Goals */}
        <section className="surface stack-md">
          <h2>Audio Pelafalan &amp; Target Belajar</h2>

          <label className="row-between" style={{ cursor: 'pointer' }}>
            <div>
              <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>Aktifkan Pengucapan Bahasa Jepang</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                Status suara sistem:{' '}
                {speechStatus.hasJapaneseVoice
                  ? `Tersedia (${speechStatus.selectedVoiceName})`
                  : speechStatus.supported
                    ? 'Memakai suara fallback browser (paket suara ja-JP belum terpasang)'
                    : 'Browser tidak mendukung Speech Synthesis'}
              </div>
            </div>
            <input
              type="checkbox"
              checked={state.settings.audioEnabled}
              onChange={(e) => updateSettings({ audioEnabled: e.target.checked })}
              style={{ width: 20, height: 20 }}
            />
          </label>

          <div className="field">
            <span className="field-label">Kecepatan Audio Pelafalan</span>
            <div className="row-wrap">
              <select
                className="select"
                value={state.settings.audioRate}
                onChange={(e) => updateSettings({ audioRate: Number(e.target.value) })}
              >
                <option value={0.65}>0.65× (Sangat Pelan untuk Pemula)</option>
                <option value={0.85}>0.85× (Kecepatan Belajar — Standar)</option>
                <option value={1}>1.0× (Kecepatan Normal)</option>
                <option value={1.15}>1.15× (Sedikit Cepat)</option>
              </select>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => speakJapanese('こんにちは、ことみちへようこそ。')}
              >
                <Volume2 size={15} aria-hidden="true" />
                <span>Uji Suara</span>
              </button>
            </div>
          </div>

          <label className="row-between" style={{ cursor: 'pointer' }}>
            <div>
              <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>Efek Bunyi Umpan Balik Ringan</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                Nada singkat offline saat menjawab kuis atau menyelesaikan latihan.
              </div>
            </div>
            <input
              type="checkbox"
              checked={state.settings.uiSoundEffects}
              onChange={(e) => updateSettings({ uiSoundEffects: e.target.checked })}
              style={{ width: 20, height: 20 }}
            />
          </label>

          <hr className="divider" style={{ margin: '6px 0' }} />

          <div className="field">
            <span className="field-label">
              Target Aksi Harian: <strong className="mono">{state.settings.dailyGoal}</strong> aksi/hari
            </span>
            <input
              type="range"
              min={5}
              max={60}
              step={5}
              value={state.settings.dailyGoal}
              onChange={(e) => updateSettings({ dailyGoal: Number(e.target.value) })}
            />
          </div>

          <label className="row-between" style={{ cursor: 'pointer' }}>
            <div>
              <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>Tampilkan Ritme 7 Hari di Beranda</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                Opsional dan tanpa penalti bila Anda beristirahat.
              </div>
            </div>
            <input
              type="checkbox"
              checked={state.settings.showConsistency}
              onChange={(e) => updateSettings({ showConsistency: e.target.checked })}
              style={{ width: 20, height: 20 }}
            />
          </label>
        </section>
      </div>

      {/* Local Data Management & Privacy */}
      <section className="surface stack-md">
        <div className="row-wrap">
          <Shield size={19} color="var(--accent-indigo)" aria-hidden="true" />
          <h2>Privasi &amp; Pengelolaan Data Lokal (Export / Import)</h2>
        </div>
        <p style={{ fontSize: '0.9rem', color: 'var(--ink-secondary)' }}>
          KotoMichi bekerja <strong>100% local-first</strong> menggunakan IndexedDB browser Anda. Tidak ada akun wajib, tidak ada pelacak iklan, dan file impor divalidasi secara ketat (batas 2 MB &amp; proteksi skema).
        </p>

        <div className="row-wrap">
          <button type="button" className="btn btn-primary" onClick={handleExport}>
            <Download size={16} aria-hidden="true" />
            <span>Ekspor Progres (.json)</span>
          </button>

          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload size={16} aria-hidden="true" />
            <span>Impor Progres (.json)</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleImportFile}
            style={{ display: 'none' }}
            aria-label="Pilih file JSON cadangan KotoMichi"
          />

          {!confirmReset ? (
            <button
              type="button"
              className="btn btn-ghost"
              style={{ color: 'var(--accent-vermilion)', marginLeft: 'auto' }}
              onClick={() => setConfirmReset(true)}
            >
              <Trash2 size={15} aria-hidden="true" />
              <span>Hapus Semua Data Lokal</span>
            </button>
          ) : (
            <div className="row-wrap" style={{ marginLeft: 'auto' }}>
              <span style={{ fontSize: '0.82rem', color: 'var(--accent-vermilion)', fontWeight: 700 }}>
                Yakin hapus seluruh progres?
              </span>
              <button type="button" className="btn btn-vermilion btn-sm" onClick={handleReset}>
                Ya, Hapus Permanen
              </button>
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => setConfirmReset(false)}>
                Batal
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Licensing & Data Attribution */}
      <section className="surface stack-sm">
        <h2>Atribusi Lisensi &amp; Sumber Data</h2>
        <ul style={{ margin: 0, paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 6, fontSize: '0.86rem', color: 'var(--ink-secondary)', overflowWrap: 'anywhere' }}>
          <li>
            <strong>Urutan Goresan (Stroke Order):</strong> {STROKE_ATTRIBUTION.source} — {STROKE_ATTRIBUTION.copyright}. Lisensi:{' '}
            <strong>{STROKE_ATTRIBUTION.license}</strong> ({STROKE_ATTRIBUTION.count} karakter Kana terverifikasi).
          </li>
          <li>
            <strong>Mesin Spaced Repetition:</strong> <code>ts-fsrs</code> (Open Spaced Repetition, Lisensi MIT).
          </li>
          <li>
            <strong>Tipografi:</strong> Plus Jakarta Sans, Noto Sans JP, Klee One, dan JetBrains Mono melalui Google Fonts (SIL Open Font License 1.1).
          </li>
          <li>
            <strong>Sumber Materi Bahasa &amp; Budaya:</strong> The Japan Foundation (IRODORI), NHK WORLD-JAPAN (Easy Japanese), JNTO, JASSO (Job Hunting Guide 2027), MOFA, Tokyo Metropolitan Government (Tokyo Bousai), City of Yokohama, dan Shibuya City.
          </li>
        </ul>
      </section>
    </div>
  );
};
