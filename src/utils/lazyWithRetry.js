import { lazy } from 'react';

const RELOAD_GUARD_PREFIX = 'dextro_lazy_reload_';

/**
 * Wraps React.lazy with 1 immediate retry and a single session-guarded reload
 * if a dynamic import fails (e.g., stale Vite optimizeDeps or updated chunks).
 */
export function lazyWithRetry(importFn, key = 'route') {
  const storageKey = `${RELOAD_GUARD_PREFIX}${key}`;

  return lazy(async () => {
    try {
      const mod = await importFn();
      try {
        window.sessionStorage?.removeItem(storageKey);
      } catch {
        // Ignore sessionStorage restrictions
      }
      return mod;
    } catch {
      try {
        // Retry dynamic import once immediately before considering a reload
        const retryMod = await importFn();
        try {
          window.sessionStorage?.removeItem(storageKey);
        } catch {
          // Ignore
        }
        return retryMod;
      } catch (secondError) {
        try {
          const alreadyReloaded = window.sessionStorage?.getItem(storageKey) === '1';
          if (!alreadyReloaded) {
            window.sessionStorage?.setItem(storageKey, '1');
            window.location.reload();
            // Return pending promise while browser navigates/reloads
            return new Promise(() => {});
          }
          window.sessionStorage?.removeItem(storageKey);
        } catch {
          // Fall through to ErrorBoundary if sessionStorage is unavailable
        }
        throw secondError;
      }
    }
  });
}
