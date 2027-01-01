export type CategoryId =
  | 'showcase'
  | 'cms-portfolio'
  | 'ecommerce'
  | 'booking'
  | 'saas'
  | 'mobile';

export interface CategoryBlueprint {
  id: CategoryId;
  code: string;
  name: string;
  shortName: string;
  timeline: string;
}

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

export function resolveCategoryBlueprint(value?: string): CategoryBlueprint {
  if (!value) {
    return CATEGORY_BLUEPRINTS[0];
  }

  const normalized = value.trim().toLowerCase();
  const targetId = CATEGORY_ALIASES[normalized];

  return (
    CATEGORY_BLUEPRINTS.find(
      (c) =>
        c.id === (targetId ?? normalized) ||
        c.name.toLowerCase() === normalized ||
        c.shortName.toLowerCase() === normalized
    ) ?? CATEGORY_BLUEPRINTS[0]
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
