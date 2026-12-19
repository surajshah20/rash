import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { studioData } from '../data/studioData';
import { useTheme } from '../context/ThemeContext';
import { gsap, prefersReducedMotion } from '../lib/animations';

interface HeroSectionProps {
  ready: boolean;
}

function formatCityTime(date: Date, timeZone: string): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone,
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(date);
  } catch {
    return '';
  }
}

export const HeroSection: React.FC<HeroSectionProps> = ({ ready }) => {
  const { isDevMode } = useTheme();
  const sectionRef = useRef<HTMLElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const bottomRowRef = useRef<HTMLDivElement>(null);
  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    let intervalId: number | undefined;
    const msUntilNextMinute = 60000 - (Date.now() % 60000);
    const timeoutId = window.setTimeout(() => {
      setNow(new Date());
      intervalId = window.setInterval(() => {
        setNow(new Date());
      }, 60000);
    }, msUntilNextMinute);
    return () => {
      window.clearTimeout(timeoutId);
      if (intervalId !== undefined) window.clearInterval(intervalId);
    };
  }, []);

  const ktmTime = formatCityTime(now, 'Asia/Kathmandu');
  const blrTime = formatCityTime(now, 'Asia/Kolkata');
  const isoTimestamp = now.toISOString();

  // Entrance swap with preloader + staggered bottom row fade-up
  useEffect(() => {
    const wordmark = wordmarkRef.current;
    const bottomRow = bottomRowRef.current;
    if (!wordmark || !bottomRow) return;

    const items = Array.from(bottomRow.children) as HTMLElement[];

    if (!ready) {
      gsap.set(wordmark, { opacity: 0 });
      gsap.set(items, { opacity: 0, y: prefersReducedMotion() ? 0 : 16 });
      return;
    }

    gsap.set(wordmark, { opacity: 1, clearProps: 'transform' });

    if (prefersReducedMotion()) {
      gsap.to(items, {
        opacity: 1,
        duration: 0.25,
        stagger: 0.08,
        ease: 'power1.out',
        clearProps: 'opacity',
      });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        items,
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.48,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [ready]);

  // Scroll-linked subtle lift on the fitted wordmark
  useEffect(() => {
    const section = sectionRef.current;
    const wordmark = wordmarkRef.current;
    if (!section || !wordmark || prefersReducedMotion() || !ready) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        wordmark,
        { y: 0, scale: 1 },
        {
          y: -18,
          scale: 1.015,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.5,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [ready]);

  return (
    <section
      ref={sectionRef}
      className="relative z-10 min-h-[100svh] pt-24 sm:pt-28 pb-7 sm:pb-9 flex flex-col justify-between overflow-x-clip"
    >
      {/* Fitted RASH wordmark aligned to header left/right grid, zero clipping */}
      <div className="flex-1 flex items-center">
        <div className="container-rash">
          <div
            ref={wordmarkRef}
            data-hero-wordmark
            className="w-[103.25%] -ml-[1.62%] select-none will-change-transform origin-center"
            style={{ opacity: ready ? 1 : 0 }}
          >
            <h1>
              <img
                src={isDevMode ? '/brand/RASH-wordmark-paper.svg' : '/brand/RASH-wordmark-ink.svg'}
                alt={studioData.brand.name}
                width={2542}
                height={768}
                className="w-full h-auto block"
              />
            </h1>
          </div>
        </div>
      </div>

      {/* Bottom Row: Both columns aligned to one baseline & header grid */}
      <div className="container-rash">
        <div
          ref={bottomRowRef}
          className="pt-5 border-t grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline"
          style={{ borderColor: 'var(--border)' }}
        >
          <div className="md:col-span-5">
            <p className="type-body font-medium" style={{ color: 'var(--fg)' }}>
              Two-person design + development studio from Nepal.
            </p>
            <p
              className="type-body font-normal flex flex-col sm:flex-row sm:items-baseline"
              style={{ color: 'var(--fg-muted)' }}
            >
              <span className="whitespace-nowrap">
                Kathmandu
                {ktmTime && (
                  <>
                    {' · '}
                    <time dateTime={isoTimestamp}>{ktmTime}</time>
                    {' NPT'}
                  </>
                )}
              </span>
              <span className="hidden sm:inline whitespace-pre" aria-hidden="true">
                {' / '}
              </span>
              <span className="whitespace-nowrap">
                Bengaluru
                {blrTime && (
                  <>
                    {' · '}
                    <time dateTime={isoTimestamp}>{blrTime}</time>
                    {' IST'}
                  </>
                )}
              </span>
            </p>
          </div>

          <div className="md:col-span-7 flex flex-col sm:flex-row sm:items-baseline justify-between gap-3 sm:gap-6">
            <p className="type-body max-w-xl" style={{ color: 'var(--fg-muted)' }}>
              {studioData.brand.summary}
            </p>
            <a
              href="#work"
              className="inline-flex items-center gap-1.5 type-caption font-medium shrink-0 hover:opacity-75 transition-opacity"
              style={{ color: 'var(--fg)' }}
            >
              <span>Scroll</span>
              <ArrowDown size={14} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
