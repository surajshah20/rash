# Agent prompt — add the Zumlo 2.0 case study to rashstudio.in

Unzip `zumlo-assets/` into `public/work/zumlo/`. Build a case-study page at `/work/zumlo` and a card in the Work section, matching the existing ZenTrade / Blushbook pages (same layout components, type scale, scroll animations, and next-project link).

**Privacy:** This is client work under NDA. Show the Zumlo name and brand, but NEVER the client's company, people, emails, pricing or research data. Do not invent metrics, testimonials or launch dates. Footer line on the page: "Client details withheld at the client's request."

## Card
- Image: `cards/zumlo-card-2880x1370.jpg`
- Title: Zumlo 2.0 · Tags: Mobile App · UI/UX · Wellness · Year: 2025

## Page sections
1. **Hero**: `hero/zumlo-cover-2880x1370.png` full-bleed on cream `#EDE7DE`. H1 "Zumlo 2.0", subline "A calmer way to check in with yourself — mood, stress and daily activity in one app." Meta row: Role — UI/UX Design · Platform — iOS & Android · Scope — Product design, design system.
2. **The idea**: short paragraph — the app turns an emotional check-in into a few playful taps: pick a mood, slide your stress, move on with your day.
3. **First impression**: `composites/mood-tracker-flow.png`. Caption: "Character-led onboarding sets a friendly tone before the first question."
4. **Check-ins that feel light**: `composites/stress-check-in-states.png`. Caption: "The stress slider reacts with a face and a colour gradient, so input feels like play, not a form."
5. **Daily activity**: `composites/daily-activity.png` on Deep Navy `#043A4E`. Caption: "Calories, steps and workouts collapse into cards — one open at a time."
6. **Beyond the app**: `composites/lockscreen-widget-light-dark.png`. Caption: "Lock-screen widget for guided meditation, in light and dark."
7. **Screens**: horizontal scroll/marquee of the 5 files in `screens/` in phone frames (CSS frame, 44px radius), lazy-loaded.
8. **Colour system**: `brand/zumlo-palette.png`, or render swatches in HTML from ASSET_SPECS.md values.
9. Next project link.

## Tech
- Generate AVIF + WebP at 1440 and 2880 widths; keep PNG fallback.
- Fade/slide-up reveal per section (reuse existing motion), respect `prefers-reduced-motion`.
- Add the page to sitemap.xml; OG image = card JPG; title "Zumlo 2.0 — RASH Studio".
- Check mobile at 375px: composites fit width, no horizontal overflow.
