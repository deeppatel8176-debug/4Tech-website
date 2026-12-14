export interface ShowcaseItem {
  id: string;
  code: string;
  filterKey: 'SaaS' | 'Portfolios' | 'Websites';
  category: string;
  quoteCategory: string;
  title: string;
  previewUrl: string;
  liveUrl: string;
  description: string;
  metrics: string[];
  features: string[];
  layout: 'gym' | 'cafe' | 'sattva' | 'hype';
}

export const SHOWCASE_FILTERS = ['All', 'SaaS', 'Portfolios', 'Websites'] as const;

export const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: 'gym-os',
    code: '01',
    filterKey: 'SaaS',
    category: 'Custom Web App / SaaS',
    quoteCategory: 'Custom Web App / SaaS',
    title: 'GYM OS — Gym Management SaaS',
    previewUrl: 'thegymsaas.vercel.app',
    liveUrl: 'https://thegymsaas.vercel.app/',
    description:
      'Your Gym. Your Business. Under Control. Complete fitness club SaaS for managing memberships, renewals, trainer schedules, and daily operations.',
    metrics: ['SaaS Platform', 'Live App'],
    features: ['Member Plans', 'Renewal Tracking', 'Operations Dashboard'],
    layout: 'gym',
  },
  {
    id: 'cafesync',
    code: '02',
    filterKey: 'SaaS',
    category: 'Custom Web App / SaaS',
    quoteCategory: 'Custom Web App / SaaS',
    title: 'CafeSync — Management & POS Suite',
    previewUrl: 'cafe-manager-saas.vercel.app',
    liveUrl: 'https://cafe-manager-saas.vercel.app/',
    description:
      'Enterprise Indian cafe management, GST invoicing, Kitchen Display System (KDS), and Point of Sale system built for fast table & order turnover.',
    metrics: ['SaaS & POS', 'Live App'],
    features: ['GST Invoicing', 'Kitchen Display (KDS)', 'Point of Sale'],
    layout: 'cafe',
  },
  {
    id: 'sattva',
    code: '03',
    filterKey: 'Portfolios',
    category: 'Dynamic CMS & Portfolio',
    quoteCategory: 'Dynamic CMS & Portfolio',
    title: 'Sattva Design Studio — Architecture & Interiors',
    previewUrl: 'sattvadesignstudio.vercel.app',
    liveUrl: 'https://sattvadesignstudio.vercel.app/',
    description:
      'Architecture and interior design practice in Surat, Gujarat crafting quiet residences, workspaces, and sanctuaries with curated visual galleries.',
    metrics: ['Architecture Portfolio', 'Live Site'],
    features: ['Curated Galleries', 'Studio Story', 'Client Inquiries'],
    layout: 'sattva',
  },
  {
    id: 'hype-social',
    code: '04',
    filterKey: 'Websites',
    category: 'Showcase & Corporate Website',
    quoteCategory: 'Showcase & Contact Website',
    title: 'The Hype Social — Digital Marketing Agency',
    previewUrl: 'thehypesocial.com',
    liveUrl: 'https://thehypesocial.com/',
    description:
      'Creative and performance digital marketing agency in Surat, Gujarat offering social media management, Reels content, Meta Ads, branding & SEO.',
    metrics: ['Agency Website', 'Live Site'],
    features: ['Brand Showcase', 'Service Architecture', 'SEO & Lead Capture'],
    layout: 'hype',
  },
];
