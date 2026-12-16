import React, { useEffect, useRef, useState } from 'react';
import { studioData } from '../data/studioData';
import { gsap, prefersReducedMotion, ScrollTrigger } from '../lib/animations';
import { SplitText } from '../components/reactbits/SplitText';
import { usePageTransition } from '../context/TransitionContext';

const SERVICE_COLORS: Record<string, string> = {
  'logo-brand-identity': '#0E3B2A',
  'packaging-design': '#2A211C',
  'ui-ux-design': '#12263A',
  'websites-web-apps': '#162430',
  '3d-interactive': '#241B2F',
};

interface ServicesSectionProps {
  variant?: 'home' | 'page';
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ variant = 'home' }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const { navigateWithCrossfade } = usePageTransition();
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [focusedId, setFocusedId] = useState<string | null>(null);

  const visibleServices = studioData.services.filter((s) => s.showOnSite);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion() || variant === 'page') return;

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
  }, [variant, visibleServices.length]);

  if (variant === 'page') {
    const groups = [
      { label: 'Design', items: visibleServices.filter((s) => s.discipline === 'Design') },
      { label: 'Development', items: visibleServices.filter((s) => s.discipline === 'Build') },
    ];

    return (
      <section
        id="services"
        ref={sectionRef}
        onMouseLeave={() => setHoveredId(null)}
        className="relative z-10 py-20 sm:py-28"
        style={{ backgroundColor: '#0B0B0A', color: '#F8F8F7' }}
      >
        <div className="container-rash">
          <div
            className="mb-12 sm:mb-16 pb-6 border-b flex flex-col md:flex-row md:items-baseline justify-between gap-4"
            style={{ borderColor: 'rgba(248, 248, 247, 0.16)' }}
          >
            <SplitText
              text={studioData.servicesMeta.heading}
              as="h2"
              className="type-h1 font-bold"
            />
            <p className="type-body font-medium" style={{ color: 'rgba(248, 248, 247, 0.78)' }}>
              {studioData.servicesMeta.subtitle}
            </p>
          </div>

          <div className="flex flex-col gap-14 sm:gap-20">
            {groups.map((group) => (
              <div key={group.label}>
                <p
                  className="font-mono-label text-xs uppercase tracking-wider mb-4"
                  style={{ color: 'rgba(248, 248, 247, 0.68)' }}
                >
                  {group.label}
                </p>

                <div className="border-t" style={{ borderColor: 'rgba(248, 248, 247, 0.16)' }}>
                  {group.items.map((service) => {
                    const isRowActive = hoveredId === service.id || focusedId === service.id;

                    return (
                      <div
                        key={service.id}
                        tabIndex={0}
                        onMouseEnter={() => setHoveredId(service.id)}
                        onFocus={() => setFocusedId(service.id)}
                        onBlur={(e) => {
                          if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                            setFocusedId((prev) => (prev === service.id ? null : prev));
                          }
                        }}
                        className="border-b px-4 sm:px-6 py-8 sm:py-12 transition-colors duration-200 ease-out motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
                        style={{
                          borderColor: 'rgba(248, 248, 247, 0.16)',
                          backgroundColor: isRowActive ? '#0E3B2A' : 'transparent',
                          color: '#F8F8F7',
                        }}
                      >
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start lg:items-end">
                          <div className="lg:col-span-7">
                            <h3
                              className="font-display font-bold tracking-[-0.03em] leading-[0.94]"
                              style={{ fontSize: 'clamp(2.35rem, 6.2vw, 5.75rem)' }}
                            >
                              {service.title}
                            </h3>
                          </div>

                          <div className="lg:col-span-5">
                            <p
                              className="text-base sm:text-lg leading-relaxed max-w-lg"
                              style={{
                                color: isRowActive ? '#F8F8F7' : 'rgba(248, 248, 247, 0.86)',
                              }}
                            >
                              {service.description}
                            </p>

                            {service.proof && service.proof.length > 0 && (
                              <div className="mt-4 flex flex-wrap items-baseline gap-x-2 gap-y-1 font-mono-label text-xs uppercase tracking-wider">
                                <span style={{ color: 'rgba(248, 248, 247, 0.72)' }}>SEEN IN</span>
                                <span>
                                  {service.proof.map((item, i) => (
                                    <React.Fragment key={item.href}>
                                      {i > 0 && <span aria-hidden="true"> &middot; </span>}
                                      <a
                                        href={item.href}
                                        onClick={(e) => {
                                          e.preventDefault();
                                          navigateWithCrossfade(item.href);
                                        }}
                                        className="underline-offset-4 hover:underline focus-visible:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F8F8F7]"
                                        style={{ color: '#F8F8F7' }}
                                      >
                                        {item.label}
                                      </a>
                                    </React.Fragment>
                                  ))}
                                </span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  const hoveredIndex = hoveredId ? visibleServices.findIndex((s) => s.id === hoveredId) : null;

  return (
    <section
      id="services"
      ref={sectionRef}
      onMouseLeave={() => setHoveredId(null)}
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
            const isActive = (hoveredIndex !== null && hoveredIndex !== -1 ? hoveredIndex : activeIndex) === idx;
            const fillBg = SERVICE_COLORS[service.id] ?? '#0E3B2A';

            return (
              <div
                key={service.id}
                onMouseEnter={() => setHoveredId(service.id)}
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
