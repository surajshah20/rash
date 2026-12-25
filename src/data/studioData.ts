import { formatNpr } from '../lib/format';

export const SITE_URL = 'https://rashstudio.in';
export const STUDIO_EMAIL = 'hello@rashstudio.in';
export const RASH_LINKEDIN_URL = 'https://www.linkedin.com/company/rashstudio/';
export const SAGAR_LINKEDIN_URL = 'https://www.linkedin.com/in/sagar-shah-389980319/';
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

export interface ZumloCaseStudyData {
  hero: {
    title: string;
    subline: string;
    cover: string;
    cover1440: string;
    coverAlt: string;
    meta: { label: string; value: string }[];
  };
  idea: {
    eyebrow: string;
    heading: string;
    body: string;
  };
  composites: {
    eyebrow: string;
    heading: string;
    caption: string;
    src: string;
    src1440: string;
    width: number;
    height: number;
    alt: string;
    bandBg?: string;
    bandText?: string;
  }[];
  screens: {
    eyebrow: string;
    heading: string;
    items: {
      src: string;
      alt: string;
      label: string;
      width: number;
      height: number;
    }[];
  };
  colourSystem: {
    eyebrow: string;
    heading: string;
    paletteImage: string;
    paletteImage1440: string;
    paletteAlt: string;
    primary: { name: string; hex: string; lightText?: boolean }[];
    accents: { name: string; hex: string; lightText?: boolean }[];
  };
  privacyNote: string;
}

export interface ConceptSectionImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  srcset?: string;
  caption?: string;
}

export interface ConceptSection {
  label: string;
  title: string;
  body: string[];
  layout: 'full' | 'pair' | 'stack' | 'compare';
  compareHint?: string;
  imageBackground?: string;
  images: ConceptSectionImage[];
}

