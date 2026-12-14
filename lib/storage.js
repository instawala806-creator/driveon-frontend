/* -------------------------------------------------------------------------
 * DriveOn — localStorage persistence for the frontend demo.
 * Every function is SSR-safe and never throws: if storage is unavailable
 * (private mode, quota, disabled cookies) we fall back to the seed data.
 * ---------------------------------------------------------------------- */

export const STORAGE_KEYS = {
  cars: "driveon.cars.v1",
  bookings: "driveon.bookings.v1",
  reviews: "driveon.reviews.v1",
  settings: "driveon.settings.v1",
  search: "driveon.search.v1",
  draft: "driveon.booking-draft.v1",
  session: "driveon.session.v1",
};

const isBrowser = () =>
  typeof window !== "undefined" && typeof window.localStorage !== "undefined";

export function readStore(key, fallback) {
  if (!isBrowser()) return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) return fallback;
    const parsed = JSON.parse(raw);
    return parsed === null || parsed === undefined ? fallback : parsed;
  } catch {
    return fallback;
  }
}

export function writeStore(key, value) {
  if (!isBrowser()) return false;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    window.dispatchEvent(new CustomEvent("driveon:store", { detail: { key } }));
    return true;
  } catch {
    return false;
  }
}

export function clearStore(key) {
  if (!isBrowser()) return false;
  try {
    window.localStorage.removeItem(key);
    window.dispatchEvent(new CustomEvent("driveon:store", { detail: { key } }));
    return true;
  } catch {
    return false;
  }
}

export function resetDemoData() {
  Object.values(STORAGE_KEYS).forEach(clearStore);
}
