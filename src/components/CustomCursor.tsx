import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { isTouchDevice, prefersReducedMotion } from '../lib/animations';

/**
 * Contextual cursor pill: appears ONLY over clickable project cards ([data-cursor="view"]),
 * follows pointer 1:1 in rAF, and resets on route change.
 */
export const CustomCursor: React.FC = () => {
  const { pathname } = useLocation();
  const [enabled, setEnabled] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const cursorRef = useRef<HTMLDivElement>(null);
  const posRef = useRef({ x: -100, y: -100, active: false });

  // Reset cursor visibility on route change
  useEffect(() => {
    setIsVisible(false);
  }, [pathname]);

  useEffect(() => {
    const check = () => !isTouchDevice() && !prefersReducedMotion();
    if (!check()) {
      setEnabled(false);
      return;
    }
    setEnabled(true);

    let rafId = 0;
    const renderPosition = () => {
      rafId = 0;
      const el = cursorRef.current;
      if (!el || !posRef.current.active) return;
      el.style.transform = `translate3d(${posRef.current.x}px, ${posRef.current.y}px, 0) translate(-50%, -50%)`;
    };

    const onMouseMove = (e: MouseEvent) => {
      posRef.current.x = e.clientX;
      posRef.current.y = e.clientY;
      posRef.current.active = true;

      const target = e.target as HTMLElement | null;
      const overView = Boolean(
        target?.closest('a[data-cursor="view"], article[data-cursor="view"], button[data-cursor="view"]')
      );
      setIsVisible(overView);

      if (!rafId) {
        rafId = window.requestAnimationFrame(renderPosition);
      }
    };

    const onLeave = () => setIsVisible(false);

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[9999] rounded-full px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider shadow-lg transition-opacity duration-150"
      style={{
        backgroundColor: 'var(--fg)',
        color: 'var(--bg)',
        opacity: isVisible ? 1 : 0,
        transform: 'translate3d(-100px, -100px, 0)',
      }}
    >
      View
    </div>
  );
};
