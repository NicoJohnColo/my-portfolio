/**
 * Safely reads or updates a single URL query parameter without reloading
 * or discarding the active chapter hash.
 */
export function updateQueryParam(key, value) {
  if (typeof window === 'undefined' || !window.history?.replaceState) return;
  const url = new URL(window.location.href);
  if (value) {
    url.searchParams.set(key, value);
  } else {
    url.searchParams.delete(key);
  }
  window.history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`);
}
