import React, { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { gsap, prefersReducedMotion } from '../lib/animations';
import { usePageTransition } from '../context/TransitionContext';
import { useStudioClocks } from '../hooks/useStudioClocks';
import { SAGAR_LINKEDIN_URL } from '../data/studioData';
import './TeamSection.css';

type PersonId = 'sagar' | 'suraj';
type LensState = 'idle' | 'normal' | 'face';

interface TeamMemberMeta {
  id: PersonId;
  name: string;
  captionLine: string;
  box: { minX: number; maxX: number; minY: number; maxY: number };
}

const TEAM_MEMBERS: TeamMemberMeta[] = [
  {
    id: 'sagar',
    name: 'Sagar Shah',
    captionLine: 'Design · Brand, interfaces, how it feels',
    box: { minX: 0.357, maxX: 0.596, minY: 0.088, maxY: 0.998 },
  },
  {
    id: 'suraj',
    name: 'Suraj Shah',
    captionLine: 'Development · Websites and apps, how it works',
    box: { minX: 0.597, maxX: 0.821, minY: 0.113, maxY: 0.998 },
  },
];

const STATEMENT_COPY =
  'Two people. One designs, one builds. Every decision made together.';

const SURAJ_LINES = [
  'Works on every phone and laptop',
  'Fast, even on slow connections',
  'Payments, forms and bookings connected',
];

const IMG_NATURAL_W = 2880;
const IMG_NATURAL_H = 1234;
const IMG_ASPECT = IMG_NATURAL_W / IMG_NATURAL_H;

interface Rect {
  left: number;
  top: number;
  width: number;
  height: number;
}

interface MaskData {
  width: number;
  height: number;
  pixels: Uint8Array;
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function getObjectCoverRect(
  containerW: number,
  containerH: number,
  objectPosX = 0.6,
  objectPosY = 0.5
): Rect {
  const containerAspect = containerW / Math.max(containerH, 1);
  let width: number;
  let height: number;
  if (containerAspect > IMG_ASPECT) {
    width = containerW;
    height = containerW / IMG_ASPECT;
  } else {
    height = containerH;
    width = containerH * IMG_ASPECT;
  }
  const left = (containerW - width) * objectPosX;
  const top = (containerH - height) * objectPosY;
  return { left, top, width, height };
}

function loadMask(src: string): Promise<MaskData | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      try {
        const w = img.naturalWidth || 720;
        const h = img.naturalHeight || 308;
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (!ctx) return resolve(null);
        ctx.drawImage(img, 0, 0, w, h);
        const data = ctx.getImageData(0, 0, w, h).data;
        const pixels = new Uint8Array(w * h);
        for (let i = 0; i < w * h; i++) pixels[i] = data[i * 4];
        resolve({ width: w, height: h, pixels });
      } catch {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

export interface TeamSectionProps {
  /** Set true when rendered above the fold (e.g. top of /about). */
  aboveFold?: boolean;
  /** Show the "About the studio" button in the caption row. Default true on home. */
  showAboutButton?: boolean;
}

export const TeamSection: React.FC<TeamSectionProps> = ({
  aboveFold = false,
  showAboutButton = true,
}) => {
  const headingId = useId();
  const { navigateWithWipe } = usePageTransition();
  const { ktmTime, blrTime, isoTimestamp } = useStudioClocks();

  const sectionRef = useRef<HTMLElement>(null);
  const statementRef = useRef<HTMLHeadingElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const lensRef = useRef<HTMLImageElement>(null);
  const wallCopyRef = useRef<HTMLDivElement>(null);

  const masksRef = useRef<{ sagar: MaskData | null; suraj: MaskData | null }>({
    sagar: null,
    suraj: null,
  });

  // Single rAF loop state for cursor lens smoothing
  const isVisibleRef = useRef(aboveFold);
  const pointerInsideRef = useRef(false);
  const targetRef = useRef({ x: 0, y: 0 });
  const currentRef = useRef({ x: 0, y: 0 });
  const rafIdRef = useRef<number | null>(null);

  // One-time auto-sweep state
  const hasSweptRef = useRef(false);
  const sweepRafRef = useRef<number | null>(null);
  const preloadedRef = useRef(aboveFold);

  const [entered, setEntered] = useState(aboveFold);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 900 : true
  );
  const [finePointer, setFinePointer] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(pointer: fine)').matches
      : true
  );
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined' ? prefersReducedMotion() : false
  );

  const [lensState, setLensState] = useState<LensState>('idle');
  const [hoverPhotoPerson, setHoverPhotoPerson] = useState<PersonId | null>(null);
  const [hoverCaptionPerson, setHoverCaptionPerson] = useState<PersonId | null>(null);
  const [focusCaptionPerson, setFocusCaptionPerson] = useState<PersonId | null>(null);
  const [tapPerson, setTapPerson] = useState<PersonId | null>(null);
  const [frameSize, setFrameSize] = useState({ width: 1360, height: 583 });

  const canUseLens = isDesktop && finePointer && !reducedMotion;

  const maskRevealPerson: PersonId | null = reducedMotion
    ? null
    : focusCaptionPerson ?? hoverCaptionPerson ?? tapPerson;

  const activePerson: PersonId | null = reducedMotion
    ? null
    : focusCaptionPerson ?? hoverCaptionPerson ?? hoverPhotoPerson ?? tapPerson;

  const words = useMemo(() => STATEMENT_COPY.split(/(\s+)/), []);

  // Media queries (900px breakpoint for inside-photo left-wall text)
  useEffect(() => {
    const mqDesktop = window.matchMedia('(min-width: 900px)');
    const mqFine = window.matchMedia('(pointer: fine)');
    const mqReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      setIsDesktop(mqDesktop.matches);
      setFinePointer(mqFine.matches);
      setReducedMotion(mqReduced.matches);
    };
    sync();
    mqDesktop.addEventListener('change', sync);
    mqFine.addEventListener('change', sync);
    mqReduced.addEventListener('change', sync);
    return () => {
      mqDesktop.removeEventListener('change', sync);
      mqFine.removeEventListener('change', sync);
      mqReduced.removeEventListener('change', sync);
    };
  }, []);

  // Track frame size for exact overlay alignment
  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const update = () => {
      setFrameSize({ width: el.clientWidth || 1, height: el.clientHeight || 1 });
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Load hit-test masks once
  useEffect(() => {
    let active = true;
    Promise.all([
      loadMask('/team/sagar-mask-720.png'),
      loadMask('/team/suraj-mask-720.png'),
    ]).then(([sagar, suraj]) => {
      if (!active) return;
      masksRef.current = { sagar, suraj };
    });
    return () => {
      active = false;
    };
  }, []);

  // Preload clean photo when section is within 1 viewport (rootMargin: 100%)
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || preloadedRef.current) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !preloadedRef.current) {
          preloadedRef.current = true;
          const img = new Image();
          img.src =
            window.innerWidth > 1440
              ? '/team/rash-team-2880.jpg'
              : '/team/rash-team-1440.jpg';
          io.disconnect();
        }
      },
      { rootMargin: '100% 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const stopRaf = useCallback(() => {
    if (rafIdRef.current !== null) {
      cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }
  }, []);

  const cancelSweep = useCallback(() => {
    if (sweepRafRef.current !== null) {
      cancelAnimationFrame(sweepRafRef.current);
      sweepRafRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      stopRaf();
      cancelSweep();
    };
  }, [cancelSweep, stopRaf]);

  // One-time 1.6s auto-sweep when photo reaches >= 60% in view (desktop only)
  const startAutoSweep = useCallback(() => {
    if (hasSweptRef.current || !canUseLens || pointerInsideRef.current) return;
    const frame = frameRef.current;
    const lens = lensRef.current;
    if (!frame || !lens) return;
    hasSweptRef.current = true;

    const imgRect = getObjectCoverRect(frame.clientWidth, frame.clientHeight, 0.6, 0.5);
    const sagarX = imgRect.left + 0.51 * imgRect.width;
    const sagarY = imgRect.top + 0.25 * imgRect.height;
    const surajX = imgRect.left + 0.68 * imgRect.width;
    const surajY = imgRect.top + 0.27 * imgRect.height;

    const startTime = performance.now();
    const duration = 1600;

    lens.style.setProperty('--team-x', `${sagarX.toFixed(1)}px`);
    lens.style.setProperty('--team-y', `${sagarY.toFixed(1)}px`);
    currentRef.current = { x: sagarX, y: sagarY };
    setLensState('face');

    const tick = (now: number) => {
      if (pointerInsideRef.current) {
        sweepRafRef.current = null;
        return;
      }
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      const glideT = Math.max(0, Math.min(1, (t - 0.22) / 0.56));
      const e = easeInOutCubic(glideT);
      const x = sagarX + (surajX - sagarX) * e;
      const y = sagarY + (surajY - sagarY) * e;
      lens.style.setProperty('--team-x', `${x.toFixed(1)}px`);
      lens.style.setProperty('--team-y', `${y.toFixed(1)}px`);
      currentRef.current = { x, y };

      if (t >= 0.82) {
        setLensState('idle');
      }

      if (t < 1) {
        sweepRafRef.current = requestAnimationFrame(tick);
      } else {
        sweepRafRef.current = null;
        setLensState('idle');
      }
    };

    sweepRafRef.current = requestAnimationFrame(tick);
  }, [canUseLens]);

  // IntersectionObserver: halftone fade-in, pause rAF off-screen, trigger auto-sweep at 60%
  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isVisibleRef.current = entry.isIntersecting;
        if (entry.isIntersecting && !entered) {
          setEntered(true);
        }
        if (entry.intersectionRatio >= 0.6 && !hasSweptRef.current && canUseLens) {
          startAutoSweep();
        }
        if (!entry.isIntersecting) {
          stopRaf();
        }
      },
      { threshold: [0.1, 0.6] }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [canUseLens, entered, startAutoSweep, stopRaf]);

  // Word-by-word opacity scroll reveal for statement above the photo
  useEffect(() => {
    const sectionEl = sectionRef.current;
    const textEl = statementRef.current;
    if (!sectionEl || !textEl) return;

    const wordNodes = textEl.querySelectorAll<HTMLElement>('[data-team-word]');
    if (!wordNodes.length) return;

    if (prefersReducedMotion() || aboveFold) {
      gsap.set(wordNodes, { opacity: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        wordNodes,
        { opacity: 0.2 },
        {
          opacity: 1,
          stagger: 0.04,
          ease: 'none',
          scrollTrigger: {
            trigger: textEl,
            start: 'top 85%',
            end: 'bottom 55%',
            scrub: 0.5,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [aboveFold]);

  // Single rAF loop for cursor lens lerp (0.12)
  const stepRaf = useCallback(() => {
    if (!isVisibleRef.current || !pointerInsideRef.current) {
      rafIdRef.current = null;
      return;
    }
    const cur = currentRef.current;
    const tgt = targetRef.current;
    cur.x += (tgt.x - cur.x) * 0.12;
    cur.y += (tgt.y - cur.y) * 0.12;

    if (lensRef.current) {
      lensRef.current.style.setProperty('--team-x', `${cur.x.toFixed(1)}px`);
      lensRef.current.style.setProperty('--team-y', `${cur.y.toFixed(1)}px`);
    }

    if (Math.hypot(tgt.x - cur.x, tgt.y - cur.y) > 0.35) {
      rafIdRef.current = requestAnimationFrame(stepRaf);
    } else {
      rafIdRef.current = null;
    }
  }, []);

  const ensureRaf = useCallback(() => {
    if (rafIdRef.current === null && isVisibleRef.current && pointerInsideRef.current) {
      rafIdRef.current = requestAnimationFrame(stepRaf);
    }
  }, [stepRaf]);

  const hitTestWithFace = useCallback(
    (clientX: number, clientY: number): { person: PersonId | null; isFace: boolean } => {
      const frame = frameRef.current;
      if (!frame) return { person: null, isFace: false };
      const rect = frame.getBoundingClientRect();
      const localX = clientX - rect.left;
      const localY = clientY - rect.top;
      const objPosX = isDesktop ? 0.6 : 0.62;
      const imgRect = getObjectCoverRect(rect.width, rect.height, objPosX, 0.5);
      const u = (localX - imgRect.left) / imgRect.width;
      const v = (localY - imgRect.top) / imgRect.height;
      if (u < 0 || u > 1 || v < 0 || v > 1) return { person: null, isFace: false };

      const testMask = (mask: MaskData | null): boolean => {
        if (!mask) return false;
        const px = Math.min(mask.width - 1, Math.max(0, Math.floor(u * mask.width)));
        const py = Math.min(mask.height - 1, Math.max(0, Math.floor(v * mask.height)));
        return mask.pixels[py * mask.width + px] > 128;
      };

      const isFace = v <= 0.45;
      if (testMask(masksRef.current.sagar)) return { person: 'sagar', isFace };
      if (testMask(masksRef.current.suraj)) return { person: 'suraj', isFace };
      return { person: null, isFace: false };
    },
    [isDesktop]
  );

  // Shrink lens to 0 when pointer is over the left-wall text block
  const isOverWallCopy = useCallback(
    (clientX: number, clientY: number): boolean => {
      if (!isDesktop || !wallCopyRef.current) return false;
      const r = wallCopyRef.current.getBoundingClientRect();
      const pad = 20;
      return (
        clientX >= r.left - pad &&
        clientX <= r.right + pad &&
        clientY >= r.top - pad &&
        clientY <= r.bottom + pad
      );
    },
    [isDesktop]
  );

  const handlePointerEnter = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!canUseLens || e.pointerType !== 'mouse') return;
      cancelSweep();
      const frame = frameRef.current;
      if (!frame) return;
      const rect = frame.getBoundingClientRect();
      const localX = e.clientX - rect.left;
      const localY = e.clientY - rect.top;
      currentRef.current = { x: localX, y: localY };
      targetRef.current = { x: localX, y: localY };
      pointerInsideRef.current = true;
      if (lensRef.current) {
        lensRef.current.style.setProperty('--team-x', `${localX.toFixed(1)}px`);
        lensRef.current.style.setProperty('--team-y', `${localY.toFixed(1)}px`);
      }
      if (isOverWallCopy(e.clientX, e.clientY)) {
        setHoverPhotoPerson(null);
        setLensState('idle');
        return;
      }
      const { person, isFace } = hitTestWithFace(e.clientX, e.clientY);
      setHoverPhotoPerson(person);
      setLensState(person && isFace ? 'face' : 'normal');
    },
    [canUseLens, cancelSweep, hitTestWithFace, isOverWallCopy]
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!canUseLens || e.pointerType !== 'mouse') return;
      cancelSweep();
      const frame = frameRef.current;
      if (!frame) return;
      const rect = frame.getBoundingClientRect();
      const localX = e.clientX - rect.left;
      const localY = e.clientY - rect.top;

      if (!pointerInsideRef.current) {
        currentRef.current = { x: localX, y: localY };
        pointerInsideRef.current = true;
      }

      targetRef.current = { x: localX, y: localY };

      if (isOverWallCopy(e.clientX, e.clientY)) {
        setHoverPhotoPerson(null);
        setLensState('idle');
        ensureRaf();
        return;
      }

      const { person, isFace } = hitTestWithFace(e.clientX, e.clientY);
      setHoverPhotoPerson((prev) => (prev === person ? prev : person));
      setLensState(person && isFace ? 'face' : 'normal');
      ensureRaf();
    },
    [canUseLens, cancelSweep, ensureRaf, hitTestWithFace, isOverWallCopy]
  );

  const handlePointerLeave = useCallback(() => {
    pointerInsideRef.current = false;
    setLensState('idle');
    setHoverPhotoPerson(null);
    stopRaf();
  }, [stopRaf]);

  const handleFrameClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (canUseLens || reducedMotion) return;
      const { person } = hitTestWithFace(e.clientX, e.clientY);
      setTapPerson((prev) => {
        if (!person) return null;
        return prev === person ? null : person;
      });
    },
    [canUseLens, hitTestWithFace, reducedMotion]
  );

  const objPosX = isDesktop ? 0.6 : 0.62;
  const imgRect = getObjectCoverRect(frameSize.width, frameSize.height, objPosX, 0.5);
  const getScreenBox = (member: TeamMemberMeta): Rect => ({
    left: imgRect.left + member.box.minX * imgRect.width,
    top: imgRect.top + member.box.minY * imgRect.height,
    width: (member.box.maxX - member.box.minX) * imgRect.width,
    height: (member.box.maxY - member.box.minY) * imgRect.height,
  });

  const sagarBox = getScreenBox(TEAM_MEMBERS[0]);
  const surajBox = getScreenBox(TEAM_MEMBERS[1]);

  // Sagar hover block: at eye line (top ~36%), right-aligned so leader line ends 24px before grid
  const sagarRightOffset = Math.max(0, frameSize.width - (sagarBox.left - 24));
  const sagarLabelTop = Math.max(40, imgRect.top + imgRect.height * 0.36);
  const sagarPaperRect = {
    right: Math.max(0, sagarRightOffset - 18),
    top: Math.max(0, sagarLabelTop - 16),
    width: 256 + 36,
    height: 46 + 32,
  };

  // Suraj hover block: strictly inside photo (>= 32px from right edge) at 1280/1440/1920
  const surajBlockWidth = frameSize.width >= 1400 ? 316 : 292;
  const surajHeadRight = imgRect.left + 0.76 * imgRect.width;
  const surajLabelLeft = Math.min(
    frameSize.width - 32 - surajBlockWidth,
    Math.max(surajHeadRight + 16, surajBox.left + surajBox.width * 0.66)
  );
  const surajLabelTop = Math.max(40, imgRect.top + imgRect.height * 0.22);
  const surajPaperRect = {
    left: Math.max(0, surajLabelLeft - 16),
    top: Math.max(0, surajLabelTop - 20),
    width: Math.min(frameSize.width - Math.max(0, surajLabelLeft - 16), surajBlockWidth + 32),
    height: 138 + 36,
  };

  const clockNode = (
    <>
      Kathmandu
      {ktmTime && (
        <>
          {' · '}
          <time dateTime={isoTimestamp}>{ktmTime}</time>
          {' NPT'}
        </>
      )}
      <span className="whitespace-pre" aria-hidden="true">
        {'  /  '}
      </span>
      Bengaluru
      {blrTime && (
        <>
          {' · '}
          <time dateTime={isoTimestamp}>{blrTime}</time>
          {' IST'}
        </>
      )}
    </>
  );

  const imgLoading = aboveFold ? 'eager' : 'lazy';
  const imgFetchPriority = aboveFold ? 'high' : 'low';

  return (
    <section
      ref={sectionRef}
      aria-labelledby={headingId}
      className="team-v2-section py-20 sm:py-32"
    >
      <div className="container-rash">
        {/* Intro row above the photo (matches ManifestoSection pattern) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-10 sm:mb-14">
          <div className="lg:col-span-3">
            <span
              className="text-xs uppercase tracking-wider font-medium"
              style={{ color: 'var(--fg-muted)' }}
            >
              ONE DESIGNS. ONE BUILDS.
            </span>
          </div>

          <div className="lg:col-span-9">
            <h2
              id={headingId}
              ref={statementRef}
              className="font-display text-3xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-[1.08] tracking-tight"
            >
              {words.map((segment, index) => {
                if (/^\s+$/.test(segment)) {
                  return <React.Fragment key={`sp-${index}`}>{segment}</React.Fragment>;
                }
                return (
                  <span
                    key={`w-${index}`}
                    data-team-word
                    className="inline-block will-change-[opacity]"
                  >
                    {segment}
                  </span>
                );
              })}
            </h2>
          </div>
        </div>

        {/* Photo block */}
        <div
          ref={frameRef}
          data-entered={entered || reducedMotion ? 'true' : 'false'}
          className="team-v2-frame"
          onPointerEnter={handlePointerEnter}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          onClick={handleFrameClick}
        >
          {/* Layer 1: Fine v3 halftone dots */}
          <img
            src="/team/rash-team-halftone-1440.png"
            srcSet="/team/rash-team-halftone-1440.png 1440w, /team/rash-team-halftone-2880.png 2880w"
            sizes="(max-width: 1440px) 100vw, 1440px"
            alt=""
            aria-hidden="true"
            width={IMG_NATURAL_W}
            height={IMG_NATURAL_H}
            loading={imgLoading}
            fetchPriority={imgFetchPriority}
            className="team-v2-img team-v2-halftone"
          />

          {/* Layer 2: Clean B&W photo lens (desktop pointer: fine) */}
          <img
            ref={lensRef}
            src="/team/rash-team-1440.jpg"
            srcSet="/team/rash-team-1440.jpg 1440w, /team/rash-team-2880.jpg 2880w"
            sizes="(max-width: 1440px) 100vw, 1440px"
            alt="Sagar Shah and Suraj Shah, the two founders of RASH Studio, in front of a grey wall."
            width={IMG_NATURAL_W}
            height={IMG_NATURAL_H}
            loading={imgLoading}
            fetchPriority={imgFetchPriority}
            data-lens-state={lensState}
            className="team-v2-img team-v2-lens"
          />

          {/* Layer 2b: Whole-person mask reveal layers */}
          <img
            src="/team/rash-team-1440.jpg"
            srcSet="/team/rash-team-1440.jpg 1440w, /team/rash-team-2880.jpg 2880w"
            sizes="(max-width: 1440px) 100vw, 1440px"
            alt=""
            aria-hidden="true"
            width={IMG_NATURAL_W}
            height={IMG_NATURAL_H}
            loading={imgLoading}
            fetchPriority={imgFetchPriority}
            data-mask="sagar"
            data-active={maskRevealPerson === 'sagar' ? 'true' : 'false'}
            className="team-v2-img team-v2-person-reveal"
          />
          <img
            src="/team/rash-team-1440.jpg"
            srcSet="/team/rash-team-1440.jpg 1440w, /team/rash-team-2880.jpg 2880w"
            sizes="(max-width: 1440px) 100vw, 1440px"
            alt=""
            aria-hidden="true"
            width={IMG_NATURAL_W}
            height={IMG_NATURAL_H}
            loading={imgLoading}
            fetchPriority={imgFetchPriority}
            data-mask="suraj"
            data-active={maskRevealPerson === 'suraj' ? 'true' : 'false'}
            className="team-v2-img team-v2-person-reveal"
          />

          {/* Layer 3: Sagar design grid overlay */}
          {isDesktop && (
            <div
              aria-hidden="true"
              data-visible={activePerson === 'sagar' ? 'true' : 'false'}
              className="team-v2-overlay"
              style={{
                left: `${sagarBox.left}px`,
                top: `${sagarBox.top}px`,
                width: `${sagarBox.width}px`,
                height: `${sagarBox.height}px`,
              }}
            >
              <svg
                width="100%"
                height="100%"
                viewBox={`0 0 ${Math.max(1, sagarBox.width)} ${Math.max(1, sagarBox.height)}`}
                fill="none"
                preserveAspectRatio="none"
              >
                {[0, 1, 2, 3, 4, 5, 6].map((col) => {
                  const x = (col / 6) * sagarBox.width;
                  return (
                    <line
                      key={col}
                      x1={x}
                      y1={0}
                      x2={x}
                      y2={sagarBox.height}
                      stroke="rgba(11,11,11,0.18)"
                      strokeWidth={1}
                      className="team-v2-grid-line"
                    />
                  );
                })}

                <g className="team-v2-grid-line">
                  <line
                    x1={0}
                    y1={sagarBox.height * 0.34}
                    x2={24}
                    y2={sagarBox.height * 0.34}
                    stroke="rgba(11,11,11,0.5)"
                    strokeWidth={1}
                  />
                  <line
                    x1={0}
                    y1={sagarBox.height * 0.34 - 5}
                    x2={0}
                    y2={sagarBox.height * 0.34 + 5}
                    stroke="rgba(11,11,11,0.5)"
                    strokeWidth={1}
                  />
                  <line
                    x1={24}
                    y1={sagarBox.height * 0.34 - 5}
                    x2={24}
                    y2={sagarBox.height * 0.34 + 5}
                    stroke="rgba(11,11,11,0.5)"
                    strokeWidth={1}
                  />
                  <text
                    x={30}
                    y={sagarBox.height * 0.34 + 4}
                    fill="rgba(11,11,11,0.5)"
                    fontSize="11"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    24
                  </text>
                </g>

                <g className="team-v2-grid-line">
                  <line
                    x1={0}
                    y1={sagarBox.height * 0.56}
                    x2={48}
                    y2={sagarBox.height * 0.56}
                    stroke="rgba(11,11,11,0.5)"
                    strokeWidth={1}
                  />
                  <line
                    x1={0}
                    y1={sagarBox.height * 0.56 - 5}
                    x2={0}
                    y2={sagarBox.height * 0.56 + 5}
                    stroke="rgba(11,11,11,0.5)"
                    strokeWidth={1}
                  />
                  <line
                    x1={48}
                    y1={sagarBox.height * 0.56 - 5}
                    x2={48}
                    y2={sagarBox.height * 0.56 + 5}
                    stroke="rgba(11,11,11,0.5)"
                    strokeWidth={1}
                  />
                  <text
                    x={54}
                    y={sagarBox.height * 0.56 + 4}
                    fill="rgba(11,11,11,0.5)"
                    fontSize="11"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    48
                  </text>
                </g>
              </svg>
            </div>
          )}

          {/* Layer 4: Feathered paper-erase shapes behind hover info blocks */}
          {isDesktop && (
            <>
              <div
                aria-hidden="true"
                data-visible={activePerson === 'sagar' ? 'true' : 'false'}
                className="team-v2-paper-erase"
                style={{
                  right: `${sagarPaperRect.right}px`,
                  top: `${sagarPaperRect.top}px`,
                  width: `${sagarPaperRect.width}px`,
                  height: `${sagarPaperRect.height}px`,
                }}
              />
              <div
                aria-hidden="true"
                data-visible={activePerson === 'suraj' ? 'true' : 'false'}
                className="team-v2-paper-erase"
                style={{
                  left: `${surajPaperRect.left}px`,
                  top: `${surajPaperRect.top}px`,
                  width: `${surajPaperRect.width}px`,
                  height: `${surajPaperRect.height}px`,
                }}
              />
            </>
          )}

          {/* Left-wall editorial copy + live clocks (desktop, bottom-left, feathered paper patch stays 100%) */}
          {isDesktop && (
            <div className="team-v2-wall-wrap">
              <div aria-hidden="true" className="team-v2-wall-paper" />
              <div
                ref={wallCopyRef}
                data-dimmed={activePerson !== null ? 'true' : 'false'}
                className="team-v2-wall-copy"
              >
                <p className="team-v2-wall-heading">You talk to both of us.</p>
                <p className="team-v2-wall-body">
                  No account managers, no handoffs — the people you meet are the people
                  who design and build it.
                </p>
                <p className="team-v2-wall-clock">{clockNode}</p>
              </div>
            </div>
          )}

          {/* Sagar hover block: eye-line right-aligned label + plain line */}
          {isDesktop && (
            <div
              aria-hidden="true"
              data-visible={activePerson === 'sagar' ? 'true' : 'false'}
              className="team-v2-info-block"
              style={{
                right: `${sagarRightOffset}px`,
                top: `${sagarLabelTop}px`,
                textAlign: 'right',
              }}
            >
              <div className="team-v2-info-label" style={{ justifyContent: 'flex-end' }}>
                <span>Sagar Shah — Design</span>
                <span className="team-v2-leader-line" />
              </div>
              <div className="team-v2-info-lines" style={{ paddingRight: '50px' }}>
                How it looks, feels and reads.
              </div>
            </div>
          )}

          {/* Suraj hover block: label + ticking plain-English lines + ● Live */}
          {isDesktop && (
            <div
              aria-hidden="true"
              data-visible={activePerson === 'suraj' ? 'true' : 'false'}
              className="team-v2-info-block"
              style={{
                left: `${surajLabelLeft}px`,
                top: `${surajLabelTop}px`,
                width: `${surajBlockWidth}px`,
              }}
            >
              <div className="team-v2-info-label">
                <span>Suraj Shah — Development</span>
              </div>
              <div className="team-v2-info-lines">
                {SURAJ_LINES.map((line, i) => (
                  <div
                    key={line}
                    className="team-v2-tick-line"
                    style={{ transitionDelay: activePerson === 'suraj' ? `${i * 120}ms` : '0ms' }}
                  >
                    <span aria-hidden="true">✓</span>
                    <span>{line}</span>
                  </div>
                ))}
                <div
                  className="team-v2-tick-line team-v2-live-row"
                  style={{
                    transitionDelay:
                      activePerson === 'suraj' ? `${SURAJ_LINES.length * 120}ms` : '0ms',
                  }}
                >
                  <span className="team-v2-live-dot" aria-hidden="true" />
                  <span>Live</span>
                </div>
              </div>
            </div>
          )}

          {/* Mobile compact label when tapped */}
          {!isDesktop && activePerson && (
            <div
              aria-hidden="true"
              data-visible="true"
              className="team-v2-info-block"
              style={{
                left: '16px',
                bottom: '16px',
                backgroundColor: 'rgba(236, 234, 230, 0.92)',
                padding: '6px 10px',
              }}
            >
              <div className="team-v2-info-label">
                <span>
                  {activePerson === 'sagar'
                    ? 'Sagar Shah — Design'
                    : 'Suraj Shah — Development'}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Mobile (< 900px) left-wall copy moved below the photo, above captions */}
        {!isDesktop && (
          <div className="mt-6 pb-6 border-b" style={{ borderColor: 'var(--border)' }}>
            {!reducedMotion && (
              <p className="text-xs mb-4" style={{ color: 'var(--fg-muted)' }}>
                Tap a face
              </p>
            )}
            <p
              className="font-display font-semibold text-lg tracking-tight mb-1.5"
              style={{ color: 'var(--fg)' }}
            >
              You talk to both of us.
            </p>
            <p
              className="text-sm leading-relaxed max-w-md"
              style={{ color: 'var(--fg-muted)' }}
            >
              No account managers, no handoffs — the people you meet are the people who
              design and build it.
            </p>
            <p className="text-xs mt-3" style={{ color: 'var(--fg-muted)' }}>
              {clockNode}
            </p>
          </div>
        )}

        {/* Caption row under photo (no project links) */}
        <div className="mt-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row sm:items-start gap-6 sm:gap-12">
            {TEAM_MEMBERS.map((member) => {
              const isActive = activePerson === member.id;
              const isDimmed = activePerson !== null && activePerson !== member.id;
              return (
                <div
                  key={member.id}
                  tabIndex={0}
                  data-active={isActive ? 'true' : 'false'}
                  data-dimmed={isDimmed ? 'true' : 'false'}
                  onMouseEnter={() => isDesktop && setHoverCaptionPerson(member.id)}
                  onMouseLeave={() => setHoverCaptionPerson(null)}
                  onFocus={() => isDesktop && setFocusCaptionPerson(member.id)}
                  onBlur={() =>
                    setFocusCaptionPerson((prev) => (prev === member.id ? null : prev))
                  }
                  className="team-v2-caption text-sm leading-relaxed"
                  style={{
                    color: isActive ? 'var(--fg)' : 'var(--fg-muted)',
                  }}
                >
                  <div className="team-v2-caption-name font-medium">
                    {member.name}
                  </div>
                  <div>{member.captionLine}</div>
                  {member.id === 'sagar' && (
                    <a
                      href={SAGAR_LINKEDIN_URL}
                      target="_blank"
                      rel="noopener"
                      onClick={(e) => e.stopPropagation()}
                      className="mt-1 inline-block text-xs hover:underline underline-offset-4 transition-colors"
                      style={{ color: 'var(--fg-muted)' }}
                    >
                      LinkedIn ↗
                    </a>
                  )}
                </div>
              );
            })}
          </div>

          {showAboutButton && (
            <a
              href="/about"
              onClick={(e) => {
                e.preventDefault();
                navigateWithWipe('/about');
              }}
              className="team-v2-about-btn inline-flex items-center gap-3 text-sm font-medium w-fit transition-opacity hover:opacity-80"
              style={{ color: 'var(--fg)' }}
            >
              <span>About the studio</span>
              <span className="team-v2-arrow-circle inline-flex h-8 w-8 items-center justify-center rounded-full">
                <ArrowUpRight size={15} aria-hidden="true" />
              </span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
};
