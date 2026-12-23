import React, { useEffect, useRef, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { usePageTransition } from '../context/TransitionContext';
import { studioData } from '../data/studioData';
import { prefersReducedMotion } from '../lib/animations';

export const PillNav: React.FC<{ ready?: boolean }> = ({ ready = true }) => {
  const { isDevMode, toggleTheme } = useTheme();
  const { navigateWithWipe } = usePageTransition();
  const location = useLocation();

  const [isHidden, setIsHidden] = useState(false);
  const [isScrolled, setIsScrolled] = useState(() =>
    typeof window !== 'undefined' ? window.scrollY > 8 : false
  );
  const [overHero, setOverHero] = useState(() =>
    typeof document !== 'undefined'
      ? document.documentElement.getAttribute('data-nav-over-hero') === 'true'
      : false
  );
  const [mobileOpen, setMobileOpen] = useState(false);
  const lastScrollY = useRef(0);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const syncNavHeight = () => {
      const h = Math.round(el.getBoundingClientRect().height);
      if (h > 0) {
        document.documentElement.style.setProperty('--nav-h', `${h}px`);
      }
    };
    syncNavHeight();
    const ro = new ResizeObserver(syncNavHeight);
    ro.observe(el);
    window.addEventListener('resize', syncNavHeight);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', syncNavHeight);
    };
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    const syncHeroState = () => {
      setOverHero(document.documentElement.getAttribute('data-nav-over-hero') === 'true');
    };
    syncHeroState();
    window.addEventListener('rash:nav-hero-change', syncHeroState);
    return () => window.removeEventListener('rash:nav-hero-change', syncHeroState);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;
      setIsScrolled(currentY > 8);
      if (!prefersReducedMotion() && !mobileOpen) {
        if (currentY > 140 && currentY > lastScrollY.current + 6) {
          setIsHidden(true);
        } else if (currentY < lastScrollY.current - 6 || currentY <= 100) {
          setIsHidden(false);
        }
      } else {
        setIsHidden(false);
      }
      lastScrollY.current = currentY;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [mobileOpen]);

  const handleToggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    toggleTheme({
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    });
  };

  const isHeroTransparent = overHero && !mobileOpen;

  return (
    <header
      ref={headerRef}
      className="fixed top-0 left-0 right-0 z-50 border-b"
      style={{
        backgroundColor: isHeroTransparent ? 'transparent' : isScrolled ? 'var(--bg)' : 'transparent',
        borderColor: isHeroTransparent
          ? 'transparent'
          : isScrolled
            ? 'var(--border-subtle)'
            : 'transparent',
        color: isHeroTransparent ? '#FFFFFF' : 'var(--fg)',
        opacity: ready ? 1 : 0,
        transform: !ready
          ? 'translateY(-12px)'
          : isHidden
            ? 'translateY(-100%)'
            : 'translateY(0%)',
        transition:
          'background-color 180ms ease, border-color 180ms ease, color 180ms ease, transform 340ms cubic-bezier(0.22, 1, 0.36, 1), opacity 300ms cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      <nav
        aria-label="Primary navigation"
        className={`container-rash h-16 sm:h-[72px] flex items-center justify-between gap-4 ${
          ready ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
      >
        {/* Left: RASH halftone mark */}
        <button
          type="button"
          onClick={() => navigateWithWipe('/')}
          aria-label="RASH home"
          className="inline-flex items-center hover:opacity-75 transition-opacity"
        >
          <img
            src={
              isHeroTransparent || isDevMode
                ? '/brand/RASH-mark-paper.svg'
                : '/brand/RASH-mark-ink.svg'
            }
            alt="RASH"
            width={693}
            height={780}
            className="h-[34px] sm:h-9 w-auto block"
          />
        </button>

        {/* Center/Right: Links + Plain Light/Dark toggle + Main CTA */}
        <div className="hidden md:flex items-center gap-7">
          <div className="flex items-center gap-6">
            {studioData.nav.links.map((link) => {
              const active =
                location.pathname === link.to ||
                (link.to === '/work' && location.pathname.startsWith('/work/'));
              return (
                <button
                  key={link.to}
                  type="button"
                  onClick={() => navigateWithWipe(link.to)}
                  className="text-sm font-medium transition-opacity hover:opacity-100"
                  style={{
                    color: isHeroTransparent ? '#FFFFFF' : 'var(--fg)',
                    opacity: active ? 1 : isHeroTransparent ? 0.88 : 0.72,
                    textDecoration: active ? 'underline' : 'none',
                    textUnderlineOffset: '6px',
                  }}
                >
                  {link.label}
                </button>
              );
            })}
          </div>

          <div
            className="h-4 w-px"
            style={{
              backgroundColor: isHeroTransparent ? 'rgba(255,255,255,0.4)' : 'var(--border)',
            }}
          />

          <button
            type="button"
            onClick={handleToggle}
            aria-label={isDevMode ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex items-center justify-center h-9 w-9 rounded-full border transition-colors hover:bg-[var(--border)]"
            style={{
              borderColor: isHeroTransparent ? 'rgba(255,255,255,0.45)' : 'var(--border)',
              color: isHeroTransparent ? '#FFFFFF' : 'var(--fg)',
            }}
          >
            {isDevMode ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <button
            type="button"
            onClick={() => navigateWithWipe('/contact')}
            className="rounded-full px-5 py-2 text-sm font-semibold transition-transform hover:-translate-y-0.5"
            style={{
              backgroundColor: 'var(--accent)',
              color: 'var(--accent-fg)',
            }}
          >
            {studioData.nav.cta}
          </button>
        </div>

        {/* Mobile controls */}
        <div className="flex md:hidden items-center gap-2">
          <button
            type="button"
            onClick={handleToggle}
            aria-label={isDevMode ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex items-center justify-center h-9 w-9 rounded-full border"
            style={{
              borderColor: isHeroTransparent ? 'rgba(255,255,255,0.45)' : 'var(--border)',
              color: isHeroTransparent ? '#FFFFFF' : 'var(--fg)',
            }}
          >
            {isDevMode ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="p-2 rounded-md border"
            style={{
              borderColor: isHeroTransparent ? 'rgba(255,255,255,0.45)' : 'var(--border)',
              color: isHeroTransparent ? '#FFFFFF' : 'var(--fg)',
            }}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className="md:hidden border-t px-4 py-5 flex flex-col gap-3"
          style={{
            backgroundColor: 'var(--bg)',
            borderColor: 'var(--border)',
          }}
        >
          {studioData.nav.links.map((link) => (
            <button
              key={link.to}
              type="button"
              onClick={() => navigateWithWipe(link.to)}
              className="py-2 text-left font-display text-2xl font-bold tracking-tight"
            >
              {link.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => navigateWithWipe('/contact')}
            className="mt-2 rounded-full px-5 py-3 text-base font-semibold text-center"
            style={{
              backgroundColor: 'var(--accent)',
              color: 'var(--accent-fg)',
            }}
          >
            {studioData.nav.cta}
          </button>
        </div>
      )}
    </header>
  );
};
