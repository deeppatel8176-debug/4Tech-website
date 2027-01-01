import { useState, useEffect, useCallback } from 'react';
import {
  CATEGORY_BLUEPRINTS,
  DEFAULT_SERVICE_CARDS,
  type CategoryBlueprint,
  type ServiceItem,
} from './blueprintData';
import { SHOWCASE_ITEMS, type ShowcaseItem } from './showcaseData';

export interface SiteSettings {
  heroBadge: string;
  heroSubtitle: string;
  promiseText: string;
  enquiryEmail: string;
  footerTagline: string;
}

export interface ProjectEnquiry {
  id: string;
  createdAt: string;
  name: string;
  email: string;
  company: string;
  category: string;
  brief: string;
  status: 'new' | 'reviewed' | 'replied';
  delivery: 'sent' | 'failed';
}

export interface SiteContentState {
  settings: SiteSettings;
  services: ServiceItem[];
  showcaseItems: ShowcaseItem[];
  categories: CategoryBlueprint[];
  enquiries: ProjectEnquiry[];
}

const STORAGE_KEY = '4tech-site-content-v1';
const SYNC_EVENT = '4tech-site-content-updated';

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  heroBadge: '// 4 TECH — DIGITAL PRODUCT STUDIO',
  heroSubtitle:
    '4 TECH designs and engineers high-converting websites, cross-platform mobile applications, dynamic portfolios, e-commerce stores, and custom SaaS platforms—built to grow your brand and scale your revenue.',
  promiseText:
    'Pixel-sharp design, clean engineering, and 100% ownership—built to convert visitors into paying customers.',
  enquiryEmail: '4techsupport.222@gmail.com',
  footerTagline: 'Websites • Mobile Apps • SaaS • Portfolios',
};

export function createDefaultSiteContent(): SiteContentState {
  return {
    settings: { ...DEFAULT_SITE_SETTINGS },
    services: DEFAULT_SERVICE_CARDS.map((s) => ({ ...s })),
    showcaseItems: SHOWCASE_ITEMS.map((item) => ({
      ...item,
      metrics: [...item.metrics],
      features: [...item.features],
      visible: item.visible ?? true,
    })),
    categories: CATEGORY_BLUEPRINTS.map((c) => ({ ...c })),
    enquiries: [],
  };
}

function normalizeSiteContent(raw: unknown): SiteContentState {
  const defaults = createDefaultSiteContent();
  if (!raw || typeof raw !== 'object') {
    return defaults;
  }

  const data = raw as Partial<SiteContentState>;

  const settings: SiteSettings = {
    heroBadge:
      typeof data.settings?.heroBadge === 'string' && data.settings.heroBadge.trim()
        ? data.settings.heroBadge
        : defaults.settings.heroBadge,
    heroSubtitle:
      typeof data.settings?.heroSubtitle === 'string' && data.settings.heroSubtitle.trim()
        ? data.settings.heroSubtitle
        : defaults.settings.heroSubtitle,
    promiseText:
      typeof data.settings?.promiseText === 'string' && data.settings.promiseText.trim()
        ? data.settings.promiseText
        : defaults.settings.promiseText,
    enquiryEmail:
      typeof data.settings?.enquiryEmail === 'string' && data.settings.enquiryEmail.trim()
        ? data.settings.enquiryEmail
        : defaults.settings.enquiryEmail,
    footerTagline:
      typeof data.settings?.footerTagline === 'string' && data.settings.footerTagline.trim()
        ? data.settings.footerTagline
        : defaults.settings.footerTagline,
  };

  const services =
    Array.isArray(data.services) && data.services.length > 0
      ? data.services
      : defaults.services;

  const showcaseItems =
    Array.isArray(data.showcaseItems)
      ? data.showcaseItems.map((item) => {
          const updated: ShowcaseItem = { ...item };
          if (
            updated.id === 'sattva' &&
            updated.liveUrl === 'https://sattvadesignstudio.vercel.app/'
          ) {
            updated.liveUrl = 'https://www.sattvadesignstudio.com/';
            updated.previewUrl = 'www.sattvadesignstudio.com';
          }
          if (/^\/previews\/(sattva|hype-social|gym-os|cafesync)\.png$/.test(updated.previewImage)) {
            updated.previewImage = `${updated.previewImage}?v=2`;
          }
          return updated;
        })
      : defaults.showcaseItems;

  const categories =
    Array.isArray(data.categories) && data.categories.length > 0
      ? data.categories
      : defaults.categories;

  const enquiries = Array.isArray(data.enquiries) ? data.enquiries : [];

  return {
    settings,
    services,
    showcaseItems,
    categories,
    enquiries,
  };
}

export function loadSiteContent(): SiteContentState {
  if (typeof window === 'undefined') {
    return createDefaultSiteContent();
  }
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return createDefaultSiteContent();
    return normalizeSiteContent(JSON.parse(saved));
  } catch {
    return createDefaultSiteContent();
  }
}

export function saveSiteContent(next: SiteContentState): SiteContentState {
  const normalized = normalizeSiteContent(next);
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
    window.dispatchEvent(new Event(SYNC_EVENT));
  }
  return normalized;
}

export function resetSiteContent(): SiteContentState {
  const current = loadSiteContent();
  const defaults = createDefaultSiteContent();
  // Preserve recorded enquiries when resetting page copy & showcase defaults
  return saveSiteContent({
    ...defaults,
    enquiries: current.enquiries,
  });
}

export function recordProjectEnquiry(
  enquiry: Omit<ProjectEnquiry, 'id' | 'createdAt' | 'status'>
): void {
  const current = loadSiteContent();
  const entry: ProjectEnquiry = {
    ...enquiry,
    id: `enq-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    createdAt: new Date().toISOString(),
    status: 'new',
  };
  saveSiteContent({
    ...current,
    enquiries: [entry, ...current.enquiries],
  });
}

export function useSiteContent() {
  const [content, setContent] = useState<SiteContentState>(() => loadSiteContent());

  useEffect(() => {
    const refresh = () => {
      setContent(loadSiteContent());
    };
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY || e.key === null) {
        refresh();
      }
    };
    window.addEventListener(SYNC_EVENT, refresh);
    window.addEventListener('storage', onStorage);
    return () => {
      window.removeEventListener(SYNC_EVENT, refresh);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  const updateContent = useCallback(
    (updater: (prev: SiteContentState) => SiteContentState) => {
      const next = saveSiteContent(updater(loadSiteContent()));
      setContent(next);
    },
    []
  );

  const resetDefaults = useCallback(() => {
    const next = resetSiteContent();
    setContent(next);
  }, []);

  return {
    content,
    updateContent,
    resetDefaults,
  };
}
