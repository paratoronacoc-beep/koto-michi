import type { UserProgressState, UserSettings } from '../types';

const DB_NAME = 'kotomichi_db';
const DB_VERSION = 1;
const STORE_NAME = 'state';
const STATE_KEY = 'user_progress_v1';
const LOCAL_STORAGE_KEY = 'kotomichi_progress_v1';

export const DEFAULT_SETTINGS: UserSettings = {
  theme: 'light',
  showRomaji: true,
  audioEnabled: true,
  audioRate: 0.85,
  uiSoundEffects: true,
  dailyGoal: 20,
  showConsistency: true,
  kanaFontStyle: 'kyokasho',
};

export function createDefaultProgressState(): UserProgressState {
  return {
    version: 1,
    srsCards: {},
    writingStats: {},
    completedLessons: [],
    completedCultureQuizzes: {},
    activityLog: {},
    totalXp: 0,
    lastVisited: {
      path: '/hiragana',
      label: 'Hiragana Dasar (あ–お)',
      timestamp: new Date().toISOString(),
    },
    selfIntroDraft: {
      name: 'Budi',
      originCity: 'Jakarta',
      country: 'インドネシア',
      role: 'がくせい',
      hobby: 'おんがくをきくこと',
      reason: 'にほんごがすきだからです',
    },
    settings: { ...DEFAULT_SETTINGS },
  };
}

function openDb(): Promise<IDBDatabase | null> {
  if (typeof indexedDB === 'undefined') {
    return Promise.resolve(null);
  }
  return new Promise((resolve) => {
    try {
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

function mergeWithDefaults(raw: Partial<UserProgressState> | null | undefined): UserProgressState {
  const base = createDefaultProgressState();
  if (!raw || typeof raw !== 'object') return base;
  return {
    ...base,
    ...raw,
    settings: {
      ...base.settings,
      ...(raw.settings && typeof raw.settings === 'object' ? raw.settings : {}),
    },
    selfIntroDraft: {
      ...base.selfIntroDraft,
      ...(raw.selfIntroDraft && typeof raw.selfIntroDraft === 'object' ? raw.selfIntroDraft : {}),
    },
    srsCards: raw.srsCards && typeof raw.srsCards === 'object' ? raw.srsCards : {},
    writingStats: raw.writingStats && typeof raw.writingStats === 'object' ? raw.writingStats : {},
    completedLessons: Array.isArray(raw.completedLessons) ? raw.completedLessons : [],
    completedCultureQuizzes:
      raw.completedCultureQuizzes && typeof raw.completedCultureQuizzes === 'object'
        ? raw.completedCultureQuizzes
        : {},
    activityLog: raw.activityLog && typeof raw.activityLog === 'object' ? raw.activityLog : {},
    totalXp: typeof raw.totalXp === 'number' && Number.isFinite(raw.totalXp) ? raw.totalXp : 0,
  };
}

export async function loadProgressState(): Promise<UserProgressState> {
  const db = await openDb();
  if (db) {
    try {
      const fromIdb = await new Promise<UserProgressState | null>((resolve) => {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const store = tx.objectStore(STORE_NAME);
        const req = store.get(STATE_KEY);
        req.onsuccess = () => resolve((req.result as UserProgressState) ?? null);
        req.onerror = () => resolve(null);
      });
      if (fromIdb) {
        return mergeWithDefaults(fromIdb);
      }
    } catch {
      // Fallback to localStorage below
    }
  }

  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (raw) {
      return mergeWithDefaults(JSON.parse(raw) as Partial<UserProgressState>);
    }
  } catch {
    // Ignore storage read error
  }

  return createDefaultProgressState();
}

export async function saveProgressState(state: UserProgressState): Promise<void> {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota errors in restricted modes
  }

  const db = await openDb();
  if (db) {
    try {
      await new Promise<void>((resolve) => {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        const store = tx.objectStore(STORE_NAME);
        store.put(state, STATE_KEY);
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      });
    } catch {
      // Fallback already persisted in localStorage
    }
  }
}

export async function clearProgressState(): Promise<UserProgressState> {
  const fresh = createDefaultProgressState();
  try {
    localStorage.removeItem(LOCAL_STORAGE_KEY);
  } catch {
    // ignore
  }
  const db = await openDb();
  if (db) {
    try {
      await new Promise<void>((resolve) => {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).delete(STATE_KEY);
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      });
    } catch {
      // ignore
    }
  }
  return fresh;
}

export function getTodayKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}
