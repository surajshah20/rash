import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { usePageTransition } from '../context/TransitionContext';
import { studioData } from '../data/studioData';
import { SplitText } from '../components/reactbits/SplitText';
import { HalftoneFigure } from '../components/HalftoneFigure';

export const BehindRashSection: React.FC = () => {
  const { navigateWithWipe } = usePageTransition();
  const { title, name, role, bio, blushbookLine, blushbookTo } = studioData.behindRash;

  return (
    <section className="relative z-10 -mt-6 py-20 sm:py-28">
      <div className="container-rash">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: Interactive 3D Halftone Figure */}
          <div className="lg:col-span-5">
            <HalftoneFigure />
          </div>

          {/* Right: Who's behind RASH */}
          <div className="lg:col-span-7 flex flex-col items-start gap-5">
            <span
              className="text-xs uppercase tracking-wider"
              style={{ color: 'var(--fg-muted)' }}
            >
              Who&apos;s behind RASH
            </span>

            <SplitText
              text={title}
              as="h2"
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight"
            />

            <p className="text-base sm:text-lg leading-relaxed max-w-xl" style={{ color: 'var(--fg-muted)' }}>
              {bio}
            </p>

            <p className="text-sm sm:text-base max-w-xl" style={{ color: 'var(--fg-muted)' }}>
              <button
                type="button"
                onClick={() => navigateWithWipe(blushbookTo)}
                data-cursor="pointer"
                className="text-left underline underline-offset-4 hover:opacity-75 transition-opacity"
                style={{ color: 'var(--fg)' }}
              >
                {blushbookLine}
              </button>
            </p>

            <div className="pt-4 border-t w-full max-w-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4" style={{ borderColor: 'var(--border)' }}>
              <div>
                <p className="font-display text-xl font-bold tracking-tight">{name}</p>
                <p className="text-sm" style={{ color: 'var(--fg-muted)' }}>
                  {role}
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigateWithWipe('/about')}
                data-cursor="pointer"
                className="self-start sm:self-auto inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium transition-colors hover:bg-[var(--border)]"
                style={{ borderColor: 'var(--border-strong)' }}
              >
                About the studio
                <ArrowUpRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
