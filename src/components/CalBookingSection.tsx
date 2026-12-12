import React, { useEffect, useRef, useState } from 'react';
import { useTheme } from '../context/ThemeContext';

type CalComponentType = React.ComponentType<{
  calLink: string;
  namespace?: string;
  config?: Record<string, string>;
  style?: React.CSSProperties;
}>;

export const CalBookingSection: React.FC = () => {
  const calLink = (import.meta.env.VITE_CAL_LINK || '').trim();
  const { isDevMode } = useTheme();

  const sectionRef = useRef<HTMLElement>(null);
  const calApiRef = useRef<((...args: unknown[]) => void) | null>(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [CalComponent, setCalComponent] = useState<CalComponentType | null>(null);
  const [isReady, setIsReady] = useState(false);
  const [loadFailed, setLoadFailed] = useState(false);

  // Observe proximity to viewport before loading @calcom/embed-react
  useEffect(() => {
    if (!calLink) return;
    const el = sectionRef.current;
    if (!el) return;

    if (typeof IntersectionObserver === 'undefined') {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: '250px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [calLink]);

  // Dynamically import @calcom/embed-react when near viewport
  useEffect(() => {
    if (!calLink || !shouldLoad) return;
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
            },
            dark: {
              'cal-brand': '#0E3B2A',
              'cal-brand-emphasis': '#175B41',
              'cal-brand-text': '#F4F3EE',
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
  }, [calLink, shouldLoad, isDevMode]);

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

  // If VITE_CAL_LINK is empty, render nothing
  if (!calLink) return null;

  return (
    <section
      ref={sectionRef}
      aria-labelledby="rash-book-call-heading"
      className="mt-16 sm:mt-24 pt-14 sm:pt-20 border-t overflow-x-hidden"
      style={{ borderColor: 'var(--border)' }}
    >
      <div className="mb-8 sm:mb-10 max-w-2xl">
        <span
          className="font-mono-label text-xs uppercase tracking-wider block mb-3"
          style={{ color: 'var(--fg-muted)' }}
        >
          BOOK A CALL
        </span>
        <h2
          id="rash-book-call-heading"
          className="font-display text-3xl sm:text-5xl font-bold tracking-tight"
        >
          Prefer to talk?
        </h2>
        <p className="mt-3 text-base sm:text-lg leading-relaxed" style={{ color: 'var(--fg-muted)' }}>
          Book a 30-minute intro call with the RASH team. Video call on Google Meet.
        </p>
      </div>

      <div
        className="relative w-full rounded-[24px] overflow-hidden min-h-[620px]"
        style={
          !isReady || loadFailed
            ? {
                backgroundColor: 'var(--bg-card)',
                border: '1px solid',
                borderColor: isDevMode ? 'rgba(244, 243, 238, 0.12)' : 'var(--border)',
              }
            : undefined
        }
      >
        {loadFailed ? (
          <div className="min-h-[620px] flex flex-col items-center justify-center gap-3 p-8 text-center">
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
          <>
            {!isReady && (
              <div
                aria-hidden="true"
                className="min-h-[620px] w-full p-6 sm:p-10 flex flex-col justify-between animate-pulse"
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                  <div className="md:col-span-4 space-y-4">
                    <div className="h-6 w-32 rounded-full" style={{ backgroundColor: 'var(--border)' }} />
                    <div className="h-8 w-48 rounded-lg" style={{ backgroundColor: 'var(--border)' }} />
                    <div className="h-4 w-full rounded" style={{ backgroundColor: 'var(--border)' }} />
                    <div className="h-4 w-3/4 rounded" style={{ backgroundColor: 'var(--border)' }} />
                  </div>
                  <div className="md:col-span-8 grid grid-cols-7 gap-3">
                    {Array.from({ length: 28 }).map((_, idx) => (
                      <div
                        key={idx}
                        className="h-12 rounded-xl"
                        style={{ backgroundColor: 'var(--border)' }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}

            {CalComponent && (
              <div className={isReady ? 'w-full min-h-[620px] rounded-[24px] overflow-hidden' : 'sr-only'}>
                <CalComponent
                  namespace="rash-intro"
                  calLink={calLink}
                  style={{ width: '100%', height: '100%', minHeight: '620px', overflow: 'auto' }}
                  config={{
                    layout: 'month_view',
                    theme: isDevMode ? 'dark' : 'light',
                  }}
                />
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
};
