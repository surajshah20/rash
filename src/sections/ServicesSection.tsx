import React, { useState } from 'react';
import { studioData } from '../data/studioData';
import { SplitText } from '../components/reactbits/SplitText';
import { usePageTransition } from '../context/TransitionContext';

export const ServicesSection: React.FC = () => {
  const { navigateWithCrossfade } = usePageTransition();
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [focusedId, setFocusedId] = useState<string | null>(null);

  const visibleServices = studioData.services.filter((s) => s.showOnSite);

  const groups = [
    { label: 'Design', items: visibleServices.filter((s) => s.discipline === 'Design') },
    { label: 'Development', items: visibleServices.filter((s) => s.discipline === 'Development') },
  ];

  return (
    <section
      id="services"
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
                        backgroundColor: isRowActive ? '#222222' : 'transparent',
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
};
