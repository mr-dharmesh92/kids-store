const RECENT_KEY = "kidsnest_recent_v1";
const MAX_RECENT = 8;

export function getRecentlyViewedIds() {
  try {
    const raw = localStorage.getItem(RECENT_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function trackRecentlyViewed(productId) {
  if (!productId) return;
  try {
    const existing = getRecentlyViewedIds().filter((id) => id !== productId);
    const next = [productId, ...existing].slice(0, MAX_RECENT);
    localStorage.setItem(RECENT_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage errors in private mode
  }
}
