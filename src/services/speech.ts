export interface SpeechStatus {
  supported: boolean;
  hasJapaneseVoice: boolean;
  selectedVoiceName: string | null;
  speaking: boolean;
  paused: boolean;
}

class JapaneseSpeechService {
  private lastText = '';
  private lastRate = 0.85;
  private listeners = new Set<() => void>();
  private speaking = false;
  private paused = false;

  constructor() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.addEventListener?.('voiceschanged', () => {
        this.notify();
      });
    }
  }

  subscribe(fn: () => void): () => void {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  private notify() {
    this.listeners.forEach((fn) => fn());
  }

  isSupported(): boolean {
    return typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
  }

  getJapaneseVoice(): SpeechSynthesisVoice | null {
    if (!this.isSupported()) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    const jaVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('ja'));
    if (jaVoices.length === 0) return null;

    // Prefer natural high-quality ja-JP voices when available
    const preferredOrder = ['Google 日本語', 'Kyoko', 'Nanami', 'Haruka', 'O-Ren', 'Otoya', 'Sayaka'];
    for (const pref of preferredOrder) {
      const found = jaVoices.find((v) => v.name.toLowerCase().includes(pref.toLowerCase()));
      if (found) return found;
    }
    return jaVoices.find((v) => v.localService) ?? jaVoices[0];
  }

  getStatus(): SpeechStatus {
    const supported = this.isSupported();
    const voice = this.getJapaneseVoice();
    return {
      supported,
      hasJapaneseVoice: Boolean(voice),
      selectedVoiceName: voice ? `${voice.name} (${voice.lang})` : null,
      speaking: this.speaking,
      paused: this.paused,
    };
  }

  speak(text: string, rate = 0.85): boolean {
    if (!this.isSupported() || !text.trim()) return false;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'ja-JP';
      utterance.rate = Math.max(0.5, Math.min(1.5, rate));
      utterance.pitch = 1.0;

      const voice = this.getJapaneseVoice();
      if (voice) {
        utterance.voice = voice;
      }

      this.lastText = text;
      this.lastRate = utterance.rate;

      utterance.onstart = () => {
        this.speaking = true;
        this.paused = false;
        this.notify();
      };
      utterance.onend = () => {
        this.speaking = false;
        this.paused = false;
        this.notify();
      };
      utterance.onerror = () => {
        this.speaking = false;
        this.paused = false;
        this.notify();
      };

      window.speechSynthesis.speak(utterance);
      return true;
    } catch {
      return false;
    }
  }

  pause() {
    if (!this.isSupported()) return;
    if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
      window.speechSynthesis.pause();
      this.paused = true;
      this.notify();
    }
  }

  resume() {
    if (!this.isSupported()) return;
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
      this.paused = false;
      this.notify();
    }
  }

  stop() {
    if (!this.isSupported()) return;
    window.speechSynthesis.cancel();
    this.speaking = false;
    this.paused = false;
    this.notify();
  }

  replay(rate?: number): boolean {
    if (!this.lastText) return false;
    return this.speak(this.lastText, rate ?? this.lastRate);
  }
}

export const speechService = new JapaneseSpeechService();

// Gentle offline UI chime using Web Audio API (no external mp3 needed)
export function playUiChime(kind: 'correct' | 'wrong' | 'complete', enabled: boolean) {
  if (!enabled || typeof window === 'undefined') return;
  const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return;

  try {
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    if (kind === 'correct') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.setValueAtTime(659.25, now + 0.08);
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
      osc.start(now);
      osc.stop(now + 0.25);
    } else if (kind === 'wrong') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(240, now);
      osc.frequency.setValueAtTime(195, now + 0.1);
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
      osc.start(now);
      osc.stop(now + 0.25);
    } else {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.setValueAtTime(659.25, now + 0.09);
      osc.frequency.setValueAtTime(783.99, now + 0.18);
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
      osc.start(now);
      osc.stop(now + 0.43);
    }

    setTimeout(() => {
      ctx.close().catch(() => {});
    }, 550);
  } catch {
    // Ignore autoplay or audio context errors
  }
}
