import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { usePageTransition } from '../context/TransitionContext';
import { studioData } from '../data/studioData';

interface NextProjectBlockProps {
  currentSlug: string;
  cardBg?: string;
  cardBorder?: string;
  textColor?: string;
  mutedColor?: string;
  arrowBg?: string;
  arrowFg?: string;
}

export const NextProjectBlock: React.FC<NextProjectBlockProps> = ({
  currentSlug,
  cardBg = 'var(--bg-card)',
  cardBorder = 'var(--border-strong)',
  textColor = 'var(--fg)',
  mutedColor = 'var(--fg-muted)',
  arrowBg = 'var(--fg)',
  arrowFg = 'var(--bg)',
}) => {
  const { navigateWithCrossfade } = usePageTransition();
  const projects = studioData.projects;
  if (projects.length === 0) return null;

  const currentIdx = projects.findIndex((p) => p.slug === currentSlug);
  const nextProject = projects[(currentIdx + 1) % projects.length];
  if (!nextProject) return null;

  return (
    <div className="w-full">
      <button
        type="button"
        onClick={() => navigateWithCrossfade(`/work/${nextProject.slug}`)}
        aria-label={`Next project: ${nextProject.title}`}
        data-cursor="pointer"
        className="group w-full rounded-[24px] border p-6 sm:p-10 flex items-center justify-between gap-6 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-4"
        style={{
          borderColor: cardBorder,
          backgroundColor: cardBg,
          color: textColor,
          outlineColor: textColor,
        }}
      >
        <div className="min-w-0">
          <span
            className="font-mono-label text-xs uppercase tracking-wider block mb-2"
            style={{ color: mutedColor }}
          >
            Next project
          </span>
          <span className="font-display text-3xl sm:text-4xl font-bold tracking-tight block">
            {nextProject.title}
          </span>
        </div>

        <div className="flex items-center gap-5 shrink-0">
          {(nextProject.workCover || nextProject.cover || nextProject.coverFallback) && (
            <div
              className="hidden sm:block w-[160px] aspect-[2880/1370] rounded-[14px] overflow-hidden shrink-0"
              style={{
                backgroundColor:
                  nextProject.slug === 'zentrade'
                    ? '#EAEEF8'
                    : nextProject.slug === 'zumlo'
                    ? '#EDE7DE'
                    : nextProject.slug === 'manzil'
                    ? '#1D5A49'
                    : nextProject.slug === 'jal'
                    ? '#0C0B0A'
                    : nextProject.slug === 'ukalo'
                    ? '#13296F'
                    : '#F9F2EA',
              }}
            >
              <picture className="block w-full h-full">
                {nextProject.coverSrcSet && (
                  <source
                    srcSet={nextProject.coverSrcSet}
                    sizes="160px"
                    type="image/webp"
                  />
                )}
                <img
                  src={nextProject.workCover ?? nextProject.coverFallback ?? nextProject.cover}
                  alt={nextProject.workCoverAlt ?? nextProject.coverAlt ?? nextProject.title}
                  width={nextProject.workCoverWidth ?? nextProject.coverWidth}
                  height={nextProject.workCoverHeight ?? nextProject.coverHeight}
                  loading="lazy"
                  className="w-full h-full object-cover object-center motion-safe:transition-transform motion-safe:duration-[600ms] motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:scale-[1.04] motion-reduce:transition-none"
                />
              </picture>
            </div>
          )}

          <span
            aria-hidden="true"
            className="relative h-12 w-12 rounded-full flex items-center justify-center shrink-0 overflow-hidden"
            style={{ backgroundColor: arrowBg, color: arrowFg }}
          >
            <ArrowUpRight
              size={20}
              className="motion-safe:transition-all motion-safe:duration-[400ms] motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:translate-x-5 motion-safe:group-hover:-translate-y-5 motion-safe:group-hover:opacity-0"
            />
            <ArrowUpRight
              size={20}
              className="hidden sm:block motion-reduce:hidden absolute -translate-x-5 translate-y-5 opacity-0 transition-all duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100"
            />
          </span>
        </div>
      </button>

      <div className="mt-4 flex justify-end">
        <button
          type="button"
          onClick={() => navigateWithCrossfade('/work')}
          data-cursor="pointer"
          className="text-sm font-medium underline underline-offset-4 hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-3"
          style={{ color: textColor, outlineColor: textColor }}
        >
          All work
        </button>
      </div>
    </div>
  );
};
