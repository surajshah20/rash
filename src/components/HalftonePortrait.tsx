import React, { useEffect, useRef, useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { isTouchDevice, prefersReducedMotion } from '../lib/animations';

interface HalftonePortraitProps {
  src: string;
  alt: string;
  fallbackWord: string;
}

/**
 * 2D Halftone Portrait with cursor-reactive dot light (inspired by FooterWordmark).
 * - If `src` loads, samples image brightness to size halftone dots.
 * - If `src` is missing, renders a designed halftone dot field with `fallbackWord` in large type.
 * - Pauses when off-screen (IntersectionObserver), caps DPR at 1.5, and respects prefers-reduced-motion.
 */
export const HalftonePortrait: React.FC<HalftonePortraitProps> = ({
  src,
  alt,
  fallbackWord,
}) => {
  const { isDevMode } = useTheme();
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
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

  useEffect(() => {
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
      role="img"
      aria-label={alt}
      className="relative w-full aspect-[4/5] max-h-[60vh] rounded-[24px] border overflow-hidden select-none"
      style={{
        backgroundColor: 'var(--bg-card)',
        borderColor: 'var(--border-strong)',
      }}
    >
      <canvas ref={canvasRef} className="block w-full h-full" />

      {!photoLoaded && (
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
      )}
    </div>
  );
};
