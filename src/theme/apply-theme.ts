import type { Theme } from './theme-types';

export const THEME_STORAGE_KEY = 'ds-theme';

export function applyThemeToDocument(theme: Theme): void {
  document.documentElement.classList.toggle('dark', theme === 'dark');
}

export function readStoredTheme(): Theme | null {
  try {
    const v = localStorage.getItem(THEME_STORAGE_KEY);
    if (v === 'light' || v === 'dark') return v;
  } catch {
    /* ignore */
  }
  return null;
}

export function readSystemTheme(): Theme {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

/**
 * Used by `ThemeProvider` and should match the inline script in `index.html`.
 * When nothing is stored, read `class="dark"` on `<html>` so React matches the script’s decision (system preference).
 */
export function getInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'light';
  const stored = readStoredTheme();
  if (stored) return stored;
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
}
