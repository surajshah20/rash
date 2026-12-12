import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useTheme } from '../context/ThemeContext';

type CalComponentType = React.ComponentType<{
  calLink: string;
  namespace?: string;
  config?: Record<string, string>;
  style?: React.CSSProperties;
}>;

type CalModule = typeof import('@calcom/embed-react');

let calModulePromise: Promise<CalModule> | null = null;

/**
 * Preload @calcom/embed-react on idle, hover, or focus so opening "Book a call" is instant.
 */
export function preloadCalEmbed(): Promise<CalModule> {
  if (!calModulePromise) {
    calModulePromise = import('@calcom/embed-react');
  }
  return calModulePromise;
}

interface CalBookingPanelProps {
  calLink: string;
}

const CAL_CSS_VARS_PER_THEME = {
  light: {
    'cal-brand': '#0E3B2A',
    'cal-brand-emphasis': '#175B41',
    'cal-brand-text': '#F4F3EE',
    'cal-bg': '#FFFFFF',
    'cal-bg-emphasis': '#F4F3EE',
    'cal-border-subtle': 'rgba(11, 11, 10, 0.10)',
  },
  dark: {
    'cal-brand': '#0E3B2A',
    'cal-brand-emphasis': '#175B41',
    'cal-brand-text': '#F4F3EE',
    'cal-bg': '#171715',
    'cal-bg-emphasis': '#1F1F1C',
    'cal-border-subtle': 'rgba(244, 243, 238, 0.12)',
  },
};

export const CalBookingPanel: React.FC<CalBookingPanelProps> = ({ calLink }) => {
  const { isDevMode } = useTheme();
  const calTheme: 'dark' | 'light' = isDevMode ? 'dark' : 'light';
  const calThemeRef = useRef<'dark' | 'light'>(calTheme);
  calThemeRef.current = calTheme;

  const calApiRef = useRef<((...args: unknown[]) => void) | null>(null);
  const [CalComponent, setCalComponent] = useState<CalComponentType | null>(null);
  const [isReady, setIsReady] = useState(false);
  const [loadFailed, setLoadFailed] = useState(false);

  // Keep config object identity stable so theme changes never remount @calcom/embed-react
  const staticConfig = useMemo(() => ({ layout: 'month_view' }), []);

  const applyCalUi = (calFn: (...args: unknown[]) => void, nextTheme: 'dark' | 'light') => {
    calFn('ui', {
      theme: nextTheme,
      cssVarsPerTheme: CAL_CSS_VARS_PER_THEME,
      hideEventTypeDetails: true,
      layout: 'month_view',
    });
  };

  // Load @calcom/embed-react when this panel is mounted (only after "Book a call" is needed)
  useEffect(() => {
    if (!calLink) return;
    let cancelled = false;

    const failTimer = window.setTimeout(() => {
      if (!cancelled && !calApiRef.current) {
        setLoadFailed(true);
      }
    }, 10000);

    const readyFallbackTimer = window.setTimeout(() => {
      if (!cancelled && calApiRef.current) {
        setIsReady(true);
      }
    }, 6000);

    (async () => {
      try {
        const mod = await preloadCalEmbed();
        if (cancelled) return;
        setCalComponent(() => mod.default as CalComponentType);

        const cal = await mod.getCalApi({ namespace: 'rash-intro' });
        if (cancelled) return;
        window.clearTimeout(failTimer);

        const calFn = cal as (...args: unknown[]) => void;
        calApiRef.current = calFn;

        applyCalUi(calFn, calThemeRef.current);

        calFn('on', {
          action: 'linkReady',
          callback: () => {
            if (!cancelled) {
              window.clearTimeout(readyFallbackTimer);
              applyCalUi(calFn, calThemeRef.current);
              setIsReady(true);
            }
          },
        });
      } catch {
        window.clearTimeout(failTimer);
        window.clearTimeout(readyFallbackTimer);
        if (!cancelled) setLoadFailed(true);
      }
    })();

    return () => {
      cancelled = true;
      window.clearTimeout(failTimer);
      window.clearTimeout(readyFallbackTimer);
    };
  }, [calLink]);

  // Sync Cal.com theme in-place via cal('ui', ...) whenever theme context changes
  useEffect(() => {
    if (!calApiRef.current) return;
    try {
      applyCalUi(calApiRef.current, calTheme);
    } catch {
      // Ignore if embed not ready yet; linkReady will apply calThemeRef.current
    }
  }, [calTheme]);

  if (!calLink) return null;

  return (
    <div className="w-full flex flex-col">
      {/* Studio summary line replacing Cal's built-in event details header */}
      <p
        className="font-mono-label text-xs pb-4 shrink-0"
        style={{ color: 'var(--fg-muted)' }}
      >
        RASH intro call · 30 min · Google Meet · your local time zone
      </p>

      {loadFailed ? (
        <div className="h-[570px] flex flex-col items-center justify-center gap-3 p-6 text-center">
          <p className="text-base" style={{ color: 'var(--fg-muted)' }}>
            The inline calendar could not be loaded here.
          </p>
          <a
            href={`https://cal.com/${calLink}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-base font-semibold underline underline-offset-4 hover:opacity-75"
            style={{ color: 'var(--fg)' }}
          >
            Book on Cal.com
          </a>
        </div>
      ) : (
        <div className="relative w-full">
          {!isReady && (
            <div
              aria-hidden="true"
              className="h-[570px] w-full flex flex-col gap-5 animate-pulse pt-1"
              style={{ backgroundColor: 'var(--bg-card)' }}
            >
              {/* Month & navigation skeleton */}
              <div className="flex items-center justify-between">
                <div className="h-6 w-36 rounded-lg" style={{ backgroundColor: 'var(--border)' }} />
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-lg" style={{ backgroundColor: 'var(--border)' }} />
                  <div className="h-8 w-8 rounded-lg" style={{ backgroundColor: 'var(--border)' }} />
                </div>
              </div>

              {/* Weekday header row */}
              <div className="grid grid-cols-7 gap-2.5">
                {Array.from({ length: 7 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="h-3.5 rounded"
                    style={{ backgroundColor: 'var(--border)' }}
                  />
                ))}
              </div>

              {/* 7x5 calendar grid of grey blocks */}
              <div className="grid grid-cols-7 gap-2.5">
                {Array.from({ length: 35 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="h-14 sm:h-16 rounded-xl"
                    style={{ backgroundColor: 'var(--border)' }}
                  />
                ))}
              </div>
            </div>
          )}

          {CalComponent && (
            <div
              className={
                isReady
                  ? 'w-full opacity-100 transition-opacity duration-200'
                  : 'absolute inset-0 opacity-0 pointer-events-none overflow-hidden'
              }
            >
              <CalComponent
                namespace="rash-intro"
                calLink={calLink}
                style={{ width: '100%' }}
                config={staticConfig}
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
};
