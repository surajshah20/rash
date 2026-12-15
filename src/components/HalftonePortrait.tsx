import React, { useEffect, useRef, useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { isTouchDevice, prefersReducedMotion } from '../lib/animations';

interface HalftonePortraitProps {
  src: string;
  alt: string;
  fallbackWord: string;
  roleLabel?: string;
  softBottomScrim?: boolean;
  staggerIndex?: number;
}

/**
 * Founder Portrait Card:
 * - When `src` loads: renders a 3:2 black-and-white `object-cover` portrait with an animated
 *   halftone dot fade over the lower 40% (scroll-in wave + fine-pointer hover swell).
 * - When `src` is missing: renders a 2D halftone dot field with cursor-reactive light.
 */
export const HalftonePortrait: React.FC<HalftonePortraitProps> = ({
  src,
  alt,
  fallbackWord,
  roleLabel,
  softBottomScrim = false,
  staggerIndex = 0,
}) => {
  const { isDevMode } = useTheme();
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const overlayCanvasRef = useRef<HTMLCanvasElement>(null);
  const [photoImg, setPhotoImg] = useState<HTMLImageElement | null>(null);
  const [photoLoaded, setPhotoLoaded] = useState(false);

  // Attempt to load portrait photo; fall back cleanly to typographic halftone field if missing
  useEffect(() => {
    let active = true;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      if (!active) return;
      setPhotoImg(img);
      setPhotoLoaded(true);
    };
    img.onerror = () => {
      if (!active) return;
      setPhotoImg(null);
      setPhotoLoaded(false);
    };
    img.src = src;
    return () => {
      active = false;
    };
  }, [src]);

  // Animated halftone dot overlay over the lower ~40% of loaded portraits
  useEffect(() => {
    if (!photoLoaded) return;
    const container = containerRef.current;
    const canvas = overlayCanvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = prefersReducedMotion();
    const finePointer =
      typeof window !== 'undefined' &&
      (window.matchMedia('(pointer: fine)').matches ||
        window.matchMedia('(any-pointer: fine)').matches);

    let width = 0;
    let height = 0;
    let dpr = 1;
    let dots: { x: number; y: number; t: number; baseR: number; alpha: number }[] = [];

    let isVisible = false;
    let hasTriggeredScrollIn = reduced;
    let scrollInStart = 0;
    const scrollDuration = 800;
    const staggerDelay = staggerIndex * 120;

    let pointerInside = false;
    let hoverStrength = 0;
    let targetHover = 0;
    let px = -9999;
    let py = -9999;
    let targetPx = -9999;
    let targetPy = -9999;

    let rafId = 0;
    let lastTime = 0;

    const buildDots = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(100, Math.round(rect.width));
      height = Math.max(60, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      const pitch = 10;
      const maxR = 2.5;
      dots = [];

      for (let y = pitch * 0.5; y < height; y += pitch) {
        // t = 0 at top of overlay, 1 at bottom edge
        const t = Math.max(0, Math.min(1, y / height));
        const eased = Math.pow(t, 1.85);
        const baseR = maxR * eased;
        if (baseR < 0.25) continue;
        const alpha = 0.1 + 0.24 * eased;

        for (let x = pitch * 0.5; x < width; x += pitch) {
          dots.push({ x, y, t, baseR, alpha });
        }
      }
    };

    const drawFrame = (now: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      if (!hasTriggeredScrollIn && !reduced) {
        return false;
      }

      const elapsed =
        scrollInStart > 0 ? Math.max(0, now - scrollInStart - staggerDelay) : scrollDuration;
      const scrollDone = reduced || elapsed >= scrollDuration;

      // Smooth lerp (~120ms in, ~300ms out)
      const dt = lastTime > 0 ? Math.min(50, now - lastTime) : 16;
      const strengthTau = targetHover > hoverStrength ? 50 : 115;
      const strengthLerp = 1 - Math.exp(-dt / strengthTau);
      const posLerp = 1 - Math.exp(-dt / 55);

      hoverStrength += (targetHover - hoverStrength) * strengthLerp;
      if (pointerInside) {
        px += (targetPx - px) * posLerp;
        py += (targetPy - py) * posLerp;
      }

      const hoverRadius = 150;
      const verticalWeight = py < 0 ? 0.35 : 1.0;

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];

        // Scroll-in wave: bottom row (t = 1) starts first, moving up to top (t = 0)
        let scrollScale = 1;
        if (!scrollDone) {
          const rowDelay = (1 - d.t) * 0.45;
          const rowSpan = 0.55;
          const rawP = Math.max(0, Math.min(1, (elapsed / scrollDuration - rowDelay) / rowSpan));
          scrollScale = 1 - Math.pow(1 - rawP, 3);
        }
        if (scrollScale <= 0.01) continue;

        let swell = 1;
        let alpha = d.alpha;
        if (finePointer && hoverStrength > 0.01) {
          const dx = d.x - px;
          const dy = (d.y - py) * verticalWeight;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < hoverRadius) {
            const falloff = 1 - dist / hoverRadius;
            const weight = falloff * falloff * hoverStrength;
            swell = 1 + 0.7 * weight;
            alpha = Math.min(0.88, d.alpha + 0.34 * weight);
          }
        }

        const r = d.baseR * scrollScale * swell;
        ctx.fillStyle = `rgba(244, 243, 238, ${alpha})`;
        ctx.beginPath();
        ctx.arc(d.x, d.y, r, 0, Math.PI * 2);
        ctx.fill();
      }

      const hoverSettled = Math.abs(targetHover - hoverStrength) < 0.005 && !pointerInside;
      return !scrollDone || !hoverSettled;
    };

    const tick = (now: number) => {
      rafId = 0;
      if (!isVisible) return;
      const needsMore = drawFrame(now);
      lastTime = now;
      if (needsMore && !reduced) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const scheduleTick = () => {
      if (!rafId && isVisible && !reduced) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const updatePointerFromEvent = (e: PointerEvent, snapPos: boolean) => {
      const rect = canvas.getBoundingClientRect();
      targetPx = e.clientX - rect.left;
      targetPy = e.clientY - rect.top;
      if (snapPos) {
        px = targetPx;
        py = targetPy;
      }
    };

    const onPointerEnter = (e: PointerEvent) => {
      if (!finePointer || reduced) return;
      pointerInside = true;
      updatePointerFromEvent(e, hoverStrength < 0.02);
      targetHover = 1;
      scheduleTick();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!finePointer || reduced) return;
      const wasOutside = !pointerInside;
      pointerInside = true;
      updatePointerFromEvent(e, wasOutside && hoverStrength < 0.02);
      targetHover = 1;
      scheduleTick();
    };

    const onPointerLeave = () => {
      pointerInside = false;
      targetHover = 0;
      scheduleTick();
    };

    buildDots();
    if (reduced) {
      drawFrame(performance.now());
    }

    const ro = new ResizeObserver(() => {
      buildDots();
      drawFrame(performance.now());
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        isVisible = entry.isIntersecting;
        if (entry.isIntersecting && entry.intersectionRatio >= 0.3 && !hasTriggeredScrollIn) {
          hasTriggeredScrollIn = true;
          scrollInStart = performance.now();
          scheduleTick();
        } else if (isVisible && (hasTriggeredScrollIn || pointerInside)) {
          scheduleTick();
        }
      },
      { threshold: [0, 0.3, 0.6] }
    );
    io.observe(container);

    if (finePointer && !reduced) {
      container.addEventListener('pointerenter', onPointerEnter);
      container.addEventListener('pointermove', onPointerMove);
      container.addEventListener('pointerleave', onPointerLeave);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      if (finePointer && !reduced) {
        container.removeEventListener('pointerenter', onPointerEnter);
        container.removeEventListener('pointermove', onPointerMove);
        container.removeEventListener('pointerleave', onPointerLeave);
      }
    };
  }, [photoLoaded, staggerIndex]);

  useEffect(() => {
    if (photoLoaded) return;
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = prefersReducedMotion();
    const touch = isTouchDevice();

    let width = 0;
    let height = 0;
    let dpr = 1;
    let grid: { x: number; y: number; weight: number }[] = [];

    const pointer = {
      x: -9999,
      y: -9999,
      targetX: -9999,
      targetY: -9999,
      active: false,
      strength: 0,
      targetStrength: 0,
    };

    let isVisible = true;
    let rafId = 0;
    let idleTime = 0;

    const buildGrid = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(200, Math.round(rect.width));
      height = Math.max(240, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      const off = document.createElement('canvas');
      off.width = width;
      off.height = height;
      const octx = off.getContext('2d', { willReadFrequently: true });
      if (!octx) return;

      octx.clearRect(0, 0, width, height);

      if (photoLoaded && photoImg) {
        // Cover-fit image into offscreen canvas
        const scale = Math.max(width / photoImg.width, height / photoImg.height);
        const dw = photoImg.width * scale;
        const dh = photoImg.height * scale;
        const dx = (width - dw) / 2;
        const dy = (height - dh) / 2;
        octx.drawImage(photoImg, dx, dy, dw, dh);
      } else {
        // Designed fallback: dark radial field + subtle diagonal wave
        octx.fillStyle = '#000000';
        octx.fillRect(0, 0, width, height);
      }

      const imgData = octx.getImageData(0, 0, width, height).data;
      const step = width < 360 ? 9 : 11;
      grid = [];

      for (let y = step / 2; y < height; y += step) {
        for (let x = step / 2; x < width; x += step) {
          const px = Math.min(width - 1, Math.floor(x));
          const py = Math.min(height - 1, Math.floor(y));
          const idx = (py * width + px) * 4;
          let weight = 0.35;

          if (photoLoaded && photoImg) {
            const lum = (0.299 * imgData[idx] + 0.587 * imgData[idx + 1] + 0.114 * imgData[idx + 2]) / 255;
            weight = 1 - lum;
          } else {
            const nx = (x / width - 0.5) * 2;
            const ny = (y / height - 0.5) * 2;
            const radial = Math.max(0, 1 - Math.sqrt(nx * nx + ny * ny) * 0.72);
            weight = 0.22 + radial * 0.55;
          }

          grid.push({ x, y, weight });
        }
      }
    };

    const draw = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const dotRgb = isDevMode ? '244, 243, 238' : '11, 11, 10';
      const radiusLimit = 160;
      const maxDot = width < 360 ? 3.8 : 4.6;

      for (let i = 0; i < grid.length; i++) {
        const pt = grid[i];
        let boost = 0;

        if (pointer.strength > 0.01) {
          const dx = pt.x - pointer.x;
          const dy = pt.y - pointer.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < radiusLimit) {
            const t = 1 - dist / radiusLimit;
            boost = t * t * pointer.strength;
          }
        }

        const r = Math.max(0.8, pt.weight * maxDot * (1 + boost * 0.9));
        if (boost > 0.16) {
          // Derived from --color-deep-green / --accent-glow
          const accentRgb = isDevMode ? '181, 195, 186' : '14, 59, 42';
          ctx.fillStyle = `rgba(${accentRgb}, ${Math.min(1, 0.52 + boost * 0.48)})`;
        } else {
          const alpha = photoLoaded ? Math.min(0.92, 0.18 + pt.weight * 0.72) : Math.min(0.42, 0.1 + pt.weight * 0.35);
          ctx.fillStyle = `rgba(${dotRgb}, ${alpha})`;
        }

        ctx.beginPath();
        ctx.arc(pt.x, pt.y, r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = () => {
      rafId = 0;
      if (!isVisible) return;

      let needsMore = false;

      if (!reduced && touch && !pointer.active) {
        idleTime += 0.025;
        pointer.targetX = width * (0.5 + 0.35 * Math.cos(idleTime));
        pointer.targetY = height * (0.5 + 0.25 * Math.sin(idleTime * 0.8));
        pointer.targetStrength = 0.65;
        needsMore = true;
      }

      pointer.x += (pointer.targetX - pointer.x) * 0.14;
      pointer.y += (pointer.targetY - pointer.y) * 0.14;
      pointer.strength += (pointer.targetStrength - pointer.strength) * 0.12;

      if (
        Math.abs(pointer.targetX - pointer.x) > 0.5 ||
        Math.abs(pointer.targetY - pointer.y) > 0.5 ||
        Math.abs(pointer.targetStrength - pointer.strength) > 0.01
      ) {
        needsMore = true;
      }

      draw();

      if (needsMore && !reduced) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const scheduleTick = () => {
      if (!rafId && isVisible) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (reduced) return;
      const rect = canvas.getBoundingClientRect();
      pointer.targetX = e.clientX - rect.left;
      pointer.targetY = e.clientY - rect.top;
      if (!pointer.active) {
        pointer.x = pointer.targetX;
        pointer.y = pointer.targetY;
        pointer.active = true;
      }
      pointer.targetStrength = 1;
      scheduleTick();
    };

    const onPointerLeave = () => {
      pointer.active = false;
      pointer.targetStrength = 0;
      scheduleTick();
    };

    buildGrid();
    draw();

    const ro = new ResizeObserver(() => {
      buildGrid();
      draw();
    });
    ro.observe(container);

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) scheduleTick();
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    container.addEventListener('pointermove', onPointerMove);
    container.addEventListener('pointerleave', onPointerLeave);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [isDevMode, photoLoaded, photoImg]);

  return (
    <div
      ref={containerRef}
      role={photoLoaded ? undefined : 'img'}
      aria-label={photoLoaded ? undefined : alt}
      className="relative w-full aspect-[3/2] rounded-[24px] border overflow-hidden select-none"
      style={{
        backgroundColor: 'var(--bg-card)',
        borderColor: 'var(--border-strong)',
      }}
    >
      {photoLoaded ? (
        <>
          <img
            src={src}
            alt={alt}
            loading="lazy"
            className="block w-full h-full object-cover object-[50%_18%] grayscale contrast-[1.06]"
          />
          {/* Subtle halftone dot fade + dark scrim at bottom edge for WCAG AA role label contrast */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5"
            style={{
              background: softBottomScrim
                ? 'linear-gradient(to top, rgba(11, 11, 10, 0.36) 0%, rgba(11, 11, 10, 0.20) 48%, rgba(11, 11, 10, 0) 100%)'
                : 'linear-gradient(to top, rgba(11, 11, 10, 0.90) 0%, rgba(11, 11, 10, 0.52) 48%, rgba(11, 11, 10, 0) 100%)',
            }}
          />
          <canvas
            ref={overlayCanvasRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 w-full"
          />
          {roleLabel && (
            <div className="pointer-events-none absolute inset-x-0 bottom-0 px-5 pb-4 sm:px-6 sm:pb-5 flex items-end justify-between">
              <span
                className="font-mono-label text-xs uppercase tracking-wider font-medium"
                style={{ color: '#F4F3EE' }}
              >
                {roleLabel}
              </span>
            </div>
          )}
        </>
      ) : (
        <>
          <canvas ref={canvasRef} className="block w-full h-full" />
          <div className="pointer-events-none absolute inset-0 flex flex-col justify-between p-5 sm:p-6">
            <span
              className="text-xs font-medium uppercase tracking-wider"
              style={{ color: 'var(--fg-muted)' }}
            >
              Portrait Placeholder · Photo pending
            </span>
            <span
              className="font-display text-lg sm:text-xl font-medium tracking-tight"
              style={{ color: 'var(--fg)' }}
            >
              {fallbackWord}
            </span>
          </div>
        </>
      )}
    </div>
  );
};
