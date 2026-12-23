import React, { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Download,
  Moon,
  Shield,
  Sun,
  Trash2,
  Upload,
  Volume2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { exportProgressJson, validateAndParseImport } from '../services/dataTransfer';
import { STROKE_ATTRIBUTION } from '../data/strokes';
import { COMMON_TIMEZONES, detectDeviceTimeZone, getLocalDateKey } from '../services/dateUtils';
import { CURRENT_SCHEMA_VERSION } from '../services/migration';

const FOCUS_GOAL_PRESETS = [5, 10, 15, 20, 30, 45];
const IDLE_OPTIONS = [
  { value: 0, label: 'Nonaktif (Jangan jeda karena diam)' },
  { value: 5, label: '5 menit tanpa interaksi' },
  { value: 10, label: '10 menit tanpa interaksi (Disarankan)' },
  { value: 15, label: '15 menit tanpa interaksi' },
  { value: 30, label: '30 menit tanpa interaksi' },
];

export const SettingsPage: React.FC = () => {
  const {
    state,
    migratedFromVersion,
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
  const deviceTz = detectDeviceTimeZone();

  useEffect(() => {
    setLastVisited('/pengaturan', 'Pengaturan & Data');
  }, [setLastVisited]);

  const handleExport = () => {
    const json = exportProgressJson(state);
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    // Use user's local calendar date (never UTC toISOString slice)
    const localDate = getLocalDateKey(new Date(), state.settings.timeZone);
    a.download = `kotomichi-progress-${localDate}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMessage({
      kind: 'matcha',
      text: `Cadangan progres v${CURRENT_SCHEMA_VERSION} berhasil diunduh (tanggal lokal ${localDate}).`,
    });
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
          text: `Progres berhasil dipulihkan (${Object.keys(res.data.srsCards).length} kartu SRS, ${res.data.studySessions.length} sesi fokus, ${Object.keys(res.data.writingStats).length} data menulis)${res.migratedFromV1 ? ` — otomatis dimigrasikan dari v1 ke v${CURRENT_SCHEMA_VERSION}` : ''}.`,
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

  const timezoneList = COMMON_TIMEZONES.includes(deviceTz)
    ? COMMON_TIMEZONES
    : [deviceTz, ...COMMON_TIMEZONES];

  return (
    <div className="stack-lg">
      <header className="page-header">
        <div>
          <div className="page-kicker">
            Preferensi, Zona Waktu, Privasi &amp; Cadangan Lokal (Skema v{CURRENT_SCHEMA_VERSION})
          </div>
          <h1>Pengaturan &amp; Pengelolaan Data</h1>
          <p className="page-lead">
            Sesuaikan tema, zona waktu kalender lokal untuk Streak, target fokus harian, pengaturan Koto Focus Timer, pelafalan audio, serta ekspor/impor cadangan JSON yang kompatibel lintas versi.
          </p>
        </div>
      </header>

      {migratedFromVersion !== null && (
        <div className="callout matcha" role="status">
          <CheckCircle2 size={18} color="var(--accent-matcha)" aria-hidden="true" />
          <span style={{ fontSize: '0.86rem' }}>
            Data lama Anda dari KotoMichi v{migratedFromVersion} telah dimigrasikan dengan aman ke v{CURRENT_SCHEMA_VERSION} tanpa menghapus riwayat belajar (cadangan otomatis v1 tersimpan di browser).
          </span>
        </div>
      )}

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
                Klee One (Gaya Buku Tulis)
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
                Matikan jika Anda ingin melatih mata membaca Hiragana &amp; Katakana murni.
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

        {/* Timezone, Streak Target & Focus Timer */}
        <section className="surface stack-md">
          <div className="row-wrap">
            <Clock size={18} color="var(--accent-indigo)" aria-hidden="true" />
            <h2>Zona Waktu, Streak &amp; Koto Focus</h2>
          </div>

          <label className="field">
            <span className="field-label">Zona Waktu Kalender Lokal (Streak &amp; Statistik)</span>
            <select
              className="select"
              value={state.settings.timeZone}
              onChange={(e) => updateSettings({ timeZone: e.target.value })}
            >
              {timezoneList.map((tz) => (
                <option key={tz} value={tz}>
                  {tz === deviceTz ? `${tz} (Perangkat Anda)` : tz}
                </option>
              ))}
            </select>
            <span style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
              Zona waktu perangkat terdeteksi: <strong className="mono">{deviceTz}</strong> · Tanggal lokal hari ini:{' '}
              <strong className="mono">{getLocalDateKey(new Date(), state.settings.timeZone)}</strong>
            </span>
          </label>

          <div className="field">
            <span className="field-label">
              Target Fokus Harian untuk Streak:{' '}
              <strong className="mono">{state.settings.dailyFocusMinutesGoal} menit/hari</strong>
            </span>
            <div className="row-wrap">
              {FOCUS_GOAL_PRESETS.map((m) => (
                <button
                  key={m}
                  type="button"
                  className={`btn btn-sm ${
                    state.settings.dailyFocusMinutesGoal === m ? 'btn-primary' : 'btn-secondary'
                  }`}
                  onClick={() => updateSettings({ dailyFocusMinutesGoal: m })}
                >
                  {m}m
                </button>
              ))}
            </div>
          </div>

          <div className="field">
            <span className="field-label">
              Target Kosakata Harian: <strong className="mono">{state.settings.dailyVocabGoal}</strong> kata/hari
            </span>
            <input
              type="range"
              min={5}
              max={30}
              step={5}
              value={state.settings.dailyVocabGoal}
              onChange={(e) => updateSettings({ dailyVocabGoal: Number(e.target.value) })}
            />
          </div>

          <label className="row-between" style={{ cursor: 'pointer' }}>
            <div>
              <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>Jeda Timer Otomatis Saat Tab Tersembunyi</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                Menjaga waktu fokus tetap akurat (tidak menghitung waktu di background).
              </div>
            </div>
            <input
              type="checkbox"
              checked={state.settings.pauseOnHiddenTab}
              onChange={(e) => updateSettings({ pauseOnHiddenTab: e.target.checked })}
              style={{ width: 20, height: 20 }}
            />
          </label>

          <label className="field">
            <span className="field-label">Deteksi Diam (Idle Auto-Pause)</span>
            <select
              className="select"
              value={state.settings.timerIdleMinutes}
              onChange={(e) => updateSettings({ timerIdleMinutes: Number(e.target.value) })}
            >
              {IDLE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </label>
        </section>
      </div>

      {/* Audio & Daily Action Goal */}
      <section className="surface stack-md">
        <h2>Audio Pelafalan &amp; Target Aksi</h2>
        <div className="two-col-grid">
          <div className="stack-md">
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
          </div>

          <div className="stack-md">
            <label className="row-between" style={{ cursor: 'pointer' }}>
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>Efek Bunyi Umpan Balik Ringan</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                  Nada singkat offline saat menjawab kuis atau menyelesaikan sesi timer.
                </div>
              </div>
              <input
                type="checkbox"
                checked={state.settings.uiSoundEffects}
                onChange={(e) => updateSettings({ uiSoundEffects: e.target.checked })}
                style={{ width: 20, height: 20 }}
              />
            </label>

            <div className="field">
              <span className="field-label">
                Target Aksi Harian (Ulasan/Kuis/Tulis):{' '}
                <strong className="mono">{state.settings.dailyGoal}</strong> aksi/hari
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
                <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>Tampilkan Panel Streak di Beranda</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                  Dapat dimatikan kapan saja tanpa menghapus riwayat belajar Anda.
                </div>
              </div>
              <input
                type="checkbox"
                checked={state.settings.showConsistency}
                onChange={(e) => updateSettings({ showConsistency: e.target.checked })}
                style={{ width: 20, height: 20 }}
              />
            </label>
          </div>
        </div>
      </section>

      {/* Local Data Management & Privacy */}
      <section className="surface stack-md">
        <div className="row-wrap">
          <Shield size={19} color="var(--accent-indigo)" aria-hidden="true" />
          <h2>Privasi &amp; Pengelolaan Data Lokal (Export / Import)</h2>
        </div>
        <p style={{ fontSize: '0.9rem', color: 'var(--ink-secondary)' }}>
          KotoMichi bekerja <strong>100% local-first</strong> menggunakan IndexedDB browser Anda. Tidak ada akun wajib, tidak ada pelacak iklan, dan file impor divalidasi ketat (batas 2 MB, proteksi prototype pollution, dan kompatibel penuh dengan cadangan v1 maupun v2).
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
        <h2>Atribusi Lisensi &amp; Sumber Data Resmi</h2>
        <ul
          style={{
            margin: 0,
            paddingLeft: 20,
            display: 'flex',
            flexDirection: 'column',
            gap: 6,
            fontSize: '0.86rem',
            color: 'var(--ink-secondary)',
            overflowWrap: 'anywhere',
          }}
        >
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
            <strong>Sumber Materi Bahasa &amp; Budaya:</strong> The Japan Foundation (IRODORI), NHK WORLD-JAPAN, JNTO, JASSO (Job Hunting Guide 2027), MOFA, Japan Meteorological Agency (JMA), Tokyo Metropolitan Government (Tokyo Bousai), Ministry of Health, Labour and Welfare (MHLW), City of Yokohama, dan Shibuya City.
          </li>
        </ul>
      </section>
    </div>
  );
};
