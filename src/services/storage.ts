import type { UserProgressState } from '../types';
import { getLocalDateKey } from './dateUtils';
import {
  createDefaultProgressState,
  createDefaultSettings,
  migrateProgressState,
} from './migration';

const DB_NAME = 'kotomichi_db';
const DB_VERSION = 1;
const STORE_NAME = 'state';
const STATE_KEY = 'user_progress_v1'; // Kept same key so existing V1 users migrate seamlessly in-place!
const LOCAL_STORAGE_KEY = 'kotomichi_progress_v1';

export const DEFAULT_SETTINGS = createDefaultSettings();
export { createDefaultProgressState };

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

export async function loadProgressState(): Promise<{
  state: UserProgressState;
  migratedFromVersion: number | null;
}> {
  const db = await openDb();
  if (db) {
    try {
      const fromIdb = await new Promise<Partial<UserProgressState> | null>((resolve) => {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const store = tx.objectStore(STORE_NAME);
        const req = store.get(STATE_KEY);
        req.onsuccess = () => resolve((req.result as Partial<UserProgressState>) ?? null);
        req.onerror = () => resolve(null);
      });
      if (fromIdb) {
        const migrated = migrateProgressState(fromIdb, { saveBackupToStorage: true });
        return { state: migrated.state, migratedFromVersion: migrated.migratedFromVersion };
      }
    } catch {
      // Fallback to localStorage below
    }
  }

  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<UserProgressState>;
      const migrated = migrateProgressState(parsed, { saveBackupToStorage: true });
      return { state: migrated.state, migratedFromVersion: migrated.migratedFromVersion };
    }
  } catch {
    // Ignore storage read error
  }

  return { state: createDefaultProgressState(), migratedFromVersion: null };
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

export function getTodayKey(date: Date = new Date(), timeZone?: string): string {
  return getLocalDateKey(date, timeZone);
}
