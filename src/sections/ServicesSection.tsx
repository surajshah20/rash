import React, { useEffect, useRef, useState } from 'react';
import { studioData } from '../data/studioData';
import { gsap, prefersReducedMotion, ScrollTrigger } from '../lib/animations';
import { SplitText } from '../components/reactbits/SplitText';

const SERVICE_VISUALS: Record<
  string,
  { bg: string; image: string; alt: string }
> = {
  'logo-brand-identity': {
    bg: '#FB5093',
    image: '/work/blushbook/postcard-front.jpg',
    alt: 'Blushbook wordmark and printed card detail',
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
    alt: 'Interactive Blushbook showcase',
  },
};

export const ServicesSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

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

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative z-10 py-20 sm:py-28"
      style={{ backgroundColor: '#0B0B0A', color: '#F4F3EE' }}
    >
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
                onMouseLeave={() => setHoveredIndex(null)}
                className="relative border-b transition-colors duration-300 px-3 sm:px-6 -mx-3 sm:-mx-6 py-8 sm:py-11 overflow-hidden"
                style={{
                  borderColor: 'rgba(244, 243, 238, 0.16)',
                  backgroundColor: isActive ? visual.bg : 'transparent',
                }}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  {/* Display-size service name (6-9vw) */}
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

                  {/* Readable description >= 16px + detail crop */}
                  <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-start sm:items-center lg:items-start xl:items-center justify-between gap-5">
                    <p
                      className="text-base sm:text-lg leading-relaxed max-w-md transition-opacity duration-300"
                      style={{
                        color: 'rgba(244, 243, 238, 0.9)',
                        opacity: isActive ? 1 : 0.78,
                      }}
                    >
                      {service.description}
                    </p>

                    <div
                      className="w-28 sm:w-36 aspect-[4/3] shrink-0 rounded-[8px] overflow-hidden transition-all duration-500"
                      style={{
                        opacity: isActive ? 1 : 0.35,
                        transform: isActive ? 'scale(1)' : 'scale(0.95)',
                      }}
                    >
                      <img
                        src={visual.image}
                        alt={visual.alt}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </div>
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
