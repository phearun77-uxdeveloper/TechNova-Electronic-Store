// Thin wrapper around localStorage so contexts don't repeat try/catch everywhere
// and so the storage backend can be swapped later without touching context code.

export function loadFromStorage(key, fallback) {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch (err) {
    console.warn(`Failed to read "${key}" from localStorage`, err);
    return fallback;
  }
}

export function saveToStorage(key, value) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.warn(`Failed to write "${key}" to localStorage`, err);
  }
}

export const STORAGE_KEYS = {
  CART: "technova.cart",
  WISHLIST: "technova.wishlist",
  SETUP: "technova.setup",
  THEME: "technova.theme",
  PROFILE: "technova.profile",
};
