export type CategoryId =
  | 'showcase'
  | 'cms-portfolio'
  | 'ecommerce'
  | 'booking'
  | 'saas'
  | 'mobile';

export type ServiceIconKey =
  | 'globe'
  | 'smartphone'
  | 'cpu'
  | 'layers'
  | 'shopping-bag'
  | 'calendar'
  | 'code'
  | 'rocket';

export interface ServiceItem {
  id: string;
  code: string;
  categoryId: CategoryId;
  iconKey: ServiceIconKey;
  title: string;
  timeline: string;
  description: string;
  visible: boolean;
}

export interface CategoryBlueprint {
  id: CategoryId;
  code: string;
  name: string;
  shortName: string;
  timeline: string;
}

export type ServiceCategoryTab = 'tech' | 'marketing' | 'creative';

export interface ExtraServiceCard {
  id: string;
  code: string;
  iconKey:
    | 'instagram'
    | 'search'
    | 'megaphone'
    | 'clapperboard'
    | 'film'
    | 'palette'
    | 'sparkles';
  title: string;
  badge: string;
  description: string;
}

export const MARKETING_SERVICE_CARDS: ExtraServiceCard[] = [
  {
    id: 'mkt-instagram',
    code: '01',
    iconKey: 'instagram',
    title: 'Instagram Growth',
    badge: 'Hype Social',
    description:
      'Profile optimization, content strategy, and consistent posting to grow your reach and build real audience trust.',
  },
  {
    id: 'mkt-seo-ads',
    code: '02',
    iconKey: 'search',
    title: 'SEO & Paid Ads',
    badge: 'Hype Social',
    description:
      'Search ranking optimization and targeted ad campaigns designed to bring qualified traffic and steady leads.',
  },
  {
    id: 'mkt-social-media',
    code: '03',
    iconKey: 'megaphone',
    title: 'Social Media Management',
    badge: 'Hype Social',
    description:
      'End-to-end social calendar planning, captions, and monthly performance reporting under one clear workflow.',
  },
];

export const CREATIVE_SERVICE_CARDS: ExtraServiceCard[] = [
  {
    id: 'crt-video-editing',
    code: '01',
    iconKey: 'clapperboard',
    title: 'Video Editing',
    badge: 'Creative',
    description:
      'Clean, high-retention edits with pacing, sound design, and motion graphics for YouTube, promos, and brand films.',
  },
  {
    id: 'crt-reels',
    code: '02',
    iconKey: 'film',
    title: 'Reels & Short-Form',
    badge: 'Creative',
    description:
      'Scroll-stopping Instagram Reels and Shorts crafted with sharp hooks, dynamic captions, and trending transitions.',
  },
  {
    id: 'crt-graphic-design',
    code: '03',
    iconKey: 'palette',
    title: 'Graphic Design',
    badge: 'Creative',
    description:
      'Social media posts, ad creatives, thumbnails, and pitch decks tailored to match your brand look and feel.',
  },
  {
    id: 'crt-branding',
    code: '04',
    iconKey: 'sparkles',
    title: 'Brand Identity',
    badge: 'Creative',
    description:
      'Cohesive logos, color systems, and typography guidelines that make your business instantly recognizable.',
  },
];

export const DEFAULT_SERVICE_CARDS: ServiceItem[] = [
  {
    id: 'track-showcase',
    code: '01',
    categoryId: 'showcase',
    iconKey: 'globe',
    title: 'Showcase & Corporate Websites',
    timeline: '5–7 Days',
    description:
      'High-converting brand websites for agencies, firms, and consultants built for speed, SEO visibility, and reliable lead capture.',
    visible: true,
  },
  {
    id: 'track-mobile',
    code: '02',
    categoryId: 'mobile',
    iconKey: 'smartphone',
    title: 'Mobile Applications (iOS & Android)',
    timeline: '14–25+ Days',
    description:
      'Cross-platform mobile apps with 60fps native navigation, real-time sync, push notifications, and full App Store & Play Store launch.',
    visible: true,
  },
  {
    id: 'track-saas',
    code: '03',
    categoryId: 'saas',
    iconKey: 'cpu',
    title: 'Custom Web Apps & SaaS',
    timeline: '21–30+ Days',
    description:
      'Multi-tenant software platforms, client portals, and internal dashboards with role-based access control and subscription billing.',
    visible: true,
  },
  {
    id: 'track-cms',
    code: '04',
    categoryId: 'cms-portfolio',
    iconKey: 'layers',
    title: 'Dynamic CMS & Portfolios',
    timeline: '7–10 Days',
    description:
      'Architects, studios, and media brands get a protected admin editor and instant content publishing without touching code.',
    visible: true,
  },
  {
    id: 'track-ecommerce',
    code: '05',
    categoryId: 'ecommerce',
    iconKey: 'shopping-bag',
    title: 'E-Commerce Storefronts',
    timeline: '12–18 Days',
    description:
      'Full D2C & digital product stores with variant inventory, persistent carts, secure online checkout, and automated order receipts.',
    visible: true,
  },
  {
    id: 'track-booking',
    code: '06',
    categoryId: 'booking',
    iconKey: 'calendar',
    title: 'Booking & Service Portals',
    timeline: '10–14 Days',
    description:
      'Real-time slot locking, calendar sync, automated email & WhatsApp reminders, and optional advance payments for clinics, salons, and coaches.',
    visible: true,
  },
];

