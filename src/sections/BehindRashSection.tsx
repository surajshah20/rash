import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { usePageTransition } from '../context/TransitionContext';
import { studioData } from '../data/studioData';
import { SplitText } from '../components/reactbits/SplitText';
import { FounderCard } from '../components/FounderCard';

export const BehindRashSection: React.FC = () => {
  const { navigateWithWipe } = usePageTransition();
  const { title, subtitle } = studioData.behindRash;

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

        {/* Two founders side by side */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10">
          {studioData.founders.map((founder, index) => (
            <FounderCard key={founder.name} founder={founder} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};
