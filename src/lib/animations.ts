import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

try {
  gsap.registerPlugin(ScrollTrigger);
} catch (err) {
  console.warn('[RASH] Failed to register GSAP ScrollTrigger:', err);
}

let lenisInstance: Lenis | null = null;
let tickerCallback: ((time: number) => void) | null = null;

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function isTouchDevice(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(hover: none), (pointer: coarse)').matches;
}

export function initLenis(): Lenis | null {
  if (typeof window === 'undefined') return null;

  // Under prefers-reduced-motion, skip smooth-scroll hijacking but keep gentle CSS/GSAP fades
  if (prefersReducedMotion()) {
    return null;
  }

  if (lenisInstance) return lenisInstance;

  try {
    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    lenis.on('scroll', ScrollTrigger.update);

    tickerCallback = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    lenisInstance = lenis;

    // Refresh ScrollTrigger once fonts and full page assets settle
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => ScrollTrigger.refresh());
    }
    window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });

    return lenis;
  } catch (err) {
    console.warn('[RASH] Lenis initialization failed, falling back to native scroll:', err);
    return null;
  }
}

export function getLenis(): Lenis | null {
  return lenisInstance;
}

export function scrollToTop(): void {
  if (lenisInstance && !prefersReducedMotion()) {
    const easeInOutCubic = (t: number) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    let cancelled = false;
    const cancelOnManualInput = () => {
      if (cancelled || !lenisInstance) return;
      cancelled = true;
      lenisInstance.stop();
      lenisInstance.start();
    };

    window.addEventListener('wheel', cancelOnManualInput, { once: true, passive: true });
    window.addEventListener('touchstart', cancelOnManualInput, { once: true, passive: true });

    lenisInstance.scrollTo(0, {
      duration: 1.6,
      easing: easeInOutCubic,
      onComplete: () => {
        window.removeEventListener('wheel', cancelOnManualInput);
        window.removeEventListener('touchstart', cancelOnManualInput);
      },
    });
  } else {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  }
}

export function destroyLenis(): void {
  if (tickerCallback) {
    gsap.ticker.remove(tickerCallback);
    tickerCallback = null;
  }
  if (lenisInstance) {
    lenisInstance.destroy();
    lenisInstance = null;
  }
}

export { gsap, ScrollTrigger };
