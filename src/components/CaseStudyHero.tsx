import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowUpRight, ExternalLink } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { gsap, prefersReducedMotion, ScrollTrigger } from '../lib/animations';

export interface CaseStudyHeroMetaItem {
  label: string;
  value: string;
}

export interface CaseStudyHeroProps {
  title: string;
  titleColor?: string;
  titleMaxWidth?: string;
  mobileTitleTop?: boolean;
  imageSrc: string;
  imageSrcSet?: string;
  imageType?: string;
  mobileImageSrc?: string;
  mobileImageType?: string;
  mobileImageMedia?: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  objectPosition?: string;
  mobileObjectPosition?: string;
  desktopTitlePositionClass?: string;
  desktopImageShiftX?: string;
  desktopBgColor?: string;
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

export const CaseStudyHero: React.FC<CaseStudyHeroProps> = ({
  title,
  titleColor = '#FFFFFF',
  titleMaxWidth,
  mobileTitleTop = false,
  imageSrc,
  imageSrcSet,
  imageType = 'image/webp',
  mobileImageSrc,
  mobileImageType = 'image/jpeg',
  mobileImageMedia = '(max-width: 767px)',
  imageAlt,
  imageWidth,
  imageHeight,
  objectPosition = '50% 50%',
  mobileObjectPosition,
  desktopTitlePositionClass,
  desktopImageShiftX,
  desktopBgColor,
  viewTransitionName,
  bottomGradient = false,
  eyebrow,
  paragraphs,
  meta,
  action,
}) => {
  const navigate = useNavigate();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const clipRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const [backVisible, setBackVisible] = useState(true);

  const reduced = typeof window !== 'undefined' ? prefersReducedMotion() : false;

  const handleBackToWork = () => {
    navigate('/');
    let attempts = 0;
    const tryScroll = () => {
      const target = document.getElementById('work');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else if (attempts < 20) {
        attempts += 1;
        window.setTimeout(tryScroll, 50);
      }
    };
    window.setTimeout(tryScroll, 60);
  };

  // Back button: visible at top (scrollY < 80), hide on scroll down (>8px), show on scroll up (>8px)
  useEffect(() => {
    let lastY = window.scrollY;
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const currentY = window.scrollY;
      if (currentY < 80) {
        setBackVisible(true);
        lastY = currentY;
        return;
      }
      const delta = currentY - lastY;
      if (Math.abs(delta) < 8) return;
      if (delta > 0) {
        setBackVisible(false);
      } else {
        setBackVisible(true);
      }
      lastY = currentY;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    if (reduced) return;

    const wrapper = wrapperRef.current;
    const sticky = stickyRef.current;
    const clip = clipRef.current;
    const img = imgRef.current;
    const titleEl = titleRef.current;
    if (!wrapper || !sticky || !clip || !img || !titleEl) return;

    const ctx = gsap.context(() => {
      gsap.set(sticky, { autoAlpha: 1 });
      gsap.set(clip, { clipPath: 'inset(0% 0% 0% 0%)' });
      gsap.set(img, { scale: 1.03 });
      gsap.set(titleEl, { y: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapper,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (self.progress >= 0.998) {
              sticky.style.visibility = 'hidden';
              sticky.style.opacity = '0';
            } else {
              sticky.style.visibility = 'visible';
              sticky.style.opacity = '1';
            }
          },
          onLeave: () => {
            sticky.style.visibility = 'hidden';
            sticky.style.opacity = '0';
          },
          onEnterBack: () => {
            sticky.style.visibility = 'visible';
            sticky.style.opacity = '1';
          },
        },
      });

      tl.fromTo(
        clip,
        { clipPath: 'inset(0% 0% 0% 0%)' },
        { clipPath: 'inset(0% 0% 100% 0%)', ease: 'none', duration: 1 },
        0
      )
        .fromTo(img, { scale: 1.03 }, { scale: 1, ease: 'none', duration: 1 }, 0)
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
    };
  }, [reduced]);

  const titlePosClasses = mobileTitleTop
    ? `top-[72px] left-0 right-0 ${desktopTitlePositionClass ?? 'md:top-auto md:bottom-0'}`
    : 'bottom-0 left-0 right-0';

  const heroImgClass = mobileObjectPosition ? 'cs-hero-img-resp w-full h-full block object-cover' : 'w-full h-full block object-cover';

