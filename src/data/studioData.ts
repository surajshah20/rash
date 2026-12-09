export interface ProjectItem {
  slug: string;
  id: string;
  title: string;
  year: string;
  categories: string[];
  summary: string;
  gradient: string;
  accent: string;
  client: string;
  role: string;
  timeline: string;
  deliverables: string[];
  blocks: {
    label: string;
    heading: string;
    body: string;
  }[];
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  tags: [string, string, string];
  icon: 'sparkles' | 'layout' | 'code' | 'cpu' | 'box';
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  codeLabel: string;
}

export interface ClientItem {
  name: string;
  sector: string;
  year: string;
  gradient: string;
  previewLabel: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const studioData = {
  brand: {
    name: 'RASH',
    domain: 'rash.studio',
    descriptor: 'Design + Development Studio',
    tagline: 'Design it. Build it. Ship it.',
    email: 'hello@rash.studio',
    location: 'Remote / Worldwide',
    availability: 'Booking Q2–Q3 Projects',
  },
  nav: {
    links: [
      { label: 'Work', to: '/work' },
      { label: 'Services', to: '/services' },
      { label: 'About', to: '/about' },
      { label: 'Contact', to: '/contact' },
    ],
    cta: "Let's talk",
  },
  manifesto: {
    codeLabel: '// 01 manifesto',
    eyebrow: 'One roof. Zero handoff.',
    copy: 'Most studios hand a static deck over a wall and hope the build survives. At RASH, the people shaping the typography also write the shaders, tune the spring curves, and ship the production repo. Design and code are one craft.',
  },
  projects: [
    {
      slug: 'kuro-audio',
      id: '01',
      title: 'Kuro Audio',
      year: '2026',
      categories: ['Brand Identity', 'Web Development', 'Motion'],
      summary:
        'A tactile flagship storefront and spatial sound playground for an independent studio monitor maker.',
      gradient:
        'radial-gradient(circle at 22% 25%, #C8E01C 0%, rgba(14,59,42,0.92) 45%, #0B0B0A 100%)',
      accent: '#C8E01C',
      client: 'Kuro Acoustics (Placeholder)',
      role: 'Brand, UI/UX, WebGL + Storefront',
      timeline: '8 Weeks',
      deliverables: ['Visual Identity', 'Design System', 'Custom Storefront', 'Interactive Spec Sheet'],
      blocks: [
        {
          label: '01 / Context',
          heading: 'Making precision acoustics feel physical in a browser.',
          body: 'Placeholder case study copy: Kuro needed a launch site that felt as calibrated as their studio monitors. We paired brutalist typographic grids with responsive audio-reactive micro-motion.',
        },
        {
          label: '02 / Execution',
          heading: 'One shared token system from Figma to TypeScript.',
          body: 'Placeholder execution copy: Instead of translating static specs, we built interactive frequency curves and zero-layout-shift product configurators directly in React and GSAP.',
        },
        {
          label: '03 / Outcome',
          heading: 'First batch sold out in 48 hours with 98 Lighthouse performance.',
          body: 'Placeholder outcome copy: Clean architecture, preloaded display type, and instant page transitions kept bounce rates low and conversion high across mobile and desktop.',
        },
      ],
    },
    {
      slug: 'solis-climate',
      id: '02',
      title: 'Solis Grid',
      year: '2025',
      categories: ['UI/UX Design', 'Product Engineering'],
      summary:
        'Real-time microgrid telemetry and operator dashboard built for clarity under pressure.',
      gradient:
        'linear-gradient(135deg, #0E3B2A 0%, #1B5E43 45%, #C8E01C 100%)',
      accent: '#0E3B2A',
      client: 'Solis Energy Labs (Placeholder)',
      role: 'Product Design & Frontend Architecture',
      timeline: '12 Weeks',
      deliverables: ['Operator UI', 'Component Library', 'Live Telemetry Views', 'Design Tokens'],
      blocks: [
        {
          label: '01 / Context',
          heading: 'Replacing legacy spreadsheets with sub-second grid visibility.',
          body: 'Placeholder case study copy: Energy operators were juggling five disconnected tools. We consolidated load balancing, alerts, and forecasting into one calm interface.',
        },
        {
          label: '02 / Execution',
          heading: 'High-contrast dark & light modes tuned for control rooms.',
          body: 'Placeholder execution copy: Every data point uses tabular monospace numerals, accessible AA contrast, and keyboard-first navigation.',
        },
        {
          label: '03 / Outcome',
          heading: '40% faster incident triage across pilot sites.',
          body: 'Placeholder outcome copy: Field engineers adopted the new console in week one with zero training manuals required.',
        },
      ],
    },
    {
      slug: 'mono-press',
      id: '03',
      title: 'Mono Press',
      year: '2025',
      categories: ['Brand Identity', 'UI/UX Design', 'Web Development'],
      summary:
        'Editorial publishing platform and kinetic type specimen for an independent architecture imprint.',
      gradient:
        'conic-gradient(from 140deg at 60% 45%, #0B0B0A 0deg, #2D2D29 120deg, #C8E01C 240deg, #F4F3EE 360deg)',
      accent: '#C8E01C',
      client: 'Mono Architectural Press (Placeholder)',
      role: 'Art Direction & Editorial Platform',
      timeline: '6 Weeks',
      deliverables: ['Editorial System', 'Custom Reader', 'Type Specimens', 'CMS Integration'],
      blocks: [
        {
          label: '01 / Context',
          heading: 'Bringing print-grade pacing to longform digital essays.',
          body: 'Placeholder case study copy: Mono wanted their online monographs to feel as considered as their sewn-spine books.',
        },
        {
          label: '02 / Execution',
          heading: 'Fluid clamp() typography and frictionless footnote drawers.',
          body: 'Placeholder execution copy: We engineered a responsive 12-column editorial grid with subtle scroll choreography that never interrupts reading.',
        },
        {
          label: '03 / Outcome',
          heading: 'Average reading session tripled post-launch.',
          body: 'Placeholder outcome copy: Readers stayed longer and explored deeper into the archive thanks to fast client-side routing.',
        },
      ],
    },
    {
      slug: 'veloce-os',
      id: '04',
      title: 'Veloce OS',
      year: '2026',
      categories: ['Product Engineering', 'Motion', 'UI/UX Design'],
      summary:
        'Developer-first workflow canvas and interactive launch microsite for a local-first AI runtime.',
      gradient:
        'radial-gradient(circle at 78% 30%, #C8E01C 0%, #242420 42%, #0B0B0A 100%)',
      accent: '#C8E01C',
      client: 'Veloce Systems (Placeholder)',
      role: 'Launch Site & Interactive Product Demo',
      timeline: '7 Weeks',
      deliverables: ['Launch Narrative', 'Interactive Sandbox', 'Motion System', 'Docs Theme'],
      blocks: [
        {
          label: '01 / Context',
          heading: 'Explaining a complex developer runtime in ten seconds flat.',
          body: 'Placeholder case study copy: Veloce needed engineers to feel the speed of their runtime before installing a single CLI package.',
        },
        {
          label: '02 / Execution',
          heading: 'Dual-mode aesthetic that speaks to both founders and engineers.',
          body: 'Placeholder execution copy: Crisp diagrams, tactile magnetic controls, and live latency counters turned technical specs into a memorable launch.',
        },
        {
          label: '03 / Outcome',
          heading: '18,000+ waitlist signups in launch week.',
          body: 'Placeholder outcome copy: Organic shares across developer communities drove record signups with zero paid spend.',
        },
      ],
    },
  ] as ProjectItem[],
  services: [
    {
      id: 'brand-identity',
      number: '01',
      title: 'Brand Identity',
      description:
        'Sharp visual systems, wordmarks, and art direction built to hold attention across every screen.',
      tags: ['Wordmarks', 'Type Systems', 'Art Direction'],
      icon: 'sparkles',
    },
    {
      id: 'ui-ux-design',
      number: '02',
      title: 'UI/UX Design',
      description:
        'Interfaces with clear hierarchy, tactile micro-interactions, and scalable component tokens.',
      tags: ['Design Systems', 'Product UI', 'Prototyping'],
      icon: 'layout',
    },
    {
      id: 'web-development',
      number: '03',
      title: 'Web Development',
      description:
        'Production React, TypeScript, and modern web builds engineered for speed and 90+ Lighthouse.',
      tags: ['React + TS', 'Performance', 'Accessibility'],
      icon: 'code',
    },
    {
      id: 'product-engineering',
      number: '04',
      title: 'Product Engineering',
      description:
        'Full-stack web apps, custom tools, and resilient frontends shipped with clean architecture.',
      tags: ['Web Apps', 'Architecture', 'APIs'],
      icon: 'cpu',
    },
    {
      id: 'motion-3d',
      number: '05',
      title: 'Motion & 3D',
      description:
        'Choreographed GSAP scroll stories, fluid transitions, and lightweight interactive 3D moments.',
      tags: ['GSAP', 'Scroll Craft', 'Interactive'],
      icon: 'box',
    },
  ] as ServiceItem[],
  process: [
    {
      number: '01',
      title: 'Discover',
      description: 'Audit the product, sharpen the positioning, and cut everything unnecessary.',
      codeLabel: 'step_01.discover()',
    },
    {
      number: '02',
      title: 'Design',
      description: 'Type, grid, motion studies, and interactive prototypes tested in real browsers.',
      codeLabel: 'step_02.design()',
    },
    {
      number: '03',
      title: 'Build',
      description: 'Clean TypeScript, GSAP choreography, and accessible markup under one roof.',
      codeLabel: 'step_03.build()',
    },
    {
      number: '04',
      title: 'Launch',
      description: 'Performance pass, SEO, analytics, and a smooth handoff—or ongoing sprint support.',
      codeLabel: 'step_04.launch()',
    },
  ] as ProcessStep[],
  clients: [
    {
      name: 'Kuro Acoustics',
      sector: 'Hardware & Sound',
      year: '2026',
      gradient: 'linear-gradient(135deg, #0B0B0A 0%, #0E3B2A 60%, #C8E01C 100%)',
      previewLabel: '01 / Flagship Storefront',
    },
    {
      name: 'Solis Energy Labs',
      sector: 'Climate Tech',
      year: '2025',
      gradient: 'linear-gradient(135deg, #0E3B2A 0%, #C8E01C 100%)',
      previewLabel: '02 / Telemetry Console',
    },
    {
      name: 'Mono Architectural Press',
      sector: 'Publishing',
      year: '2025',
      gradient: 'linear-gradient(135deg, #272724 0%, #F4F3EE 55%, #C8E01C 100%)',
      previewLabel: '03 / Digital Monograph',
    },
    {
      name: 'Veloce Systems',
      sector: 'Developer Tools',
      year: '2026',
      gradient: 'radial-gradient(circle at 30% 30%, #C8E01C 0%, #0B0B0A 75%)',
      previewLabel: '04 / Runtime Launch',
    },
    {
      name: 'Atelier Nord (Placeholder)',
      sector: 'Industrial Design',
      year: '2025',
      gradient: 'linear-gradient(160deg, #1E1E1B 0%, #4E5438 60%, #C8E01C 100%)',
      previewLabel: '05 / Archive & Index',
    },
    {
      name: 'Pulse Bio (Placeholder)',
      sector: 'Biotech',
      year: '2024',
      gradient: 'linear-gradient(135deg, #0B0B0A 0%, #1C4D3B 55%, #8CA814 100%)',
      previewLabel: '06 / Brand + Web',
    },
  ] as ClientItem[],
  testimonial: {
    codeLabel: '// 07 social_proof',
    quote:
      '“RASH felt less like an agency and more like an unfair advantage. They redesigned our entire narrative and shipped the production site in six weeks—without a single lost detail.”',
    author: 'Maya Lin (Placeholder)',
    role: 'Co-Founder, Kuro Acoustics',
    initials: 'ML',
  },
  faqs: [
    {
      question: 'What does a typical engagement look like?',
      answer:
        'Most projects run 4 to 10 weeks from kickoff to production launch. Because design and engineering sit at the same desk, we skip heavy slide decks and move straight into live browser prototypes.',
    },
    {
      question: 'Do you do design-only or dev-only work?',
      answer:
        'We do our best work when we own both—that is the whole point of RASH. However, we occasionally partner with internal engineering teams for dedicated design systems or flagship motion builds.',
    },
    {
      question: 'What is your typical project budget?',
      answer:
        'Focused brand + marketing builds start around $15k. Full product interfaces, custom storefronts, or multi-surface platforms typically range from $25k to $60k+.',
    },
    {
      question: 'Which tech stack do you ship in?',
      answer:
        'React, TypeScript, Next.js or Vite, Tailwind CSS, GSAP, Lenis, and headless CMSs where needed. Everything is clean, typed, documented, and yours to own.',
    },
    {
      question: 'How soon can we start?',
      answer:
        'We take on two to three studio engagements per quarter so senior folks stay hands-on. Reach out via hello@rash.studio or the contact form to lock in a slot.',
    },
  ] as FaqItem[],
  about: {
    headline: 'Small team. High craft. Built to ship.',
    intro:
      'RASH was founded on a simple frustration: great design dies in handoff. We operate as one compact unit of designers and engineers building brands, interfaces, and websites that move.',
    values: [
      {
        number: '01',
        title: 'No handoff tax',
        body: 'The person pushing pixels is the person pushing commits. Motion and typography survive intact.',
      },
      {
        number: '02',
        title: 'Speed is a feature',
        body: '90+ Lighthouse scores, lean bundles, and zero bloat—even when the art direction is bold.',
      },
      {
        number: '03',
        title: 'Direct, no fluff',
        body: 'Short feedback loops, shared staging links from week one, and honest scope calls.',
      },
    ],
    team: [
      {
        name: 'Alex Rivera (Placeholder)',
        role: 'Co-Founder / Creative Director',
        bio: 'Typography, brand systems, and art direction.',
        initials: 'AR',
      },
      {
        name: 'Samira Patel (Placeholder)',
        role: 'Co-Founder / Principal Engineer',
        bio: 'Frontend architecture, GSAP motion, and WebGL.',
        initials: 'SP',
      },
      {
        name: 'Jonas Lind (Placeholder)',
        role: 'Senior Product Designer',
        bio: 'Design systems, product UX, and prototyping.',
        initials: 'JL',
      },
    ],
  },
  contact: {
    budgets: ['$15k – $25k', '$25k – $50k', '$50k – $100k', '$100k+'],
  },
};
