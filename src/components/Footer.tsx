import React from 'react';
import { ArrowUp } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { usePageTransition } from '../context/TransitionContext';
import { studioData } from '../data/studioData';
import { scrollToTop } from '../lib/animations';
import { DotGrid } from './reactbits/DotGrid';

export const Footer: React.FC = () => {
  const { isDevMode } = useTheme();
  const { navigateWithWipe } = usePageTransition();

  return (
    <footer className="relative z-10 pt-16 sm:pt-24 pb-8 overflow-hidden border-t" style={{ borderColor: 'var(--border)' }}>
      <div className="container-rash">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-16">
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div>
              <span className="font-mono-label text-xs uppercase block mb-2" style={{ color: 'var(--fg-muted)' }}>
                {isDevMode ? '// footer.meta' : studioData.brand.descriptor}
              </span>
              <a
                href={`mailto:${studioData.brand.email}`}
                data-cursor="pointer"
                className="font-display text-2xl sm:text-3xl font-bold tracking-tight hover:underline"
              >
                {studioData.brand.email}
              </a>
              <p className="text-sm mt-2" style={{ color: 'var(--fg-muted)' }}>
                {studioData.brand.location}
              </p>
            </div>
          </div>

          <div className="lg:col-span-3">
            <p className="font-mono-label text-xs uppercase mb-4" style={{ color: 'var(--fg-muted)' }}>
              Sitemap
            </p>
            <ul className="flex flex-col gap-2.5 text-sm font-medium">
              <li>
                <button
                  type="button"
                  onClick={() => navigateWithWipe('/')}
                  data-cursor="pointer"
                  className="hover:opacity-70"
                >
                  Home
                </button>
              </li>
              {studioData.nav.links.map((link) => (
                <li key={link.to}>
                  <button
                    type="button"
                    onClick={() => navigateWithWipe(link.to)}
                    data-cursor="pointer"
                    className="hover:opacity-70"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="font-mono-label text-xs uppercase mb-4" style={{ color: 'var(--fg-muted)' }}>
              Social
            </p>
            <ul className="flex flex-col gap-2.5 text-sm font-medium">
              <li>
                <a href="https://x.com" target="_blank" rel="noreferrer" data-cursor="pointer" className="hover:opacity-70">
                  X / Twitter
                </a>
              </li>
              <li>
                <a href="https://github.com" target="_blank" rel="noreferrer" data-cursor="pointer" className="hover:opacity-70">
                  GitHub
                </a>
              </li>
              <li>
                <a href="https://instagram.com" target="_blank" rel="noreferrer" data-cursor="pointer" className="hover:opacity-70">
                  Instagram
                </a>
              </li>
              <li>
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" data-cursor="pointer" className="hover:opacity-70">
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 flex lg:justify-end items-start">
            <button
              type="button"
              onClick={scrollToTop}
              data-cursor="pointer"
              className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-mono-label uppercase transition-colors hover:bg-[var(--color-lime)] hover:text-[var(--color-ink)] hover:border-transparent"
              style={{ borderColor: 'var(--border-strong)' }}
            >
              Back to top
              <ArrowUp size={14} />
            </button>
          </div>
        </div>

        {/* Giant Halftone / Dotted RASH Wordmark */}
        <div className="relative rounded-[24px] overflow-hidden border py-8 sm:py-12 px-4" style={{ borderColor: 'var(--border)' }}>
          <DotGrid className="absolute inset-0 opacity-25" gap={12} radius={1.4} />
          <div className="relative z-10 text-center">
            <span
              className="wordmark-hero block w-full tracking-[-0.06em]"
              style={{
                color: 'transparent',
                WebkitTextStroke: '1.5px var(--fg)',
                backgroundImage:
                  'radial-gradient(var(--fg) 1.5px, transparent 1.5px)',
                backgroundSize: '8px 8px',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
              }}
            >
              {studioData.brand.name}
            </span>
          </div>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-mono-label" style={{ color: 'var(--fg-muted)' }}>
          <span>© {new Date().getFullYear()} RASH Studio. All rights reserved.</span>
          <span>{studioData.brand.tagline}</span>
        </div>
      </div>
    </footer>
  );
};