export interface ConceptCaseStudyData {
  slug: string;
  title: string;
  year: string;
  liveUrl: string;
  homeCard: {
    year: string;
    middle: string;
    right: string;
    title: string;
    barBackground: string;
    barText: string;
  };
  workCard: {
    meta: string;
    line: string;
  };
  cover: {
    alt: string;
    width: number;
    height: number;
    src: string;
    srcset: string;
  };
  hero: {
    desktop: {
      src: string;
      alt: string;
      width: number;
      height: number;
      srcset: string;
    };
    mobile: {
      src: string;
      width: number;
      height: number;
      media: string;
    };
    titleColor: string;
    backgroundFallback: string;
  };
  tagline: string;
  intro: string;
  description: string;
  facts: { label: string; value: string }[];
  sections: ConceptSection[];
  phones: {
    title: string;
    images: {
      src: string;
      alt: string;
      caption: string;
      width: number;
      height: number;
    }[];
  };
  palette: [string, string][];
  disclaimer: string;
  credits?: {
    work: string;
    by: string;
    source: string;
    licence: string;
    licenceUrl: string;
  }[];
  seo: {
    title: string;
    description: string;
    ogImage: string;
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
  showOnHome?: boolean;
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
  workCoverAlt?: string;
  workOutcome?: string;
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

export interface ServiceProofItem {
  label: string;
  href: string;
}

export interface ServiceItem {
  id: string;
  discipline: 'Design' | 'Development';
  title: string;
  description: string;
  showOnSite: boolean;
  proofProjects: string[];
  proof?: ServiceProofItem[];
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
    domain: 'rashstudio.in',
    descriptor: 'Design + Development Studio',
    summary: "We're two people: one designs, one builds. Together we take your idea from first sketch to a live product.",
    tagline: 'Design it. Build it. Ship it.',
    email: STUDIO_EMAIL,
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
      slug: 'zumlo',
      id: '01',
      title: 'Zumlo 2.0',
      year: '2025',
      isConcept: false,
      type: 'Client',
      layout: 'wide',
      categories: ['Mobile App', 'UI/UX', 'Wellness'],
      tags: ['Mobile App', 'UI/UX', 'Wellness'],
      summary: 'A calmer way to check in with yourself — mood, stress and daily activity in one app.',
      outcome: 'Read the case study',
      client: '',
      role: 'UI/UX Design',
      timeline: '',
      cover: '/work/zumlo/cards/zumlo-card-2880x1370.jpg',
      coverFallback: '/work/zumlo/cards/zumlo-card-2880x1370.jpg',
      coverAlt: 'Zumlo 2.0 mood tracker and daily wellness app screens on warm cream background',
      coverPosition: 'center center',
      coverWidth: 2880,
      coverHeight: 1370,
      homeCover: '/work/zumlo/cards/zumlo-card-2880x1370.jpg',
      homeCoverWidth: 2880,
      homeCoverHeight: 1370,
      workCover: '/work/zumlo/cards/zumlo-card-2880x1370.jpg',
      workCoverWidth: 2880,
      workCoverHeight: 1370,
      workCoverAlt: 'Zumlo 2.0 mood tracker and daily wellness app screens on warm cream background',
      workOutcome: 'Mood, stress and daily activity in one calm wellness app',
      barColor: '#043A4E',
      barText: '#FFFFFF',
      images: [],
      deliverables: ['Product design', 'Design system'],
      blocks: [
        {
          label: 'The idea',
          heading: 'A calmer way to check in with yourself.',
          body: 'The app turns an emotional check-in into a few playful taps: pick a mood, slide your stress, move on with your day.',
        },
      ],
    },
    {
      slug: 'blushbook',
      id: '02',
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
      role: 'Founder & developer',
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
      workCover: '/work/blushbook-card.jpg',
      workCoverWidth: 2880,
      workCoverHeight: 1370,
      workCoverAlt:
        'Hand holding a laptop showing the Blushbook photo book editor with a Nepal travel cover',
      workOutcome: `${BLUSHBOOK_REVENUE_FORMATTED} in sales · 55+ books printed`,
      barColor: '#EFE7DA',
      barText: '#161514',
      deliverables: ['Storefront', 'Interactive Book Builder', 'Order Admin Dashboard', 'Printed Books'],
      blocks: [
        {
          label: '01 / Context',
          heading: 'Blushbook is our own business. We designed and built everything it runs on in about 6 months.',
          body: 'Customers design their own photo books directly in the website’s builder—no design skills needed—and receive printed keepsake books delivered across Nepal.',
        },
        {
          label: '02 / Execution',
          heading: 'Storefront, browser book builder, and order management built end to end.',
          body: 'We built the entire web stack from scratch: storefront discovery, the custom photo book builder, order processing, and the admin dashboard we use to manage orders.',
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
      id: '03',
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
      workCover: '/work/zentrade-card.png',
      workCoverWidth: 2880,
      workCoverHeight: 1370,
      workCoverAlt: 'Gloved hand holding a phone showing the ZenTrade trading app home screen',
      workOutcome: 'Dark + light trading app, from research to hi-fi screens',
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
    {
      slug: 'manzil',
      id: '04',
      title: 'Manzil',
      year: '2026',
      isConcept: true,
      type: 'Concept',
      layout: 'wide',
      categories: ['Product', 'Brand', 'Web'],
      tags: ['PRODUCT + BRAND', 'SELF-INITIATED CONCEPT'],
      summary: 'A lunch carrier, designed as a small building.',
      liveUrl: '/concepts/manzil/',
      outcome: 'Read the case study',
      client: '',
      role: 'Product concept, identity, packaging, 3D imagery, website',
      timeline: '',
      cover: '/work/manzil/cover-2880x1370.jpg',
      coverSrcSet:
        '/work/manzil/cover-1280.webp 1280w, /work/manzil/cover-1920.webp 1920w, /work/manzil/cover-2880.webp 2880w',
      coverFallback: '/work/manzil/cover-2880x1370.jpg',
      coverAlt:
        'A street of stacked enamel lunch carriers in different heights and colours against a pale blue wall',
      coverPosition: '50% 50%',
      coverWidth: 2880,
      coverHeight: 1370,
      workCover: '/work/manzil/cover-2880x1370.jpg',
      workCoverWidth: 2880,
      workCoverHeight: 1370,
      workCoverAlt:
        'A street of stacked enamel lunch carriers in different heights and colours against a pale blue wall',
      workOutcome: 'A lunch carrier designed as a small building',
      barColor: '#1D5A49',
      barText: '#F3E6CF',
      deliverables: ['Product concept', 'Identity', 'Packaging', '3D imagery', 'Website'],
      blocks: [
        {
          label: 'THE IDEA',
          heading: 'One word gave us the whole brand',
          body: 'Manzil means a storey of a building. It also means a destination. A tiffin is both: floors of food, carried somewhere.',
        },
      ],
    },
    {
      slug: 'jal',
      id: '05',
      title: 'Jal',
      year: '2026',
      isConcept: true,
      type: 'Concept',
      layout: 'wide',
      categories: ['Brand', 'Interactive', 'WebGL'],
      tags: ['BRAND + INTERACTIVE', 'SELF-INITIATED CONCEPT'],
      summary: "A paper mill that signs its work where you can’t see it.",
      liveUrl: '/concepts/jal/',
      outcome: 'Read the case study',
      client: '',
      role: 'Naming, identity, lettering, 3D imagery, website',
      timeline: '',
      cover: '/work/jal/cover-2880x1370.jpg',
      coverSrcSet:
        '/work/jal/cover-1280.webp 1280w, /work/jal/cover-1920.webp 1920w, /work/jal/cover-2880.webp 2880w',
      coverFallback: '/work/jal/cover-2880x1370.jpg',
      coverAlt: 'A glowing sheet of handmade paper with the word jal as a watermark',
      coverPosition: '50% 50%',
      coverWidth: 2880,
      coverHeight: 1370,
      workCover: '/work/jal/cover-2880x1370.jpg',
      workCoverWidth: 2880,
      workCoverHeight: 1370,
      workCoverAlt: 'A glowing sheet of handmade paper with the word jal as a watermark',
      workOutcome: 'A paper mill whose logo only shows when you hold it to the light',
      barColor: '#0C0B0A',
      barText: '#ECE7DC',
      deliverables: ['Naming', 'Identity', 'Lettering', '3D imagery', 'Website'],
      blocks: [
        {
          label: 'THE IDEA',
          heading: 'The logo is an absence',
          body: 'In Nepali, jal is water and jāl is a net. Paper is what stays behind when water runs through a net.',
        },
      ],
    },
    {
      slug: 'ukalo',
      id: '06',
      title: 'Ukalo',
      year: '2026',
      isConcept: true,
      type: 'Concept',
      layout: 'wide',
      showOnHome: false,
      categories: ['Brand', 'Interactive', 'WebGL'],
      tags: ['BRAND + INTERACTIVE', 'SELF-INITIATED CONCEPT'],
      summary: 'A trek booking site that starts with altitude.',
      liveUrl: '/concepts/ukalo/',
      outcome: 'Read the case study',
      client: '',
      role: 'Naming, identity, mapping, trail signs, website',
      timeline: '',
      cover: '/work/ukalo/cover-2880x1370.jpg',
      coverSrcSet:
        '/work/ukalo/cover-1280.webp 1280w, /work/ukalo/cover-1920.webp 1920w, /work/ukalo/cover-2880.webp 2880w',
      coverFallback: '/work/ukalo/cover-2880x1370.jpg',
      coverAlt:
        'Trail signs with large height numerals on a striped post, between a contour map and a photograph of Everest',
      coverPosition: '50% 50%',
      coverWidth: 2880,
      coverHeight: 1370,
      workCover: '/work/ukalo/cover-2880x1370.jpg',
      workCoverWidth: 2880,
      workCoverHeight: 1370,
      workCoverAlt:
        'Trail signs with large height numerals on a striped post, between a contour map and a photograph of Everest',
      workOutcome: 'A trek booking site that starts with how high you want to go',
      barColor: '#13296F',
      barText: '#F5F8F9',
      deliverables: ['Naming', 'Identity', 'Mapping', 'Trail signs', 'Website'],
      blocks: [
        {
          label: 'THE IDEA',
          heading: 'Height decides the trip',
          body: 'Trek sites tend to sell the photograph. But how high you sleep decides how many days you need, which months work and how your body copes. So the first question here is a height.',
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
      proofProjects: ['blushbook', 'manzil', 'jal', 'ukalo'],
      proof: [
        { label: 'Blushbook', href: '/work/blushbook' },
        { label: 'Manzil', href: '/work/manzil' },
        { label: 'Jal', href: '/work/jal' },
        { label: 'Ukalo', href: '/work/ukalo' },
      ],
      icon: 'sparkles',
    },
    {
      id: 'packaging-design',
      discipline: 'Design',
      title: 'Packaging Design',
      description: 'Tactile packaging, print collateral, and physical unboxing details designed for real shelves.',
      showOnSite: true,
      proofProjects: ['blushbook', 'manzil'],
      proof: [
        { label: 'Blushbook', href: '/work/blushbook' },
        { label: 'Manzil', href: '/work/manzil' },
      ],
      icon: 'package',
    },
    {
      id: 'ui-ux-design',
      discipline: 'Design',
      title: 'UI/UX Design',
      description: 'Interfaces, flows, and component systems designed for clarity and real-world use.',
      showOnSite: true,
      proofProjects: ['zumlo', 'zentrade', 'blushbook'],
      proof: [
        { label: 'Zumlo', href: '/work/zumlo' },
        { label: 'ZenTrade', href: '/work/zentrade' },
        { label: 'Blushbook', href: '/work/blushbook' },
      ],
      icon: 'layout',
    },
    {
      id: 'websites-web-apps',
      discipline: 'Development',
      title: 'Websites & Web Apps',
      description: 'Marketing sites, custom storefronts, and full-stack web apps engineered from scratch.',
      showOnSite: true,
      proofProjects: ['blushbook', 'manzil', 'jal', 'ukalo'],
      proof: [
        { label: 'Blushbook', href: '/work/blushbook' },
        { label: 'Manzil', href: '/work/manzil' },
        { label: 'Jal', href: '/work/jal' },
        { label: 'Ukalo', href: '/work/ukalo' },
      ],
      icon: 'code',
    },
    {
      id: '3d-interactive',
      discipline: 'Development',
      title: '3D & Interactive',
      description: 'Custom motion, WebGL, and interactive details that make a product feel alive.',
      showOnSite: true,
      proofProjects: ['manzil', 'jal', 'ukalo'],
      proof: [
        { label: 'Manzil', href: '/work/manzil' },
        { label: 'Jal', href: '/work/jal' },
        { label: 'Ukalo', href: '/work/ukalo' },
      ],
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
        `We take on two to three projects per quarter so both of us stay hands-on. Reach out via ${STUDIO_EMAIL} or the contact form to lock in a slot.`,
    },
  ] as FaqItem[],
  founders: [
    {
      name: 'Sagar Shah',
      role: 'UI/UX Designer',
      bio: 'Designs the product, the brand and the interface.',
      // TODO: Set VITE_SAGAR_BEHANCE_URL and VITE_SAGAR_LINKEDIN_URL (or fill URLs here)
      links: [
        { label: 'LinkedIn', url: import.meta.env.VITE_SAGAR_LINKEDIN_URL || '' },
        { label: 'Behance', url: import.meta.env.VITE_SAGAR_BEHANCE_URL || '' },
      ],
      blushbookNote: {
        text: 'Designed ZenTrade, a trading app case study.',
        to: '/work/zentrade',
      },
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
        { label: 'LinkedIn', url: import.meta.env.VITE_SURAJ_LINKEDIN_URL || '' },
        { label: 'GitHub', url: import.meta.env.VITE_SURAJ_GITHUB_URL || '' },
      ],
      blushbookNote: {
        text: 'Also runs Blushbook, a photo-book business we built end to end.',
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
    storefront: {
      heading: 'The Storefront',
      subtitle:
        'Where customers find a template, see the price and order, built for how people in Nepal shop.',
      hero: {
        step: 'HOME',
        image: '/work/blushbook/storefront/01-home.png',
        alt: 'Blushbook homepage showing occasions like Dashain, Pasni, Teej, and travel as real books',
        width: 1902,
        height: 915,
        caption:
          'Homepage: occasions people already celebrate (Dashain, Pasni, Teej, travel) shown as real books.',
      },
      pairOne: [
        {
          step: 'PRODUCT',
          image: '/work/blushbook/storefront/02-product.png',
          alt: 'Blushbook product page showing clear pricing and family bundle discounts',
          width: 1902,
          height: 906,
          caption: 'Clear price up front, with bundle discounts for families ordering more than one.',
        },
        {
          step: 'TEMPLATES',
          image: '/work/blushbook/storefront/03-template-picker.png',
          alt: 'Blushbook template picker showing editable cover designs',
          width: 1902,
          height: 913,
          caption: 'Pick a ready-made cover or start from scratch. Every template is editable.',
        },
      ],
      pairTwo: [
        {
          step: 'CART',
          image: '/work/blushbook/storefront/06-cart.png',
          alt: 'Blushbook shopping cart showing progress toward free delivery',
          width: 1901,
          height: 912,
          caption: 'Cart shows how far you are from free delivery.',
        },
        {
          step: 'CHECKOUT',
          image: '/work/blushbook/storefront/07-checkout.png',
          alt: 'Blushbook checkout with Nepal province, district, and nearest landmark address fields',
          width: 1900,
          height: 907,
          caption: 'Address fields made for Nepal: province, district and nearest landmark.',
        },
      ],
    },
    builder: {
      heading: 'The Builder',
      intro: 'Customers design their own photo books directly inside the browser before checkout.',
      chooseMode: {
        image: '/work/blushbook/storefront/04-choose-mode.png',
        alt: 'Blushbook mode selector offering Smart Photo Book AI Mode or Manual Design',
        width: 1917,
        height: 911,
        caption: 'Two ways in: let AI build the book, or design every page yourself.',
      },
      aiVideo: {
        loopSrc: '/work/blushbook/video/ai-mode-loop.mp4',
        fullSrc: '/work/blushbook/video/ai-mode-full.mp4',
        poster: '/work/blushbook/video/ai-mode-poster.jpg',
        width: 1600,
        height: 772,
        buttonLabel: 'Watch the full walkthrough (1:35, with sound)',
      },
      editor: {
        image: '/work/blushbook/storefront/05-editor.png',
        alt: 'Blushbook spread editor with layouts, backgrounds, stickers, text, and QR codes',
        width: 1917,
        height: 910,
        caption:
          'The editor: layouts, backgrounds, stickers, text and QR codes, with every spread in view.',
      },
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
      row1: [
        {
          src: '/work/blushbook/photos/dashain-reading.jpg',
          alt: 'Reader holding an open Dashain 2025 photo book on a rooftop',
          ar: 1,
          width: 1254,
          height: 1254,
        },
        {
          src: '/work/blushbook/photos/dashain-rooftop.jpg',
          alt: 'Dashain 2025 photo book held up over the Kathmandu skyline',
          ar: 0.75,
          width: 960,
          height: 1280,
        },
        {
          src: '/work/blushbook/photos/bali-book.jpg',
          alt: "Bali 2026 photo book cover, 'A Little Book of You'",
          ar: 0.75,
          width: 1800,
          height: 2400,
        },
      ],
      row2: [
        {
          type: 'image' as const,
          src: '/work/blushbook/photos/dashain-stack.jpg',
          alt: 'Stack of shrink-wrapped Dashain photo books with a thank-you card on top',
          ar: 1.3333,
          width: 2400,
          height: 1800,
          caption: 'Orders packed and ready, each with a handwritten thank-you card.',
        },
        {
          type: 'image' as const,
          src: '/work/blushbook/photos/last-page-logo.jpg',
          alt: 'Open photo book showing the Blushbook logo on the last page',
          ar: 1.3333,
          width: 1280,
          height: 960,
          caption: 'The Blushbook mark on the last page.',
        },
        {
          type: 'video' as const,
          src: '/work/blushbook/video/print-floor-loop.mp4',
          poster: '/work/blushbook/video/print-floor-poster.jpg',
          ariaLabel: 'Printed photo book being flipped open at the print shop',
          ar: 0.5625,
          width: 576,
          height: 1024,
          caption: 'Fresh off the press.',
        },
      ],
      dashainImage: '/work/blushbook/book-dashain-kathmandu.jpg',
      dashainAlt: 'Real printed Blushbook Dashain 2025 photo book held over Kathmandu',
      lastPageImage: '/work/blushbook/book-last-page-branding.jpg',
      lastPageAlt: 'Inside of a real printed Blushbook showing the Blushbook logo on the last page',
    },
    brand: {
      label: 'Brand',
      socialBadge: {
        src: '/work/blushbook/brand/logo-badge.png',
        alt: 'Blushbook round badge logo used as social media avatar',
        width: 1254,
        height: 1254,
        caption: 'Social avatar',
      },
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
      frontImage: '/work/blushbook/print/postcard-front.jpg',
      frontAlt: 'Blushbook thank-you postcard front showing wordmark and tagline on cream',
      frontWidth: 1792,
      frontHeight: 2400,
      backImage: '/work/blushbook/print/postcard-back.png',
      backAlt: 'Blushbook thank-you postcard back with note, QR code, and contact details',
      backWidth: 1083,
      backHeight: 1452,
    },
    admin: {
      heading: 'Behind the scenes',
      caption: 'The admin dashboard we built to manage orders. Customer details are blurred for privacy.',
      image: '/work/blushbook/admin/orders-dashboard.png',
      imageWidth: 1888,
      imageHeight: 833,
      imageAlt: 'Blushbook admin dashboard showing order management with customer details blurred for privacy',
    },
    learned: {
      heading: 'What we learned',
      paragraphs: [
        'Building the storefront, browser book builder, order system and printing workflow ourselves showed us where customers actually stall: not at checkout, but at choosing and arranging dozens of photos from scratch.',
        'Most orders came around festivals and family milestones like Dashain, Pasni and Teej, where families wanted a real keepsake book without spending an evening fighting layout tools.',
        'AI Mode took that hardest step off the customer, turning raw camera-roll photos into a complete draft in seconds while keeping every spread editable.',
      ],
    },
    closingCta: {
      headline: "We built and run Blushbook. Let's build yours.",
      buttonLabel: "Let's talk",
      buttonTo: '/contact',
    },
  },
  zentradeCaseStudy: {
    hero: {
      title: 'ZENTRADE',
      meta: '2026 · UX CASE STUDY · UI/UX DESIGN',
      credit: 'Designed by Sagar Shah',
      behanceUrl: 'https://www.behance.net/gallery/217897807/ZenTrade-Trading-App-Ui-Design',
      cover: '/work/zentrade/hero/zentrade-cover-2880x1370.png',
      coverAlt: 'ZenTrade trading app hero showcase displaying the dark home screen on a smartphone',
      coverWidth: 2880,
      coverHeight: 1370,
      facts: [
        { label: 'Role', value: 'UI/UX design' },
        { label: 'Type', value: 'Concept case study' },
        { label: 'Platform', value: 'iOS & Android app, dark + light' },
        { label: 'Year', value: '2026' },
      ],
    },
    overview: {
      paragraphs: [
        'ZenTrade is a trading app concept for Indian markets. It keeps the home screen simple: live index data, a clear chart, and one-tap actions.',
        'The interface is dark by default with a light mode switch, so traders can watch charts comfortably for long sessions.',
      ],
      facts: [
        { label: 'ROLE', value: 'UI/UX design' },
        { label: 'TYPE', value: 'Concept case study' },
        { label: 'PLATFORM', value: 'iOS & Android app, dark + light' },
      ],
      myRole: [
        'Design strategy',
        'User research',
        'Empathy mapping',
        'User persona',
        'Competitive analysis',
        'Information architecture',
        'User flows',
        'Wireframes',
        'Visual design',
        'Prototyping',
        'Usability testing',
      ],
    },
    problems: [
      {
        number: '01',
        problemTitle: 'Complex navigation.',
        problemBody: 'Trading apps bury key actions several taps deep.',
        response:
          'A five-tab bottom bar (Portfolio, Market, Home, News, Wallet) and one-tap quick actions on Home: Add Money, Currencies, Indices, IPO, Equities.',
      },
      {
        number: '02',
        problemTitle: 'Limited customization.',
        problemBody: 'Few options for alerts and settings.',
        response:
          'Configurable alerts for price targets, market events and portfolio changes, shown in one notification feed.',
      },
      {
        number: '03',
        problemTitle: "Real-time data users can't trust.",
        problemBody: 'Delayed or unclear market data.',
        response:
          'A live NIFTY 50 / SENSEX ticker on Home, and timestamped prices with a Current Trend buy/sell split on the trading screen.',
      },
      {
        number: '04',
        problemTitle: 'Rigid visuals.',
        problemBody: 'No proper dark or light mode.',
        response: 'Full dark and light themes designed for every core screen.',
      },
      {
        number: '05',
        problemTitle: 'Security gaps.',
        problemBody: 'Weak protection for financial data.',
        response:
          'An identity verification flow (OTP, ID details, selfie or biometric check) and biometric login in Profile.',
      },
    ],
    research: {
      stats: [
        { value: '75%', label: 'prioritize customizable alerts' },
        { value: '85%', label: 'say robust security is critical' },
        { value: '65%', label: 'call real-time data accuracy essential' },
        { value: '60%', label: 'want better dark/light mode options' },
        { value: '35%', label: '(mostly novices) want in-app learning resources' },
      ],
      disclaimer:
        'Concept study: figures come from a hypothetical survey used to frame the design direction, not from real users.',
      findings: [
        'Alerts and data accuracy drive trust.',
        'Dark/light support and security are expected, not extras.',
        'Novices need guidance to navigate confidently.',
      ],
    },
    persona: {
      initials: 'RM',
      name: 'Rohan Mehta',
      subtitle: 'Financial Analyst · 35 · Gurgaon · MBA in Finance',
      dayInLife:
        'Morning: checks market updates and sets alerts. Work: analyzes data and meets clients. Evening: researches opportunities and reviews performance.',
      painPoints: 'Complex navigation, limited customization, inaccurate data.',
      quote: 'I need a platform I can customize, with data I can rely on.',
    },
    prioritization: {
      quadrants: [
        {
          urgency: 'Urgent',
          importance: 'Important',
          items: ['Finalize the personalized dashboard', 'Ensure real-time data accuracy'],
        },
        {
          urgency: 'Not urgent',
          importance: 'Important',
          items: ['Deeper alert customization', 'Advanced analytical tools'],
        },
        {
          urgency: 'Urgent',
          importance: 'Not important',
          items: ['Fix immediate bugs', 'Minor UI complaints'],
        },
        {
          urgency: 'Not urgent',
          importance: 'Not important',
          items: ['Review outdated features', 'Explore non-core features'],
        },
      ],
    },
    process: {
      phases: [
        {
          label: 'UX design',
          steps: [
            { number: '01', title: 'Discover', body: 'Interviews, empathy map and a user journey map.' },
            { number: '02', title: 'Define', body: 'A problem statement and goal statement, then a competitive analysis.' },
            { number: '03', title: 'Ideate', body: 'Information architecture and wireframes.' },
          ],
        },
        {
          label: 'UI design',
          steps: [
            { number: '04', title: 'Design', body: 'Visual design, prototyping and usability testing.' },
          ],
        },
      ],
      comparisons: [
        {
          title: 'Home',
          wireframe: {
            src: '/work/zentrade/wireframes/home.png',
            alt: 'ZenTrade home screen low-fidelity wireframe',
            width: 630,
            height: 1342,
          },
          final: {
            src: '/work/zentrade/screens/dark/home.png',
            alt: 'ZenTrade home screen final dark mode UI',
            width: 644,
            height: 1356,
          },
        },
        {
          title: 'Trading',
          wireframe: {
            src: '/work/zentrade/wireframes/trading.png',
            alt: 'ZenTrade trading screen low-fidelity wireframe',
            width: 630,
            height: 1342,
          },
          final: {
            src: '/work/zentrade/screens/dark/trading.png',
            alt: 'ZenTrade trading screen final dark mode UI',
            width: 644,
            height: 1356,
          },
        },
      ],
      wireframes: [
        { src: '/work/zentrade/wireframes/onboarding-welcome.png', alt: 'ZenTrade onboarding welcome wireframe', label: '01 · Onboarding', width: 628, height: 1342 },
        { src: '/work/zentrade/wireframes/sign-up.png', alt: 'ZenTrade sign-up wireframe', label: '02 · Sign up', width: 628, height: 1342 },
        { src: '/work/zentrade/wireframes/identity.png', alt: 'ZenTrade identity verification wireframe', label: '03 · Identity', width: 628, height: 1340 },
        { src: '/work/zentrade/wireframes/home.png', alt: 'ZenTrade home wireframe', label: '04 · Home', width: 630, height: 1342 },
        { src: '/work/zentrade/wireframes/trading.png', alt: 'ZenTrade trading chart wireframe', label: '05 · Trading', width: 630, height: 1342 },
        { src: '/work/zentrade/wireframes/portfolio.png', alt: 'ZenTrade portfolio wireframe', label: '06 · Portfolio', width: 628, height: 1342 },
        { src: '/work/zentrade/wireframes/notifications.png', alt: 'ZenTrade notifications wireframe', label: '07 · Notifications', width: 646, height: 1358 },
        { src: '/work/zentrade/wireframes/help-center.png', alt: 'ZenTrade help center wireframe', label: '08 · Help center', width: 644, height: 1358 },
      ],
    },
    screens: {
      darkBg: '#04090F',
      lightBg: '#F3F3F3',
      items: [
        {
          id: 'home',
          title: 'Home',
          darkSrc: '/work/zentrade/screens/dark/home.png',
          lightSrc: '/work/zentrade/screens/light/home.png',
          darkAlt: 'ZenTrade home screen, dark mode',
          lightAlt: 'ZenTrade home screen, light mode',
          width: 644,
          height: 1356,
          caption: 'Live index ticker, quick actions and the NIFTY 50 chart on one screen.',
        },
        {
          id: 'trading',
          title: 'Trading',
          darkSrc: '/work/zentrade/screens/dark/trading.png',
          lightSrc: '/work/zentrade/screens/light/trading.png',
          darkAlt: 'ZenTrade trading screen, dark mode',
          lightAlt: 'ZenTrade trading screen, light mode',
          width: 644,
          height: 1356,
          caption: 'Price chart with day stats and a buy/sell trend split before you trade.',
        },
        {
          id: 'portfolio',
          title: 'Portfolio',
          darkSrc: '/work/zentrade/screens/dark/portfolio.png',
          lightSrc: '/work/zentrade/screens/light/portfolio.png',
          darkAlt: 'ZenTrade portfolio screen, dark mode',
          lightAlt: 'ZenTrade portfolio screen, light mode',
          width: 644,
          height: 1358,
          caption: 'Invested vs current value with a sortable holdings list.',
        },
      ],
    },
    flows: {
      onboarding: {
        title: 'Onboarding',
        intro: 'Six-step introduction setting experience level, market preferences and sign-in.',
        screens: [
          { num: '01', src: '/work/zentrade/flows/onboarding-dark/01-splash.png', alt: 'ZenTrade onboarding splash screen, dark mode', width: 650, height: 1358 },
          { num: '02', src: '/work/zentrade/flows/onboarding-dark/02-welcome.png', alt: 'ZenTrade onboarding welcome screen, dark mode', width: 646, height: 1358 },
          { num: '03', src: '/work/zentrade/flows/onboarding-dark/03-personalize.png', alt: 'ZenTrade onboarding personalization screen, dark mode', width: 646, height: 1358 },
          { num: '04', src: '/work/zentrade/flows/onboarding-dark/04-master-essentials.png', alt: 'ZenTrade onboarding essentials screen, dark mode', width: 650, height: 1358 },
          { num: '05', src: '/work/zentrade/flows/onboarding-dark/05-sign-in-options.png', alt: 'ZenTrade onboarding sign-in options screen, dark mode', width: 646, height: 1358 },
          { num: '06', src: '/work/zentrade/flows/onboarding-dark/06-sign-in.png', alt: 'ZenTrade sign-in screen, dark mode', width: 646, height: 1358 },
        ],
      },
      signupVerify: {
        title: 'Sign-up & identity verification',
        intro: 'Security came up as the top concern, so verification is part of sign-up rather than an afterthought.',
        screens: [
          { num: '01', src: '/work/zentrade/flows/signup-verify-dark/01-sign-up.png', alt: 'ZenTrade sign-up screen, dark mode', width: 646, height: 1360 },
          { num: '02', src: '/work/zentrade/flows/signup-verify-dark/02-verify-otp.png', alt: 'ZenTrade OTP verification screen, dark mode', width: 650, height: 1358 },
          { num: '03', src: '/work/zentrade/flows/signup-verify-dark/03-identity.png', alt: 'ZenTrade identity details screen, dark mode', width: 646, height: 1358 },
          { num: '04', src: '/work/zentrade/flows/signup-verify-dark/04-verification-mode.png', alt: 'ZenTrade selfie and biometric verification screen, dark mode', width: 646, height: 1358 },
          { num: '05', src: '/work/zentrade/flows/signup-verify-dark/05-success.png', alt: 'ZenTrade verification complete screen, dark mode', width: 646, height: 1356 },
        ],
      },
      helpAlerts: {
        title: 'Help & alerts',
        intro: 'Configurable market alerts paired with a searchable help center and direct support chat.',
        screens: [
          { num: '01', src: '/work/zentrade/screens/dark/notifications.png', alt: 'ZenTrade notifications feed screen, dark mode', width: 646, height: 1358 },
          { num: '02', src: '/work/zentrade/screens/dark/help-center.png', alt: 'ZenTrade help center screen, dark mode', width: 644, height: 1358 },
          { num: '03', src: '/work/zentrade/screens/dark/support-chat.png', alt: 'ZenTrade support chat screen, dark mode', width: 644, height: 1358 },
        ],
      },
    },
    edgeStates: {
      intro: 'Even error screens keep the user oriented with one clear action.',
      screens: [
        { src: '/work/zentrade/states/under-maintenance.png', alt: 'ZenTrade under maintenance state screen', width: 644, height: 1358 },
        { src: '/work/zentrade/states/no-internet.png', alt: 'ZenTrade no internet connection state screen', width: 646, height: 1358 },
      ],
    },
    designSystem: {
      heading: 'Design system',
      fontName: 'Inter',
      logoSrc: '/work/zentrade/brand/zentrade-logo.svg',
      swatches: [
        { name: 'Primary', hex: '#5A4DFF', lightText: true },
        { name: 'Brand blue', hex: '#1547DD', lightText: true },
        { name: 'Secondary', hex: '#090909', lightText: true },
        { name: 'Text', hex: '#1E1E1E', lightText: true },
        { name: 'Muted text', hex: '#595959', lightText: true },
        { name: 'Background', hex: '#F3F3F3', lightText: false },
        { name: 'Buy', hex: '#33BF93', lightText: false },
        { name: 'Sell', hex: '#C64A61', lightText: true },
      ],
      typeScale: [
        { role: 'Display', sample: 'NIFTY 50 · ₹25,223.40', size: '28px', weight: '700 Bold' },
        { role: 'Heading', sample: 'Market overview & quick trade', size: '20px', weight: '600 SemiBold' },
        { role: 'Body', sample: 'Track live indices, alerts and holdings in one place.', size: '16px', weight: '400 Regular' },
        { role: 'Caption', sample: 'UPDATED 14:05 IST · NSE', size: '12px', weight: '500 Medium' },
      ],
    },
    outcome: {
      summary:
        'As a concept study, ZenTrade brings core market monitoring, order entry, alerts and identity verification into a flatter five-tab structure with full dark and light support.',
      nextSteps: [
        'Validate with real usability testing (the survey data was hypothetical).',
        'Test the verification flow for drop-off.',
        'Design the in-app learning content for novice traders.',
      ],
    },
  },
  about: {
    headline: 'Two people. One studio.',
    intro:
      'RASH is a two-person studio from Nepal: one designs, one builds, and we take your idea from first sketch to a live product, for clients anywhere.',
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
    needs: ['Brand', 'UI/UX', 'Website / app', 'Packaging', '3D & interactive'],
    timelines: ['ASAP', '1–3 months', 'Flexible'],
    budgets: ['Under $2k', '$2k–$5k', '$5k–$10k', '$10k+', 'Not sure yet'],
  },
  zumloCaseStudy: {
    hero: {
      title: 'Zumlo 2.0',
      subline: 'A calmer way to check in with yourself — mood, stress and daily activity in one app.',
      cover: '/work/zumlo/hero/zumlo-cover-2880x1370.png',
      cover1440: '/work/zumlo/hero/zumlo-cover-1440x685.png',
      coverAlt: 'Zumlo 2.0 hero showcasing mood tracker onboarding and dark dashboard screens on warm cream',
      meta: [
        { label: 'Role', value: 'UI/UX Design' },
        { label: 'Platform', value: 'iOS & Android' },
        { label: 'Scope', value: 'Product design, design system' },
      ],
    },
    idea: {
      eyebrow: 'The idea',
      heading: 'A few playful taps instead of a heavy form.',
      body: 'The app turns an emotional check-in into a few playful taps: pick a mood, slide your stress, move on with your day.',
    },
    composites: [
      {
        eyebrow: 'First impression',
        heading: 'Friendly from the first screen',
        caption: 'Character-led onboarding sets a friendly tone before the first question.',
        src: '/work/zumlo/composites/mood-tracker-flow.png',
        src1440: '/work/zumlo/composites/mood-tracker-flow-1440w.png',
        width: 2880,
        height: 1800,
        alt: 'Zumlo character-led mood tracker onboarding splash next to the dark mood dashboard',
      },
      {
        eyebrow: 'Check-ins that feel light',
        heading: 'Expressive stress check-in',
        caption: 'The stress slider reacts with a face and a colour gradient, so input feels like play, not a form.',
        src: '/work/zumlo/composites/stress-check-in-states.png',
        src1440: '/work/zumlo/composites/stress-check-in-states-1440w.png',
        width: 2880,
        height: 1800,
        alt: 'Zumlo mood dashboard shown side by side with two stress slider states',
      },
      {
        eyebrow: 'Daily activity',
        heading: 'One card open at a time',
        caption: 'Calories, steps and workouts collapse into cards — one open at a time.',
        src: '/work/zumlo/composites/daily-activity.png',
        src1440: '/work/zumlo/composites/daily-activity-1440w.png',
        width: 2880,
        height: 1800,
        alt: 'Zumlo daily activity screens with expandable walking steps and calorie intake cards on deep navy',
        bandBg: '#043A4E',
        bandText: '#FFFFFF',
      },
      {
        eyebrow: 'Beyond the app',
        heading: 'Meditation on the lock screen',
        caption: 'Lock-screen widget for guided meditation, in light and dark.',
        src: '/work/zumlo/composites/lockscreen-widget-light-dark.png',
        src1440: '/work/zumlo/composites/lockscreen-widget-light-dark-1440w.png',
        width: 2880,
        height: 1728,
        alt: 'Zumlo guided meditation iOS lock-screen widget in light and dark appearances',
      },
    ],
    screens: {
      eyebrow: 'Screens',
      heading: 'Key app screens',
      items: [
        {
          src: '/work/zumlo/screens/mood-tracker-splash.png',
          alt: 'Zumlo mood tracker onboarding splash screen with illustrated characters',
          label: 'Mood tracker onboarding',
          width: 1125,
          height: 2436,
        },
        {
          src: '/work/zumlo/screens/mood-dashboard.png',
          alt: 'Zumlo mood dashboard with calm stress slider state in dark mode',
          label: 'Mood dashboard',
          width: 1125,
          height: 2436,
        },
        {
          src: '/work/zumlo/screens/mood-dashboard-stress-mid.png',
          alt: 'Zumlo mood dashboard with stress slider moved to the middle state',
          label: 'Stress slider — mid state',
          width: 1125,
          height: 2436,
        },
        {
          src: '/work/zumlo/screens/daily-calories.png',
          alt: 'Zumlo daily walking screen with step counter arc expanded',
          label: 'Daily walking & steps',
          width: 1125,
          height: 2436,
        },
        {
          src: '/work/zumlo/screens/daily-steps.png',
          alt: 'Zumlo daily calories screen with calorie intake card expanded',
          label: 'Daily calories',
          width: 1125,
          height: 2436,
        },
      ],
    },
    colourSystem: {
      eyebrow: 'Colour system',
      heading: 'Calm, playful palette',
      paletteImage: '/work/zumlo/brand/zumlo-palette.png',
      paletteImage1440: '/work/zumlo/brand/zumlo-palette-1440w.png',
      paletteAlt: 'Zumlo 2.0 colour palette featuring mint, plum, teal, orange, deep navy, and mist',
      primary: [
        { name: 'Mint', hex: '#CBE2D1', lightText: false },
        { name: 'Plum', hex: '#6D597A', lightText: true },
        { name: 'Teal', hex: '#4EA692', lightText: true },
        { name: 'Orange', hex: '#FF9D48', lightText: false },
        { name: 'Deep Navy', hex: '#043A4E', lightText: true },
        { name: 'Mist', hex: '#D9D9D9', lightText: false },
      ],
      accents: [
        { name: 'Sun', hex: '#FFCD02', lightText: false },
        { name: 'Flame', hex: '#FD7D1A', lightText: false },
        { name: 'Night', hex: '#312650', lightText: true },
        { name: 'Violet', hex: '#77529E', lightText: true },
        { name: 'Page cream', hex: '#EDE7DE', lightText: false },
      ],
    },
    privacyNote: "Client details withheld at the client's request.",
  } as ZumloCaseStudyData,
  conceptCaseStudies: {
    manzil: {
      slug: 'manzil',
      title: 'Manzil',
      year: '2026',
      liveUrl: '/concepts/manzil/',
      homeCard: {
        year: '2026',
        middle: 'PRODUCT + BRAND',
        right: 'SELF-INITIATED CONCEPT',
        title: 'MANZIL',
        barBackground: '#1D5A49',
        barText: '#F3E6CF',
      },
      workCard: {
        meta: '2026 · CONCEPT · BRAND + PRODUCT + WEB',
        line: 'A lunch carrier designed as a small building',
      },
      cover: {
        alt: 'A street of stacked enamel lunch carriers in different heights and colours against a pale blue wall',
        width: 2880,
        height: 1370,
        src: '/work/manzil/cover-2880x1370.jpg',
        srcset:
          '/work/manzil/cover-1280.webp 1280w, /work/manzil/cover-1920.webp 1920w, /work/manzil/cover-2880.webp 2880w',
      },
      hero: {
        desktop: {
          src: '/work/manzil/hero.webp',
          alt: 'Four-storey enamelled lunch carrier in window light against a pink and green wall',
          width: 2880,
          height: 1620,
          srcset: '/work/manzil/hero-1440.webp 1440w, /work/manzil/hero.webp 2880w',
        },
        mobile: {
          src: '/work/manzil/hero-mobile.webp',
          width: 1020,
          height: 1530,
          media: '(max-width: 767px), (orientation: portrait)',
        },
        titleColor: '#F3E6CF',
        backgroundFallback: '#1D5A49',
      },
      tagline: 'BRAND · PRODUCT CONCEPT · WEBSITE',
      intro: 'A lunch carrier, designed as a small building.',
      description:
        'We invented the product, named it, drew its packaging, rendered every picture and built the website that lets you stack your own.',
      facts: [
        { label: 'Type', value: 'Self-initiated concept' },
        { label: 'Scope', value: 'Product concept, identity, packaging, 3D imagery, website' },
        { label: 'Built with', value: 'Blender, React, GSAP, Motion' },
        { label: 'Year', value: '2026' },
      ],
      sections: [
        {
          label: 'THE IDEA',
          title: 'One word gave us the whole brand',
          body: [
            'Manzil means a storey of a building. It also means a destination. A tiffin is both: floors of food, carried somewhere.',
            'So the product is treated as architecture throughout. Tiers are storeys, the site is a stairwell and the carton has windows.',
          ],
          layout: 'full',
          images: [
            {
              src: '/work/manzil/pack.webp',
              alt: 'Carton with four die-cut windows beside a three-storey carrier',
              width: 1600,
              height: 1200,
            },
          ],
        },
        {
          label: 'THE GRID',
          title: 'The layout comes from painted stairwells',
          body: [
            'Across South Asia, stairwells are painted in two tones: hard-wearing oil paint below, softer colour above, and a thin line where they meet. We made that line the grid.',
            'Headings stand on it. Body copy hangs below it. It runs through the renders and the page at the same height, so photography and type read as one surface.',
          ],
          layout: 'full',
          images: [
            {
              src: '/work/manzil/screen-floor.webp',
              alt: 'Website: storey three, a bowl of chana masala on a terrazzo shelf',
              width: 2880,
              height: 1800,
              srcset:
                '/work/manzil/screen-floor-1440.webp 1440w, /work/manzil/screen-floor.webp 2880w',
            },
          ],
        },
        {
          label: 'TYPE',
          title: 'One family, two scripts',
          body: [
            'Anek is drawn for both Devanagari and Latin, so the wordmark and the headlines are relatives. We use its widest cut: wide letters sit on a painted line the way a tier sits on a ledge.',
          ],
          layout: 'full',
          images: [
            {
              src: '/work/manzil/type.webp',
              alt: 'The Manzil wordmark in Devanagari on a pink wall, above the words Stand on the line on red',
              width: 2880,
              height: 1520,
            },
          ],
        },
        {
          label: 'PRODUCT',
          title: 'We modelled it before we designed the page',
          body: [
            'The carrier is a 3D model with real dimensions. Each storey is 120 mm across, with a foot that nests 3 mm into the rim below. Height and capacity on the site come from that model.',
          ],
          layout: 'pair',
          images: [
            {
              src: '/work/manzil/clay.webp',
              alt: 'The hero scene without colour or materials',
              width: 1200,
              height: 675,
              caption: 'Clay: form, light and composition first',
            },
            {
              src: '/work/manzil/final.webp',
              alt: 'The hero scene with final materials',
              width: 1200,
              height: 675,
              caption: 'Final: enamel, steel, paint and terrazzo',
            },
          ],
        },
        {
          label: 'MOTION',
          title: 'It moves the way a tiffin moves',
          body: [
            'The one big animation is the thing the object does. The strap lifts off, the lid follows and the storeys come apart.',
            'In the builder, new storeys drop onto the stack from above.',
          ],
          layout: 'stack',
          images: [
            {
              src: '/work/manzil/screen-unstack.webp',
              alt: 'Website: the carrier separated into labelled parts',
              width: 2880,
              height: 1800,
              srcset:
                '/work/manzil/screen-unstack-1440.webp 1440w, /work/manzil/screen-unstack.webp 2880w',
            },
            {
              src: '/work/manzil/screen-build.webp',
              alt: 'Website: the stack builder, with storeys and colours to choose',
              width: 2880,
              height: 1800,
              srcset:
                '/work/manzil/screen-build-1440.webp 1440w, /work/manzil/screen-build.webp 2880w',
            },
          ],
        },
        {
          label: 'LUNCH',
          title: 'The fifth dish is the lid',
          body: [
            'There is no stock photography. The food, the terrazzo and the window light were all made for this project.',
          ],
          layout: 'full',
          images: [
            {
              src: '/work/manzil/screen-lunch.webp',
              alt: 'Website: five open dishes seen from above',
              width: 2880,
              height: 1800,
              srcset:
                '/work/manzil/screen-lunch-1440.webp 1440w, /work/manzil/screen-lunch.webp 2880w',
            },
          ],
        },
      ],
      phones: {
        title: 'On a phone',
        images: [
          {
            src: '/work/manzil/phone-hero.webp',
            alt: 'Phone: hero',
            caption: 'Hero',
            width: 1170,
            height: 2532,
          },
          {
            src: '/work/manzil/phone-unstack.webp',
            alt: 'Phone: the carrier comes apart',
            caption: 'Unstack',
            width: 1170,
            height: 2532,
          },
          {
            src: '/work/manzil/phone-floor.webp',
            alt: 'Phone: storey three',
            caption: 'Storeys',
            width: 1170,
            height: 2532,
          },
          {
            src: '/work/manzil/phone-lunch.webp',
            alt: 'Phone: lunch from above',
            caption: 'Lunch',
            width: 1170,
            height: 2532,
          },
          {
            src: '/work/manzil/phone-build.webp',
            alt: 'Phone: stack builder',
            caption: 'Build your own',
            width: 1170,
            height: 2532,
          },
        ],
      },
      palette: [
        ['Limewash pink', '#EDB2A4'],
        ['Dado green', '#1D5A49'],
        ['Postbox red', '#B32E22'],
        ['Haldi yellow', '#EDA515'],
        ['Shutter blue', '#8FC3D9'],
        ['Milk', '#F3E6CF'],
      ],
      disclaimer: 'Self-initiated concept by RASH Studio. Not commissioned, and not for sale.',
      seo: {
        title: 'Manzil · RASH Studio',
        description:
          'A stacking lunch carrier designed as a small building. A self-initiated concept by RASH Studio: product, identity, packaging, 3D imagery and website.',
        ogImage: '/og-manzil.jpg',
      },
    },
    jal: {
      slug: 'jal',
      title: 'Jal',
      year: '2026',
      liveUrl: '/concepts/jal/',
      homeCard: {
        year: '2026',
        middle: 'BRAND + INTERACTIVE',
        right: 'SELF-INITIATED CONCEPT',
        title: 'JAL',
        barBackground: '#0C0B0A',
        barText: '#ECE7DC',
      },
      workCard: {
        meta: '2026 · CONCEPT · BRAND + WEBGL',
        line: 'A paper mill whose logo only shows when you hold it to the light',
      },
      cover: {
        alt: 'A glowing sheet of handmade paper with the word jal as a watermark',
        width: 2880,
        height: 1370,
        src: '/work/jal/cover-2880x1370.jpg',
        srcset:
          '/work/jal/cover-1280.webp 1280w, /work/jal/cover-1920.webp 1920w, /work/jal/cover-2880.webp 2880w',
      },
      hero: {
        desktop: {
          src: '/work/jal/hero.webp',
          alt: 'The word jal bent from brass wire on a papermaking mould',
          width: 2880,
          height: 1620,
          srcset: '/work/jal/hero-1440.webp 1440w, /work/jal/hero.webp 2880w',
        },
        mobile: {
          src: '/work/jal/hero-mobile.webp',
          width: 960,
          height: 1280,
          media: '(max-width: 767px), (orientation: portrait)',
        },
        titleColor: '#ECE7DC',
        backgroundFallback: '#0C0B0A',
      },
      tagline: 'IDENTITY · LETTERING · WEBGL',
      intro: 'A paper mill that signs its work where you can’t see it.',
      description:
        'We made the name, the wire alphabet, the pictures and a website that behaves like a sheet of paper.',
      facts: [
        { label: 'Type', value: 'Self-initiated concept' },
        { label: 'Scope', value: 'Naming, identity, lettering, 3D imagery, website' },
        { label: 'Built with', value: 'Hand-written WebGL, Blender' },
        { label: 'Year', value: '2026' },
      ],
      sections: [
        {
          label: 'THE IDEA',
          title: 'The logo is an absence',
          body: [
            'In Nepali, jal is water and jāl is a net. Paper is what stays behind when water runs through a net.',
            'Mills have long signed sheets with a watermark: a wire stitched to the net, so less fibre settles there. So the page opens almost blank, and the name only appears when light comes through it.',
          ],
          layout: 'compare',
          compareHint: 'Drag to light the sheet',
          images: [
            {
              src: '/work/jal/screen-day.webp',
              alt: 'The home page by daylight: an almost blank sheet of paper',
              width: 2880,
              height: 1800,
              srcset:
                '/work/jal/screen-day-1440.webp 1440w, /work/jal/screen-day.webp 2880w',
            },
            {
              src: '/work/jal/screen-lit.webp',
              alt: 'The same page with a lamp behind it: the word jal glows in the sheet',
              width: 2880,
              height: 1800,
              srcset:
                '/work/jal/screen-lit-1440.webp 1440w, /work/jal/screen-lit.webp 2880w',
            },
          ],
        },
        {
          label: 'LETTERING',
          title: 'An alphabet you could bend',
          body: [
            'The wordmark is one unbroken wire, with a ring for the dot. We then drew a full single-line alphabet to the same rule: one weight, round turns, no shapes that wire can’t make.',
          ],
          layout: 'full',
          imageBackground: '#C9CDCB',
          images: [
            {
              src: '/work/jal/alphabet.svg',
              alt: 'The single-line wire alphabet: a to z, numerals and ampersand',
              width: 1600,
              height: 1085,
            },
          ],
        },
        {
          label: 'WEBGL',
          title: 'Paper, not a picture of paper',
          body: [
            'Each sheet is calculated live. Fibres, wire lines and the watermark make one map of thickness. By day we light its surface from the side. By lamp we work out how much light survives the trip through.',
            'That is why the weights behave. Slide two thin sheets together on the light table and they darken like a thicker one.',
          ],
          layout: 'full',
          images: [
            {
              src: '/work/jal/screen-table.webp',
              alt: 'Website: four sheets of different weight overlapping on a light table',
              width: 2880,
              height: 1800,
              srcset:
                '/work/jal/screen-table-1440.webp 1440w, /work/jal/screen-table.webp 2880w',
            },
          ],
        },
        {
          label: 'INTERACTION',
          title: 'Set your own mark',
          body: [
            'Type a word and it is bent in wire and set into the sheet. Choose the weight, the dye and how much light comes through.',
          ],
          layout: 'full',
          images: [
            {
              src: '/work/jal/screen-make.webp',
              alt: 'Website: the watermark maker with the word kathmandu in an indigo sheet',
              width: 2880,
              height: 1800,
              srcset:
                '/work/jal/screen-make-1440.webp 1440w, /work/jal/screen-make.webp 2880w',
            },
          ],
        },
        {
          label: 'ART DIRECTION',
          title: 'One light source for everything',
          body: [
            'The brand has two states: cool grey daylight and amber lamplight. The 3D scenes follow the same rule, so the sheets on the hillside glow because the sun is behind them.',
          ],
          layout: 'full',
          images: [
            {
              src: '/work/jal/field.webp',
              alt: 'Sheets drying on frames on a hillside, lit from behind at dawn',
              width: 2880,
              height: 1440,
              srcset: '/work/jal/field-1440.webp 1440w, /work/jal/field.webp 2880w',
            },
          ],
        },
      ],
      phones: {
        title: 'On a phone',
        images: [
          {
            src: '/work/jal/phone-day.webp',
            alt: 'Phone: the page by daylight',
            caption: 'Daylight',
            width: 1170,
            height: 2532,
          },
          {
            src: '/work/jal/phone-lit.webp',
            alt: 'Phone: the watermark lit',
            caption: 'Lamplight',
            width: 1170,
            height: 2532,
          },
          {
            src: '/work/jal/phone-table.webp',
            alt: 'Phone: light table',
            caption: 'Weights',
            width: 1170,
            height: 2532,
          },
          {
            src: '/work/jal/phone-make.webp',
            alt: 'Phone: watermark maker',
            caption: 'Set your mark',
            width: 1170,
            height: 2532,
          },
        ],
      },
      palette: [
        ['Daylight', '#C9CDCB'],
        ['Sheet', '#E7E6E0'],
        ['Ink', '#1D2022'],
        ['Night', '#0C0B0A'],
        ['Lamplight', '#FFDF9F'],
      ],
      disclaimer: 'Self-initiated concept by RASH Studio. There is no mill, and nothing is for sale.',
      seo: {
        title: 'Jal · RASH Studio',
        description:
          'A lokta paper mill whose identity is a watermark. A self-initiated concept by RASH Studio: naming, lettering, 3D imagery and a hand-written WebGL website.',
        ogImage: '/og-jal.jpg',
      },
    },
    ukalo: {
      slug: 'ukalo',
      title: 'Ukalo',
      year: '2026',
      liveUrl: '/concepts/ukalo/',
      homeCard: {
        year: '2026',
        middle: 'BRAND + INTERACTIVE',
        right: 'SELF-INITIATED CONCEPT',
        title: 'UKALO',
        barBackground: '#13296F',
        barText: '#F5F8F9',
      },
      workCard: {
        meta: '2026 · CONCEPT · BRAND + WEBGL',
        line: 'A trek booking site that starts with how high you want to go',
      },
      cover: {
        alt: 'Trail signs with large height numerals on a striped post, between a contour map and a photograph of Everest',
        width: 2880,
        height: 1370,
        src: '/work/ukalo/cover-2880x1370.jpg',
        srcset:
          '/work/ukalo/cover-1280.webp 1280w, /work/ukalo/cover-1920.webp 1920w, /work/ukalo/cover-2880.webp 2880w',
      },
      hero: {
        desktop: {
          src: '/work/ukalo/hero.webp',
          alt: 'Trail signs on a striped post where a lime field meets a photograph of Everest',
          width: 2880,
          height: 1620,
          srcset: '/work/ukalo/hero-1440.webp 1440w, /work/ukalo/hero.webp 2880w',
        },
        mobile: {
          media: '(max-width: 767px), (orientation: portrait)',
          src: '/work/ukalo/hero-mobile.webp',
          width: 1170,
          height: 2400,
        },
        titleColor: '#13296F',
        backgroundFallback: '#D3E35A',
      },
      tagline: 'IDENTITY · MAPPING · WEBGL',
      intro: 'A trek booking site that starts with altitude.',
      description:
        'We made the name, the identity, a live map of the real Himalaya, and four itineraries checked against altitude guidance.',
      facts: [
        { label: 'Type', value: 'Self-initiated concept' },
        { label: 'Scope', value: 'Naming, identity, mapping, trail signs, website' },
        { label: 'Built with', value: 'Hand-written WebGL, open elevation data' },
        { label: 'Year', value: '2026' },
      ],
      sections: [
        {
          label: 'THE IDEA',
          title: 'Height decides the trip',
          body: [
            'Trek sites tend to sell the photograph. But how high you sleep decides how many days you need, which months work and how your body copes. So the first question here is a height.',
            'Pull the ruler up and colour floods the valleys to that level. When it reaches a trek’s high point, that trek is yours to plan.',
          ],
          layout: 'full',
          images: [
            {
              src: '/work/ukalo/screen-home.webp',
              alt: 'Website: a height ruler at 5,364 metres beside a map of the Khumbu valley, coloured lime up to that height',
              width: 2880,
              height: 1800,
              srcset:
                '/work/ukalo/screen-home-1440.webp 1440w, /work/ukalo/screen-home.webp 2880w',
            },
          ],
        },
        {
          label: 'PHOTOGRAPHY',
          title: 'Then you see the place',
          body: [
            'The map asks the question and a photograph answers it. Choose a trek and the opening picture changes to that mountain. As you read the itinerary, the day’s photo changes with you.',
            'Each picture shows the place it names. Days with no good photograph go without one. One colour treatment holds 33 photographs by 21 people together.',
          ],
          layout: 'full',
          images: [
            {
              src: '/work/ukalo/screen-photo.webp',
              alt: 'Website: a walker on a boulder facing Annapurna South, with a sign naming the view',
              width: 2880,
              height: 1800,
              srcset:
                '/work/ukalo/screen-photo-1440.webp 1440w, /work/ukalo/screen-photo.webp 2880w',
            },
          ],
        },
        {
          label: 'MAPPING',
          title: 'The terrain is real',
          body: [
            'The map holds measured elevation for four regions and draws contours, shading and colour live, so any height can be the waterline. Trails are traced over the terrain between stops, and some stops are placed approximately.',
          ],
          layout: 'full',
          images: [
            {
              src: '/work/ukalo/map.webp',
              alt: 'Map of the Langtang valley, lime below 4,980 metres and pale above, with the trail in red',
              width: 2880,
              height: 1800,
              srcset:
                '/work/ukalo/map-1440.webp 1440w, /work/ukalo/map.webp 2880w',
            },
          ],
        },
        {
          label: 'PACING',
          title: 'Paced by a rule, not a brochure',
          body: [
            'Medical guidance suggests sleeping no more than 500 m higher each night above 3,000 m, with a rest day for every 1,000 m gained. We planned all four treks inside those limits, and an automatic check fails if an edit breaks them.',
          ],
          layout: 'full',
          images: [
            {
              src: '/work/ukalo/screen-day.webp',
              alt: 'Website: day by day itinerary beside a map and a photo of Ama Dablam that follow it',
              width: 2880,
              height: 1800,
              srcset:
                '/work/ukalo/screen-day-1440.webp 1440w, /work/ukalo/screen-day.webp 2880w',
            },
          ],
        },
        {
          label: 'LODGES',
          title: 'Rooms get simpler as you climb',
          body: [
            'Instead of a hotel list, every night on the trek is a small floor plan hung at its own height. Choose Comfort and private bathrooms appear in lime, but only in villages where trekking guides report them.',
          ],
          layout: 'full',
          images: [
            {
              src: '/work/ukalo/screen-stay.webp',
              alt: 'Website: nine lodge room plans rising from 2,610 to 5,164 metres, the highest three without a private bathroom',
              width: 2880,
              height: 1710,
              srcset:
                '/work/ukalo/screen-stay-1440.webp 1440w, /work/ukalo/screen-stay.webp 2880w',
            },
          ],
        },
        {
          label: 'IDENTITY',
          title: 'Paint on a rock',
          body: [
            'The red and white stripe comes from painted trail marks. It is the ruler’s pointer, the edge of the trek pass and the signpost.',
            'Everything else is a survey map’s economy: one blue ink, one lime for ground you can reach, red for where you are.',
          ],
          layout: 'full',
          images: [
            {
              src: '/work/ukalo/signs.webp',
              alt: 'Concept trail signs with heights in large numerals, and a folded Khumbu trail map',
              width: 2880,
              height: 1800,
              srcset:
                '/work/ukalo/signs-1440.webp 1440w, /work/ukalo/signs.webp 2880w',
            },
          ],
        },
        {
          label: 'BOOKING',
          title: 'A pass with the climb on it',
          body: [
            'Lodges, guide, porter, hotel nights and gear add up in one place. The result is a trek pass that carries the profile of your own climb. It is a demo, and nothing is booked or charged.',
          ],
          layout: 'full',
          images: [
            {
              src: '/work/ukalo/screen-book.webp',
              alt: 'Website: the booking form and a trek pass with a red and white striped edge',
              width: 2880,
              height: 2800,
              srcset:
                '/work/ukalo/screen-book-1440.webp 1440w, /work/ukalo/screen-book.webp 2880w',
            },
          ],
        },
      ],
      phones: {
        title: 'On a phone',
        images: [
          {
            src: '/work/ukalo/phone-hero.webp',
            alt: 'Phone: choosing a height',
            caption: 'Choose a height',
            width: 1170,
            height: 2532,
          },
          {
            src: '/work/ukalo/phone-day.webp',
            alt: 'Phone: day four of the Everest trek, with its photo',
            caption: 'Day by day',
            width: 1170,
            height: 2532,
          },
          {
            src: '/work/ukalo/phone-stay.webp',
            alt: 'Phone: lodge rooms by height',
            caption: 'Lodges',
            width: 1170,
            height: 2532,
          },
          {
            src: '/work/ukalo/phone-book.webp',
            alt: 'Phone: the trek pass',
            caption: 'Trek pass',
            width: 1170,
            height: 2532,
          },
        ],
      },
      palette: [
        ['Snow', '#F5F8F9'],
        ['Ink blue', '#13296F'],
        ['Valley lime', '#D3E35A'],
        ['Trail red', '#D42713'],
        ['High ground', '#C9D2EC'],
      ],
      disclaimer:
        'Self-initiated concept by RASH Studio. Ukalo is not a trekking agency and takes no bookings. Terrain: Mapzen terrain tiles; SRTM and GMTED2010 courtesy of the U.S. Geological Survey. Photos via Wikimedia Commons, cropped and toned: Everest and Khumbu Glacier by Vyacheslav Argenberg (CC BY 4.0), Tengboche Monastery gate by Faj2323 (CC BY-SA 4.0), Annapurna Base Camp by Arto Marttinen (CC0).',
      credits: [
        {
          work: 'Everest, Nuptse, Khumbu Glacier, Nepal, Himalayas',
          by: 'Vyacheslav Argenberg',
          source:
            'https://commons.wikimedia.org/wiki/File:Everest,_Nuptse,_Khumbu_Glacier,_Nepal,_Himalayas.jpg',
          licence: 'CC BY 4.0',
          licenceUrl: 'https://creativecommons.org/licenses/by/4.0',
        },
        {
          work: 'Annapurna Base Camp, Ghandruk, Nepal (Unsplash)',
          by: 'Arto Marttinen wandervisions',
          source:
            'https://commons.wikimedia.org/wiki/File:Annapurna_Base_Camp,_Ghandruk,_Nepal_(Unsplash).jpg',
          licence: 'CC0',
          licenceUrl: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en',
        },
        {
          work: 'Entrance to Tengboche Monastery',
          by: 'Faj2323',
          source:
            'https://commons.wikimedia.org/wiki/File:Entrance_to_Tengboche_Monastery.jpg',
          licence: 'CC BY-SA 4.0',
          licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
        },
      ],
      seo: {
        title: 'Ukalo · RASH Studio',
        description:
          'Treks in Nepal, chosen by altitude. A self-initiated concept by RASH Studio: naming, identity, trail signs and a website with a live map of the real terrain.',
        ogImage: '/og-ukalo.jpg',
      },
    },
  } as Record<'manzil' | 'jal' | 'ukalo', ConceptCaseStudyData>,
};
