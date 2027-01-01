export interface ShowcaseItem {
  id: string;
  code: string;
  filterKey: 'SaaS' | 'Portfolios' | 'Websites';
  category: string;
  quoteCategory: string;
  title: string;
  previewUrl: string;
  liveUrl: string;
  previewImage: string;
  description: string;
  metrics: string[];
  features: string[];
  visible?: boolean;
}

export const SHOWCASE_FILTERS = ['All', 'SaaS', 'Portfolios', 'Websites'] as const;

export const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: 'sattva',
    code: '01',
    filterKey: 'Portfolios',
    category: 'Dynamic CMS & Portfolio',
    quoteCategory: 'Dynamic CMS & Portfolio',
    title: 'Sattva Design Studio — Architecture & Interiors',
    previewUrl: 'sattvadesignstudio.vercel.app',
    liveUrl: 'https://sattvadesignstudio.vercel.app/',
    previewImage: '/previews/sattva.png',
    description:
      'Architecture and interior design practice in Surat, Gujarat crafting quiet residences, workspaces, and sanctuaries with curated visual galleries.',
    metrics: ['Architecture Portfolio', 'Live Site'],
    features: ['Curated Galleries', 'Studio Story', 'Client Inquiries'],
  },
  {
    id: 'hype-social',
    code: '02',
    filterKey: 'Websites',
    category: 'Showcase & Corporate Website',
    quoteCategory: 'Showcase & Contact Website',
    title: 'The Hype Social — Digital Marketing Agency',
    previewUrl: 'thehypesocial.com',
    liveUrl: 'https://thehypesocial.com/',
    previewImage: '/previews/hype-social.png',
    description:
      'Creative and performance digital marketing agency in Surat, Gujarat offering social media management, Reels content, Meta Ads, branding & SEO.',
    metrics: ['Agency Website', 'Live Site'],
    features: ['Brand Showcase', 'Service Architecture', 'SEO & Lead Capture'],
  },
  {
    id: 'gym-os',
    code: '03',
    filterKey: 'SaaS',
    category: 'Custom Web App / SaaS',
    quoteCategory: 'Custom Web App / SaaS',
    title: 'GYM OS — Gym Management SaaS',
    previewUrl: 'thegymsaas.vercel.app',
    liveUrl: 'https://thegymsaas.vercel.app/',
    previewImage: '/previews/gym-os.png',
    description:
      'Your Gym. Your Business. Under Control. Complete fitness club SaaS for managing memberships, renewals, trainer schedules, and daily operations.',
    metrics: ['SaaS Platform', 'Live App'],
    features: ['Member Plans', 'Renewal Tracking', 'Operations Dashboard'],
  },
  {
    id: 'cafesync',
    code: '04',
    filterKey: 'SaaS',
    category: 'Custom Web App / SaaS',
    quoteCategory: 'Custom Web App / SaaS',
    title: 'CafeSync — Management & POS Suite',
    previewUrl: 'cafe-manager-saas.vercel.app',
    liveUrl: 'https://cafe-manager-saas.vercel.app/',
    previewImage: '/previews/cafesync.png',
    description:
      'Enterprise Indian cafe management, GST invoicing, Kitchen Display System (KDS), and Point of Sale system built for fast table & order turnover.',
    metrics: ['SaaS & POS', 'Live App'],
    features: ['GST Invoicing', 'Kitchen Display (KDS)', 'Point of Sale'],
  },
];
