import React from 'react';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { usePageTransition } from '../context/TransitionContext';
import { studioData } from '../data/studioData';
import { SplitText } from '../components/reactbits/SplitText';

export const SelectedWorkSection: React.FC = () => {
  const { navigateWithWipe } = usePageTransition();

  const realProjects = studioData.projects.filter((p) => !p.isConcept);
  const featured = realProjects[0];

  if (!featured) return null;

  return (
    <section
      id="work"
      className="relative z-10 -mt-6 pt-16 sm:pt-24 pb-16 sm:pb-24 overflow-hidden"
      style={{
        background:
          'linear-gradient(180deg, transparent 0%, var(--bg-elevated) 14%, var(--bg-elevated) 86%, transparent 100%)',
      }}
    >
      {/* Section Header */}
      <div className="container-rash mb-10 sm:mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <SplitText
          text="Selected work"
          as="h2"
          className="font-display text-4xl sm:text-6xl font-bold tracking-tight"
        />
        <button
          type="button"
          onClick={() => navigateWithWipe('/work')}
          data-cursor="pointer"
          className="self-start sm:self-auto inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium transition-colors hover:bg-[var(--border)]"
          style={{ borderColor: 'var(--border-strong)' }}
        >
          All Projects ({realProjects.length})
          <ArrowUpRight size={15} />
        </button>
      </div>

      {/* Full-width Blushbook Feature Card (no outer border, natural image colours) */}
      <div className="container-rash">
        <article
          data-cursor="view"
          onClick={() => navigateWithWipe(`/work/${featured.slug}`)}
          className="group cursor-pointer"
        >
          {/* Full-width image block */}
          <div className="relative w-full h-[320px] sm:h-[480px] lg:h-[580px] rounded-[12px] overflow-hidden bg-[#FB5093]">
            <img
              src="/work/blushbook/work-card.jpg"
              alt="Blushbook — Thank-you postcard and printed Dashain 2025 photo book"
              loading="lazy"
              className="w-full h-full object-cover object-[72%_center] sm:object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />

            {/* Subtle gradient only behind lower-left text for legibility */}
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-36 sm:h-44"
              style={{
                background:
                  'linear-gradient(to top, rgba(11,11,10,0.38) 0%, rgba(11,11,10,0.12) 55%, transparent 100%)',
              }}
            />

            <h3 className="absolute bottom-5 left-5 sm:bottom-8 sm:left-8 font-display text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight text-[#F4F3EE]">
              {featured.title}
            </h3>
          </div>

          {/* Two-column meta + description row underneath */}
          <div className="mt-5 sm:mt-6 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start">
            <div className="lg:col-span-5 flex flex-wrap items-center gap-2.5">
              <span className="text-sm font-medium" style={{ color: 'var(--fg-muted)' }}>
                {featured.year}
              </span>
              <span
                className="rounded-full px-3 py-1 text-xs font-semibold"
                style={{
                  backgroundColor: 'var(--color-lime)',
                  color: 'var(--color-ink)',
                }}
              >
                Own product
              </span>
              {featured.categories.map((cat) => (
                <span
                  key={cat}
                  className="rounded-full border px-3 py-1 text-xs"
                  style={{ borderColor: 'var(--border)', color: 'var(--fg-muted)' }}
                >
                  {cat}
                </span>
              ))}
            </div>

            <div className="lg:col-span-7 flex flex-col gap-2">
              <p className="text-base sm:text-lg leading-relaxed" style={{ color: 'var(--fg-muted)' }}>
                {featured.summary}
              </p>
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <p className="text-sm sm:text-base font-bold">{featured.outcome}</p>
                {featured.liveUrl && (
                  <a
                    href={featured.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    data-cursor="pointer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold underline underline-offset-4 hover:opacity-75"
                  >
                    Live site
                    <ExternalLink size={14} />
                  </a>
                )}
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
};
