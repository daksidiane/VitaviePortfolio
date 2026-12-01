/** Vite `base` (always ends with `/`). */
export const BASE_URL = import.meta.env.BASE_URL || '/'

/**
 * Prefix a root-absolute site path with Vite base (`/VitaviePortfolio/`).
 * Leaves `#`, external URLs, and already-based paths alone.
 * Bare `/assets/...` without base → 404 on this project site.
 */
export function asset(path) {
  if (!path || path === '#') return path
  if (/^(https?:|data:|blob:|mailto:|tel:)/i.test(path)) return path
  if (path.startsWith(BASE_URL)) return path
  /* already rooted under base without duplicate slash */
  if (BASE_URL !== '/' && path.startsWith(BASE_URL.replace(/\/$/, ''))) return path
  const clean = path.startsWith('/') ? path.slice(1) : path
  return `${BASE_URL}${clean}`
}
