import React, { useEffect, useRef } from 'react';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { usePageTransition } from '../context/TransitionContext';
import { studioData } from '../data/studioData';
import { gsap, prefersReducedMotion } from '../lib/animations';
import { SplitText } from '../components/reactbits/SplitText';
import { ProjectArtwork } from '../components/ProjectArtwork';

export const SelectedWorkSection: React.FC = () => {
  const { isDevMode } = useTheme();
  const { navigateWithWipe } = usePageTransition();

  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const featured = studioData.projects[0];
  const concepts = studioData.projects.slice(1);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;
    if (prefersReducedMotion()) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 768px)', () => {
      const getScrollAmount = () => -(track.scrollWidth - window.innerWidth + 64);

      const tween = gsap.to(track, {
        x: getScrollAmount,
        ease: 'none',
        scrollTrigger: {
          trigger: track,
          start: 'top 18%',
          end: () => `+=${Math.abs(getScrollAmount())}`,
          pin: true,
          scrub: 0.75,
          invalidateOnRefresh: true,
        },
      });

      return () => {
        tween.kill();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="work"
      className="relative z-10 -mt-6 pt-16 sm:pt-24 pb-16 sm:pb-24 overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, transparent 0%, var(--bg-elevated) 14%, var(--bg-elevated) 86%, transparent 100%)',
      }}
    >
      {/* Section Header — overlaps edge cleanly */}
      <div className="container-rash mb-10 sm:mb-14 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span
            className="font-mono-label text-xs uppercase block mb-2"
            style={{ color: isDevMode ? 'var(--color-lime)' : 'var(--fg-muted)' }}
          >
            {isDevMode ? '// 02 selected_work' : '02 / Selected Work'}
          </span>
          <SplitText
            text="Shipped & explored."
            as="h2"
            className="font-display text-4xl sm:text-6xl font-bold tracking-tight"
          />
        </div>
        <button
          type="button"
          onClick={() => navigateWithWipe('/work')}
          data-cursor="pointer"
          className="self-start sm:self-auto inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium transition-colors hover:bg-[var(--border)]"
          style={{ borderColor: 'var(--border-strong)' }}
        >
          All Projects ({studioData.projects.length})
          <ArrowUpRight size={15} />
        </button>
      </div>

      {/* Featured Real Case Study: Asymmetric Split Layout (Blushbook) */}
      <div className="container-rash mb-16 sm:mb-24">
        <article
          data-cursor="view"
          onClick={() => navigateWithWipe(`/work/${featured.slug}`)}
          className="group grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-stretch rounded-[24px] border p-4 sm:p-6 cursor-pointer transition-colors"
          style={{
            backgroundColor: 'var(--bg-card)',
            borderColor: 'var(--border-strong)',
          }}
        >
          <div className="lg:col-span-7 relative h-[260px] sm:h-[380px] rounded-[18px] overflow-hidden">
            <div className="w-full h-full transition-transform duration-700 ease-out group-hover:scale-105">
              <ProjectArtwork slug={featured.slug} />
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between py-2 sm:py-4">
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <span
                  className="rounded-full px-3 py-1 text-xs font-semibold"
                  style={{
                    backgroundColor: 'var(--color-lime)',
                    color: 'var(--color-ink)',
                  }}
                >
                  Real Case Study
                </span>
                <span className="text-sm font-medium" style={{ color: 'var(--fg-muted)' }}>
                  {featured.year}
                </span>
              </div>

              <h3 className="font-display text-4xl sm:text-5xl font-bold tracking-tight mb-3 group-hover:translate-x-1 transition-transform">
                {featured.title}
              </h3>

              <p className="text-sm sm:text-base leading-relaxed mb-5" style={{ color: 'var(--fg-muted)' }}>
                {featured.summary}
              </p>

              <div className="border-t pt-4 mb-5" style={{ borderColor: 'var(--border)' }}>
                <p className="text-xs uppercase tracking-wider mb-1" style={{ color: 'var(--fg-subtle)' }}>
                  Outcome
                </p>
                <p className="text-sm font-medium">{featured.outcome}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <div className="flex flex-wrap gap-2">
                {featured.categories.map((cat) => (
                  <span
                    key={cat}
                    className="rounded-full border px-3 py-1 text-xs"
                    style={{ borderColor: 'var(--border)' }}
                  >
                    {cat}
                  </span>
                ))}
              </div>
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
        </article>
      </div>

      {/* Concept Studies: Horizontal Pinned Track on Desktop / Vertical Stack on Mobile */}
      <div
        ref={trackRef}
        className="flex flex-col md:flex-row gap-6 px-[var(--gutter)] md:w-max"
      >
        {concepts.map((project) => (
          <article
            key={project.slug}
            data-cursor="view"
            onClick={() => navigateWithWipe(`/work/${project.slug}`)}
            className="group relative w-full md:w-[68vw] lg:w-[58vw] max-w-[820px] shrink-0 rounded-[24px] border overflow-hidden cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border)',
            }}
          >
            <div className="relative h-[240px] sm:h-[340px] overflow-hidden">
              <div className="w-full h-full transition-transform duration-700 ease-out group-hover:scale-105">
                <ProjectArtwork slug={project.slug} />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />

              <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-3">
                <span className="rounded-full bg-[#0B0B0A]/80 backdrop-blur-sm text-[#F4F3EE] px-3 py-1 text-xs font-medium">
                  Concept
                </span>
                <span className="rounded-full bg-[#F4F3EE]/90 text-[#0B0B0A] px-3 py-1 text-xs font-medium">
                  {project.year}
                </span>
              </div>

              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                <h3 className="font-display text-3xl sm:text-5xl font-bold text-[#F4F3EE] tracking-tight transition-transform duration-500 ease-out group-hover:translate-x-2">
                  {project.title}
                </h3>
                <span
                  className="shrink-0 h-11 w-11 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                  style={{
                    backgroundColor: 'var(--color-lime)',
                    color: 'var(--color-ink)',
                  }}
                >
                  <ArrowUpRight size={19} />
                </span>
              </div>
            </div>

            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <p className="text-sm sm:text-base max-w-xl" style={{ color: 'var(--fg-muted)' }}>
                {project.summary}
              </p>
              <span className="text-xs uppercase shrink-0" style={{ color: 'var(--fg-subtle)' }}>
                {project.categories.join(' · ')}
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
