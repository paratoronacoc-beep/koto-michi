/**
 * Timezone-safe Local Calendar Date Utilities for KotoMichi V2.
 * Never derives local calendar days from UTC `toISOString().slice(0, 10)`.
 */

export const COMMON_TIMEZONES = [
  'Asia/Jakarta',
  'Asia/Makassar',
  'Asia/Jayapura',
  'Asia/Tokyo',
  'Asia/Singapore',
  'Asia/Kuala_Lumpur',
  'Asia/Seoul',
  'Australia/Sydney',
  'Europe/London',
  'America/New_York',
  'America/Los_Angeles',
  'UTC',
];

export function detectDeviceTimeZone(): string {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (tz && isValidTimeZone(tz)) return tz;
  } catch {
    // Fallback below
  }
  return 'Asia/Jakarta';
}

export function isValidTimeZone(tz: string): boolean {
  if (!tz || typeof tz !== 'string') return false;
  try {
    Intl.DateTimeFormat('en-US', { timeZone: tz }).format(new Date());
    return true;
  } catch {
    return false;
  }
}

/**
 * Formats an instant into `YYYY-MM-DD` in the user's explicit IANA timezone.
 */
export function getLocalDateKey(date: Date | number = new Date(), timeZone?: string): string {
  const tz = timeZone && isValidTimeZone(timeZone) ? timeZone : detectDeviceTimeZone();
  const d = typeof date === 'number' ? new Date(date) : date;
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: tz,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(d);

  const year = parts.find((p) => p.type === 'year')?.value ?? '1970';
  const month = parts.find((p) => p.type === 'month')?.value ?? '01';
  const day = parts.find((p) => p.type === 'day')?.value ?? '01';
  return `${year}-${month}-${day}`;
}

/**
 * Pure calendar arithmetic on YYYY-MM-DD keys (immune to DST or local browser offset drift).
 */
export function addDaysToDateKey(dateKey: string, deltaDays: number): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  const utcDate = new Date(Date.UTC(y, m - 1, d + deltaDays));
  const ny = utcDate.getUTCFullYear();
  const nm = String(utcDate.getUTCMonth() + 1).padStart(2, '0');
  const nd = String(utcDate.getUTCDate()).padStart(2, '0');
  return `${ny}-${nm}-${nd}`;
}

/**
 * Day of week for a YYYY-MM-DD key: 0 = Sunday, 1 = Monday, ..., 6 = Saturday.
 */
export function getDayOfWeekForKey(dateKey: string): number {
  const [y, m, d] = dateKey.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay();
}

const WEEKDAY_NAMES_ID = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
const WEEKDAY_SHORT_ID = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
const MONTH_NAMES_ID = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
];

export function getWeekdayNameId(dateKey: string): string {
  return WEEKDAY_NAMES_ID[getDayOfWeekForKey(dateKey)];
}

export function getWeekdayShortId(dateKey: string): string {
  return WEEKDAY_SHORT_ID[getDayOfWeekForKey(dateKey)];
}

export function formatDateKeyId(dateKey: string): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  return `${d} ${MONTH_NAMES_ID[(m - 1) % 12]} ${y}`;
}

/**
 * Returns the 7 local YYYY-MM-DD keys of the ISO week (Monday -> Sunday) containing `todayKey`.
 */
export function getCurrentWeekKeys(todayKey: string): string[] {
  const dow = getDayOfWeekForKey(todayKey); // 0=Sun..6=Sat
  const offsetFromMonday = dow === 0 ? -6 : 1 - dow;
  const monday = addDaysToDateKey(todayKey, offsetFromMonday);
  return Array.from({ length: 7 }, (_, i) => addDaysToDateKey(monday, i));
}

/**
 * Returns YYYY-MM prefix for monthly filtering/reset checks.
 */
export function getMonthPrefix(dateKey: string): string {
  return dateKey.slice(0, 7);
}

/**
 * Returns all calendar dates (YYYY-MM-DD) for the month containing `dateKey`.
 */
export function getMonthDateKeys(dateKey: string): string[] {
  const [y, m] = dateKey.split('-').map(Number);
  const daysInMonth = new Date(Date.UTC(y, m, 0)).getUTCDate();
  const prefix = `${y}-${String(m).padStart(2, '0')}`;
  return Array.from({ length: daysInMonth }, (_, i) => `${prefix}-${String(i + 1).padStart(2, '0')}`);
}

/**
 * Returns last N local calendar date keys ending with `todayKey` (oldest -> newest).
 */
export function getLastNDaysKeys(todayKey: string, count: number): string[] {
  return Array.from({ length: count }, (_, i) => addDaysToDateKey(todayKey, -(count - 1 - i)));
}

/**
 * Formats seconds cleanly into Indonesian hours/minutes (e.g., "2j 15m", "45m", "30 dtk").
 */
export function formatDurationId(totalSeconds: number): string {
  const safe = Math.max(0, Math.round(totalSeconds));
  if (safe < 60) return `${safe} dtk`;
  const totalMinutes = Math.floor(safe / 60);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  if (hours === 0) return `${minutes}m`;
  if (minutes === 0) return `${hours}j`;
  return `${hours}j ${minutes}m`;
}
