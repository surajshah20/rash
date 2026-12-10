import React, { useEffect, useRef } from 'react';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { usePageTransition } from '../context/TransitionContext';
import { studioData } from '../data/studioData';
import { gsap, prefersReducedMotion } from '../lib/animations';

export const SelectedWorkSection: React.FC = () => {
  const { navigateWithWipe } = usePageTransition();
  const reelWrapRef = useRef<HTMLDivElement>(null);
  const reelTrackRef = useRef<HTMLDivElement>(null);

  const realProjects = studioData.projects.filter((p) => !p.isConcept);
  const featured = realProjects[0];
  const useHorizontalReel = realProjects.length >= 3;

  // Horizontal pinned reel activates automatically when 3+ real projects exist
  useEffect(() => {
    if (!useHorizontalReel || prefersReducedMotion()) return;
    const wrap = reelWrapRef.current;
    const track = reelTrackRef.current;
    if (!wrap || !track) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 768px)', () => {
      const getScrollAmount = () => -(track.scrollWidth - window.innerWidth);
      const tween = gsap.to(track, {
        x: getScrollAmount,
        ease: 'none',
        scrollTrigger: {
          trigger: wrap,
          start: 'top top',
          end: () => `+=${Math.abs(getScrollAmount())}`,
          pin: true,
          scrub: 0.75,
          invalidateOnRefresh: true,
        },
      });
      return () => tween.kill();
    });

    return () => mm.revert();
  }, [useHorizontalReel]);

  if (!featured) return null;

  // Horizontal reel path for 3+ real projects
  if (useHorizontalReel) {
    return (
      <section id="work" ref={reelWrapRef} className="relative z-10 overflow-hidden">
        <div ref={reelTrackRef} className="flex flex-col md:flex-row md:w-max">
          {realProjects.map((project) => (
            <article
              key={project.slug}
              data-cursor="view"
              onClick={() => navigateWithWipe(`/work/${project.slug}`)}
              className="w-full md:w-screen min-h-[85vh] flex items-center cursor-pointer py-16"
              style={{ backgroundColor: '#FB5093', color: '#322D2A' }}
            >
              <div className="container-rash">
                <h2 className="type-display font-bold uppercase text-white">{project.title}</h2>
                <p className="mt-4 type-body max-w-xl text-[#322D2A]">{project.summary}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    );
  }

  // Single real project: full-bleed Blushbook colour-takeover panel (no empty slots)
  return (
    <section
      id="work"
      className="relative z-10 w-full py-14 sm:py-20 lg:py-24"
      style={{ backgroundColor: '#FB5093', color: '#0B0B0A' }}
    >
      <div className="container-rash">
        {/* Top bar */}
        <div
          className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-10 border-b"
          style={{ borderColor: 'rgba(11, 11, 10, 0.18)' }}
        >
          <span className="type-caption font-semibold uppercase tracking-wider text-[#0B0B0A]">
            Selected work
          </span>
          <button
            type="button"
            onClick={() => navigateWithWipe('/work')}
            className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-transform hover:-translate-y-0.5"
            style={{ backgroundColor: '#F9F2EA', color: '#0B0B0A' }}
          >
            All Projects ({realProjects.length})
            <ArrowUpRight size={15} />
          </button>
        </div>

        {/* Full-bleed takeover grid */}
        <article
          data-cursor="view"
          onClick={() => navigateWithWipe(`/work/${featured.slug}`)}
          className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center cursor-pointer"
        >
          {/* Left: Blushbook Typography, Outcome & Meta */}
          <div className="lg:col-span-6 flex flex-col items-start gap-6">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="rounded-full px-3.5 py-1 text-xs font-semibold"
                style={{ backgroundColor: '#F9F2EA', color: '#0B0B0A' }}
              >
                {featured.year} · Own product
              </span>
              {featured.categories.map((cat) => (
                <span
                  key={cat}
                  className="rounded-full px-3.5 py-1 text-xs font-medium"
                  style={{ backgroundColor: 'rgba(249, 242, 234, 0.85)', color: '#0B0B0A' }}
                >
                  {cat}
                </span>
              ))}
            </div>

            <h2
              className="font-display text-6xl sm:text-7xl lg:text-[6.5rem] font-bold uppercase tracking-tight leading-[0.88]"
              style={{ color: '#FFFFFF' }}
            >
              {featured.title}
            </h2>

            <p className="type-body max-w-xl font-medium" style={{ color: '#0B0B0A' }}>
              {featured.summary}
            </p>

            {/* Cream outcome + actions bar (16.1:1 contrast) */}
            <div
              className="w-full max-w-xl rounded-[16px] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              style={{ backgroundColor: '#F9F2EA', color: '#0B0B0A' }}
            >
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider block opacity-75">
                  Outcome
                </span>
                <p className="font-display text-xl sm:text-2xl font-bold mt-0.5">
                  {featured.outcome}
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                {featured.liveUrl && (
                  <a
                    href={featured.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold underline underline-offset-4 hover:opacity-70"
                    style={{ color: '#0B0B0A' }}
                  >
                    Live site
                    <ExternalLink size={14} />
                  </a>
                )}
                <span
                  aria-hidden="true"
                  className="h-12 w-12 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-105"
                  style={{ backgroundColor: '#0B0B0A', color: '#F9F2EA' }}
                >
                  <ArrowUpRight size={20} />
                </span>
              </div>
            </div>
          </div>

          {/* Right: Real Blushbook Photography */}
          <div className="lg:col-span-6 grid grid-cols-12 gap-4 items-end">
            <div className="col-span-8 rounded-[16px] overflow-hidden shadow-2xl aspect-[4/5] bg-[#F9F2EA]">
              <img
                src="/work/blushbook/book-dashain-kathmandu.jpg"
                alt="Printed Blushbook Dashain 2025 photo book held over Kathmandu"
                loading="lazy"
                className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </div>
            <div className="col-span-4 rounded-[16px] overflow-hidden shadow-xl aspect-[3/4] bg-[#F9F2EA]">
              <img
                src="/work/blushbook/postcard-front.jpg"
                alt="Blushbook thank-you postcard"
                loading="lazy"
                className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </div>
          </div>
        </article>
      </div>
    </section>
  );
};
