export interface ProjectItem {
  slug: string;
  id: string;
  title: string;
  year: string;
  isConcept: boolean;
  categories: string[];
  summary: string;
  liveUrl?: string;
  outcome: string;
  requiredAssets?: string[];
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
    summary: 'We design brands and build the websites they live on, as one team.',
    tagline: 'Design it. Build it. Ship it.',
    email: 'rashstudio.co@gmail.com',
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
      slug: 'blushbook',
      id: '01',
      title: 'Blushbook',
      year: '2026',
      isConcept: false,
      categories: ['Brand Identity', 'UI/UX Design', 'E-Commerce'],
      summary:
        'Custom photo books that turn memories into something real—designed and engineered end-to-end with an interactive book builder and storefront.',
      liveUrl: 'https://www.getblushbook.com/',
      outcome:
        'Launched a fast, customisable photo-book storefront (under-10-minute design flow, delivery across Nepal) under one roof.',
      client: 'Blushbook',
      role: 'Brand Identity, Storefront UI/UX & Full-Stack Frontend',
      timeline: '8 Weeks',
      deliverables: ['Visual Identity', 'Custom Book Builder', 'E-Commerce Storefront', 'Mobile Checkout'],
      blocks: [
        {
          label: '01 / Context',
          heading: 'Turning personal memories into tactile, keepsake photo books.',
          body: 'Blushbook needed a warm, approachable storefront where anyone—with zero design skills—could customise cultural, travel, and milestone photo books in under 10 minutes.',
        },
        {
          label: '02 / Execution',
          heading: 'Editorial typography paired with a frictionless customiser.',
          body: 'We unified the blushbook brand, category discovery (Pasni, Teej, Chhath, travel, graduation), and mobile-first checkout into one cohesive React storefront.',
        },
        {
          label: '03 / Outcome',
          heading: 'Live at getblushbook.com and delivering across Nepal.',
          body: 'Shipped end-to-end from visual identity to production storefront, giving customers a fast path from photo upload to doorstep delivery.',
        },
      ],
    },
    {
      slug: 'solis-climate',
      id: '02',
      title: 'Solis Grid',
      year: '2025',
      isConcept: true,
      categories: ['UI/UX Design', 'Product Engineering'],
      summary:
        'Concept: Real-time microgrid telemetry and operator dashboard built for clarity under pressure.',
      outcome: 'Concept exploration for high-contrast control-room telemetry.',
      client: 'Concept Study',
      role: 'Product Design & Frontend Architecture',
      timeline: 'Concept',
      deliverables: ['Operator UI', 'Component Library', 'Live Telemetry Views'],
      blocks: [
        {
          label: '01 / Context',
          heading: 'Replacing legacy spreadsheets with sub-second grid visibility.',
          body: 'Concept study exploring how energy operators can monitor load balancing, alerts, and forecasting in one calm interface.',
        },
        {
          label: '02 / Execution',
          heading: 'High-contrast dark & light modes tuned for control rooms.',
          body: 'Tabular monospace numerals, accessible AA contrast, and keyboard-first navigation.',
        },
        {
          label: '03 / Outcome',
          heading: 'Interactive telemetry prototype.',
          body: 'Demonstrates RASH’s approach to dense data visualization and responsive system design.',
        },
      ],
    },
    {
      slug: 'mono-press',
      id: '03',
      title: 'Mono Press',
      year: '2025',
      isConcept: true,
      categories: ['Brand Identity', 'Web Development'],
      summary:
        'Concept: Editorial publishing platform and kinetic type specimen for an independent architecture imprint.',
      outcome: 'Concept exploration for longform digital monographs.',
      client: 'Concept Study',
      role: 'Art Direction & Editorial Platform',
      timeline: 'Concept',
      deliverables: ['Editorial System', 'Custom Reader', 'Type Specimens'],
      blocks: [
        {
          label: '01 / Context',
          heading: 'Bringing print-grade pacing to longform digital essays.',
          body: 'Concept study translating sewn-spine architectural monographs into a fluid web reading experience.',
        },
        {
          label: '02 / Execution',
          heading: 'Fluid clamp() typography and frictionless footnote drawers.',
          body: 'A 12-column editorial grid with subtle scroll choreography that never interrupts reading.',
        },
        {
          label: '03 / Outcome',
          heading: 'Typographic specimen & reader system.',
          body: 'Demonstrates RASH’s editorial typography and layout craft.',
        },
      ],
    },
    {
      slug: 'veloce-os',
      id: '04',
      title: 'Veloce OS',
      year: '2026',
      isConcept: true,
      categories: ['Product Engineering', 'Motion'],
      summary:
        'Concept: Developer-first workflow canvas and interactive launch microsite for a local-first AI runtime.',
      outcome: 'Concept exploration for developer tool storytelling.',
      client: 'Concept Study',
      role: 'Launch Site & Interactive Product Demo',
      timeline: 'Concept',
      deliverables: ['Launch Narrative', 'Interactive Sandbox', 'Motion System'],
      blocks: [
        {
          label: '01 / Context',
          heading: 'Explaining a complex developer runtime in ten seconds flat.',
          body: 'Concept study showing how interactive node diagrams can replace walls of marketing copy.',
        },
        {
          label: '02 / Execution',
          heading: 'Dual-mode aesthetic that speaks to both founders and engineers.',
          body: 'Crisp diagrams, tactile magnetic controls, and live latency indicators.',
        },
        {
          label: '03 / Outcome',
          heading: 'Interactive launch microsite concept.',
          body: 'Demonstrates RASH’s motion and developer-product engineering.',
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
    },
    {
      number: '02',
      title: 'Design',
      description: 'Type, grid, motion studies, and interactive prototypes tested in real browsers.',
    },
    {
      number: '03',
      title: 'Build',
      description: 'Clean TypeScript, GSAP choreography, and accessible markup under one roof.',
    },
    {
      number: '04',
      title: 'Launch',
      description: 'Performance pass, SEO, analytics, and a smooth handoff—or ongoing sprint support.',
    },
  ] as ProcessStep[],
  collaborations: {
    codeLabel: '// 05 collaborations',
    featured: {
      name: 'Blushbook',
      year: '2026',
      scope: 'Brand Identity · Custom Book Builder · E-Commerce',
      note: 'Custom photo books live at getblushbook.com — designed and shipped under one roof.',
      slug: 'blushbook',
    },
    openSlot: {
      title: 'Your brand here',
      subtitle: 'Booking 2–3 studio partnerships for Q2–Q3. Direct senior execution, zero handoff.',
      cta: 'Start a conversation',
    },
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
        'We take on two to three studio engagements per quarter so senior folks stay hands-on. Reach out via rashstudio.co@gmail.com or the contact form to lock in a slot.',
    },
  ] as FaqItem[],
  behindRash: {
    codeLabel: '// 05 who_is_behind_rash',
    title: 'Designers who write the code.',
    name: 'Suraj Shah (Placeholder)',
    role: 'Founder · Creative Direction & Engineering',
    bio: 'RASH is led directly by senior makers—no account managers, no handoff layers. Move your cursor across the halftone figure to inspect the craft.',
  },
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
        name: 'Founder / Creative Director',
        role: 'Brand, Typography & Art Direction',
        bio: 'Leads visual systems, editorial pacing, and interactive direction.',
        initials: 'CD',
      },
      {
        name: 'Founder / Principal Engineer',
        role: 'Frontend Architecture & Motion',
        bio: 'Leads React/TypeScript builds, GSAP choreography, and performance.',
        initials: 'PE',
      },
    ],
  },
  contact: {
    budgets: ['$15k – $25k', '$25k – $50k', '$50k – $100k', '$100k+'],
  },
};
