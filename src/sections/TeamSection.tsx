import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { STUDIO_EMAIL } from '../data/studioData';
import { usePageTransition } from '../context/TransitionContext';
import './TeamSection.css';

type PersonId = 'sagar' | 'suraj';

interface TeamMemberMeta {
  id: PersonId;
  name: string;
  role: string;
  specialty: string;
  oneLine: string;
  linkLabel: string;
  href: string;
  /** Image-relative bounding box (0..1) from 720w mask scan */
  box: { minX: number; maxX: number; minY: number; maxY: number };
  /** Label anchor in image-relative coordinates */
  labelAnchor: { x: number; y: number };
}

const TEAM_MEMBERS: TeamMemberMeta[] = [
  {
    id: 'sagar',
    name: 'Sagar Shah',
    role: 'UI/UX Designer',
    specialty: 'Brand, product & interface',
    oneLine: 'Designs the product, the brand and the interface.',
    linkLabel: 'ZenTrade case study',
    href: '/work/zentrade',
    box: { minX: 0.328, maxX: 0.556, minY: 0.097, maxY: 0.994 },
    labelAnchor: { x: 0.30, y: 0.16 },
  },
  {
    id: 'suraj',
    name: 'Suraj Shah',
    role: 'Full-Stack Developer',
    specialty: 'Frontend to launch',
    oneLine: 'Builds it, from the front end to launch.',
    linkLabel: 'Blushbook',
    href: '/work/blushbook',
    box: { minX: 0.558, maxX: 0.814, minY: 0.091, maxY: 0.994 },
    labelAnchor: { x: 0.78, y: 0.16 },
  },
];

const SURAJ_CODE = `export async function placeOrder(cart: Cart) {
  const order = await db.orders.create({ data: toOrder(cart) });
  await queue.add("print", { orderId: order.id });
  return { id: order.id, eta: estimateDelivery(cart) };
}`;

