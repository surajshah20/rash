import React, { useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';
import { prefersReducedMotion } from '../lib/animations';

const VB_WIDTH = 1200;
const VB_HEIGHT = 300;
const PITCH = 11;
// Dot diameter ≈ 55% of pitch (dots never touch)
const LETTER_R = (PITCH * 0.55) / 2;
const BG_R = 1.0;

const SHIMMER_INTERVAL_MS = 4000;
const SHIMMER_DURATION_MS = 1200;
const RIPPLE_DURATION_MS = 600;
const ENTRANCE_DURATION_MS = 900;
const BG_FADE_MS = 300;

interface DotNode {
  tx: number; // target x in viewBox units
  ty: number; // target y in viewBox units
  ox: number; // current offset x (viewBox units, for spring-back)
  oy: number; // current offset y (viewBox units)
  scale: number; // current cursor scale
  startX: number; // random entrance offset x
  startY: number; // random entrance offset y
  delay: number; // random entrance delay 0..400ms
  isLetter: boolean;
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

function buildStaticDotNodes(): DotNode[] {
  const off = document.createElement('canvas');
  off.width = VB_WIDTH;
  off.height = VB_HEIGHT;
  const ctx = off.getContext('2d');
  if (!ctx) return [];

  const fontSize = Math.round(VB_HEIGHT * 0.94);
  ctx.clearRect(0, 0, VB_WIDTH, VB_HEIGHT);
  ctx.fillStyle = '#000000';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `800 ${fontSize}px "Bricolage Grotesque", system-ui, sans-serif`;
  ctx.fillText('RASH', VB_WIDTH / 2, VB_HEIGHT * 0.54, VB_WIDTH * 0.92);

  const img = ctx.getImageData(0, 0, VB_WIDTH, VB_HEIGHT).data;
  const sampleAlpha = (sx: number, sy: number) => {
    const px = Math.max(0, Math.min(VB_WIDTH - 1, Math.round(sx)));
    const py = Math.max(0, Math.min(VB_HEIGHT - 1, Math.round(sy)));
    return img[(py * VB_WIDTH + px) * 4 + 3] / 255;
  };

  const nodes: DotNode[] = [];
  for (let y = PITCH * 0.5; y < VB_HEIGHT; y += PITCH) {
    for (let x = PITCH * 0.5; x < VB_WIDTH; x += PITCH) {
      const isLetter = sampleAlpha(x, y) > 0.35;
      nodes.push({
        tx: x,
        ty: y,
        ox: 0,
        oy: 0,
        scale: 1,
        startX: isLetter ? (Math.random() * 2 - 1) * VB_WIDTH * 0.4 : 0,
        startY: isLetter ? (Math.random() * 2 - 1) * VB_HEIGHT * 0.4 : 0,
        delay: isLetter ? Math.random() * 400 : 0,
        isLetter,
      });
    }
  }
  return nodes;
}

export const FooterWordmark: React.FC = () => {
  const { isDevMode } = useTheme();
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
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
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = prefersReducedMotion();
    const finePointer = window.matchMedia('(pointer: fine)').matches;

    let dots: DotNode[] = [];
    let cssW = 0;
    let cssH = 0;
    let dpr = 1;
    let inView = false;
    let rafId: number | null = null;
    let shimmerTimerId: number | null = null;

    // Entrance state
    let hasEntered = reduced;
    let entranceStart = 0;

    // Idle shimmer wave state
    let shimmerStart = -1;

    // Tap ripple state
    let ripple: { x: number; y: number; start: number } | null = null;

    // Pointer state (in viewBox coordinates)
    const pointer = { x: -9999, y: -9999, active: false };

    const syncCanvasSize = () => {
      const rect = canvas.getBoundingClientRect();
      cssW = Math.max(1, rect.width);
      cssH = cssW * (VB_HEIGHT / VB_WIDTH);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(cssH * dpr);
      canvas.style.height = `${cssH}px`;
    };

    const scheduleShimmer = () => {
      if (reduced || shimmerTimerId !== null) return;
      shimmerTimerId = window.setTimeout(() => {
        shimmerTimerId = null;
        if (!inView || !hasEntered) return;
        shimmerStart = performance.now();
        startLoop();
      }, SHIMMER_INTERVAL_MS);
    };

    const drawFrame = (now: number): boolean => {
      if (cssW <= 0 || cssH <= 0 || dots.length === 0) return false;

      const scaleToCanvas = (cssW * dpr) / VB_WIDTH;
      ctx.setTransform(scaleToCanvas, 0, 0, scaleToCanvas, 0, 0);
      ctx.clearRect(0, 0, VB_WIDTH, VB_HEIGHT);

      const dev = isDevRef.current;
      const letterRgb = dev ? '244, 243, 238' : '11, 11, 10';
      const bgAlphaBase = 0.13;

      // ViewBox units corresponding to screen pixels
      const unitPerPx = VB_WIDTH / cssW;
      const pushRadiusVb = 120 * unitPerPx;
      const maxPushVb = 10 * unitPerPx;

      let keepRunning = false;

      // Entrance progress
      const entranceElapsed = hasEntered ? now - entranceStart : -1;
      const bgAlphaFactor = reduced
        ? 1
        : hasEntered
          ? Math.min(1, Math.max(0, entranceElapsed / BG_FADE_MS))
          : 0;
      if (!reduced && hasEntered && entranceElapsed < ENTRANCE_DURATION_MS + 420) {
        keepRunning = true;
      }

      // Shimmer wave progress (0..1 over 1.2s)
      let shimmerX = -9999;
      const shimmerWidth = VB_WIDTH * 0.15;
      let shimmerActive = false;
      if (!reduced && shimmerStart >= 0) {
        const sElapsed = now - shimmerStart;
        if (sElapsed < SHIMMER_DURATION_MS) {
          const st = sElapsed / SHIMMER_DURATION_MS;
          shimmerX = -shimmerWidth + st * (VB_WIDTH + shimmerWidth * 2);
          shimmerActive = true;
          keepRunning = true;
        } else {
          shimmerStart = -1;
          scheduleShimmer();
        }
      }

      // Ripple state (600ms expanding ring)
      let rippleRadius = -1;
      let rippleProgress = 0;
      if (!reduced && ripple) {
        const rElapsed = now - ripple.start;
        if (rElapsed < RIPPLE_DURATION_MS) {
          rippleProgress = rElapsed / RIPPLE_DURATION_MS;
          rippleRadius = rippleProgress * (VB_WIDTH * 0.65);
          keepRunning = true;
        } else {
          ripple = null;
        }
      }

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];

        if (!d.isLetter) {
          // Faint background dot grid (+ soft torch near cursor)
          let alpha = bgAlphaBase * bgAlphaFactor;
          if (!reduced && finePointer && pointer.active && bgAlphaFactor > 0.5) {
            const dist = Math.hypot(d.tx - pointer.x, d.ty - pointer.y);
            if (dist < pushRadiusVb) {
              const inf = 1 - dist / pushRadiusVb;
              const smooth = inf * inf;
              alpha = Math.min(0.9, bgAlphaBase * (1 + smooth * 2));
            }
          }
          if (alpha > 0.002) {
            ctx.fillStyle = `rgba(${letterRgb}, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(d.tx, d.ty, BG_R, 0, Math.PI * 2);
            ctx.fill();
          }
          continue;
        }

        // Letter dot: entrance transform
        let eProgress = 1;
        if (!reduced) {
          if (!hasEntered) {
            continue;
          }
          const localElapsed = entranceElapsed - d.delay;
          if (localElapsed <= 0) {
            keepRunning = true;
            continue;
          }
          eProgress = localElapsed >= ENTRANCE_DURATION_MS
            ? 1
            : easeOutCubic(localElapsed / ENTRANCE_DURATION_MS);
        }

        const entX = d.startX * (1 - eProgress);
        const entY = d.startY * (1 - eProgress);
        const entScale = 0.3 + 0.7 * eProgress;
        const entOpacity = eProgress;

        // Cursor push & scale (desktop pointer: fine)
        let targetOx = 0;
        let targetOy = 0;
        let targetScale = 1;

        if (!reduced && finePointer && pointer.active && eProgress >= 0.99) {
          const dx = d.tx - pointer.x;
          const dy = d.ty - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < pushRadiusVb && dist > 0.01) {
            const inf = 1 - dist / pushRadiusVb;
            const smooth = inf * inf * (3 - 2 * inf);
            targetOx = (dx / dist) * maxPushVb * smooth;
            targetOy = (dy / dist) * maxPushVb * smooth;
            targetScale = 1 + smooth * 0.6;
          }
        }

        // Spring back with lerp 0.12
        d.ox += (targetOx - d.ox) * 0.12;
        d.oy += (targetOy - d.oy) * 0.12;
        d.scale += (targetScale - d.scale) * 0.12;

        if (
          Math.abs(d.ox - targetOx) > 0.05 ||
          Math.abs(d.oy - targetOy) > 0.05 ||
          Math.abs(d.scale - targetScale) > 0.005
        ) {
          keepRunning = true;
        }

        // Subtle left -> right shimmer wave (1 -> 1.25 -> 1)
        let shimmerBoost = 0;
        if (shimmerActive) {
          const wDist = Math.abs(d.tx - shimmerX);
          if (wDist < shimmerWidth) {
            const norm = 1 - wDist / shimmerWidth;
            shimmerBoost = Math.sin(norm * Math.PI * 0.5) * 0.25;
          }
        }

        // Tap ripple (mobile/touch/click)
        let rippleBoost = 0;
        if (ripple && rippleRadius >= 0) {
          const rDist = Math.hypot(d.tx - ripple.x, d.ty - ripple.y);
          const ringWidth = VB_WIDTH * 0.09;
          const diff = Math.abs(rDist - rippleRadius);
          if (diff < ringWidth) {
            const norm = 1 - diff / ringWidth;
            rippleBoost = norm * (1 - rippleProgress) * 0.45;
          }
        }

        const drawX = d.tx + entX + d.ox;
        const drawY = d.ty + entY + d.oy;
        const drawR = LETTER_R * entScale * (d.scale + shimmerBoost + rippleBoost);

        ctx.fillStyle = `rgba(${letterRgb}, ${entOpacity.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(drawX, drawY, Math.max(0.1, drawR), 0, Math.PI * 2);
        ctx.fill();
      }

      return keepRunning;
    };

    const startLoop = () => {
      if (rafId !== null || !inView) return;
      const tick = (now: number) => {
        rafId = null;
        if (!inView) return;
        const keep = drawFrame(now);
        if (keep && inView) {
          rafId = requestAnimationFrame(tick);
        }
      };
      rafId = requestAnimationFrame(tick);
    };

    redrawRef.current = () => {
      drawFrame(performance.now());
    };

    const init = () => {
      dots = buildStaticDotNodes();
      syncCanvasSize();
      drawFrame(performance.now());
      if (hasEntered && !reduced && inView) {
        scheduleShimmer();
      }
    };

    if (document.fonts?.ready) {
      document.fonts.ready.then(init).catch(init);
    } else {
      init();
    }

    const ro = new ResizeObserver(() => {
      syncCanvasSize();
      drawFrame(performance.now());
    });
    ro.observe(container);

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (entry.isIntersecting) {
          if (!hasEntered && entry.intersectionRatio >= 0.4) {
            hasEntered = true;
            entranceStart = performance.now();
            startLoop();
            scheduleShimmer();
          } else {
            drawFrame(performance.now());
            if (hasEntered && !reduced) {
              scheduleShimmer();
              if (pointer.active || shimmerStart >= 0 || ripple) {
                startLoop();
              }
            }
          }
        } else {
          if (rafId !== null) {
            cancelAnimationFrame(rafId);
            rafId = null;
          }
          if (shimmerTimerId !== null) {
            clearTimeout(shimmerTimerId);
            shimmerTimerId = null;
          }
        }
      },
      { threshold: [0.05, 0.4] }
    );
    io.observe(container);

    const getVbPoint = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      return {
        x: ((clientX - rect.left) / Math.max(1, rect.width)) * VB_WIDTH,
        y: ((clientY - rect.top) / Math.max(1, rect.height)) * VB_HEIGHT,
      };
    };

    const onPointerMove = (e: MouseEvent) => {
      if (reduced || !finePointer) return;
      const pt = getVbPoint(e.clientX, e.clientY);
      pointer.x = pt.x;
      pointer.y = pt.y;
      pointer.active = true;
      if (inView) startLoop();
    };

    const onPointerLeave = () => {
      pointer.active = false;
      if (!reduced && inView) startLoop();
    };

    const onPointerDown = (e: PointerEvent) => {
      if (reduced) return;
      if (e.pointerType === 'touch' || !finePointer) {
        const pt = getVbPoint(e.clientX, e.clientY);
        ripple = { x: pt.x, y: pt.y, start: performance.now() };
        if (inView) startLoop();
      }
    };

    canvas.addEventListener('mousemove', onPointerMove, { passive: true });
    canvas.addEventListener('mouseleave', onPointerLeave);
    canvas.addEventListener('pointerdown', onPointerDown, { passive: true });

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      if (shimmerTimerId !== null) clearTimeout(shimmerTimerId);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener('mousemove', onPointerMove);
      canvas.removeEventListener('mouseleave', onPointerLeave);
      canvas.removeEventListener('pointerdown', onPointerDown);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-label="RASH"
      className="relative w-full overflow-hidden rounded-[24px] border px-5 py-6 sm:p-0"
      style={{
        borderColor: 'var(--border)',
        backgroundColor: 'var(--bg)',
      }}
    >
      <span className="sr-only">RASH</span>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="block w-full"
        style={{ aspectRatio: `${VB_WIDTH} / ${VB_HEIGHT}` }}
      />
    </div>
  );
};
