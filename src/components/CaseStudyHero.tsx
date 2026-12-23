import React, { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowUpRight, ExternalLink } from 'lucide-react';
import { usePageTransition } from '../context/TransitionContext';
import { gsap, prefersReducedMotion, ScrollTrigger } from '../lib/animations';

export interface CaseStudyHeroMetaItem {
  label: string;
  value: string;
}

export interface CaseStudyHeroProps {
  title: string;
  imageSrc: string;
  imageSrcSet?: string;
  imageType?: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  objectPosition?: string;
  viewTransitionName?: string;
  bottomGradient?: boolean;
  eyebrow: string;
  paragraphs: string[];
  meta: CaseStudyHeroMetaItem[];
  action?: {
    label: string;
    href: string;
    variant?: 'outline' | 'filled';
    fillColor?: string;
    icon?: 'arrow' | 'external';
  };
}

function setNavOverHero(active: boolean) {
  if (typeof document === 'undefined') return;
  const current = document.documentElement.getAttribute('data-nav-over-hero') === 'true';
  if (current === active) return;
  if (active) {
    document.documentElement.setAttribute('data-nav-over-hero', 'true');
  } else {
    document.documentElement.removeAttribute('data-nav-over-hero');
  }
  window.dispatchEvent(new CustomEvent('rash:nav-hero-change'));
}

