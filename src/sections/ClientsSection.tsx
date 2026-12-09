import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { usePageTransition } from '../context/TransitionContext';
import { studioData } from '../data/studioData';
import { SplitText } from '../components/reactbits/SplitText';
import { Magnet } from '../components/reactbits/Magnet';

export const ClientsSection: React.FC = () => {
  const { isDevMode } = useTheme();
  const { navigateWithWipe } = usePageTransition();
  const { featured, openSlot, codeLabel } = studioData.collaborations;

  return (
    <section className="relative z-10 -mt-6 py-20 sm:py-28">
      <div className="container-rash">
        <div className="mb-10">
          <span
            className="font-mono-label text-xs uppercase block mb-2"
            style={{ color: isDevMode ? 'var(--color-lime)' : 'var(--fg-muted)' }}
          >
            {isDevMode ? codeLabel : '05 / Collaborations'}
          </span>
          <SplitText
            text="Built in partnership."
            as="h2"
            className="font-display text-4xl sm:text-5xl font-bold tracking-tight"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Featured Real Collaboration: Blushbook */}
          <div
            data-cursor="view"
            onClick={() => navigateWithWipe(`/work/${featured.slug}`)}
            className="lg:col-span-7 group rounded-[24px] border p-7 sm:p-10 flex flex-col justify-between gap-8 cursor-pointer transition-colors hover:bg-[var(--bg-elevated)]"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border-strong)',
            }}
          >
            <div className="flex items-center justify-between">
              <span
                className="rounded-full px-3 py-1 text-xs font-semibold"
                style={{
                  backgroundColor: 'var(--color-lime)',
                  color: 'var(--color-ink)',
                }}
              >
                Featured Partner
              </span>
              <span className="text-sm" style={{ color: 'var(--fg-muted)' }}>
                {featured.year}
              </span>
            </div>

            <div>
              <h3 className="font-display text-4xl sm:text-5xl font-bold tracking-tight mb-2 group-hover:translate-x-1 transition-transform">
                {featured.name}
              </h3>
              <p className="text-sm sm:text-base mb-2" style={{ color: 'var(--fg-muted)' }}>
                {featured.scope}
              </p>
              <p className="text-sm sm:text-base">{featured.note}</p>
            </div>

            <div className="flex items-center gap-2 text-sm font-semibold">
              <span>Read case study</span>
              <ArrowUpRight size={16} />
            </div>
          </div>

          {/* Open Slot: Your Brand Here */}
          <div
            className="lg:col-span-5 rounded-[24px] border border-dashed p-7 sm:p-10 flex flex-col justify-between gap-8"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              borderColor: 'var(--border-strong)',
            }}
          >
            <span className="text-xs uppercase tracking-wider" style={{ color: 'var(--fg-muted)' }}>
              Next Slot Open
            </span>
            <div>
              <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-3">
                {openSlot.title}
              </h3>
              <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--fg-muted)' }}>
                {openSlot.subtitle}
              </p>
            </div>
            <div>
              <Magnet padding={28} magnetStrength={3.5}>
                <button
                  type="button"
                  onClick={() => navigateWithWipe('/contact')}
                  data-cursor="pointer"
                  className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-transform active:scale-95"
                  style={{
                    backgroundColor: 'var(--color-lime)',
                    color: 'var(--color-ink)',
                  }}
                >
                  {openSlot.cta}
                  <ArrowUpRight size={16} />
                </button>
              </Magnet>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
