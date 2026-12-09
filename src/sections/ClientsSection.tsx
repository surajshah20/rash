import React, { useEffect, useRef, useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { studioData, type ClientItem } from '../data/studioData';
import { gsap, isTouchDevice, prefersReducedMotion } from '../lib/animations';
import { SplitText } from '../components/reactbits/SplitText';

const renderAbstractClientSvg = (index: number) => {
  const palettes = [
    { bg: '#0B0B0A', a: '#C8E01C', b: '#0E3B2A' },
    { bg: '#071917', a: '#2DD4BF', b: '#F59E0B' },
    { bg: '#EAE3D5', a: '#D95D39', b: '#1C1917' },
    { bg: '#0D0C1D', a: '#38BDF8', b: '#818CF8' },
    { bg: '#1B1A17', a: '#E5E0D8', b: '#C8E01C' },
    { bg: '#0E3B2A', a: '#F4F3EE', b: '#C8E01C' },
  ];
  const p = palettes[index % palettes.length];
  return (
    <svg viewBox="0 0 240 160" className="w-full h-full" aria-hidden="true">
      <rect width="240" height="160" fill={p.bg} />
      {index % 3 === 0 && (
        <>
          <circle cx="170" cy="54" r="52" fill={p.b} />
          <circle cx="170" cy="54" r="24" fill={p.a} />
          <rect x="20" y="24" width="76" height="4" rx="2" fill={p.a} />
        </>
      )}
      {index % 3 === 1 && (
        <>
          <path d="M0 120 Q 80 30, 160 95 T 240 45 L 240 160 L 0 160 Z" fill={p.b} fillOpacity="0.65" />
          <circle cx="64" cy="56" r="22" fill="none" stroke={p.a} strokeWidth="2.5" />
        </>
      )}
      {index % 3 === 2 && (
        <>
          <rect x="132" y="22" width="84" height="84" rx="14" fill={p.a} />
          <circle cx="72" cy="84" r="40" fill={p.b} fillOpacity="0.85" />
        </>
      )}
    </svg>
  );
};

export const ClientsSection: React.FC = () => {
  const { isDevMode } = useTheme();
  const [hovered, setHovered] = useState<{ client: ClientItem; index: number } | null>(null);
  const [isTouch, setIsTouch] = useState(false);
  const previewRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsTouch(isTouchDevice());
  }, []);

  useEffect(() => {
    if (prefersReducedMotion() || isTouchDevice()) return;
    const preview = previewRef.current;
    if (!preview) return;

    const xTo = gsap.quickTo(preview, 'x', { duration: 0.28, ease: 'power3.out' });
    const yTo = gsap.quickTo(preview, 'y', { duration: 0.28, ease: 'power3.out' });

    const onMove = (e: MouseEvent) => {
      xTo(e.clientX + 24);
      yTo(e.clientY - 90);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <section className="relative z-10 py-20 sm:py-32">
      <div className="container-rash">
        <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span
              className="font-mono-label text-xs uppercase block mb-2"
              style={{ color: isDevMode ? 'var(--color-lime)' : 'var(--fg-muted)' }}
            >
              {isDevMode ? '// 05 clients_collaborators' : '05 / Clients & Collaborators'}
            </span>
            <SplitText
              text="Teams we've shipped with."
              as="h2"
              className="font-display text-4xl sm:text-5xl font-bold tracking-tight"
            />
          </div>
          <span className="font-mono-label text-xs" style={{ color: 'var(--fg-muted)' }}>
            (Placeholder roster)
          </span>
        </div>

        <ul
          className="border-t rounded-[24px] px-2 sm:px-4"
          style={{
            borderColor: 'var(--border)',
            backgroundColor: 'color-mix(in srgb, var(--bg) 90%, transparent)',
          }}
        >
          {studioData.clients.map((client, index) => (
            <li
              key={client.name}
              onMouseEnter={() => !isTouch && setHovered({ client, index })}
              onMouseLeave={() => !isTouch && setHovered(null)}
              className="group border-b py-5 sm:py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 transition-colors hover:bg-[var(--bg-elevated)] px-2 sm:px-4 rounded-xl"
              style={{ borderColor: 'var(--border)' }}
            >
              <span className="font-display text-2xl sm:text-4xl font-semibold tracking-tight transition-transform duration-300 group-hover:translate-x-2">
                {client.name}
              </span>
              <div className="flex items-center gap-6 text-sm" style={{ color: 'var(--fg-muted)' }}>
                <span>{client.sector}</span>
                <span className="font-mono-label text-xs">{client.year}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Cursor-Following Tilted Abstract CSS/SVG Preview (Desktop only, disabled on touch) */}
      {!isTouch && (
        <div
          ref={previewRef}
          aria-hidden="true"
          className="hidden md:block fixed top-0 left-0 z-40 pointer-events-none w-[240px] h-[160px] rounded-[20px] overflow-hidden border shadow-2xl transition-opacity duration-200"
          style={{
            opacity: hovered ? 1 : 0,
            transform: 'rotate(-6deg)',
            borderColor: 'var(--border-strong)',
            backgroundColor: 'var(--bg-card)',
          }}
        >
          {hovered && (
            <div className="relative w-full h-full">
              {renderAbstractClientSvg(hovered.index)}
              <div className="absolute inset-0 p-4 flex flex-col justify-between bg-gradient-to-t from-black/65 via-transparent to-transparent">
                <span className="font-mono-label text-[10px] text-[#C8E01C] uppercase">
                  {hovered.client.year}
                </span>
                <span className="font-display text-base font-bold text-[#F4F3EE]">
                  {hovered.client.previewLabel}
                </span>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
};
