import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { usePageTransition } from '../context/TransitionContext';
import type { ProjectItem } from '../data/studioData';

interface ZenTradeFeatureCardProps {
  project: ProjectItem;
  compact?: boolean;
}

/**
 * Full-width dark-slate feature card for the ZenTrade concept project.
 * Shared between Home ("Selected work") and /work.
 */
export const ZenTradeFeatureCard: React.FC<ZenTradeFeatureCardProps> = ({
  project,
  compact = false,
}) => {
  const { navigateWithCrossfade } = usePageTransition();
  const tags = project.tags ?? project.categories;

  const handleOpen = () => navigateWithCrossfade(`/work/${project.slug}`);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleOpen();
    }
  };

  return (
    <section
      className={`relative z-10 w-full ${compact ? 'py-14 sm:py-20' : 'py-16 sm:py-24'}`}
      style={{ backgroundColor: '#0F2A66', color: '#F4F3EE' }}
    >
      <div className="container-rash">
        <article
          role="link"
          tabIndex={0}
          aria-label={`${project.title} — ${project.summary}`}
          data-cursor="view"
          onClick={handleOpen}
          onKeyDown={handleKeyDown}
          className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center cursor-pointer rounded-[20px] focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[#F4F3EE]"
        >
          {/* Left: Concept label, tags, display title, summary & status bar */}
          <div className="lg:col-span-6 flex flex-col items-start gap-5 sm:gap-6">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="rounded-full px-3.5 py-1 text-[13px] font-semibold"
                style={{ backgroundColor: '#F4F3EE', color: '#0B0B0A' }}
              >
                {project.year} · Concept · UI/UX design
              </span>
              {tags
                .filter((tag) => tag.toLowerCase() !== 'concept')
                .map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border px-3.5 py-1 text-[13px] font-medium"
                    style={{
                      backgroundColor: 'rgba(244, 243, 238, 0.08)',
                      borderColor: 'rgba(244, 243, 238, 0.24)',
                      color: '#F4F3EE',
                    }}
                  >
                    {tag}
                  </span>
                ))}
            </div>

            <h2
              className="font-display font-bold uppercase tracking-[-0.035em] leading-[0.86]"
              style={{
                fontSize: 'clamp(3.15rem, 6.2vw, 6.75rem)',
                color: '#FFFFFF',
              }}
            >
              {project.title}
            </h2>

            <p className="type-body max-w-xl" style={{ color: 'rgba(244, 243, 238, 0.86)' }}>
              {project.summary}
            </p>

            {/* Case study info card (whole card is the link) */}
            <div
              className="w-full max-w-xl rounded-[16px] border p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors group-hover:bg-[rgba(244,243,238,0.10)]"
              style={{
                backgroundColor: 'rgba(244, 243, 238, 0.06)',
                borderColor: 'rgba(244, 243, 238, 0.16)',
                color: '#F4F3EE',
              }}
            >
              <div>
                <span
                  className="text-xs font-semibold uppercase tracking-wider block"
                  style={{ color: 'rgba(244, 243, 238, 0.7)' }}
                >
                  Case study
                </span>
                <p className="font-display text-xl sm:text-2xl font-bold mt-0.5">
                  Read the case study
                </p>
              </div>

              <span
                aria-hidden="true"
                className="h-12 w-12 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105"
                style={{ backgroundColor: '#F4F3EE', color: '#0B0B0A' }}
              >
                <ArrowUpRight size={20} />
              </span>
            </div>
          </div>

          {/* Right: 24px rounded cover with soft shadow */}
          <div className="lg:col-span-6">
            <div className="w-full aspect-[16/9] lg:h-[52vh] rounded-[24px] overflow-hidden shadow-2xl">
              <picture>
                {project.cover && <source srcSet={project.cover} type="image/webp" />}
                <img
                  src={project.coverFallback ?? project.cover}
                  alt={project.coverAlt ?? project.title}
                  width={1024}
                  height={576}
                  loading="lazy"
                  style={{ viewTransitionName: 'zentrade-cover' }}
                  className="w-full h-full object-cover object-center scale-[1.18] transition-transform duration-700 ease-out group-hover:scale-[1.22]"
                />
              </picture>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
};
