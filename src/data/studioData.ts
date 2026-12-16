import { formatNpr } from '../lib/format';

const BLUSHBOOK_REVENUE_NPR = 103188;
const BLUSHBOOK_REVENUE_FORMATTED = formatNpr(BLUSHBOOK_REVENUE_NPR);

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
      designBy: string;
      devBy: string;
    };
  };
  result: {
    headline: string;
    sub: string;
    secondaryHeadline: string;
    secondarySub: string;
    adminRevenueNumber: number;
    adminRevenueLabel: string;
  };
  builder: {
    heading: string;
    intro: string;
    video: string;
    poster: string;
    screens: BlushbookBuilderScreen[];
  };
  realBooks: {
    heading: string;
    caption: string;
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
}

export interface ZenTradeCaseStudyData {
  hero: {
    title: string;
    meta: string;
    credit: string;
    behanceUrl?: string;
  };
  overview: {
    paragraphs: string[];
    facts: { label: string; value: string }[];
  };
  challenge: {
    heading: string;
    items: string[];
  };
  process: {
    heading: string;
    steps: { number: string; title: string; body: string }[];
  };
  screens: {
    panelBg: string;
    items: {
      src: string;
      alt: string;
      width: number;
      height: number;
      caption: string;
      cropAboveHoldings?: boolean;
    }[];
  };
  designSystem: {
    heading: string;
    fontName: string;
    swatches: { name: string; hex: string; role: string }[];
  };
}

export interface FounderLink {
  label: string;
  url: string;
}

export interface FounderItem {
  name: string;
  role: string;
  bio: string;
  links: FounderLink[];
  blushbookNote?: {
    text: string;
    to: string;
  };
  portraitSrc: string;
  fallbackWord: string;
  softBottomScrim?: boolean;
}

export interface ProjectItem {
  slug: string;
  id: string;
  title: string;
  year: string;
  isConcept: boolean;
  type?: 'Own product' | 'Concept' | 'UX case study' | 'Client';
  layout?: 'portrait' | 'wide';
  featured?: boolean;
  categories: string[];
  tags?: string[];
  summary: string;
  liveUrl?: string;
  behanceUrl?: string;
  outcome: string;
  requiredAssets?: string[];
  client: string;
  role: string;
  credit?: string;
  timeline: string;
  designBy?: string;
  devBy?: string;
  cover?: string;
  coverSrcSet?: string;
  coverFallback?: string;
  coverAlt?: string;
  coverPosition?: string;
  coverWidth?: number;
  coverHeight?: number;
  homeCover?: string;
  homeCoverWidth?: number;
  homeCoverHeight?: number;
  workCover?: string;
  workCoverWidth?: number;
  workCoverHeight?: number;
  barColor?: string;
  barText?: string;
  images?: string[];
  deliverables: string[];
  blocks: {
    label: string;
    heading: string;
    body: string;
  }[];
}

export interface ServiceItem {
  id: string;
  discipline: 'Design' | 'Build';
  title: string;
  description: string;
  showOnSite: boolean;
  proofProjects: string[];
  icon: 'sparkles' | 'package' | 'layout' | 'code' | 'box';
}

