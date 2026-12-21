import React from 'react';
import { ArrowUp } from 'lucide-react';
import { usePageTransition } from '../context/TransitionContext';
import { RASH_LINKEDIN_URL, studioData } from '../data/studioData';
import { scrollToTop } from '../lib/animations';
import { FooterWordmark } from './FooterWordmark';

export const Footer: React.FC = () => {
  const { navigateWithWipe } = usePageTransition();

  return (
    <footer
      className="relative z-20 pt-16 sm:pt-24 pb-8 overflow-hidden border-t"
      style={{
        borderColor: 'var(--border)',
        backgroundColor: 'var(--bg)',
      }}
    >
      <div className="container-rash">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-16">
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div>
              <span className="text-xs uppercase tracking-wider block mb-2" style={{ color: 'var(--fg-muted)' }}>
                {studioData.brand.descriptor}
              </span>
              <a
                href={`mailto:${studioData.brand.email}`}
                data-cursor="pointer"
                className="font-display text-2xl sm:text-3xl font-bold tracking-tight hover:underline"
              >
                {studioData.brand.email}
              </a>
              <p className="text-sm mt-2" style={{ color: 'var(--fg-muted)' }}>
                Kathmandu &amp; Bengaluru · working worldwide
              </p>
            </div>
          </div>

          <div className="lg:col-span-3">
            <p className="text-xs uppercase tracking-wider mb-4" style={{ color: 'var(--fg-muted)' }}>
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

          {studioData.socialLinks.some((s) => s.url.trim().length > 0) && (
            <div className="lg:col-span-2">
              <p className="text-xs uppercase tracking-wider mb-4" style={{ color: 'var(--fg-muted)' }}>
                Social
              </p>
              <ul className="flex flex-col gap-2.5 text-sm font-medium">
                {studioData.socialLinks
                  .filter((s) => s.url.trim().length > 0)
                  .map((s) => (
                    <li key={s.label}>
                      <a
                        href={s.url}
                        target="_blank"
                        rel="noreferrer"
                        data-cursor="pointer"
                        className="hover:opacity-70"
                      >
                        {s.label}
                      </a>
                    </li>
                  ))}
              </ul>
            </div>
          )}

          <div className="lg:col-span-2">
            <p className="text-xs uppercase tracking-wider mb-4" style={{ color: 'var(--fg-muted)' }}>
              Elsewhere
            </p>
            <ul className="flex flex-col gap-2.5 text-sm font-medium">
              <li>
                <a
                  href={RASH_LINKEDIN_URL}
                  target="_blank"
                  rel="noopener"
                  data-cursor="pointer"
                  className="hover:opacity-70"
                >
                  LinkedIn ↗
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 flex lg:justify-end items-start">
            <button
              type="button"
              onClick={scrollToTop}
              data-cursor="pointer"
              className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs uppercase tracking-wider transition-colors hover:bg-[var(--accent)] hover:text-[var(--accent-fg)] hover:border-transparent"
              style={{ borderColor: 'var(--border-strong)' }}
            >
              Back to top
              <ArrowUp size={14} />
            </button>
          </div>
        </div>

        {/* Halftone Dotted RASH Wordmark with Cursor Light */}
        <FooterWordmark />

        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs" style={{ color: 'var(--fg-muted)' }}>
          <span>© {new Date().getFullYear()} RASH Studio. All rights reserved.</span>
          <span>{studioData.brand.tagline}</span>
        </div>
      </div>
    </footer>
  );
};
