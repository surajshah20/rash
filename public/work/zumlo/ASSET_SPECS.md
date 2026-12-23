# Zumlo 2.0 — Asset Specs

Client project by RASH Studio. Client name and details withheld under NDA; the Zumlo product name and branding are shown with permission.

| File | Size | Use |
|---|---|---|
| hero/zumlo-cover-2880x1370.png | 2880×1370 | Case-study hero (lossless) |
| cards/zumlo-card-2880x1370.jpg | 2880×1370 | Work-grid card / OG image (JPG q90) |
| screens/mood-tracker-splash.png | 1125×2436 (3×) | Onboarding splash |
| screens/mood-dashboard.png | 1125×2436 | Mood dashboard (dark) |
| screens/mood-dashboard-stress-mid.png | 1125×2436 | Same dashboard, stress slider at mid |
| screens/daily-calories.png | 1125×2436 | Today's Menu — calories card open |
| screens/daily-steps.png | 1125×2436 | Today's Menu — walking card open |
| composites/mood-tracker-flow.png | 2880×1800 | Splash → dashboard |
| composites/stress-check-in-states.png | 2880×1800 | Slider states side by side |
| composites/daily-activity.png | 2880×1800 | Calories + steps screens |
| composites/lockscreen-widget-light-dark.png | 2880×1728 | iOS lock-screen widget, light & dark |
| brand/zumlo-palette.png | 2880×1440 | Colour system |

## Colours
Mint #CBE2D1 · Plum #6D597A · Teal #4EA692 · Orange #FF9D48 · Deep Navy #043A4E · Mist #D9D9D9
Accents: Sun #FFCD02 · Flame #FD7D1A · Night #312650 · Violet #77529E · Page cream #EDE7DE

## Notes
- Screens are upscaled from Figma 1× exports to 3× (dashboard via Real-ESRGAN, avatar region kept natural).
- Serve via `<picture>` with AVIF/WebP generated at build; `loading="lazy"` on all but the hero.
- Alt text describes the screen, never the client.