export interface SocialLinkItem {
  label: string;
  url: string;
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
    summary: "We're two people: one designs, one builds. Together we take your idea from first sketch to a live product.",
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
    eyebrow: 'One roof. Zero handoff.',
    copy: 'Most studios split design and development into two companies, and the idea gets lost between them. At RASH, a designer and a developer work on every project together, from the first sketch to launch.',
  },
  projects: [
    {
      slug: 'blushbook',
      id: '01',
      title: 'Blushbook',
      year: '2026',
      isConcept: false,
      type: 'Own product',
      layout: 'portrait',
      categories: ['Photo books', 'E-commerce', 'Web app'],
      summary:
        'A photo book business built from scratch: the website, the builder, the order system, and the printed books delivered to customers across Nepal.',
      liveUrl: 'https://www.getblushbook.com/',
      outcome: `${BLUSHBOOK_REVENUE_FORMATTED} in sales.`,
      client: 'Own product',
      role: 'Founder & sole developer',
      timeline: '~6 months',
      designBy: '',
      devBy: 'Suraj Shah',
      cover: '/work/blushbook/cover-2880.webp',
      coverSrcSet:
        '/work/blushbook/cover-1280.webp 1280w, /work/blushbook/cover-1920.webp 1920w, /work/blushbook/cover-2880.webp 2880w',
      coverFallback: '/work/blushbook/blush-cover-draft.png',
      coverAlt:
        'Blushbook printed photobooks: a printed spread of Nepal, the Dashain 2025 book held over Kathmandu rooftops, and the Pasni 2026 book.',
      coverPosition: '50% 50%',
      coverWidth: 2880,
      coverHeight: 1370,
      workCover: '/work/blushbook/blushbook-cover.jpeg',
      workCoverWidth: 2880,
      workCoverHeight: 1370,
      barColor: '#EFE7DA',
      barText: '#161514',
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
          heading: `Real printed books delivered across Nepal and ${BLUSHBOOK_REVENUE_FORMATTED} in sales.`,
          body: `${BLUSHBOOK_REVENUE_FORMATTED} in sales.`,
        },
      ],
    },
    {
      slug: 'zentrade',
      id: '02',
      title: 'ZenTrade',
      year: '2026',
      isConcept: true,
      type: 'UX case study',
      layout: 'wide',
      categories: ['Concept', 'UI/UX', 'Mobile app', 'Fintech'],
      tags: ['Concept', 'UI/UX', 'Mobile app', 'Fintech'],
      summary: 'A trading app concept: market home, charts, quick trade and portfolio.',
      behanceUrl: 'https://www.behance.net/gallery/217897807/ZenTrade-Trading-App-Ui-Design',
      outcome: 'Read the case study',
      client: '',
      role: 'UI/UX design',
      credit: 'Designed by Sagar',
      timeline: '',
      designBy: 'Sagar Shah',
      cover: '/work/zentrade/ZenTrade_Cover_Clean_2880x1370.png',
      coverFallback: '/work/zentrade/ZenTrade_Cover_Clean_2880x1370.png',
      coverAlt:
        'Cobalt-gloved hand holding a smartphone displaying the ZenTrade trading app home screen',
      coverPosition: 'center center',
      coverWidth: 2880,
      coverHeight: 1370,
      homeCover: '/work/zentrade/ZenTrade_Cover_Clean_2880x1370.png',
      homeCoverWidth: 2880,
      homeCoverHeight: 1370,
      barColor: '#0A1B4D',
      barText: '#FFFFFF',
      images: [],
      deliverables: ['UI/UX design', 'Mobile app screens'],
      blocks: [
        {
          label: 'Overview',
          heading: 'ZenTrade is a trading app concept.',
          body: 'ZenTrade is a trading app concept. The home screen puts the market first (indices, a live-style chart, and a quick trade prompt). The portfolio screen shows holdings, total return and daily change at a glance.',
        },
      ],
    },
  ] as ProjectItem[],
  servicesMeta: {
    heading: 'What we design & ship.',
    subtitle: 'One designs, one builds.',
  },
  services: [
    {
      id: 'logo-brand-identity',
      discipline: 'Design',
      title: 'Logo & Brand Identity',
      description: 'Marks, colour, type, and visual systems built to hold up in print and on screen.',
      showOnSite: true,
      proofProjects: [],
      icon: 'sparkles',
    },
    {
      id: 'packaging-design',
      discipline: 'Design',
      title: 'Packaging Design',
      description: 'Tactile packaging, print collateral, and physical unboxing details designed for real shelves.',
      showOnSite: true,
      proofProjects: [],
      icon: 'package',
    },
    {
      id: 'ui-ux-design',
      discipline: 'Design',
      title: 'UI/UX Design',
      description: 'Interfaces, flows, and component systems designed for clarity and real-world use.',
      showOnSite: true,
      proofProjects: ['blushbook'],
      icon: 'layout',
    },
    {
      id: 'websites-web-apps',
      discipline: 'Build',
      title: 'Websites & Web Apps',
      description: 'Marketing sites, custom storefronts, and full-stack web apps engineered from scratch.',
      showOnSite: true,
      proofProjects: ['blushbook'],
      icon: 'code',
    },
    {
      id: '3d-interactive',
      discipline: 'Build',
      title: '3D & Interactive',
      description: 'Custom motion, WebGL, and interactive details that make a product feel alive.',
      showOnSite: true,
      proofProjects: ['rash-studio'],
      icon: 'box',
    },
  ] as ServiceItem[],
  socialLinks: [
    { label: 'X / Twitter', url: '' },
    { label: 'GitHub', url: '' },
    { label: 'Instagram', url: '' },
    { label: 'LinkedIn', url: '' },
  ] as SocialLinkItem[],
  faqMeta: {
    showOnSite: false,
  },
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
      subtitle: 'Booking Q2–Q3 projects. A two-person studio working directly with you, zero handoff.',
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
        'We take on two to three projects per quarter so both of us stay hands-on. Reach out via rashstudio.co@gmail.com or the contact form to lock in a slot.',
    },
  ] as FaqItem[],
  founders: [
    {
      name: 'Sagar Shah',
      role: 'UI/UX Designer',
      bio: 'Designs the product, the brand and the interface.',
      // TODO: Set VITE_SAGAR_BEHANCE_URL and VITE_SAGAR_LINKEDIN_URL (or fill URLs here)
      links: [
        { label: 'Behance', url: import.meta.env.VITE_SAGAR_BEHANCE_URL || '' },
        { label: 'LinkedIn', url: import.meta.env.VITE_SAGAR_LINKEDIN_URL || '' },
      ],
      portraitSrc: '/team/sagar.jpg',
      fallbackWord: 'Design',
      softBottomScrim: true,
    },
    {
      name: 'Suraj Shah',
      role: 'Full-Stack Developer',
      bio: 'Builds it, from the front end to launch.',
      // TODO: Set VITE_SURAJ_GITHUB_URL and VITE_SURAJ_LINKEDIN_URL (or fill URLs here)
      links: [
        { label: 'GitHub', url: import.meta.env.VITE_SURAJ_GITHUB_URL || '' },
        { label: 'LinkedIn', url: import.meta.env.VITE_SURAJ_LINKEDIN_URL || '' },
      ],
      blushbookNote: {
        text: 'Also runs Blushbook, a photo-book business he built end to end.',
        to: '/work/blushbook',
      },
      portraitSrc: '/team/suraj.jpg',
      fallbackWord: 'Development',
    },
  ] as FounderItem[],
  behindRash: {
    title: 'Two people. One studio.',
    subtitle: 'One designs, one builds, and we take your idea from first sketch to a live product.',
  },
  proofStats: [
    { value: BLUSHBOOK_REVENUE_FORMATTED, label: 'in sales' },
    { value: '55+', label: 'books printed' },
  ],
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
      sub: 'A photo-book business we built from scratch: the storefront, the builder, the order system, and the printed books delivered across Nepal.',
      tags: ['Photo books', 'E-commerce', 'Web app'],
      image: '/work/blushbook/cover-2880.webp',
      imageAlt:
        'Blushbook printed photobooks: a printed spread of Nepal, the Dashain 2025 book held over Kathmandu rooftops, and the Pasni 2026 book.',
      liveUrl: 'https://www.getblushbook.com/',
    },
    intro: {
      sentence: 'We designed and built everything Blushbook runs on, from first sketch to production.',
      meta: {
        role: 'Design & full-stack build',
        timeline: '~6 months',
        platform: 'Web (storefront, builder, admin)',
        project: 'Own product',
        designBy: '',
        devBy: 'Suraj Shah',
      },
    },
    result: {
      headline: BLUSHBOOK_REVENUE_FORMATTED,
      sub: 'in sales',
      secondaryHeadline: '55+',
      secondarySub: 'books printed',
      adminRevenueNumber: BLUSHBOOK_REVENUE_NPR,
      adminRevenueLabel: '',
    },
    builder: {
      heading: 'The Builder',
      intro: 'Customers design their own photo books directly inside the browser before checkout.',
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
      caption: 'The admin dashboard we built to manage orders.',
      image: '/work/blushbook/admin-manage-orders.png',
      imageAlt: 'Blushbook admin dashboard showing order management and total revenue Rs. 103,188',
    },
    closingCta: {
      headline: "We built and run Blushbook. Let's build yours.",
      buttonLabel: "Let's talk",
      buttonTo: '/contact',
    },
  } as BlushbookCaseStudyData,
  zentradeCaseStudy: {
    hero: {
      title: 'ZENTRADE',
      meta: '2026 · UX CASE STUDY · UI/UX DESIGN',
      credit: 'Designed by Sagar Sah',
      behanceUrl: 'https://www.behance.net/gallery/217897807/ZenTrade-Trading-App-Ui-Design',
    },
    overview: {
      paragraphs: [
        'ZenTrade is a trading app concept for Indian markets. It keeps the home screen simple: live index data, a clear chart, and one-tap actions.',
        'The interface is dark by default with a light mode switch, so traders can watch charts comfortably for long sessions.',
      ],
      facts: [
        { label: 'ROLE', value: 'UI/UX design' },
        { label: 'TYPE', value: 'UX case study' },
        { label: 'PLATFORM', value: 'Mobile app (dark + light)' },
      ],
    },
    challenge: {
      heading: 'The challenge',
      items: [
        'Complex navigation: existing trading apps overload users.',
        'Real-time data users can trust.',
      ],
    },
    process: {
      heading: 'Process',
      steps: [
        { number: '01', title: 'Discover', body: 'Interviews, empathy map and a user journey map.' },
        { number: '02', title: 'Define', body: 'A problem statement and goal statement, then a competitive analysis.' },
        { number: '03', title: 'Ideate', body: 'Information architecture and wireframes.' },
        { number: '04', title: 'Design', body: 'Visual design, prototyping and usability testing.' },
      ],
    },
    screens: {
      panelBg: '#0E2A6B',
      items: [
        {
          src: '/work/zentrade/screens/home.png',
          alt: 'ZenTrade Home screen showing NIFTY 50, SENSEX, quick actions and candlestick chart',
          width: 428,
          height: 903,
          caption: 'Live indices, quick actions and a candlestick chart.',
        },
        {
          src: '/work/zentrade/screens/trading.png',
          alt: 'ZenTrade Trading screen showing chart crosshair, day stats and sell/buy split',
          width: 355,
          height: 748,
          caption: 'Chart crosshair, day stats and a sell/buy split.',
        },
        {
          src: '/work/zentrade/screens/portfolio.png',
          alt: 'ZenTrade Portfolio screen showing invested vs current value and return summary',
          width: 355,
          height: 747,
          caption: 'Invested vs current value, with a sortable holdings list.',
          cropAboveHoldings: true,
        },
      ],
    },
    designSystem: {
      heading: 'Design system',
      fontName: 'Inter',
      swatches: [
        { name: 'Indigo Accent', hex: '#5B4BFF', role: 'Active navigation & highlights' },
        { name: 'Dark Base', hex: '#0B0E14', role: 'Primary app canvas' },
      ],
    },
  } as ZenTradeCaseStudyData,
  about: {
    headline: 'Two people. One studio.',
    intro:
      'RASH is a two-person studio: one designs, one builds, and we take your idea from first sketch to a live product.',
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
    ownBrand: {
      eyebrow: 'Studio identity, self-initiated',
      heading: 'Our own brand',
      wordmarkSrc: '/brand/RASH-wordmark-paper.svg',
      wordmarkAlt: 'RASH wordmark',
      lockups: [
        {
          label: 'On paper',
          src: '/brand/RASH-wordmark-ink.svg',
          alt: 'RASH wordmark on paper',
          bg: '#F4F3EE',
          fg: '#0B0B0A',
          width: 2542,
          height: 768,
          isMark: false,
        },
        {
          label: 'On deep green',
          src: '/brand/RASH-wordmark-paper.svg',
          alt: 'RASH wordmark on deep green',
          bg: '#0E3B2A',
          fg: '#F4F3EE',
          width: 2542,
          height: 768,
          isMark: false,
        },
        {
          label: 'Mark',
          src: '/brand/RASH-mark-paper.svg',
          alt: 'RASH mark on ink',
          bg: '#0B0B0A',
          fg: '#F4F3EE',
          width: 693,
          height: 780,
          isMark: true,
        },
      ],
      beats: [
        {
          number: '01',
          title: 'Research',
          body: 'We studied how studio sites and award galleries handle work, motion and trust, then audited our own site against them.',
        },
        {
          number: '02',
          title: 'Idea',
          body: 'One designs. One builds. The R is a solid stem that dissolves into halftone: the designed thing becoming the built thing.',
        },
        {
          number: '03',
          title: 'Build',
          body: 'A custom wordmark set in Bricolage Grotesque 700, outlined, with a halftone R. Four colours, three fonts.',
        },
      ],
      palette: [
        { name: 'Ink', hex: '#0B0B0A', role: 'base, text' },
        { name: 'Paper', hex: '#F4F3EE', role: 'base, surface' },
        { name: 'Deep green', hex: '#0E3B2A', role: 'CTA, process' },
        { name: 'Mint', hex: '#A8E6C3', role: 'hover glow only' },
      ],
      fonts: [
        {
          name: 'Bricolage Grotesque',
          role: 'display',
          sample: 'Aa Rash',
          meta: '700 to 800',
          className: 'font-display font-bold',
        },
        {
          name: 'Instrument Sans',
          role: 'body',
          sample: 'One designs, one builds.',
          meta: '400 to 600',
          className: 'font-normal',
        },
        {
          name: 'JetBrains Mono',
          role: 'labels',
          sample: 'KATHMANDU · 17:03 NPT',
          meta: '400 to 500',
          className: 'font-mono-label text-sm sm:text-base',
        },
      ],
    },
  },
  contact: {
    budgets: ['Under $2k', '$2k-$5k', '$5k-$10k', '$10k+', 'Not sure yet'],
  },
};