  return (
    <>
      {/* Fixed top-left "← Back" pill (visible at top & on scroll up, hidden on scroll down) */}
      <button
        type="button"
        onClick={handleBackToWork}
        data-cursor="pointer"
        aria-label="Back to selected work"
        className="fixed top-4 left-4 sm:top-6 sm:left-6 z-[60] inline-flex items-center gap-2 rounded-full text-[14px] sm:text-[15px] font-medium leading-none focus-visible:outline-2 focus-visible:outline-offset-3"
        style={{
          padding: '10px 16px',
          backgroundColor: 'rgba(255, 255, 255, 0.85)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          border: '1px solid rgba(0, 0, 0, 0.08)',
          color: '#111111',
          outlineColor: '#111111',
          transform: backVisible ? 'translateY(0)' : 'translateY(-120%)',
          opacity: backVisible ? 1 : 0,
          pointerEvents: backVisible ? 'auto' : 'none',
          transition: 'transform 250ms ease, opacity 250ms ease',
        }}
      >
        <ArrowLeft size={15} strokeWidth={1.85} aria-hidden="true" />
        Back
      </button>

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
              backgroundColor: desktopBgColor ?? 'transparent',
              clipPath: 'inset(0% 0% 0% 0%)',
              willChange: reduced ? undefined : 'clip-path',
            }}
          >
            <div
              className="w-full h-full"
              style={
                desktopImageShiftX
                  ? { transform: `translateX(${desktopImageShiftX})` }
                  : undefined
              }
            >
              <picture className="block w-full h-full">
                {mobileImageSrc && (
                  <source
                    media={mobileImageMedia}
                    srcSet={mobileImageSrc}
                    type={mobileImageType}
                  />
                )}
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
                  className={heroImgClass}
                  style={
                    {
                      objectPosition: mobileObjectPosition ? undefined : objectPosition,
                      '--hero-pos-mobile': mobileObjectPosition ?? objectPosition,
                      '--hero-pos-desktop': objectPosition,
                      transform: reduced ? 'none' : 'scale(1.03)',
                      transformOrigin: 'center center',
                      willChange: reduced ? undefined : 'transform',
                      viewTransitionName,
                    } as React.CSSProperties
                  }
                />
              </picture>
            </div>

            {/* Light bottom gradient ONLY on Blushbook photo */}
            {bottomGradient && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[38%]"
                style={{
                  background:
                    'linear-gradient(to top, rgba(0, 0, 0, 0.42) 0%, rgba(0, 0, 0, 0.14) 52%, rgba(0, 0, 0, 0) 100%)',
                }}
              />
            )}
          </div>

          {/* Title — clamp(40px, 6vw, 104px), 48px desktop / 20px mobile padding */}
          <div
            ref={titleRef}
            className={`pointer-events-none absolute ${titlePosClasses} p-[20px] md:p-[48px] z-10`}
            style={{ willChange: reduced ? undefined : 'transform' }}
          >
            <h1
              className="font-display font-bold leading-[0.94] tracking-[-0.03em]"
              style={{
                fontSize: 'clamp(40px, 6vw, 104px)',
                color: titleColor,
                maxWidth: titleMaxWidth,
              }}
            >
              {title}
            </h1>
          </div>
        </div>
      </div>

      {/* 2. Calm intro block right underneath the collapsing hero */}
      <section
        className={`w-full relative z-10 pb-12 sm:pb-16 border-b ${
          reduced ? 'pt-12 sm:pt-16' : '-mt-[100svh] pt-20 sm:pt-24'
        }`}
        style={{ backgroundColor: 'var(--bg)', color: 'var(--fg)', borderColor: 'var(--border-subtle)' }}
      >
        <div className="container-rash">
          <p
            className="font-mono-label text-[12px] uppercase tracking-[0.08em] mb-6 sm:mb-8"
            style={{ color: 'var(--fg-muted)' }}
          >
            {eyebrow}
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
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
                <div className="pt-2">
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

            <dl className="lg:col-span-5 grid grid-cols-2 gap-x-8 gap-y-6">
              {meta.map((item) => (
                <div key={item.label}>
                  <dt
                    className="font-mono-label text-[12px] uppercase tracking-[0.08em] mb-1.5"
                    style={{ color: 'var(--fg-muted)' }}
                  >
                    {item.label}
                  </dt>
                  <dd
                    className="text-sm sm:text-base font-medium leading-snug"
                    style={{ color: 'var(--fg)' }}
                  >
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