export const CATEGORY_BLUEPRINTS: CategoryBlueprint[] = [
  {
    id: 'showcase',
    code: '01',
    name: 'Showcase & Contact Website',
    shortName: 'Showcase & Contact',
    timeline: '5–7 Days',
  },
  {
    id: 'cms-portfolio',
    code: '02',
    name: 'Dynamic CMS & Portfolio',
    shortName: 'Dynamic CMS & Portfolio',
    timeline: '7–10 Days',
  },
  {
    id: 'ecommerce',
    code: '03',
    name: 'E-Commerce Storefront',
    shortName: 'E-Commerce Storefront',
    timeline: '12–18 Days',
  },
  {
    id: 'booking',
    code: '04',
    name: 'Booking & Service Portal',
    shortName: 'Booking & Service Portal',
    timeline: '10–14 Days',
  },
  {
    id: 'saas',
    code: '05',
    name: 'Custom Web App / SaaS',
    shortName: 'Custom Web App / SaaS',
    timeline: '21–30+ Days',
  },
  {
    id: 'mobile',
    code: '06',
    name: 'Mobile Application (iOS & Android)',
    shortName: 'Mobile Apps',
    timeline: '14–25+ Days',
  },
];

const CATEGORY_ALIASES: Record<string, CategoryId> = {
  'showcase & corporate websites': 'showcase',
  'showcase & corporate website': 'showcase',
  'mobile applications (ios & android)': 'mobile',
  'mobile application': 'mobile',
  'custom web apps & saas': 'saas',
  'dynamic cms & portfolios': 'cms-portfolio',
  'e-commerce storefronts': 'ecommerce',
  'booking & service portals': 'booking',
};

export function resolveCategoryBlueprint(
  value?: string,
  categories: CategoryBlueprint[] = CATEGORY_BLUEPRINTS
): CategoryBlueprint {
  const pool = categories.length > 0 ? categories : CATEGORY_BLUEPRINTS;
  if (!value) {
    return pool[0];
  }

  const normalized = value.trim().toLowerCase();
  const targetId = CATEGORY_ALIASES[normalized];

  return (
    pool.find(
      (c) =>
        c.id === (targetId ?? normalized) ||
        c.name.toLowerCase() === normalized ||
        c.shortName.toLowerCase() === normalized
    ) ?? pool[0]
  );
}

export const OWNERSHIP_PROTOCOLS = [
  {
    code: '01',
    title: '100% Client Ownership',
    description:
      'Every website, mobile app, and SaaS platform we build belongs completely to your business—full source code, domain, and digital assets with zero agency lock-in.',
  },
  {
    code: '02',
    title: 'End-to-End Turnkey Delivery',
    description:
      'From UI/UX design and full-stack engineering to App Store launch and SEO setup, we handle the complete build so you can stay focused on growing your business.',
  },
  {
    code: '03',
    title: 'Built for Speed & Scale',
    description:
      'Every product ships production-ready with SSL security, mobile-first responsiveness, fast global load times, and reliable post-launch support.',
  },
];

export const SHOWCASE_PROJECTS = [
  {
    code: 'PRJ-01',
    category: 'Custom Web App / SaaS',
    title: 'FinPulse Multi-Tenant Billing Portal',
    description:
      'Role-based B2B client dashboard with secure multi-tenant data isolation, recurring subscription billing, and automated onboarding.',
    metrics: ['28 Days Delivery', '99.98% Uptime', 'Role-Based Access'],
    stack: ['Web App', 'Billing', 'Analytics', 'Auth'],
  },
  {
    code: 'PRJ-02',
    category: 'Mobile Application',
    title: 'SwiftCare Patient & Booking App',
    description:
      'Cross-platform iOS & Android mobile app with real-time appointment slot locking, calendar sync, and automated 24-hour reminders.',
    metrics: ['iOS & Android', 'Live Slot Sync', '22 Days Delivery'],
    stack: ['iOS', 'Android', 'Push Alerts', 'Booking'],
  },
  {
    code: 'PRJ-03',
    category: 'Dynamic CMS & Portfolio',
    title: 'Kinetix Architecture Studio',
    description:
      'High-resolution project showcase with a password-protected admin editor, optimized media galleries, and instant content publishing.',
    metrics: ['9 Days Delivery', 'Custom Admin CMS', '100 Lighthouse'],
    stack: ['Dynamic CMS', 'Portfolio', 'SEO', 'Fast CDN'],
  },
  {
    code: 'PRJ-04',
    category: 'E-Commerce Storefront',
    title: 'Veloce D2C Gear Store',
    description:
      'Full-featured storefront with size/color variant selectors, persistent cart, secure online checkout, and automated order receipts.',
    metrics: ['15 Days Delivery', 'Secure Checkout', 'Auto Inventory'],
    stack: ['Storefront', 'Inventory', 'Payments', 'Receipts'],
  },
];
