import React, { useEffect, useRef, useState } from 'react';
import { isTouchDevice, prefersReducedMotion } from '../lib/animations';

type CursorMode = 'default' | 'pointer' | 'view' | 'native';

export const CustomCursor: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [hasPointer, setHasPointer] = useState(false);
  const [mode, setMode] = useState<CursorMode>('default');

  useEffect(() => {
    const checkEligible = () => !isTouchDevice() && !prefersReducedMotion();

    if (!checkEligible()) {
      document.documentElement.classList.remove('has-custom-cursor');
      setEnabled(false);
      return;
    }

    setEnabled(true);

    let rafId = 0;
    let initialized = false;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const renderFrame = () => {
      const el = cursorRef.current;
      if (el && initialized) {
        currentX += (targetX - currentX) * 0.28;
        currentY += (targetY - currentY) * 0.28;
        el.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
      }
      rafId = window.requestAnimationFrame(renderFrame);
    };

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;

      if (!initialized) {
        initialized = true;
        currentX = e.clientX;
        currentY = e.clientY;
        const el = cursorRef.current;
        if (el) {
          el.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
        }
        document.documentElement.classList.add('has-custom-cursor');
        setHasPointer(true);
      }

      const target = e.target as HTMLElement | null;
      if (!target) return;

      // Use native cursor over form inputs, textareas, selects, and active text selections
      const selection = window.getSelection();
      const isSelectingText = Boolean(selection && selection.type === 'Range' && selection.toString().length > 0);
      if (
        isSelectingText ||
        target.closest('input, textarea, select, [contenteditable="true"]')
      ) {
        setMode('native');
        return;
      }

      if (target.closest('[data-cursor="view"]')) {
        setMode('view');
        return;
      }

      if (target.closest('a, button, [data-cursor="pointer"]')) {
        setMode('pointer');
        return;
      }

      setMode('default');
    };

    const onLeave = () => {
      setHasPointer(false);
      initialized = false;
      document.documentElement.classList.remove('has-custom-cursor');
    };

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMotionChange = () => {
      if (!checkEligible()) {
        onLeave();
        setEnabled(false);
      }
    };

    rafId = window.requestAnimationFrame(renderFrame);
    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    motionQuery.addEventListener?.('change', onMotionChange);

    return () => {
      window.cancelAnimationFrame(rafId);
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      motionQuery.removeEventListener?.('change', onMotionChange);
    };
  }, []);

  if (!enabled) return null;

  const sizeClass =
    mode === 'view'
      ? 'h-14 w-14 text-[11px] font-semibold tracking-wider'
      : mode === 'pointer'
      ? 'h-8 w-8'
      : 'h-[14px] w-[14px]';

  const isVisible = hasPointer && mode !== 'native';

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="fixed top-0 left-0 pointer-events-none"
      style={{
        zIndex: 2147483647,
        opacity: isVisible ? 1 : 0,
      }}
    >
      <div
        className={`flex items-center justify-center rounded-full font-mono-label uppercase transition-[width,height,transform] duration-150 ease-out ${sizeClass}`}
        style={{
          backgroundColor: '#C8E01C',
          color: '#0B0B0A',
          border: '1.5px solid #0B0B0A',
          boxShadow: '0 2px 8px rgba(11, 11, 10, 0.22)',
        }}
      >
        {mode === 'view' ? 'View' : null}
      </div>
    </div>
  );
};