const DRIFT_ITEMS = [
  { label: 'RASH', factor: -10 },
  { label: 'DESIGN', factor: -5 },
  { label: 'DEVELOPMENT', factor: 6 },
  { label: STUDIO_EMAIL, factor: 11 },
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

function getObjectCoverRect(
  containerW: number,
  containerH: number,
  objectPosX: number,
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
        for (let i = 0; i < w * h; i++) {
          pixels[i] = data[i * 4]; // red channel (white = person)
        }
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
  /** Show the bottom-right "About the studio" button. Default true on home. */
  showAboutButton?: boolean;
}

export const TeamSection: React.FC<TeamSectionProps> = ({
  aboveFold = false,
  showAboutButton = true,
}) => {
  const headingId = useId();
  const { navigateWithWipe } = usePageTransition();

  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const photoLensRef = useRef<HTMLImageElement>(null);
  const driftRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const masksRef = useRef<{ sagar: MaskData | null; suraj: MaskData | null }>({
    sagar: null,
    suraj: null,
  });

  const [entered, setEntered] = useState(aboveFold);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );
  const [isTouchDevice, setIsTouchDevice] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(hover: none) and (pointer: coarse)').matches
      : false
  );

  const [hoverPerson, setHoverPerson] = useState<PersonId | null>(null);
  const [focusPerson, setFocusPerson] = useState<PersonId | null>(null);
  const [tapPerson, setTapPerson] = useState<PersonId | null>(null);
  const [typedLength, setTypedLength] = useState(0);
  const [stageSize, setStageSize] = useState({ width: 1440, height: 617 });

  const activePerson: PersonId | null = isDesktop
    ? focusPerson ?? hoverPerson
    : tapPerson;

  // Keep rAF state in refs so we only ever run ONE rAF loop
  const isVisibleRef = useRef(aboveFold);
  const pointerInsideRef = useRef(false);
  const targetRef = useRef({ x: 720, y: 310, normX: 0 });
  const currentRef = useRef({ x: 720, y: 310, normX: 0 });
  const rafIdRef = useRef<number | null>(null);

  // Sync media queries
  useEffect(() => {
    const mqDesktop = window.matchMedia('(min-width: 1024px)');
    const mqReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mqTouch = window.matchMedia('(hover: none) and (pointer: coarse)');

    const sync = () => {
      setIsDesktop(mqDesktop.matches);
      setReducedMotion(mqReduced.matches);
      setIsTouchDevice(mqTouch.matches);
    };
    sync();

    mqDesktop.addEventListener('change', sync);
    mqReduced.addEventListener('change', sync);
    mqTouch.addEventListener('change', sync);
    return () => {
      mqDesktop.removeEventListener('change', sync);
      mqReduced.removeEventListener('change', sync);
      mqTouch.removeEventListener('change', sync);
    };
  }, []);

  // Track stage size for exact object-fit: cover math
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const update = () => {
      setStageSize({ width: el.clientWidth || 1, height: el.clientHeight || 1 });
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Load hit-test masks once when visible (or immediately if above fold)
  useEffect(() => {
    let active = true;
    const load = () => {
      Promise.all([
        loadMask('/team/sagar-mask-720.png'),
        loadMask('/team/suraj-mask-720.png'),
      ]).then(([sagar, suraj]) => {
        if (!active) return;
        masksRef.current = { sagar, suraj };
      });
    };
    if (entered) {
      load();
    }
    return () => {
      active = false;
    };
  }, [entered]);

  // IntersectionObserver for scroll entrance + pausing rAF offscreen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isVisibleRef.current = entry.isIntersecting;
        if (entry.isIntersecting && !entered) {
          setEntered(true);
        }
        if (!entry.isIntersecting && rafIdRef.current !== null) {
          cancelAnimationFrame(rafIdRef.current);
          rafIdRef.current = null;
        }
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [entered]);

  // Code typing effect for Suraj (30 chars/sec)
  useEffect(() => {
    if (activePerson !== 'suraj' || reducedMotion) {
      setTypedLength(0);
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
    }, Math.round(1000 / 30));
    return () => window.clearInterval(id);
  }, [activePerson, reducedMotion]);

  const stopRaf = useCallback(() => {
    if (rafIdRef.current !== null) {
      cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }
  }, []);

  useEffect(() => stopRaf, [stopRaf]);

  const stepRaf = useCallback(() => {
    if (!isVisibleRef.current) {
      rafIdRef.current = null;
      return;
    }
    const cur = currentRef.current;
    const tgt = targetRef.current;
    const lerp = 0.15;

    cur.x += (tgt.x - cur.x) * lerp;
    cur.y += (tgt.y - cur.y) * lerp;
    cur.normX += (tgt.normX - cur.normX) * lerp;

    if (photoLensRef.current) {
      photoLensRef.current.style.setProperty('--team-x', `${cur.x.toFixed(1)}px`);
      photoLensRef.current.style.setProperty('--team-y', `${cur.y.toFixed(1)}px`);
    }

    if (!isTouchDevice && !reducedMotion) {
      DRIFT_ITEMS.forEach((item, idx) => {
        const node = driftRefs.current[idx];
        if (node) {
          const shift = Math.max(-12, Math.min(12, cur.normX * item.factor));
          node.style.transform = `translate3d(${shift.toFixed(2)}px, 0, 0)`;
        }
      });
    }

    const dist = Math.hypot(tgt.x - cur.x, tgt.y - cur.y);
    const normDist = Math.abs(tgt.normX - cur.normX);
    if (dist > 0.35 || normDist > 0.002) {
      rafIdRef.current = requestAnimationFrame(stepRaf);
    } else {
      rafIdRef.current = null;
    }
  }, [isTouchDevice, reducedMotion]);

  const ensureRaf = useCallback(() => {
    if (rafIdRef.current === null && isVisibleRef.current) {
      rafIdRef.current = requestAnimationFrame(stepRaf);
    }
  }, [stepRaf]);

  const hitTest = useCallback(
    (clientX: number, clientY: number): PersonId | null => {
      const stage = stageRef.current;
      if (!stage) return null;
      const rect = stage.getBoundingClientRect();
      const localX = clientX - rect.left;
      const localY = clientY - rect.top;

      const objPosX = isDesktop ? 0.6 : 0.62;
      const imgRect = getObjectCoverRect(rect.width, rect.height, objPosX, 0.5);
      const u = (localX - imgRect.left) / imgRect.width;
      const v = (localY - imgRect.top) / imgRect.height;

      if (u < 0 || u > 1 || v < 0 || v > 1) return null;

      const testMask = (mask: MaskData | null): boolean => {
        if (!mask) return false;
        const px = Math.min(mask.width - 1, Math.max(0, Math.floor(u * mask.width)));
        const py = Math.min(mask.height - 1, Math.max(0, Math.floor(v * mask.height)));
        return mask.pixels[py * mask.width + px] > 128;
      };

      if (testMask(masksRef.current.sagar)) return 'sagar';
      if (testMask(masksRef.current.suraj)) return 'suraj';
      return null;
    },
    [isDesktop]
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (reducedMotion || !isDesktop || e.pointerType === 'touch') return;
      const stage = stageRef.current;
      if (!stage) return;
      const rect = stage.getBoundingClientRect();
      const localX = e.clientX - rect.left;
      const localY = e.clientY - rect.top;

      if (!pointerInsideRef.current) {
        currentRef.current.x = localX;
        currentRef.current.y = localY;
        pointerInsideRef.current = true;
      }

      targetRef.current.x = localX;
      targetRef.current.y = localY;
      targetRef.current.normX = (localX / Math.max(rect.width, 1)) * 2 - 1;

      const hit = hitTest(e.clientX, e.clientY);
      setHoverPerson((prev) => (prev === hit ? prev : hit));
      ensureRaf();
    },
    [ensureRaf, hitTest, isDesktop, reducedMotion]
  );

  const handlePointerLeave = useCallback(() => {
    pointerInsideRef.current = false;
    setHoverPerson(null);
    targetRef.current.normX = 0;
    if (!reducedMotion) {
      ensureRaf();
    }
  }, [ensureRaf, reducedMotion]);

  const handleStageClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (isDesktop) return;
      // Ignore clicks on links inside the overlay label
      if ((e.target as HTMLElement).closest('a, button')) return;
      const hit = hitTest(e.clientX, e.clientY);
      setTapPerson((prev) => {
        if (!hit) return null;
        return prev === hit ? null : hit;
      });
    },
    [hitTest, isDesktop]
  );

  // Compute rendered image box + person boxes for exact SVG / label alignment
  const objPosX = isDesktop ? 0.6 : 0.62;
  const imgRect = getObjectCoverRect(stageSize.width, stageSize.height, objPosX, 0.5);

  const getScreenBox = (member: TeamMemberMeta): Rect => ({
    left: imgRect.left + member.box.minX * imgRect.width,
    top: imgRect.top + member.box.minY * imgRect.height,
    width: (member.box.maxX - member.box.minX) * imgRect.width,
    height: (member.box.maxY - member.box.minY) * imgRect.height,
  });

  const sagarBox = getScreenBox(TEAM_MEMBERS[0]);
  const surajBox = getScreenBox(TEAM_MEMBERS[1]);

  const getLabelStyle = (member: TeamMemberMeta): React.CSSProperties => {
    const x = imgRect.left + member.labelAnchor.x * imgRect.width;
    const y = imgRect.top + member.labelAnchor.y * imgRect.height;
    if (member.id === 'sagar') {
      return {
        left: `${Math.max(12, Math.min(stageSize.width - 210, x - 110))}px`,
        top: `${Math.max(48, Math.min(stageSize.height - 130, y))}px`,
        textAlign: 'left',
      };
    }
    return {
      left: `${Math.max(12, Math.min(stageSize.width - 220, x))}px`,
      top: `${Math.max(48, Math.min(stageSize.height - 130, y))}px`,
      textAlign: 'left',
    };
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    navigateWithWipe(href);
  };

  const statementLines = [
    'Two people.',
    'One designs, one builds.',
    'Every decision made together.',
  ];

  const imgLoading = aboveFold ? 'eager' : 'lazy';
  const imgFetchPriority = aboveFold ? 'high' : 'low';

  return (
    <section
      ref={sectionRef}
      aria-labelledby={headingId}
      data-entered={entered || reducedMotion ? 'true' : 'false'}
      className="team-section"
    >
      {/* Mobile / Tablet statement ABOVE photo (< 1024px) */}
      <div className="lg:hidden container-rash pt-16 pb-8">
        <div
          className="font-mono-label text-[11px] uppercase tracking-[0.1em] flex items-center justify-between mb-6"
          style={{ color: 'var(--fg-muted)' }}
        >
          <span>05 · STUDIO</span>
          <span>THE TEAM</span>
        </div>
        <h2
          id={isDesktop ? undefined : headingId}
          className="team-statement-block font-display font-bold tracking-[-0.03em] leading-[1.02]"
          style={{ fontSize: 'clamp(2.15rem, 8.5vw, 3.25rem)' }}
        >
          {statementLines.map((line, i) => (
            <span
              key={line}
              className="team-statement-line"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              {line}
            </span>
          ))}
        </h2>
      </div>

      {/* Full-bleed interactive stage */}
      <div
        ref={stageRef}
        data-entered={entered || reducedMotion ? 'true' : 'false'}
        className="team-stage"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onClick={handleStageClick}
      >
        {/* Bottom layer: halftone dots */}
        <img
          src="/team/rash-team-halftone-1440.png"
          srcSet="/team/rash-team-halftone-1440.png 1440w, /team/rash-team-halftone-2880.png 2880w"
          sizes="100vw"
          alt=""
          aria-hidden="true"
          width={IMG_NATURAL_W}
          height={IMG_NATURAL_H}
          loading={imgLoading}
          fetchPriority={imgFetchPriority}
          className="team-img team-halftone-layer"
        />

        {/* Top layer (desktop): real B&W photo revealed by radial-gradient lens */}
        <img
          ref={photoLensRef}
          src="/team/rash-team-1440.jpg"
          srcSet="/team/rash-team-1440.jpg 1440w, /team/rash-team-2880.jpg 2880w"
          sizes="100vw"
          alt="Sagar Shah and Suraj Shah, the two founders of RASH Studio, standing in front of a grey wall."
          width={IMG_NATURAL_W}
          height={IMG_NATURAL_H}
          loading={imgLoading}
          fetchPriority={imgFetchPriority}
          data-lens-active={
            isDesktop && !reducedMotion && (hoverPerson !== null || pointerInsideRef.current)
              ? 'true'
              : 'false'
          }
          className="team-img team-photo-lens"
        />

        {/* Per-person real photo mask overlays (mobile tap & keyboard focus) */}
        <img
          src="/team/rash-team-1440.jpg"
          srcSet="/team/rash-team-1440.jpg 1440w, /team/rash-team-2880.jpg 2880w"
          sizes="100vw"
          alt=""
          aria-hidden="true"
          width={IMG_NATURAL_W}
          height={IMG_NATURAL_H}
          loading={imgLoading}
          fetchPriority={imgFetchPriority}
          data-active={
            !reducedMotion &&
            ((!isDesktop && tapPerson === 'sagar') || (isDesktop && focusPerson === 'sagar'))
              ? 'true'
              : 'false'
          }
          className="team-img team-photo-mask-sagar"
        />
        <img
          src="/team/rash-team-1440.jpg"
          srcSet="/team/rash-team-1440.jpg 1440w, /team/rash-team-2880.jpg 2880w"
          sizes="100vw"
          alt=""
          aria-hidden="true"
          width={IMG_NATURAL_W}
          height={IMG_NATURAL_H}
          loading={imgLoading}
          fetchPriority={imgFetchPriority}
          data-active={
            !reducedMotion &&
            ((!isDesktop && tapPerson === 'suraj') || (isDesktop && focusPerson === 'suraj'))
              ? 'true'
              : 'false'
          }
          className="team-img team-photo-mask-suraj"
        />

        {/* Decorative Craft Overlay: Sagar (6-col layout grid + spacing markers + type spec) */}
        <div
          aria-hidden="true"
          data-visible={!reducedMotion && activePerson === 'sagar' ? 'true' : 'false'}
          className="team-overlay"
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
            {/* 6-column 1px layout grid at 18% white */}
            {[0, 1, 2, 3, 4, 5, 6].map((col) => {
              const x = (col / 6) * sagarBox.width;
              return (
                <line
                  key={col}
                  x1={x}
                  y1={0}
                  x2={x}
                  y2={sagarBox.height}
                  stroke="rgba(255,255,255,0.18)"
                  strokeWidth={1}
                  className="team-design-line"
                />
              );
            })}

            {/* Two red-line spacing markers (24, 48) */}
            <g className="team-design-line">
              <line
                x1={0}
                y1={sagarBox.height * 0.24}
                x2={24}
                y2={sagarBox.height * 0.24}
                stroke="rgba(255,255,255,0.65)"
                strokeWidth={1}
              />
              <line
                x1={0}
                y1={sagarBox.height * 0.24 - 5}
                x2={0}
                y2={sagarBox.height * 0.24 + 5}
                stroke="rgba(255,255,255,0.65)"
                strokeWidth={1}
              />
              <line
                x1={24}
                y1={sagarBox.height * 0.24 - 5}
                x2={24}
                y2={sagarBox.height * 0.24 + 5}
                stroke="rgba(255,255,255,0.65)"
                strokeWidth={1}
              />
              <text
                x={29}
                y={sagarBox.height * 0.24 + 4}
                fill="rgba(255,255,255,0.85)"
                fontSize="10"
                fontFamily="JetBrains Mono, monospace"
              >
                24
              </text>

              <line
                x1={sagarBox.width - 48}
                y1={sagarBox.height * 0.62}
                x2={sagarBox.width}
                y2={sagarBox.height * 0.62}
                stroke="rgba(255,255,255,0.65)"
                strokeWidth={1}
              />
              <line
                x1={sagarBox.width - 48}
                y1={sagarBox.height * 0.62 - 5}
                x2={sagarBox.width - 48}
                y2={sagarBox.height * 0.62 + 5}
                stroke="rgba(255,255,255,0.65)"
                strokeWidth={1}
              />
              <line
                x1={sagarBox.width}
                y1={sagarBox.height * 0.62 - 5}
                x2={sagarBox.width}
                y2={sagarBox.height * 0.62 + 5}
                stroke="rgba(255,255,255,0.65)"
                strokeWidth={1}
              />
              <text
                x={sagarBox.width - 70}
                y={sagarBox.height * 0.62 + 4}
                fill="rgba(255,255,255,0.85)"
                fontSize="10"
                fontFamily="JetBrains Mono, monospace"
              >
                48
              </text>
            </g>
          </svg>
          <span
            style={{
              position: 'absolute',
              bottom: '18%',
              left: '8px',
              fontFamily: 'var(--font-mono)',
              fontSize: '10px',
              letterSpacing: '0.06em',
              color: 'rgba(255,255,255,0.72)',
              textTransform: 'uppercase',
              textShadow: '0 1px 1px rgba(0,0,0,0.65)',
            }}
          >
            Display / 88 / -2%
          </span>
        </div>

        {/* Decorative Craft Overlay: Suraj (monospace typing code beside right shoulder) */}
        <div
          aria-hidden="true"
          data-visible={!reducedMotion && activePerson === 'suraj' ? 'true' : 'false'}
          className="team-overlay hidden md:block"
          style={{
            right: '28px',
            top: `${Math.max(190, surajBox.top + surajBox.height * 0.38)}px`,
            maxWidth: '390px',
          }}
        >
          <pre className="team-code-block">{SURAJ_CODE.slice(0, typedLength)}</pre>
        </div>

        {/* Desktop top meta row */}
        <div className="team-meta-row hidden lg:flex absolute top-7 inset-x-0 z-20 items-center justify-between px-[var(--gutter)] font-mono-label text-[11px] uppercase tracking-[0.12em]">
          <span className="team-meta-chip">05 · STUDIO</span>
          <span className="team-meta-chip">THE TEAM</span>
        </div>

        {/* Desktop statement over left empty wall */}
        <div className="hidden lg:block absolute left-[var(--gutter)] top-1/2 -translate-y-1/2 z-20 max-w-[33%]">
          <h2
            id={isDesktop ? headingId : undefined}
            className="team-statement-block font-display font-bold tracking-[-0.03em] leading-[0.98]"
            style={{ fontSize: 'clamp(2.25rem, 3.6vw, 4.5rem)' }}
          >
            {statementLines.map((line, i) => (
              <span
                key={line}
                className="team-statement-line"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                {line}
              </span>
            ))}
          </h2>
        </div>

        {/* Person hover/focus/tap labels (real DOM text + keyboard-focusable links) */}
        {TEAM_MEMBERS.map((member) => {
          const isVisible = reducedMotion || activePerson === member.id;
          return (
            <div
              key={member.id}
              data-visible={isVisible ? 'true' : 'false'}
              className="team-person-label"
              style={getLabelStyle(member)}
            >
              <div className="font-semibold">{member.name}</div>
              <div className="opacity-90">{member.role}</div>
              <div className="opacity-80">{member.specialty}</div>
              <a
                href={member.href}
                onClick={(e) => handleLinkClick(e, member.href)}
                onFocus={() => setFocusPerson(member.id)}
                onBlur={() => setFocusPerson((prev) => (prev === member.id ? null : prev))}
                className="team-person-link"
              >
                <span>{member.linkLabel}</span>
                <ArrowUpRight size={12} aria-hidden="true" />
              </a>
            </div>
          );
        })}

        {/* Desktop bottom drifting labels row + About button */}
        <div className="team-bottom-row hidden lg:flex absolute bottom-6 inset-x-0 z-20 items-center justify-between px-[var(--gutter)]">
          <div className="team-meta-chip flex items-center gap-4 font-mono-label text-[11px] uppercase tracking-[0.1em]">
            {DRIFT_ITEMS.map((item, idx) => (
              <React.Fragment key={item.label}>
                <span
                  ref={(el) => {
                    driftRefs.current[idx] = el;
                  }}
                  style={{ display: 'inline-block', willChange: 'transform' }}
                >
                  {item.label}
                </span>
                {idx < DRIFT_ITEMS.length - 1 && (
                  <span aria-hidden="true" className="opacity-50">
                    ·
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>

          {showAboutButton && (
            <a
              href="/about"
              onClick={(e) => handleLinkClick(e, '/about')}
              className="team-about-btn inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium transition-colors"
            >
              About the studio
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>

      {/* Mobile / Tablet visible list of both people + About button */}
      <div className="lg:hidden container-rash py-8">
        <div className="divide-y" style={{ borderColor: 'var(--border)' }}>
          {TEAM_MEMBERS.map((member) => (
            <div
              key={member.id}
              className="py-5 flex flex-col gap-1"
              style={{ borderColor: 'var(--border)' }}
            >
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-display text-xl font-bold tracking-tight">
                  {member.name}
                </h3>
                <span
                  className="font-mono-label text-[11px] uppercase"
                  style={{ color: 'var(--fg-muted)' }}
                >
                  {member.role}
                </span>
              </div>
              <p className="text-sm" style={{ color: 'var(--fg-muted)' }}>
                {member.oneLine}
              </p>
              <a
                href={member.href}
                onClick={(e) => handleLinkClick(e, member.href)}
                className="mt-1 inline-flex items-center gap-1 text-sm underline underline-offset-4 w-fit"
              >
                {member.linkLabel}
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          ))}
        </div>

        {showAboutButton && (
          <a
            href="/about"
            onClick={(e) => handleLinkClick(e, '/about')}
            className="mt-6 inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium transition-colors hover:bg-[var(--border)]"
            style={{ borderColor: 'var(--border-strong)' }}
          >
            About the studio
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        )}
      </div>
    </section>
  );
};