export const CaseStudyHero: React.FC<CaseStudyHeroProps> = ({
  title,
  imageSrc,
  imageSrcSet,
  imageType = 'image/webp',
  imageAlt,
  imageWidth,
  imageHeight,
  objectPosition = '50% 50%',
  viewTransitionName,
  bottomGradient = true,
  eyebrow,
  paragraphs,
  meta,
  action,
}) => {
  const { navigateWithWipe } = usePageTransition();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const clipRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const sticky = stickyRef.current;
    const clip = clipRef.current;
    const img = imgRef.current;
    const titleEl = titleRef.current;
    if (!wrapper || !sticky || !clip || !img || !titleEl) return;

    const reduced = prefersReducedMotion();

    // Activate transparent white nav initially while mounted at top
    setNavOverHero(window.scrollY < (reduced ? window.innerHeight * 0.72 : window.innerHeight * 1.15));

    if (reduced) {
      const onScrollReduced = () => {
        const rect = wrapper.getBoundingClientRect();
        setNavOverHero(rect.bottom > 72);
      };
      window.addEventListener('scroll', onScrollReduced, { passive: true });
      return () => {
        window.removeEventListener('scroll', onScrollReduced);
        setNavOverHero(false);
      };
    }

    const ctx = gsap.context(() => {
      gsap.set(clip, { clipPath: 'inset(0% 0% 0% 0%)' });
      gsap.set(img, { scale: 1.08 });
      gsap.set(titleEl, { y: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapper,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            setNavOverHero(self.progress < 0.88);
          },
          onLeave: () => setNavOverHero(false),
          onEnterBack: () => setNavOverHero(true),
        },
      });

      tl.fromTo(
        clip,
        { clipPath: 'inset(0% 0% 0% 0%)' },
        { clipPath: 'inset(0% 0% 100% 0%)', ease: 'none', duration: 1 },
        0
      )
        .fromTo(
          img,
          { scale: 1.08 },
          { scale: 1, ease: 'none', duration: 1 },
          0
        )
        .fromTo(
          titleEl,
          { y: 0 },
          {
            y: () => -sticky.offsetHeight,
            ease: 'none',
            duration: 1,
          },
          0
        );
    }, wrapperRef);

    ScrollTrigger.refresh();

    return () => {
      ctx.revert();
      setNavOverHero(false);
    };
  }, []);

  const reduced = typeof window !== 'undefined' ? prefersReducedMotion() : false;

  return (
    <>
      {/* 1. Full-bleed sticky collapse hero (170vh scroll, 100svh sticky) */}
      <div
        ref={wrapperRef}
        className={
          reduced
            ? 'relative w-full h-[80svh] overflow-hidden'
            : 'relative w-full h-[170vh] pointer-events-none z-20'
        }
        style={{ backgroundColor: reduced ? 'var(--bg)' : 'transparent' }}
      >
        <div
          ref={stickyRef}
          className={
            reduced
              ? 'relative w-full h-full overflow-hidden'
              : 'sticky top-0 w-full h-[100svh] overflow-hidden pointer-events-none'
          }
        >
          {/* Clipped image layer */}
          <div
            ref={clipRef}
            className="absolute inset-0 w-full h-full overflow-hidden"
            style={{
              clipPath: 'inset(0% 0% 0% 0%)',
              willChange: reduced ? undefined : 'clip-path',
            }}
          >
            <picture className="block w-full h-full">
              {imageSrcSet && (
                <source srcSet={imageSrcSet} sizes="100vw" type={imageType} />
              )}
              <img
                ref={imgRef}
                src={imageSrc}
                alt={imageAlt}
                width={imageWidth}
                height={imageHeight}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="w-full h-full block object-cover"
                style={{
                  objectPosition,
                  transform: reduced ? 'none' : 'scale(1.08)',
                  transformOrigin: 'center center',
                  willChange: reduced ? undefined : 'transform',
                  viewTransitionName,
                }}
              />
            </picture>

            {/* Subtle top scrim so transparent white nav stays readable */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-36"
              style={{
                background:
                  'linear-gradient(to bottom, rgba(0, 0, 0, 0.34) 0%, rgba(0, 0, 0, 0) 100%)',
              }}
            />

            {/* Soft bottom gradient for readable white display title */}
            {bottomGradient && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[45%]"
                style={{
                  background:
                    'linear-gradient(to top, rgba(0, 0, 0, 0.42) 0%, rgba(0, 0, 0, 0.14) 52%, rgba(0, 0, 0, 0) 100%)',
                }}
              />
            )}
          </div>

          {/* Bottom-left white display title — rides up with the collapsing bottom edge */}
          <div
            ref={titleRef}
            className="pointer-events-none absolute inset-x-0 bottom-0 pb-7 sm:pb-12 z-10"
            style={{ willChange: reduced ? undefined : 'transform' }}
          >
            <div className="container-rash">
              <h1
                className="font-display font-bold text-white leading-[0.88] tracking-[-0.04em]"
                style={{
                  fontSize: 'clamp(56px, 11vw, 200px)',
                  textShadow: '0 2px 28px rgba(0, 0, 0, 0.35)',
                }}
              >
                {title}
              </h1>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Calm intro block right under the collapsing hero (revealed seamlessly, zero blank void) */}
      <section
        className={`w-full relative z-10 pb-16 sm:pb-24 border-b ${
          reduced ? 'pt-8 sm:pt-12' : '-mt-[100svh] pt-24 sm:pt-28'
        }`}
        style={{ backgroundColor: 'var(--bg)', color: 'var(--fg)', borderColor: 'var(--border-subtle)' }}
      >
        <div className="container-rash">
          <button
            type="button"
            onClick={() => navigateWithWipe('/work')}
            data-cursor="pointer"
            className="inline-flex items-center gap-2 font-mono-label text-xs uppercase tracking-wider mb-10 sm:mb-14 transition-opacity hover:opacity-65 focus-visible:outline-2 focus-visible:outline-offset-4"
            style={{ color: 'var(--fg-muted)', outlineColor: 'var(--focus-ring)' }}
          >
            <ArrowLeft size={14} />
            Back to work
          </button>

          <p
            className="font-mono-label text-xs uppercase tracking-[0.08em] mb-6 sm:mb-8"
            style={{ color: 'var(--fg-muted)' }}
          >
            {eyebrow}
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left: short project summary + action link */}
            <div className="lg:col-span-7 flex flex-col gap-5 max-w-[60ch]">
              {paragraphs.map((text, idx) => (
                <p
                  key={idx}
                  className="text-lg sm:text-xl leading-relaxed"
                  style={{ color: 'var(--fg)' }}
                >
                  {text}
                </p>
              ))}

              {action && (
                <div className="pt-3">
                  <a
                    href={action.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="pointer"
                    className={
                      action.variant === 'filled'
                        ? 'inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-transform hover:-translate-y-0.5'
                        : 'inline-flex items-center gap-2 rounded-full border px-6 py-2.5 text-sm font-medium transition-colors hover:bg-[var(--border)] focus-visible:outline-2 focus-visible:outline-offset-4'
                    }
                    style={
                      action.variant === 'filled'
                        ? { backgroundColor: action.fillColor ?? 'var(--accent)', color: '#FFFFFF' }
                        : {
                            borderColor: 'var(--border-strong)',
                            color: 'var(--fg)',
                            outlineColor: 'var(--focus-ring)',
                          }
                    }
                  >
                    {action.label}
                    {action.icon === 'external' ? (
                      <ExternalLink size={15} aria-hidden="true" />
                    ) : (
                      <ArrowUpRight size={15} aria-hidden="true" />
                    )}
                  </a>
                </div>
              )}
            </div>

            {/* Right: small uppercase grey labels, crisp black values */}
            <dl className="lg:col-span-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-x-8 gap-y-6">
              {meta.map((item) => (
                <div key={item.label}>
                  <dt
                    className="font-mono-label text-[11px] uppercase tracking-[0.08em] mb-1.5"
                    style={{ color: 'var(--fg-muted)' }}
                  >
                    {item.label}
                  </dt>
                  <dd className="text-sm sm:text-base font-medium leading-snug" style={{ color: 'var(--fg)' }}>
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </>
  );
};
