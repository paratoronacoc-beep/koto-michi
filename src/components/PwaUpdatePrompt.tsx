import React from 'react';
import { RefreshCw, WifiOff, X } from 'lucide-react';
import { useRegisterSW } from 'virtual:pwa-register/react';
import { useApp } from '../context/AppContext';

export const PwaUpdatePrompt: React.FC = () => {
  const { isOnline } = useApp();
  const {
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW();

  return (
    <>
      {!isOnline && (
        <div className="status-banner offline" role="status" aria-live="polite">
          <div className="row-wrap">
            <WifiOff size={16} aria-hidden="true" />
            <span>
              Mode Offline aktif — seluruh materi Kana, Writing Lab, Kosakata, Percakapan, Budaya, dan progres lokal tetap berfungsi.
            </span>
          </div>
        </div>
      )}

      {needRefresh && (
        <div className="status-banner" role="alert">
          <div className="row-wrap">
            <RefreshCw size={16} aria-hidden="true" />
            <span>Versi terbaru KotoMichi tersedia. Muat ulang untuk pembaruan materi dan fitur.</span>
          </div>
          <div className="row-wrap">
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => updateServiceWorker(true)}
            >
              Perbarui Sekarang
            </button>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              style={{ color: '#ffffff' }}
              onClick={() => setNeedRefresh(false)}
              aria-label="Tutup pemberitahuan"
            >
              <X size={16} aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </>
  );
};
