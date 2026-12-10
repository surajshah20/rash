export interface BlushbookBuilderScreen {
  image: string;
  alt: string;
  caption: string;
}

export interface BlushbookCaseStudyData {
  palette: {
    blushPink: string;
    hotPink: string;
    cream: string;
    ink: string;
  };
  swatches: {
    name: string;
    hex: string;
    note: string;
  }[];
  hero: {
    title: string;
    sub: string;
    tags: string[];
    image: string;
    imageAlt: string;
    liveUrl: string;
  };
  intro: {
    sentence: string;
    meta: {
      role: string;
      timeline: string;
      platform: string;
      project: string;
    };
  };
  result: {
    headline: string;
    sub: string;
    confirmPeriod: string;
    adminRevenueNumber: number;
    adminRevenueLabel: string;
  };
  builder: {
    heading: string;
    intro: string;
    confirmDemoNote: string;
    video: string;
    poster: string;
    screens: BlushbookBuilderScreen[];
  };
  realBooks: {
    heading: string;
    caption: string;
    confirmPhoto: string;
    lastPageNote: string;
    dashainImage: string;
    dashainAlt: string;
    lastPageImage: string;
    lastPageAlt: string;
  };
  brand: {
    label: string;
    logos: {
      wordmarkColor: string;
      wordmarkWhite: string;
      wordmarkInk: string;
      bMarkColor: string;
      bMarkWhite: string;
      bMarkInk: string;
    };
  };
  print: {
    heading: string;
    caption: string;
    frontImage: string;
    frontAlt: string;
    backImage: string;
    backAlt: string;
  };
  admin: {
    heading: string;
    caption: string;
    image: string;
    imageAlt: string;
  };
  closingCta: {
    headline: string;
    buttonLabel: string;
    buttonTo: string;
  };
  nextRow: {
    label: string;
  };
}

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
      categories: ['Photo books', 'E-commerce', 'Web app'],
      summary:
        'A photo book business I built from scratch: the website, the builder, the order system, and the printed books delivered to customers across Nepal.',
      liveUrl: 'https://www.getblushbook.com/',
      outcome:
        'NPR 1 lakh+ in sales (admin dashboard total revenue Rs. 103,188) within about 1.5 months [CONFIRM: period].',
      client: 'Own product',
      role: 'Founder & sole developer',
      timeline: '~6 months',
      deliverables: ['Storefront', 'Interactive Book Builder', 'Order Admin Dashboard', 'Printed Books'],
      blocks: [
        {
          label: '01 / Context',
          heading: 'Blushbook is my own business. I designed and built everything it runs on, alone, in about 6 months.',
          body: 'Customers design their own photo books directly in the website’s builder—no design skills needed—and receive printed keepsake books delivered across Nepal.',
        },
        {
          label: '02 / Execution',
          heading: 'Storefront, browser book builder, and order management built end to end.',
          body: 'I built the entire web stack as the sole developer: storefront discovery, the custom photo book builder, order processing, and the admin dashboard I use to manage orders.',
        },
        {
          label: '03 / Outcome',
          heading: 'Real printed books delivered across Nepal and NPR 1 lakh+ in sales.',
          body: 'Within about 1.5 months [CONFIRM: period], the business crossed NPR 1 lakh+ in sales (Rs. 103,188 recorded in the admin dashboard).',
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
    blushbookLine: 'I also run Blushbook, a photo book business I built end to end.',
    blushbookTo: '/work/blushbook',
  },
  blushbookCaseStudy: {
    palette: {
      blushPink: '#FB5093',
      hotPink: '#F8239A',
      cream: '#F9F2EA',
      ink: '#322D2A',
    },
    swatches: [
      { name: 'Blush Pink', hex: '#FB5093', note: 'Logo dot & primary highlight' },
      { name: 'Hot Pink', hex: '#F8239A', note: 'Postcard accents' },
      { name: 'Cream', hex: '#F9F2EA', note: 'Editorial paper surface' },
      { name: 'Ink', hex: '#322D2A', note: 'Warm charcoal typography' },
    ],
    hero: {
      title: 'Blushbook',
      sub: 'A photo book business I built from scratch: the website, the builder, the order system, and the printed books delivered to customers across Nepal.',
      tags: ['Photo books', 'E-commerce', 'Web app'],
      image: '/work/blushbook/book-dashain-kathmandu.jpg',
      imageAlt: 'Printed Blushbook Dashain 2025 photo book held over Kathmandu',
      liveUrl: 'https://www.getblushbook.com/',
    },
    intro: {
      sentence: 'Blushbook is my own business. I designed and built everything it runs on, alone, in about 6 months.',
      meta: {
        role: 'Founder & sole developer',
        timeline: '~6 months',
        platform: 'Web (storefront, builder, admin)',
        project: 'My own business',
      },
    },
    result: {
      headline: 'NPR 1 lakh+',
      sub: 'in sales within 1.5 months',
      confirmPeriod: '[CONFIRM: period]',
      adminRevenueNumber: 103188,
      adminRevenueLabel: 'Recorded in admin dashboard: Rs. 103,188',
    },
    builder: {
      heading: 'The Builder',
      intro: 'Customers design their own photo books directly inside the browser before checkout.',
      confirmDemoNote: '[CONFIRM: demo photo permission]',
      video: '/work/blushbook/builder/builder-walkthrough.mp4',
      poster: '/work/blushbook/builder/builder-poster.jpg',
      screens: [
        {
          image: '/work/blushbook/builder/builder-01-choose-mode.jpg',
          alt: 'Blushbook builder mode selector: Smart Photo Book vs Manual Design',
          caption: 'Choose Smart Photo Book (AI Mode) or Manual Design.',
        },
        {
          image: '/work/blushbook/builder/builder-02-photo-picker.jpg',
          alt: 'Blushbook mobile photo picker selecting images from camera roll',
          caption: 'Pick photos straight from your camera roll.',
        },
        {
          image: '/work/blushbook/builder/builder-03-ai-magic.jpg',
          alt: 'Blushbook AI mode progress screen: We are doing the magic now',
          caption: 'Automatic layout generation builds the book in seconds.',
        },
        {
          image: '/work/blushbook/builder/builder-04-auto-designed-book.jpg',
          alt: 'Generated Blushbook cover and spreads inside the editor',
          caption: 'Review the generated cover and pages in the editor.',
        },
        {
          image: '/work/blushbook/builder/builder-05-tweak-layout.jpg',
          alt: 'Editing a page layout in the Blushbook builder',
          caption: 'Tweak any page layout, swap photos, or edit text.',
        },
        {
          image: '/work/blushbook/builder/builder-06-preview-pages.jpg',
          alt: 'Full spread preview of every page in the Blushbook builder',
          caption: 'Preview every spread before sending to print.',
        },
      ],
    },
    realBooks: {
      heading: 'Real Books',
      caption: 'Printed and delivered in Nepal.',
      confirmPhoto: '[CONFIRM: photo permission, blur faces if needed]',
      lastPageNote: 'The Blushbook logo is printed on the last page of every book.',
      dashainImage: '/work/blushbook/book-dashain-kathmandu.jpg',
      dashainAlt: 'Real printed Blushbook Dashain 2025 photo book held over Kathmandu',
      lastPageImage: '/work/blushbook/book-last-page-branding.jpg',
      lastPageAlt: 'Inside of a real printed Blushbook showing the Blushbook logo on the last page',
    },
    brand: {
      label: 'Brand',
      logos: {
        wordmarkColor: '/work/blushbook/logos/logo-wordmark-tagline-color.png',
        wordmarkWhite: '/work/blushbook/logos/logo-wordmark-tagline-white.png',
        wordmarkInk: '/work/blushbook/logos/logo-wordmark-tagline-ink.png',
        bMarkColor: '/work/blushbook/logos/logo-b-mark-color.png',
        bMarkWhite: '/work/blushbook/logos/logo-b-mark-white.png',
        bMarkInk: '/work/blushbook/logos/logo-b-mark-ink.png',
      },
    },
    print: {
      heading: 'Print',
      caption: 'Thank-you postcard included with every delivered book.',
      frontImage: '/work/blushbook/postcard-front.jpg',
      frontAlt: 'Blushbook thank-you postcard front showing wordmark and tagline on cream',
      backImage: '/work/blushbook/postcard-back.png',
      backAlt: 'Blushbook thank-you postcard back with note, QR code, and contact details',
    },
    admin: {
      heading: 'Behind the scenes',
      caption: 'The admin dashboard I built to manage orders.',
      image: '/work/blushbook/admin-manage-orders.png',
      imageAlt: 'Blushbook admin dashboard showing order management and total revenue Rs. 103,188',
    },
    closingCta: {
      headline: "I built and run Blushbook. Let's build yours.",
      buttonLabel: "Let's talk",
      buttonTo: '/contact',
    },
    nextRow: {
      label: 'More work coming soon',
    },
  } as BlushbookCaseStudyData,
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
