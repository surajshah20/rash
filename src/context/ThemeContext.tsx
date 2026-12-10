import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { prefersReducedMotion } from '../lib/animations';

export type StudioTheme = 'design' | 'dev';

interface ThemeContextValue {
  theme: StudioTheme;
  isDevMode: boolean;
  toggleTheme: (origin?: { x: number; y: number }) => void;
  setTheme: (next: StudioTheme) => void;
}

const STORAGE_KEY = 'rash-studio-theme';
const ThemeContext = createContext<ThemeContextValue | null>(null);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<StudioTheme>(() => {
    if (typeof window === 'undefined') return 'design';
    const param = new URLSearchParams(window.location.search).get('mode');
    if (param === 'dev' || param === 'dark') return 'dev';
    if (param === 'design' || param === 'light') return 'design';
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === 'dev' ? 'dev' : 'design';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    window.localStorage.setItem(STORAGE_KEY, theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dev' ? '#0B0B0A' : '#F4F3EE');
    }
  }, [theme]);

  const setTheme = useCallback((next: StudioTheme) => {
    setThemeState(next);
  }, []);

  const toggleTheme = useCallback(
    (origin?: { x: number; y: number }) => {
      const next: StudioTheme = theme === 'design' ? 'dev' : 'design';
      const doc = document as Document & {
        startViewTransition?: (cb: () => void) => { finished: Promise<void> };
      };

      if (origin) {
        document.documentElement.style.setProperty('--theme-x', `${origin.x}px`);
        document.documentElement.style.setProperty('--theme-y', `${origin.y}px`);
      }

      if (doc.startViewTransition && !prefersReducedMotion()) {
        doc.startViewTransition(() => {
          document.documentElement.setAttribute('data-theme', next);
          setThemeState(next);
        });
      } else {
        setThemeState(next);
      }
    },
    [theme]
  );

  return (
    <ThemeContext.Provider
      value={{
        theme,
        isDevMode: theme === 'dev',
        toggleTheme,
        setTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used inside ThemeProvider');
  return ctx;
}
