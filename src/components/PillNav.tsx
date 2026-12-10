import React, { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { usePageTransition } from '../context/TransitionContext';
import { studioData } from '../data/studioData';
import { prefersReducedMotion } from '../lib/animations';
import { Magnet } from './reactbits/Magnet';

export const PillNav: React.FC<{ ready?: boolean }> = ({ ready = true }) => {
  const { theme, isDevMode, toggleTheme } = useTheme();
  const { navigateWithWipe } = usePageTransition();
  const location = useLocation();

  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;
      setIsScrolled(currentY > 48);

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

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 flex flex-col items-center pointer-events-none px-3 sm:px-6 pt-3 sm:pt-5"
      style={{
        opacity: ready ? 1 : 0,
        transform: !ready
          ? 'translateY(-16px)'
          : isHidden
            ? 'translateY(-130%)'
            : 'translateY(0%)',
        transition:
          'transform 380ms cubic-bezier(0.22, 1, 0.36, 1), opacity 340ms cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      <nav
        aria-label="Primary navigation"
        className={`${ready ? 'pointer-events-auto' : 'pointer-events-none'} flex items-center justify-between gap-2 sm:gap-4 rounded-full border backdrop-blur-md transition-all duration-300 ${
          isScrolled ? 'px-3 py-1.5 sm:px-4 sm:py-2 scale-[0.96]' : 'px-3.5 py-2 sm:px-5 sm:py-2.5 scale-100'
        }`}
        style={{
          backgroundColor: 'var(--pill-bg)',
          borderColor: 'var(--pill-border)',
          boxShadow: '0 10px 30px -12px rgba(0,0,0,0.16)',
        }}
      >
        {/* Logo */}
        <button
          type="button"
          onClick={() => navigateWithWipe('/')}
          data-cursor="pointer"
          className="font-display font-extrabold text-sm sm:text-base tracking-tight uppercase px-2 py-1 rounded-full transition-opacity hover:opacity-75 text-[var(--fg)]"
          aria-label="RASH Home"
        >
          {studioData.brand.name}
        </button>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-1">
          {studioData.nav.links.map((link) => {
            const active =
              location.pathname === link.to ||
              (link.to === '/work' && location.pathname.startsWith('/work/'));
            return (
              <li key={link.to}>
                <button
                  type="button"
                  onClick={() => navigateWithWipe(link.to)}
                  data-cursor="pointer"
                  className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors ${
                    active
                      ? 'bg-[var(--fg)] text-[var(--bg)]'
                      : 'text-[var(--fg)] hover:bg-[var(--border)]'
                  }`}
                >
                  {link.label}
                </button>
              </li>
            );
          })}
        </ul>

        {/* Mode Toggle + CTA + Mobile Menu */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={handleToggle}
            data-cursor="pointer"
            aria-label={`Switch to ${isDevMode ? 'Design' : 'Dev'} Mode`}
            aria-pressed={isDevMode}
            className="flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-[11px] sm:text-xs font-mono-label uppercase transition-colors hover:border-[var(--border-strong)]"
            style={{ borderColor: 'var(--border)' }}
          >
            <span
              className="h-2 w-2 rounded-full transition-colors"
              style={{
                backgroundColor: theme === 'dev' ? 'var(--color-lime)' : 'var(--fg)',
              }}
            />
            <span className="hidden xs:inline sm:inline">
              {isDevMode ? 'DEV MODE' : 'DESIGN MODE'}
            </span>
            <span className="xs:hidden sm:hidden">{isDevMode ? 'DEV' : 'DES'}</span>
          </button>

          <Magnet padding={28} magnetStrength={4} className="hidden sm:inline-block">
            <button
              type="button"
              onClick={() => navigateWithWipe('/contact')}
              data-cursor="pointer"
              className="rounded-full px-4 py-1.5 text-xs sm:text-sm font-semibold transition-transform active:scale-95"
              style={{
                backgroundColor: 'var(--color-lime)',
                color: 'var(--color-ink)',
              }}
            >
              {studioData.nav.cta}
            </button>
          </Magnet>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center rounded-full p-2 border"
            style={{ borderColor: 'var(--border)' }}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Drawer */}
      {mobileOpen && (
        <div
          className="pointer-events-auto md:hidden mt-2 w-full max-w-[340px] rounded-[24px] border p-4 backdrop-blur-xl"
          style={{
            backgroundColor: 'var(--bg-card)',
            borderColor: 'var(--border-strong)',
            boxShadow: '0 20px 50px -12px rgba(0,0,0,0.28)',
          }}
        >
          <ul className="flex flex-col gap-1">
            {studioData.nav.links.map((link) => {
              const active = location.pathname === link.to;
              return (
                <li key={link.to}>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      navigateWithWipe(link.to);
                    }}
                    className={`w-full text-left px-4 py-2.5 rounded-full text-base font-medium transition-colors ${
                      active
                        ? 'bg-[var(--fg)] text-[var(--bg)]'
                        : 'text-[var(--fg)] hover:bg-[var(--border)]'
                    }`}
                  >
                    {link.label}
                  </button>
                </li>
              );
            })}
          </ul>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              navigateWithWipe('/contact');
            }}
            className="mt-3 w-full rounded-full px-4 py-2.5 text-sm font-semibold"
            style={{
              backgroundColor: 'var(--color-lime)',
              color: 'var(--color-ink)',
            }}
          >
            {studioData.nav.cta}
          </button>
        </div>
      )}
    </header>
  );
};
