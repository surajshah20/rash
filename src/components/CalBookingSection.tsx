import React, { useEffect, useRef, useState } from 'react';
import { useTheme } from '../context/ThemeContext';

type CalComponentType = React.ComponentType<{
  calLink: string;
  namespace?: string;
  config?: Record<string, string>;
  style?: React.CSSProperties;
}>;

interface CalBookingPanelProps {
  calLink: string;
}

export const CalBookingPanel: React.FC<CalBookingPanelProps> = ({ calLink }) => {
  const { isDevMode } = useTheme();
  const calApiRef = useRef<((...args: unknown[]) => void) | null>(null);
  const [CalComponent, setCalComponent] = useState<CalComponentType | null>(null);
  const [isReady, setIsReady] = useState(false);
  const [loadFailed, setLoadFailed] = useState(false);

  // Dynamically import @calcom/embed-react only when this panel is mounted (tab selected)
  useEffect(() => {
    if (!calLink) return;
    let cancelled = false;

    const fallbackTimer = window.setTimeout(() => {
      if (!cancelled && !calApiRef.current) {
        setLoadFailed(true);
      }
    }, 8000);

    (async () => {
      try {
        const mod = await import('@calcom/embed-react');
        if (cancelled) return;
        setCalComponent(() => mod.default as CalComponentType);

        const cal = await mod.getCalApi({ namespace: 'rash-intro' });
        if (cancelled) return;
        window.clearTimeout(fallbackTimer);

        calApiRef.current = cal as (...args: unknown[]) => void;
        (cal as (...args: unknown[]) => void)('ui', {
          theme: isDevMode ? 'dark' : 'light',
          cssVarsPerTheme: {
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
          },
          hideEventTypeDetails: false,
          layout: 'month_view',
        });
        setIsReady(true);
      } catch {
        window.clearTimeout(fallbackTimer);
        if (!cancelled) setLoadFailed(true);
      }
    })();

    return () => {
      cancelled = true;
      window.clearTimeout(fallbackTimer);
    };
  }, [calLink, isDevMode]);

  // Sync Cal.com theme when user toggles dark/light mode
  useEffect(() => {
    if (!calApiRef.current) return;
    try {
      calApiRef.current('ui', {
        theme: isDevMode ? 'dark' : 'light',
        layout: 'month_view',
      });
    } catch {
      // Ignore if embed not mounted yet
    }
  }, [isDevMode]);

  if (!calLink) return null;

  if (loadFailed) {
    return (
      <div className="min-h-[720px] sm:min-h-[640px] flex flex-col items-center justify-center gap-3 p-6 text-center">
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
    );
  }

  return (
    <div className="w-full min-h-[720px] sm:min-h-[640px] overflow-hidden">
      {!isReady && (
        <div
          aria-hidden="true"
          className="min-h-[720px] sm:min-h-[640px] w-full flex flex-col justify-between animate-pulse pt-2"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-4 space-y-4">
              <div className="h-6 w-28 rounded-full" style={{ backgroundColor: 'var(--border)' }} />
              <div className="h-8 w-44 rounded-lg" style={{ backgroundColor: 'var(--border)' }} />
              <div className="h-4 w-full rounded" style={{ backgroundColor: 'var(--border)' }} />
              <div className="h-4 w-3/4 rounded" style={{ backgroundColor: 'var(--border)' }} />
            </div>
            <div className="md:col-span-8 grid grid-cols-7 gap-2.5">
              {Array.from({ length: 28 }).map((_, idx) => (
                <div
                  key={idx}
                  className="h-11 rounded-xl"
                  style={{ backgroundColor: 'var(--border)' }}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {CalComponent && (
        <div className={isReady ? 'w-full min-h-[720px] sm:min-h-[640px]' : 'sr-only'}>
          <CalComponent
            namespace="rash-intro"
            calLink={calLink}
            style={{ width: '100%', height: '100%', minHeight: '640px', overflow: 'auto' }}
            config={{
              layout: 'month_view',
              theme: isDevMode ? 'dark' : 'light',
            }}
          />
        </div>
      )}
    </div>
  );
};
