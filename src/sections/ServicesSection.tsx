import React, { useEffect, useRef, useState } from 'react';
import { studioData } from '../data/studioData';
import { gsap, prefersReducedMotion, ScrollTrigger } from '../lib/animations';
import { SplitText } from '../components/reactbits/SplitText';

const SERVICE_COLORS: Record<string, string> = {
  'logo-brand-identity': '#FB5093',
  'packaging-design': '#2A211C',
  'ui-ux-design': '#0E3B2A',
  'websites-web-apps': '#162430',
  '3d-interactive': '#241B2F',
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
      onMouseLeave={() => setHoveredIndex(null)}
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
            const fillBg = SERVICE_COLORS[service.id] ?? '#0E3B2A';

            return (
              <div
                key={service.id}
                onMouseEnter={() => setHoveredIndex(idx)}
                className="relative border-b transition-colors duration-300 px-3 sm:px-6 -mx-3 sm:-mx-6 py-8 sm:py-12"
                style={{
                  borderColor: 'rgba(244, 243, 238, 0.16)',
                  backgroundColor: isActive ? fillBg : 'transparent',
                }}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start lg:items-end">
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
                  <div className="lg:col-span-5 lg:pl-6">
                    <p
                      className="text-base sm:text-lg leading-relaxed max-w-lg transition-opacity duration-300"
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
