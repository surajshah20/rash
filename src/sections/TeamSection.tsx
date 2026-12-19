import React, { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { gsap, prefersReducedMotion } from '../lib/animations';
import { usePageTransition } from '../context/TransitionContext';
import './TeamSection.css';

type PersonId = 'sagar' | 'suraj';
type LensState = 'idle' | 'normal' | 'face';

interface TeamMemberMeta {
  id: PersonId;
  name: string;
  role: string;
  linkLabel: string;
  href: string;
  box: { minX: number; maxX: number; minY: number; maxY: number };
}

const TEAM_MEMBERS: TeamMemberMeta[] = [
  {
    id: 'sagar',
    name: 'Sagar Shah',
    role: 'UI/UX designer',
    linkLabel: 'ZenTrade',
    href: '/work/zentrade',
    box: { minX: 0.357, maxX: 0.596, minY: 0.088, maxY: 0.998 },
  },
  {
    id: 'suraj',
    name: 'Suraj Shah',
    role: 'Full-stack developer',
    linkLabel: 'Blushbook',
    href: '/work/blushbook',
    box: { minX: 0.597, maxX: 0.821, minY: 0.113, maxY: 0.998 },
  },
];

const STATEMENT_COPY =
  'Two people. One designs, one builds. Every decision made together.';

const SURAJ_CODE = `const order = await
  db.orders.create(cart);
await queue.add("print",
  { id: order.id });`;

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

  const sectionRef = useRef<HTMLElement>(null);
  const statementRef = useRef<HTMLHeadingElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const lensRef = useRef<HTMLImageElement>(null);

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
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true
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
  const [typedLength, setTypedLength] = useState(0);
  const [frameSize, setFrameSize] = useState({ width: 1360, height: 583 });

  const canUseLens = isDesktop && finePointer && !reducedMotion;

  const maskRevealPerson: PersonId | null = reducedMotion
    ? null
    : focusCaptionPerson ?? hoverCaptionPerson ?? tapPerson;

  const activePerson: PersonId | null = reducedMotion
    ? null
    : focusCaptionPerson ?? hoverCaptionPerson ?? hoverPhotoPerson ?? tapPerson;

  const words = useMemo(() => STATEMENT_COPY.split(/(\s+)/), []);

  // Media queries
  useEffect(() => {
    const mqDesktop = window.matchMedia('(min-width: 768px)');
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
      // 0..0.25 grow at Sagar, 0.25..0.75 glide to Suraj, 0.75..1.0 shrink at Suraj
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

  // Word-by-word opacity scroll reveal (exact ManifestoSection pattern)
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

  // Code typing effect for Suraj (40 chars/sec; fade out on leave instead of untyping)
  useEffect(() => {
    if (activePerson !== 'suraj' || reducedMotion) {
      return;
    }
    setTypedLength(0);
    const id = window.setInterval(() => {
      setTypedLength((prev) => {
        if (prev >= SURAJ_CODE.length) {
          window.clearInterval(id);
          return prev;
        }
        return prev + 1;
      });
    }, Math.round(1000 / 40));
    return () => window.clearInterval(id);
  }, [activePerson, reducedMotion]);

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
      const { person, isFace } = hitTestWithFace(e.clientX, e.clientY);
      setHoverPhotoPerson(person);
      setLensState(person && isFace ? 'face' : 'normal');
      if (lensRef.current) {
        lensRef.current.style.setProperty('--team-x', `${localX.toFixed(1)}px`);
        lensRef.current.style.setProperty('--team-y', `${localY.toFixed(1)}px`);
      }
    },
    [canUseLens, cancelSweep, hitTestWithFace]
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
      const { person, isFace } = hitTestWithFace(e.clientX, e.clientY);
      setHoverPhotoPerson((prev) => (prev === person ? prev : person));
      setLensState(person && isFace ? 'face' : 'normal');
      ensureRaf();
    },
    [canUseLens, cancelSweep, ensureRaf, hitTestWithFace]
  );

  const handlePointerLeave = useCallback(() => {
    pointerInsideRef.current = false;
    // Shrink to 0 at the last known position (do not reset --team-x/--team-y)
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

  // Exact eye-line anchor positions (keep Sagar's label + 40px leader line >= 24px left of his grid)
  const sagarLabelLeft = Math.max(16, sagarBox.left - 312);
  const sagarLabelTop = Math.max(40, imgRect.top + imgRect.height * 0.25);

  // Suraj label + 4-line code block kept strictly inside photo (right edge >= 32px from frame right)
  const isWideFrame = frameSize.width >= 1340;
  const surajBlockWidth = isWideFrame ? 320 : 284;
  const surajHeadRight = imgRect.left + 0.76 * imgRect.width;
  const surajLabelLeft = Math.min(
    frameSize.width - 32 - surajBlockWidth,
    Math.max(surajHeadRight + 24, surajBox.left + surajBox.width * 0.68)
  );
  const surajLabelTop = Math.max(40, imgRect.top + imgRect.height * 0.25);

  // Soft-feathered reveal rectangles behind label / code (32px padding, 24px corner radius)
  const sagarClearRect = {
    x: Math.max(0, sagarLabelLeft - 32),
    y: Math.max(0, sagarLabelTop - 32),
    w: 296 + 64,
    h: 16 + 64,
  };
  const surajClearRect = {
    x: Math.max(0, surajLabelLeft - 32),
    y: Math.max(0, surajLabelTop - 32),
    w: Math.min(frameSize.width, surajBlockWidth + 64),
    h: 122 + 64,
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    navigateWithWipe(href);
  };

  const imgLoading = aboveFold ? 'eager' : 'lazy';
  const imgFetchPriority = aboveFold ? 'high' : 'low';

  return (
    <section
      ref={sectionRef}
      aria-labelledby={headingId}
      className="team-v2-section py-20 sm:py-32"
    >
      <div className="container-rash">
        {/* Intro row: matches ManifestoSection pattern */}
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

        {/* Photo block: resting state = halftone; cursor lens / mask reveal = clean photo */}
        <div
          ref={frameRef}
          data-entered={entered || reducedMotion ? 'true' : 'false'}
          className="team-v2-frame"
          onPointerEnter={handlePointerEnter}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          onClick={handleFrameClick}
        >
          {/* Resting bottom layer: fine v3 halftone dots (fades in once 600ms) */}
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

          {/* Top lens layer: clean B&W photo revealed under cursor (desktop pointer: fine) */}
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

          {/* Whole-person mask reveal layers (caption hover/focus & touch tap) */}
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

          {/* Soft-feathered clean-photo reveal behind active text labels/code (no box) */}
          {isDesktop && (
            <>
              <svg
                aria-hidden="true"
                className="team-v2-text-clear"
                data-active={activePerson === 'sagar' ? 'true' : 'false'}
                viewBox={`0 0 ${Math.max(1, frameSize.width)} ${Math.max(1, frameSize.height)}`}
                preserveAspectRatio="none"
              >
                <defs>
                  <filter id="team-feather-sagar" x="-20%" y="-40%" width="140%" height="180%">
                    <feGaussianBlur stdDeviation="12" />
                  </filter>
                  <mask id="team-mask-sagar-clear">
                    <rect width="100%" height="100%" fill="black" />
                    <rect
                      x={sagarClearRect.x}
                      y={sagarClearRect.y}
                      width={sagarClearRect.w}
                      height={sagarClearRect.h}
                      rx={24}
                      ry={24}
                      fill="white"
                      filter="url(#team-feather-sagar)"
                    />
                  </mask>
                </defs>
                <image
                  href="/team/rash-team-1440.jpg"
                  x={imgRect.left}
                  y={imgRect.top}
                  width={imgRect.width}
                  height={imgRect.height}
                  preserveAspectRatio="none"
                  mask="url(#team-mask-sagar-clear)"
                />
              </svg>

              <svg
                aria-hidden="true"
                className="team-v2-text-clear"
                data-active={activePerson === 'suraj' ? 'true' : 'false'}
                viewBox={`0 0 ${Math.max(1, frameSize.width)} ${Math.max(1, frameSize.height)}`}
                preserveAspectRatio="none"
              >
                <defs>
                  <filter id="team-feather-suraj" x="-20%" y="-30%" width="140%" height="160%">
                    <feGaussianBlur stdDeviation="12" />
                  </filter>
                  <mask id="team-mask-suraj-clear">
                    <rect width="100%" height="100%" fill="black" />
                    <rect
                      x={surajClearRect.x}
                      y={surajClearRect.y}
                      width={surajClearRect.w}
                      height={surajClearRect.h}
                      rx={24}
                      ry={24}
                      fill="white"
                      filter="url(#team-feather-suraj)"
                    />
                  </mask>
                </defs>
                <image
                  href="/team/rash-team-1440.jpg"
                  x={imgRect.left}
                  y={imgRect.top}
                  width={imgRect.width}
                  height={imgRect.height}
                  preserveAspectRatio="none"
                  mask="url(#team-mask-suraj-clear)"
                />
              </svg>
            </>
          )}

          {/* Sagar design overlay (6-col 1px grid at rgba(11,11,11,0.18) + two spacing markers 24 & 48) */}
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

                {/* Marker 24 */}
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

                {/* Marker 48 */}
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

          {/* Plain-text leader labels (#0B0B0B, 12px, 500, 40px line, no box) */}
          {isDesktop && (
            <>
              <div
                aria-hidden="true"
                data-visible={activePerson === 'sagar' ? 'true' : 'false'}
                className="team-v2-leader-label"
                style={{
                  left: `${sagarLabelLeft}px`,
                  top: `${sagarLabelTop}px`,
                }}
              >
                <span>Sagar Shah — UI/UX designer</span>
                <span className="team-v2-leader-line" />
              </div>

              <div
                aria-hidden="true"
                data-visible={activePerson === 'suraj' ? 'true' : 'false'}
                className="team-v2-leader-label"
                style={{
                  left: `${surajLabelLeft}px`,
                  top: `${surajLabelTop}px`,
                }}
              >
                <span className="team-v2-leader-line" />
                <span>Suraj Shah — Full-stack developer</span>
              </div>

              {/* Code directly under Suraj's label, left-aligned with it (fades out on leave) */}
              <div
                aria-hidden="true"
                data-visible={activePerson === 'suraj' ? 'true' : 'false'}
                className="team-v2-overlay"
                style={{
                  left: `${surajLabelLeft + 50}px`,
                  top: `${surajLabelTop + 26}px`,
                  maxWidth: `${Math.max(180, frameSize.width - 32 - (surajLabelLeft + 50))}px`,
                }}
              >
                <pre className="team-v2-code">{SURAJ_CODE.slice(0, typedLength)}</pre>
              </div>
            </>
          )}

          {/* Mobile compact label when tapped */}
          {!isDesktop && activePerson && (
            <div
              aria-hidden="true"
              data-visible="true"
              className="team-v2-leader-label"
              style={{
                left: '16px',
                bottom: '16px',
                backgroundColor: 'rgba(248, 248, 247, 0.9)',
                padding: '6px 10px',
              }}
            >
              <span>
                {activePerson === 'sagar'
                  ? 'Sagar Shah — UI/UX designer'
                  : 'Suraj Shah — Full-stack developer'}
              </span>
            </div>
          )}
        </div>

        {/* Mobile hint line */}
        {!reducedMotion && (
          <p
            className="md:hidden mt-3 text-xs"
            style={{ color: 'var(--fg-muted)' }}
          >
            Tap a face
          </p>
        )}

        {/* Plain caption row under photo (no boxes, matches hero bottom row style) */}
        <div className="mt-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row sm:items-start gap-6 sm:gap-12">
            {TEAM_MEMBERS.map((member) => {
              const isActive = activePerson === member.id;
              const isDimmed = activePerson !== null && activePerson !== member.id;
              return (
                <div
                  key={member.id}
                  data-active={isActive ? 'true' : 'false'}
                  data-dimmed={isDimmed ? 'true' : 'false'}
                  onMouseEnter={() => isDesktop && setHoverCaptionPerson(member.id)}
                  onMouseLeave={() => setHoverCaptionPerson(null)}
                  className="team-v2-caption text-sm leading-relaxed"
                  style={{
                    color: isActive ? 'var(--fg)' : 'var(--fg-muted)',
                  }}
                >
                  <div className="team-v2-caption-name font-medium">
                    {member.name}
                  </div>
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span>{member.role}</span>
                    <span aria-hidden="true">·</span>
                    <a
                      href={member.href}
                      onClick={(e) => handleLinkClick(e, member.href)}
                      onFocus={() => isDesktop && setFocusCaptionPerson(member.id)}
                      onBlur={() =>
                        setFocusCaptionPerson((prev) => (prev === member.id ? null : prev))
                      }
                      className="inline-flex items-center gap-0.5 underline underline-offset-4 transition-colors duration-200 hover:text-[var(--fg)]"
                      style={{
                        color: isActive ? 'var(--fg)' : 'var(--fg-muted)',
                      }}
                    >
                      {member.linkLabel}
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          {showAboutButton && (
            <a
              href="/about"
              onClick={(e) => handleLinkClick(e, '/about')}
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
