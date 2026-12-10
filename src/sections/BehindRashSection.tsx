import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { usePageTransition } from '../context/TransitionContext';
import { studioData } from '../data/studioData';
import { SplitText } from '../components/reactbits/SplitText';
import { HalftonePortrait } from '../components/HalftonePortrait';

export const BehindRashSection: React.FC = () => {
  const { navigateWithWipe } = usePageTransition();
  const { title, subtitle, blushbookLine, blushbookTo } = studioData.behindRash;

  return (
    <section className="relative z-10 -mt-6 py-20 sm:py-28">
      <div className="container-rash">
        <div className="mb-12 sm:mb-16 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <SplitText
              text={title}
              as="h2"
              className="font-display text-4xl sm:text-6xl font-bold tracking-tight"
            />
            <p className="mt-4 text-base sm:text-xl leading-relaxed" style={{ color: 'var(--fg-muted)' }}>
              {subtitle}
            </p>
          </div>

          <div className="flex flex-col items-start lg:items-end gap-3">
            <p className="text-sm sm:text-base" style={{ color: 'var(--fg-muted)' }}>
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
            <button
              type="button"
              onClick={() => navigateWithWipe('/about')}
              data-cursor="pointer"
              className="inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium transition-colors hover:bg-[var(--border)]"
              style={{ borderColor: 'var(--border-strong)' }}
            >
              About the studio
              <ArrowUpRight size={15} />
            </button>
          </div>
        </div>

        {/* Two founders side by side with 2D halftone portraits */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10">
          {studioData.founders.map((founder) => (
            <div key={founder.name} className="flex flex-col">
              <HalftonePortrait
                src={founder.portraitSrc}
                alt={`${founder.name} — ${founder.role}`}
                fallbackWord={founder.fallbackWord}
              />

              <div className="mt-5 flex items-baseline justify-between gap-4">
                <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
                  {founder.name}
                </h3>
                {founder.linkedinUrl && (
                  <a
                    href={founder.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor="pointer"
                    className="text-xs font-medium underline underline-offset-4 hover:opacity-75"
                    style={{ color: 'var(--fg-muted)' }}
                  >
                    LinkedIn
                  </a>
                )}
              </div>

              <p className="text-sm font-medium mt-1" style={{ color: 'var(--fg-muted)' }}>
                {founder.role}
              </p>
              <p className="text-sm sm:text-base leading-relaxed mt-3 max-w-lg" style={{ color: 'var(--fg-muted)' }}>
                {founder.bio}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
