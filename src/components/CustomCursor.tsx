import React, { useEffect, useRef, useState } from 'react';
import { gsap, isTouchDevice, prefersReducedMotion } from '../lib/animations';

type CursorMode = 'default' | 'pointer' | 'view';

export const CustomCursor: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<CursorMode>('default');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (isTouchDevice() || prefersReducedMotion()) {
      document.body.classList.remove('has-custom-cursor');
      setEnabled(false);
      return;
    }

    setEnabled(true);
    document.body.classList.add('has-custom-cursor');

    const el = cursorRef.current;
    if (!el) return;

    const xTo = gsap.quickTo(el, 'x', { duration: 0.22, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.22, ease: 'power3.out' });

    const onMove = (e: MouseEvent) => {
      setVisible(true);
      xTo(e.clientX);
      yTo(e.clientY);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const viewEl = target.closest('[data-cursor="view"]');
      if (viewEl) {
        setMode('view');
        return;
      }

      const pointerEl = target.closest('a, button, [data-cursor="pointer"]');
      if (pointerEl) {
        setMode('pointer');
        return;
      }

      setMode('default');
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="fixed top-0 left-0 z-[9995] pointer-events-none -translate-x-1/2 -translate-y-1/2 transition-opacity duration-200"
      style={{ opacity: visible ? 1 : 0 }}
    >
      <div
        className={`flex items-center justify-center rounded-full font-mono-label uppercase transition-all duration-200 ${
          mode === 'view'
            ? 'h-14 w-14 text-[11px] font-semibold tracking-wider'
            : mode === 'pointer'
            ? 'h-9 w-9 opacity-80'
            : 'h-3.5 w-3.5'
        }`}
        style={{
          backgroundColor:
            mode === 'view'
              ? 'var(--color-lime)'
              : mode === 'pointer'
              ? 'rgba(200, 224, 28, 0.35)'
              : 'var(--color-lime)',
          color: 'var(--color-ink)',
          border: mode === 'pointer' ? '1.5px solid var(--color-lime)' : 'none',
        }}
      >
        {mode === 'view' ? 'View' : null}
      </div>
    </div>
  );
};
