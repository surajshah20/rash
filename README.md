# RASH — Design + Development Studio (`rashstudio.in`)

Production-quality studio website built with React, TypeScript, Vite, Tailwind CSS, GSAP + ScrollTrigger, and Lenis.

## React Bits Components Used
Adapted as local TypeScript + Tailwind source in `src/components/reactbits/`:
- `SplitText` (`src/components/reactbits/SplitText.tsx`) — GSAP staggered heading reveals.
- `ScrollReveal` (`src/components/reactbits/ScrollReveal.tsx`) — Scrubbed word-by-word manifesto reveal.
- `Magnet` (`src/components/reactbits/Magnet.tsx`) — Cursor-reactive magnetic pull on CTA buttons.
- `DotGrid` (`src/components/reactbits/DotGrid.tsx`) — Halftone dot-matrix treatment for the footer wordmark.

## Swapping Real Content
All copy, projects, services, process steps, clients, testimonial, FAQs, team placeholders, and budget ranges live in a single typed file:
- `src/data/studioData.ts`
