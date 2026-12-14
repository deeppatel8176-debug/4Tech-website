export interface ShowcaseItem {
  id: string;
  code: string;
  filterKey: 'Websites' | 'Mobile Apps' | 'SaaS' | 'Portfolios' | 'E-Commerce' | 'Booking';
  category: string;
  quoteCategory: string;
  title: string;
  previewUrl: string;
  description: string;
  metrics: string[];
  features: string[];
  accentBg: string;
  layout: 'saas' | 'mobile' | 'portfolio' | 'ecommerce' | 'booking' | 'corporate';
}

export const SHOWCASE_FILTERS = [
  'All',
  'Websites',
  'Mobile Apps',
  'SaaS',
  'Portfolios',
  'E-Commerce',
  'Booking',
] as const;

export const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: 'finpulse',
    code: '01',
    filterKey: 'SaaS',
    category: 'Custom Web App / SaaS',
    quoteCategory: 'Custom Web App / SaaS',
    title: 'FinPulse B2B Billing & Client Portal',
    previewUrl: 'app.finpulse.io',
    description:
      'Multi-tenant SaaS dashboard featuring role-based team permissions, automated recurring invoicing, and real-time revenue analytics.',
    metrics: ['SaaS Platform', '99.98% Uptime'],
    features: ['Role-Based Auth', 'Analytics Dashboard', 'Subscription Billing'],
    accentBg: 'from-[#1638FF] to-[#0B22B8]',
    layout: 'saas',
  },
  {
    id: 'kinetix',
    code: '02',
    filterKey: 'Portfolios',
    category: 'Dynamic CMS & Portfolio',
    quoteCategory: 'Dynamic CMS & Portfolio',
    title: 'Kinetix Architecture & Design Studio',
    previewUrl: 'kinetix.studio',
    description:
      'High-resolution architectural portfolio with an integrated admin editor, instant project publishing, and smooth gallery filtering.',
    metrics: ['Dynamic CMS', '100 Lighthouse'],
    features: ['Admin Content Editor', 'HD Media Galleries', 'Instant Publishing'],
    accentBg: 'from-neutral-900 to-neutral-800',
    layout: 'portfolio',
  },
  {
    id: 'veloce',
    code: '03',
    filterKey: 'E-Commerce',
    category: 'E-Commerce Storefront',
    quoteCategory: 'E-Commerce Storefront',
    title: 'Veloce D2C Apparel & Gear Store',
    previewUrl: 'veloce.shop',
    description:
      'Conversion-focused online storefront with size/color variant selectors, persistent cart, live stock tracking, and instant order receipts.',
    metrics: ['Online Store', 'Auto Inventory'],
    features: ['Variant Selectors', 'Secure Checkout', 'Order Management'],
    accentBg: 'from-[#1638FF] to-[#294DFF]',
    layout: 'ecommerce',
  },
  {
    id: 'swiftcare',
    code: '04',
    filterKey: 'Mobile Apps',
    category: 'Mobile Application',
    quoteCategory: 'Mobile Application (iOS & Android)',
    title: 'SwiftCare Patient & Telehealth App',
    previewUrl: 'swiftcare.app',
    description:
      'Cross-platform iOS & Android mobile app with instant doctor discovery, live appointment slots, digital prescriptions, and push alerts.',
    metrics: ['iOS & Android', 'Push Alerts'],
    features: ['60fps Native UI', 'Live Slot Sync', 'In-App Notifications'],
    accentBg: 'from-[#0F29CC] to-[#1638FF]',
    layout: 'mobile',
  },
  {
    id: 'aurasalon',
    code: '05',
    filterKey: 'Booking',
    category: 'Booking & Service Portal',
    quoteCategory: 'Booking & Service Portal',
    title: 'Aura Wellness & Studio Booking',
    previewUrl: 'book.aurastudio.co',
    description:
      'Automated appointment platform with staff availability rules, calendar syncing, 24-hour reminders, and optional deposit checkout.',
    metrics: ['Live Scheduling', 'Zero Double-Book'],
    features: ['Slot Locking', 'Calendar Sync', 'Automated Reminders'],
    accentBg: 'from-neutral-950 to-[#1638FF]',
    layout: 'booking',
  },
  {
    id: 'apexfirm',
    code: '06',
    filterKey: 'Websites',
    category: 'Showcase & Corporate Website',
    quoteCategory: 'Showcase & Contact Website',
    title: 'Apex Advisory & Consulting Group',
    previewUrl: 'apexadvisory.com',
    description:
      'Fast, high-trust corporate presence engineered for lead capture, SEO visibility, and instant inquiry routing to the sales team.',
    metrics: ['Corporate Web', 'SEO Optimized'],
    features: ['Lead Capture', 'Mobile-First UI', 'Fast Global Load'],
    accentBg: 'from-[#1638FF] to-neutral-900',
    layout: 'corporate',
  },
];
