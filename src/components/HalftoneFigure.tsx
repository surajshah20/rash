import React, { Component, Suspense, useEffect, useRef, useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { gsap, isTouchDevice, prefersReducedMotion } from '../lib/animations';
import { HalftoneStaticFallback } from './HalftoneStaticFallback';

const LazyHalftoneCanvas = React.lazy(() => import('./HalftoneCanvas'));

class WebGLErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch() {
    // Silent fallback to static halftone SVG
  }
  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}

function isLowPowerDevice(): boolean {
  if (typeof navigator === 'undefined') return false;
  const cores = navigator.hardwareConcurrency;
  return typeof cores === 'number' && cores > 0 && cores <= 2;
}

function hasWebGLSupport(): boolean {
  if (typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'));
  } catch {
    return false;
  }
}

/**
 * Reusable <HalftoneFigure />:
 * Asset order:
 * 1) /public/halftone/figure.glb
 * 2) /public/halftone/portrait.jpg
 * 3) Extruded 3D letter "R" placeholder
 */
export const HalftoneFigure: React.FC<{ className?: string }> = ({ className = '' }) => {
  const { isDevMode } = useTheme();
  const containerRef = useRef<HTMLDivElement>(null);
  const wipeRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });

  const [inView, setInView] = useState(false);
  const [hasWiped, setHasWiped] = useState(false);
  const [assetMode, setAssetMode] = useState<'glb' | 'portrait' | 'letter'>('letter');
  const [portraitUrl, setPortraitUrl] = useState<string | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  const useStaticFallback =
    webglFailed ||
    prefersReducedMotion() ||
    isLowPowerDevice() ||
    !hasWebGLSupport();

  // Check asset order: figure.glb -> portrait.jpg -> extruded "R"
  useEffect(() => {
    let active = true;
    const probeAssets = async () => {
      try {
        const glbRes = await fetch('/halftone/figure.glb', { method: 'HEAD' });
        const glbType = glbRes.headers.get('content-type') || '';
        if (active && glbRes.ok && !glbType.includes('text/html')) {
          setAssetMode('glb');
          return;
        }
      } catch {
        // Ignore and try portrait
      }

      try {
        const imgRes = await fetch('/halftone/portrait.jpg', { method: 'HEAD' });
        const imgType = imgRes.headers.get('content-type') || '';
        if (active && imgRes.ok && imgType.startsWith('image/')) {
          setAssetMode('portrait');
          setPortraitUrl('/halftone/portrait.jpg');
          return;
        }
      } catch {
        // Fallback to extruded 3D "R"
      }

      if (active) setAssetMode('letter');
    };

    probeAssets();
    return () => {
      active = false;
    };
  }, []);

  // Pause rendering when off-screen + trigger <1.2s lime-to-paper reveal wipe
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting && !hasWiped) {
          setHasWiped(true);
          if (wipeRef.current) {
            if (prefersReducedMotion()) {
              gsap.to(wipeRef.current, { opacity: 0, duration: 0.3, onComplete: () => {
                if (wipeRef.current) wipeRef.current.style.display = 'none';
              }});
            } else {
              gsap.fromTo(
                wipeRef.current,
                { yPercent: 0 },
                {
                  yPercent: -102,
                  duration: 0.85,
                  ease: 'power3.inOut',
                  onComplete: () => {
                    if (wipeRef.current) wipeRef.current.style.display = 'none';
                  },
                }
              );
            }
          }
        }
      },
      { threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [hasWiped]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isTouchDevice() || prefersReducedMotion()) return;
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    pointerRef.current.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
  };

  const handleMouseLeave = () => {
    pointerRef.current.x = 0;
    pointerRef.current.y = 0;
  };

  const fallbackEl = <HalftoneStaticFallback portraitSrc={portraitUrl} />;

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative aspect-square w-full overflow-hidden rounded-[24px] border ${className}`}
      style={{
        backgroundColor: 'var(--bg)',
        borderColor: 'var(--border-strong)',
      }}
    >
      {/* 100% In-House pill anchored at card bottom-left */}
      <div
        className="pointer-events-none absolute bottom-4 left-4 z-10 flex items-center gap-2 rounded-full border px-3 py-1 shadow-sm backdrop-blur-sm"
        style={{
          backgroundColor: 'var(--bg-card)',
          borderColor: 'var(--color-lime)',
          color: 'var(--fg)',
        }}
      >
        <span
          className="h-2 w-2 rounded-full"
          style={{ backgroundColor: 'var(--color-lime)' }}
        />
        <span className="font-mono-label text-[10px] uppercase tracking-wider">
          100% In-House
        </span>
      </div>

      {/* Lime-to-paper screen reveal wipe (<1.2s) */}
      <div
        ref={wipeRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20"
        style={{ backgroundColor: 'var(--color-lime)' }}
      />

      {useStaticFallback ? (
        fallbackEl
      ) : (
        <WebGLErrorBoundary fallback={fallbackEl}>
          <Suspense fallback={fallbackEl}>
            <LazyHalftoneCanvas
              assetMode={assetMode}
              portraitUrl={portraitUrl}
              isDevMode={isDevMode}
              isTouch={isTouchDevice()}
              inView={inView}
              pointerRef={pointerRef}
              onWebGLError={() => setWebglFailed(true)}
            />
          </Suspense>
        </WebGLErrorBoundary>
      )}
    </div>
  );
};
