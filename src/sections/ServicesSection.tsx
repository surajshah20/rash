import React, { useEffect, useRef } from 'react';
import { Box, Code2, Layout, Package, Sparkles } from 'lucide-react';
import { studioData, type ServiceItem } from '../data/studioData';
import { gsap, prefersReducedMotion } from '../lib/animations';
import { SplitText } from '../components/reactbits/SplitText';

const iconMap: Record<ServiceItem['icon'], React.ReactNode> = {
  sparkles: <Sparkles size={22} strokeWidth={1.75} />,
  package: <Package size={22} strokeWidth={1.75} />,
  layout: <Layout size={22} strokeWidth={1.75} />,
  code: <Code2 size={22} strokeWidth={1.75} />,
  box: <Box size={22} strokeWidth={1.75} />,
};

export const ServicesSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const cards = el.querySelectorAll<HTMLElement>('[data-service-card]');
    if (!cards.length) return;

    if (prefersReducedMotion()) {
      gsap.fromTo(
        cards,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.35,
          stagger: 0.06,
          scrollTrigger: { trigger: el, start: 'top 85%', once: true },
        }
      );
      return;
    }

    const ctx = gsap.context(() => {
      cards.forEach((card, idx) => {
        if (idx === cards.length - 1) return;
        gsap.to(card, {
          scale: 0.96,
          opacity: 0.78,
          ease: 'none',
          scrollTrigger: {
            trigger: cards[idx + 1],
            start: 'top 76%',
            end: 'top 28%',
            scrub: 0.5,
          },
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const visibleServices = studioData.services.filter((s) => s.showOnSite);

  return (
    <section
      id="services"
      className="relative z-10 min-h-[85svh] flex flex-col justify-center py-20 sm:py-28"
    >
      <div className="container-rash">
        <div className="mb-12 sm:mb-16 flex flex-col md:flex-row md:items-baseline justify-between gap-4 pb-6 border-b" style={{ borderColor: 'var(--border)' }}>
          <SplitText
            text={studioData.servicesMeta.heading}
            as="h2"
            className="type-h1 font-bold"
          />
          <p className="type-body font-medium" style={{ color: 'var(--fg-muted)' }}>
            {studioData.servicesMeta.subtitle}
          </p>
        </div>

        <div ref={containerRef} className="flex flex-col gap-5 pb-6">
          {visibleServices.map((service, idx) => (
            <div
              key={service.id}
              data-service-card
              className="group md:sticky rounded-[16px] border p-6 sm:p-10 will-change-transform transition-colors"
              style={{
                top: `${88 + idx * 16}px`,
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-strong)',
              }}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
                <div className="lg:col-span-5 flex items-center gap-4">
                  <div
                    className="h-12 w-12 shrink-0 rounded-full flex items-center justify-center transition-colors"
                    style={{
                      backgroundColor: 'var(--accent)',
                      color: 'var(--accent-fg)',
                    }}
                  >
                    {iconMap[service.icon]}
                  </div>
                  <div>
                    <span className="type-caption font-semibold uppercase tracking-wider block" style={{ color: 'var(--fg-muted)' }}>
                      {service.discipline}
                    </span>
                    <h3 className="type-h3 font-bold mt-0.5">
                      {service.title}
                    </h3>
                  </div>
                </div>

                <p
                  className="lg:col-span-7 type-body"
                  style={{ color: 'var(--fg-muted)' }}
                >
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
