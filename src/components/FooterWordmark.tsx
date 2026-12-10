import React, { useEffect, useRef, useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { isTouchDevice, prefersReducedMotion } from '../lib/animations';

interface DotCell {
  x: number;
  y: number;
  baseRadius: number;
  isLetter: boolean;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function mixRgb(
  c1: [number, number, number],
  c2: [number, number, number],
  t: number
): string {
  const r = Math.round(lerp(c1[0], c2[0], t));
  const g = Math.round(lerp(c1[1], c2[1], t));
  const b = Math.round(lerp(c1[2], c2[2], t));
  return `rgb(${r}, ${g}, ${b})`;
}

export const FooterWordmark: React.FC = () => {
  const { isDevMode } = useTheme();
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [canvasFailed, setCanvasFailed] = useState(false);

  const dotsRef = useRef<DotCell[]>([]);
  const sizeRef = useRef({ width: 0, height: 0, dpr: 1 });
  const inViewRef = useRef(false);
  const pointerTargetRef = useRef({ x: -9999, y: -9999, active: false });
  const pointerCurrentRef = useRef({ x: -9999, y: -9999, strength: 0 });
  const rafRef = useRef<number>(0);
  const isDevRef = useRef(isDevMode);
  const redrawRef = useRef<() => void>(() => {});

  useEffect(() => {
    isDevRef.current = isDevMode;
    redrawRef.current();
  }, [isDevMode]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let ctx: CanvasRenderingContext2D | null = null;
    try {
      ctx = canvas.getContext('2d');
      if (!ctx) {
        setCanvasFailed(true);
        return;
      }
    } catch {
      setCanvasFailed(true);
      return;
    }

    const reducedMotion = prefersReducedMotion();
    const touchOnly = isTouchDevice();

    const buildDotField = () => {
      const width = container.clientWidth;
      if (width <= 0) return;
      const height = Math.max(130, Math.round(width * 0.25));
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

      sizeRef.current = { width, height, dpr };
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      // Offscreen mask canvas for RASH letterforms (no stroke, fill only)
      const off = document.createElement('canvas');
      off.width = width;
      off.height = height;
      const offCtx = off.getContext('2d');
      if (!offCtx) return;

      const fontSize = Math.round(height * 0.94);
      offCtx.clearRect(0, 0, width, height);
      offCtx.fillStyle = '#000000';
      offCtx.textAlign = 'center';
      offCtx.textBaseline = 'middle';
      offCtx.font = `800 ${fontSize}px "Bricolage Grotesque", system-ui, sans-serif`;
      offCtx.fillText('RASH', width / 2, height * 0.54, width * 0.92);

      const img = offCtx.getImageData(0, 0, width, height).data;
      const gap = width < 520 ? 7 : 11;
      const cells: DotCell[] = [];

      const sampleAlpha = (sx: number, sy: number) => {
        const px = Math.max(0, Math.min(width - 1, Math.round(sx)));
        const py = Math.max(0, Math.min(height - 1, Math.round(sy)));
        return img[(py * width + px) * 4 + 3] / 255;
      };

      for (let y = gap * 0.5; y < height; y += gap) {
        for (let x = gap * 0.5; x < width; x += gap) {
          const centerA = sampleAlpha(x, y);
          if (centerA > 0.35) {
            // Sample neighbors to estimate stroke interior vs edge for halftone shading
            const offset = gap * 0.75;
            const avgNeighbor =
              (sampleAlpha(x - offset, y) +
                sampleAlpha(x + offset, y) +
                sampleAlpha(x, y - offset) +
                sampleAlpha(x, y + offset)) /
              4;

            // Subtle vertical shading gradient across the letterform
            const yShade = 0.85 + 0.15 * Math.sin((y / height) * Math.PI);
            const interiorFactor = 0.52 + 0.48 * avgNeighbor;
            const maxR = width < 520 ? 2.45 : 3.75;
            const baseRadius = maxR * interiorFactor * yShade;

            cells.push({ x, y, baseRadius, isLetter: true });
          } else {
            cells.push({
              x,
              y,
              baseRadius: width < 520 ? 0.75 : 1.0,
              isLetter: false,
            });
          }
        }
      }

      dotsRef.current = cells;
    };

    const drawFrame = (timeMs: number) => {
      if (!ctx) return false;
      const { width, height, dpr } = sizeRef.current;
      if (width <= 0 || height <= 0) return false;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const dev = isDevRef.current;
      const baseRgb: [number, number, number] = dev ? [244, 243, 238] : [11, 11, 10];
      // Derived from --color-deep-green / --accent-glow
      const accentRgb: [number, number, number] = dev ? [181, 195, 186] : [14, 59, 42];
      const bgDotStyle = dev ? 'rgba(244, 243, 238, 0.13)' : 'rgba(11, 11, 10, 0.13)';

      const pTarget = pointerTargetRef.current;
      const pCurr = pointerCurrentRef.current;

      let needsMoreFrames = false;

      if (!reducedMotion) {
        if (touchOnly && !pTarget.active) {
          // Idle traveling wave across letters on touch devices
          const waveX = ((Math.sin(timeMs * 0.00075) + 1) * 0.5) * width;
          const waveY = height * 0.5;
          pCurr.x = lerp(pCurr.x < -1000 ? waveX : pCurr.x, waveX, 0.08);
          pCurr.y = lerp(pCurr.y < -1000 ? waveY : pCurr.y, waveY, 0.08);
          pCurr.strength = lerp(pCurr.strength, 0.85, 0.06);
          needsMoreFrames = true;
        } else {
          const targetStrength = pTarget.active ? 1 : 0;
          if (pTarget.active) {
            if (pCurr.x < -1000) {
              pCurr.x = pTarget.x;
              pCurr.y = pTarget.y;
            } else {
              pCurr.x = lerp(pCurr.x, pTarget.x, 0.16);
              pCurr.y = lerp(pCurr.y, pTarget.y, 0.16);
            }
          }
          pCurr.strength = lerp(pCurr.strength, targetStrength, 0.12);

          if (
            pCurr.strength > 0.01 ||
            (pTarget.active &&
              (Math.abs(pCurr.x - pTarget.x) > 0.4 || Math.abs(pCurr.y - pTarget.y) > 0.4))
          ) {
            needsMoreFrames = true;
          }
        }
      }

      const lightRadius = width < 520 ? 120 : 180;
      const cells = dotsRef.current;

      for (let i = 0; i < cells.length; i++) {
        const dot = cells[i];
        let influence = 0;

        if (!reducedMotion && pCurr.strength > 0.005) {
          const dx = dot.x - pCurr.x;
          const dy = dot.y - pCurr.y;
          const dist = Math.hypot(dx, dy);
          if (dist < lightRadius) {
            const norm = 1 - dist / lightRadius;
            // Smooth cosine falloff
            influence = (0.5 - 0.5 * Math.cos(norm * Math.PI)) * pCurr.strength;
          }
        }

        if (dot.isLetter) {
          const r = dot.baseRadius * (1 + influence * 0.95);
          ctx.fillStyle = influence > 0.01 ? mixRgb(baseRgb, accentRgb, influence) : mixRgb(baseRgb, accentRgb, 0);
          ctx.beginPath();
          ctx.arc(dot.x, dot.y, r, 0, Math.PI * 2);
          ctx.fill();
        } else {
          const r = dot.baseRadius * (1 + influence * 0.45);
          ctx.fillStyle = bgDotStyle;
          ctx.beginPath();
          ctx.arc(dot.x, dot.y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      return needsMoreFrames;
    };

    const startLoop = () => {
      if (rafRef.current) return;
      const tick = (t: number) => {
        rafRef.current = 0;
        if (!inViewRef.current) return;
        const keepGoing = drawFrame(t);
        if (keepGoing && inViewRef.current) {
          rafRef.current = window.requestAnimationFrame(tick);
        }
      };
      rafRef.current = window.requestAnimationFrame(tick);
    };

    redrawRef.current = () => {
      drawFrame(performance.now());
    };

    const init = () => {
      buildDotField();
      drawFrame(performance.now());
      if (!reducedMotion && touchOnly && inViewRef.current) {
        startLoop();
      }
    };

    if (document.fonts?.ready) {
      document.fonts.ready.then(init);
    } else {
      init();
    }

    const ro = new ResizeObserver(() => {
      buildDotField();
      drawFrame(performance.now());
    });
    ro.observe(container);

    const io = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = entry.isIntersecting;
        if (entry.isIntersecting) {
          drawFrame(performance.now());
          if (!reducedMotion && (touchOnly || pointerTargetRef.current.active)) {
            startLoop();
          }
        } else if (rafRef.current) {
          window.cancelAnimationFrame(rafRef.current);
          rafRef.current = 0;
        }
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    const onPointerMove = (e: MouseEvent) => {
      if (reducedMotion || touchOnly) return;
      const rect = canvas.getBoundingClientRect();
      pointerTargetRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        active: true,
      };
      if (inViewRef.current) startLoop();
    };

    const onPointerLeave = () => {
      pointerTargetRef.current.active = false;
      if (!reducedMotion && inViewRef.current) startLoop();
    };

    const onTouchMove = (e: TouchEvent) => {
      if (reducedMotion || !e.touches[0]) return;
      const rect = canvas.getBoundingClientRect();
      pointerTargetRef.current = {
        x: e.touches[0].clientX - rect.left,
        y: e.touches[0].clientY - rect.top,
        active: true,
      };
      if (inViewRef.current) startLoop();
    };

    const onTouchEnd = () => {
      pointerTargetRef.current.active = false;
    };

    canvas.addEventListener('mousemove', onPointerMove, { passive: true });
    canvas.addEventListener('mouseleave', onPointerLeave);
    canvas.addEventListener('touchmove', onTouchMove, { passive: true });
    canvas.addEventListener('touchend', onTouchEnd);

    return () => {
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener('mousemove', onPointerMove);
      canvas.removeEventListener('mouseleave', onPointerLeave);
      canvas.removeEventListener('touchmove', onTouchMove);
      canvas.removeEventListener('touchend', onTouchEnd);
    };
  }, []);

  if (canvasFailed) {
    return (
      <div className="py-10 text-center">
        <span className="wordmark-hero block w-full" style={{ color: 'var(--fg)' }}>
          RASH
        </span>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="relative w-full overflow-hidden rounded-[24px] border"
      style={{
        borderColor: 'var(--border)',
        backgroundColor: 'var(--bg)',
      }}
    >
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="RASH"
        className="block w-full"
      />
    </div>
  );
};
