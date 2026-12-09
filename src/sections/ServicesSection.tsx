import React, { useEffect, useRef } from 'react';
import { Box, Code2, Cpu, Layout, Sparkles } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { studioData, type ServiceItem } from '../data/studioData';
import { gsap, prefersReducedMotion } from '../lib/animations';
import { SplitText } from '../components/reactbits/SplitText';

const iconMap: Record<ServiceItem['icon'], React.ReactNode> = {
  sparkles: <Sparkles size={20} strokeWidth={1.75} />,
  layout: <Layout size={20} strokeWidth={1.75} />,
  code: <Code2 size={20} strokeWidth={1.75} />,
  cpu: <Cpu size={20} strokeWidth={1.75} />,
  box: <Box size={20} strokeWidth={1.75} />,
};

export const ServicesSection: React.FC = () => {
  const { isDevMode } = useTheme();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || prefersReducedMotion()) return;

    const cards = el.querySelectorAll<HTMLElement>('[data-service-card]');
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        { y: 40, opacity: 0, rotate: -1.5 },
        {
          y: 0,
          opacity: 1,
          rotate: 0,
          duration: 0.65,
          stagger: 0.09,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 80%',
            once: true,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="services" className="relative z-10 py-20 sm:py-32">
      <div className="container-rash">
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span
              className="font-mono-label text-xs uppercase block mb-2"
              style={{ color: isDevMode ? 'var(--color-lime)' : 'var(--fg-muted)' }}
            >
              {isDevMode ? '// 03 services[]' : '03 / Services'}
            </span>
            <SplitText
              text="What we design & ship."
              as="h2"
              className="font-display text-4xl sm:text-6xl font-bold tracking-tight"
            />
          </div>
          <p className="max-w-md text-sm sm:text-base" style={{ color: 'var(--fg-muted)' }}>
            Five disciplines, one integrated team. No bloated retainers or mystery subcontractors.
          </p>
        </div>

        <div ref={containerRef} className="flex flex-col gap-4">
          {studioData.services.map((service) => (
            <div
              key={service.id}
              data-service-card
              className="group rounded-[24px] border p-6 sm:p-8 transition-all duration-300 hover:-translate-y-1"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border)',
              }}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
                <div className="lg:col-span-4 flex items-center gap-4">
                  <div
                    className="h-11 w-11 shrink-0 rounded-full flex items-center justify-center border transition-colors group-hover:bg-[var(--color-lime)] group-hover:text-[var(--color-ink)] group-hover:border-transparent"
                    style={{ borderColor: 'var(--border-strong)' }}
                  >
                    {iconMap[service.icon]}
                  </div>
                  <div>
                    <span
                      className="font-mono-label text-[11px] block"
                      style={{ color: 'var(--fg-muted)' }}
                    >
                      {service.number}
                    </span>
                    <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight">
                      {service.title}
                    </h3>
                  </div>
                </div>

                <p
                  className="lg:col-span-5 text-sm sm:text-base leading-relaxed"
                  style={{ color: 'var(--fg-muted)' }}
                >
                  {service.description}
                </p>

                <div className="lg:col-span-3 flex flex-wrap lg:justify-end gap-2">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border px-3 py-1 text-xs font-mono-label"
                      style={{ borderColor: 'var(--border)' }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
