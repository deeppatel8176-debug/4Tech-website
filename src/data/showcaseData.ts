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
    previewUrl: 'www.sattvadesignstudio.com',
    liveUrl: 'https://www.sattvadesignstudio.com/',
    previewImage: '/previews/sattva.png?v=2',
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
    previewImage: '/previews/hype-social.png?v=2',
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
    previewImage: '/previews/gym-os.png?v=2',
    description:
      'Run your gym in one place. Complete fitness club SaaS for managing members & plans, daily QR check-ins, and INR billing receipts from a clean front desk.',
    metrics: ['SaaS Platform', 'Live App'],
    features: ['Members & Plans', 'Daily QR Check-ins', 'INR PDF Receipts'],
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
    previewImage: '/previews/cafesync.png?v=2',
    description:
      'Simple POS & kitchen billing built for everyday cafes—manage floor tables, split orders between coffee bar & kitchen, and print GST receipts.',
    metrics: ['SaaS & POS', 'Live App'],
    features: ['Floor Table POS', 'Bar & Kitchen KOTs', 'Thermal GST Bills'],
  },
];
