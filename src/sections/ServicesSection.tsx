import React, { useEffect, useRef, useState } from 'react';
import { studioData } from '../data/studioData';
import { gsap, isTouchDevice, prefersReducedMotion, ScrollTrigger } from '../lib/animations';
import { SplitText } from '../components/reactbits/SplitText';

const SERVICE_VISUALS: Record<
  string,
  { bg: string; image: string; alt: string }
> = {
  'logo-brand-identity': {
    bg: '#FB5093',
    image: '/work/blushbook/book-last-page-branding.jpg',
    alt: 'Blushbook logo printed inside a real photo book',
  },
  'packaging-design': {
    bg: '#2A211C',
    image: '/work/blushbook/book-dashain-kathmandu.jpg',
    alt: 'Printed Blushbook Dashain 2025 photo book',
  },
  'ui-ux-design': {
    bg: '#0E3B2A',
    image: '/work/blushbook/builder/builder-04-auto-designed-book.jpg',
    alt: 'Blushbook interactive book builder interface',
  },
  'websites-web-apps': {
    bg: '#162430',
    image: '/work/blushbook/desktop.jpg',
    alt: 'Blushbook e-commerce storefront',
  },
  '3d-interactive': {
    bg: '#241B2F',
    image: '/work/blushbook/work-card.jpg',
    alt: 'Blushbook postcard and photo book showcase',
  },
};

export const ServicesSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const pointerPos = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  const visibleServices = studioData.services.filter((s) => s.showOnSite);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top 60%',
        end: 'bottom 45%',
        scrub: true,
        onUpdate: (self) => {
          const idx = Math.min(
            visibleServices.length - 1,
            Math.floor(self.progress * visibleServices.length)
          );
          setActiveIndex(idx);
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [visibleServices.length]);

  // Smooth cursor-follow for the ~320px floating preview image on desktop
  useEffect(() => {
    if (isTouchDevice() || prefersReducedMotion()) return;

    let rafId = 0;
    const tick = () => {
      const p = pointerPos.current;
      p.x += (p.targetX - p.x) * 0.16;
      p.y += (p.targetY - p.y) * 0.16;
      if (previewRef.current) {
        previewRef.current.style.transform = `translate3d(${p.x + 24}px, ${p.y - 120}px, 0) rotate(-2deg)`;
      }
      if (hoveredIndex !== null) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    if (hoveredIndex !== null) {
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [hoveredIndex]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (isTouchDevice() || prefersReducedMotion()) return;
    pointerPos.current.targetX = e.clientX;
    pointerPos.current.targetY = e.clientY;
    if (hoveredIndex === null) {
      pointerPos.current.x = e.clientX;
      pointerPos.current.y = e.clientY;
    }
  };

  const hoveredService = hoveredIndex !== null ? visibleServices[hoveredIndex] : null;
  const hoveredVisual = hoveredService ? SERVICE_VISUALS[hoveredService.id] : null;

  return (
    <section
      id="services"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setHoveredIndex(null)}
      className="relative z-10 py-20 sm:py-28"
      style={{ backgroundColor: '#0B0B0A', color: '#F4F3EE' }}
    >
      {/* ~320px cursor-following image over hovered row (desktop only) */}
      {hoveredVisual && !isTouchDevice() && !prefersReducedMotion() && (
        <div
          ref={previewRef}
          aria-hidden="true"
          className="pointer-events-none fixed top-0 left-0 z-30 hidden md:block w-[320px] aspect-[4/3] rounded-[12px] overflow-hidden shadow-2xl border border-white/15"
        >
          <img
            src={hoveredVisual.image}
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
      )}

      <div className="container-rash">
        <div
          className="mb-10 sm:mb-14 pb-6 border-b flex flex-col md:flex-row md:items-baseline justify-between gap-4"
          style={{ borderColor: 'rgba(244, 243, 238, 0.16)' }}
        >
          <SplitText
            text={studioData.servicesMeta.heading}
            as="h2"
            className="type-h1 font-bold"
          />
          <p className="type-body font-medium" style={{ color: 'rgba(244, 243, 238, 0.78)' }}>
            {studioData.servicesMeta.subtitle}
          </p>
        </div>

        <div className="border-t" style={{ borderColor: 'rgba(244, 243, 238, 0.16)' }}>
          {visibleServices.map((service, idx) => {
            const isActive = (hoveredIndex ?? activeIndex) === idx;
            const visual = SERVICE_VISUALS[service.id] ?? {
              bg: '#0E3B2A',
              image: '/work/blushbook/desktop.jpg',
              alt: service.title,
            };

            return (
              <div
                key={service.id}
                onMouseEnter={() => setHoveredIndex(idx)}
                className="relative border-b transition-colors duration-300 px-3 sm:px-6 -mx-3 sm:-mx-6 py-8 sm:py-12"
                style={{
                  borderColor: 'rgba(244, 243, 238, 0.16)',
                  backgroundColor: isActive ? visual.bg : 'transparent',
                }}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  {/* Display-size service name (~6-9vw) */}
                  <div className="lg:col-span-7">
                    <span
                      className="type-caption font-semibold uppercase tracking-wider block mb-2"
                      style={{ color: 'rgba(244, 243, 238, 0.78)' }}
                    >
                      {service.discipline}
                    </span>
                    <h3
                      className="font-display font-bold tracking-[-0.03em] leading-[0.94]"
                      style={{ fontSize: 'clamp(2.35rem, 6.2vw, 5.75rem)' }}
                    >
                      {service.title}
                    </h3>
                  </div>

                  {/* Readable description >= 16px */}
                  <div className="lg:col-span-5">
                    <p
                      className="text-base sm:text-lg leading-relaxed max-w-md transition-opacity duration-300"
                      style={{
                        color: 'rgba(244, 243, 238, 0.92)',
                        opacity: isActive ? 1 : 0.82,
                      }}
                    >
                      {service.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
