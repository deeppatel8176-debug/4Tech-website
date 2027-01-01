import { useState, useEffect, useCallback } from 'react';
import {
  CATEGORY_BLUEPRINTS,
  DEFAULT_SERVICE_CARDS,
  type CategoryBlueprint,
  type ServiceItem,
} from './blueprintData';
import { SHOWCASE_ITEMS, type ShowcaseItem } from './showcaseData';
import {
  EXPECTED_PASS_SHA256,
  PRIMARY_ADMIN_EMAIL,
  type AdminUserRole,
} from '../utils/adminAuth';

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

export type VisitorEventType =
  | 'visit'
  | 'track_select'
  | 'live_site_click'
  | 'enquiry_submit';

export type DeviceKind = 'Desktop' | 'Tablet' | 'Mobile';

export interface VisitorEvent {
  id: string;
  timestamp: string;
  dateKey: string;
  type: VisitorEventType;
  label: string;
  device: DeviceKind;
  source: string;
  visitorId: string;
}

export interface TrafficState {
  totalViews: number;
  uniqueVisitors: string[];
  dailyViews: Record<string, number>;
  deviceCounts: { Desktop: number; Tablet: number; Mobile: number };
  sourceCounts: Record<string, number>;
  ctaClicks: Record<string, number>;
  recentEvents: VisitorEvent[];
}

export type UserRole = AdminUserRole;
export type UserStatus = 'Active' | 'Suspended';

export interface ManagedUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  passwordHash: string;
  createdAt: string;
  lastLoginAt: string | null;
  isPrimary?: boolean;
}

export interface SiteContentState {
  settings: SiteSettings;
  services: ServiceItem[];
  showcaseItems: ShowcaseItem[];
  categories: CategoryBlueprint[];
  enquiries: ProjectEnquiry[];
  traffic: TrafficState;
  users: ManagedUser[];
}

const STORAGE_KEY = '4tech-site-content-v1';
const VISITOR_ID_KEY = '4tech-visitor-id-v1';
const SYNC_EVENT = '4tech-site-content-updated';

let lastRecordedVisitMs = 0;

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  heroBadge: '// 4 TECH — DIGITAL PRODUCT STUDIO',
  heroSubtitle:
    '4 TECH designs and engineers high-converting websites, cross-platform mobile applications, dynamic portfolios, e-commerce stores, and custom SaaS platforms—built to grow your brand and scale your revenue.',
  promiseText:
    'Pixel-sharp design, clean engineering, and 100% ownership—built to convert visitors into paying customers.',
  enquiryEmail: '4techsupport.222@gmail.com',
  footerTagline: 'Websites • Mobile Apps • SaaS • Portfolios',
};

export function createDefaultTraffic(): TrafficState {
  return {
    totalViews: 0,
    uniqueVisitors: [],
    dailyViews: {},
    deviceCounts: { Desktop: 0, Tablet: 0, Mobile: 0 },
    sourceCounts: {},
    ctaClicks: {},
    recentEvents: [],
  };
}

export function createPrimaryAdminUser(): ManagedUser {
  return {
    id: 'usr-primary-admin',
    name: '4 TECH Owner',
    email: PRIMARY_ADMIN_EMAIL,
    role: 'Super Admin',
    status: 'Active',
    passwordHash: EXPECTED_PASS_SHA256,
    createdAt: '2026-12-14T00:00:00.000Z',
    lastLoginAt: null,
    isPrimary: true,
  };
}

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
    traffic: createDefaultTraffic(),
    users: [createPrimaryAdminUser()],
  };
}

function normalizeTraffic(raw?: Partial<TrafficState>): TrafficState {
  const empty = createDefaultTraffic();
  if (!raw || typeof raw !== 'object') return empty;

  return {
    totalViews: typeof raw.totalViews === 'number' && raw.totalViews >= 0 ? raw.totalViews : 0,
    uniqueVisitors: Array.isArray(raw.uniqueVisitors) ? raw.uniqueVisitors.slice(-500) : [],
    dailyViews:
      raw.dailyViews && typeof raw.dailyViews === 'object' ? { ...raw.dailyViews } : {},
    deviceCounts: {
      Desktop: raw.deviceCounts?.Desktop ?? 0,
      Tablet: raw.deviceCounts?.Tablet ?? 0,
      Mobile: raw.deviceCounts?.Mobile ?? 0,
    },
    sourceCounts:
      raw.sourceCounts && typeof raw.sourceCounts === 'object' ? { ...raw.sourceCounts } : {},
    ctaClicks:
      raw.ctaClicks && typeof raw.ctaClicks === 'object' ? { ...raw.ctaClicks } : {},
    recentEvents: Array.isArray(raw.recentEvents) ? raw.recentEvents.slice(0, 25) : [],
  };
}

function normalizeUsers(raw?: unknown): ManagedUser[] {
  const primary = createPrimaryAdminUser();
  if (!Array.isArray(raw) || raw.length === 0) {
    return [primary];
  }

  const valid = raw.filter(
    (u): u is ManagedUser =>
      Boolean(u) &&
      typeof u === 'object' &&
      typeof (u as ManagedUser).id === 'string' &&
      typeof (u as ManagedUser).email === 'string' &&
      typeof (u as ManagedUser).passwordHash === 'string'
  );

  if (valid.length === 0) return [primary];

  const hasPrimary = valid.some(
    (u) => u.isPrimary || u.email.trim().toLowerCase() === PRIMARY_ADMIN_EMAIL
  );
  return hasPrimary ? valid : [primary, ...valid];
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
  const traffic = normalizeTraffic(data.traffic);
  const users = normalizeUsers(data.users);

  return {
    settings,
    services,
    showcaseItems,
    categories,
    enquiries,
    traffic,
    users,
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
  return saveSiteContent({
    ...defaults,
    enquiries: current.enquiries,
    traffic: current.traffic,
    users: current.users,
  });
}

export function getLocalDateKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getVisitorMeta(): {
  visitorId: string;
  device: DeviceKind;
  source: string;
} {
  if (typeof window === 'undefined') {
    return { visitorId: 'server', device: 'Desktop', source: 'Direct' };
  }

  let visitorId = localStorage.getItem(VISITOR_ID_KEY);
  if (!visitorId) {
    visitorId = `vis-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
    localStorage.setItem(VISITOR_ID_KEY, visitorId);
  }

  const width = window.innerWidth;
  const device: DeviceKind =
    width < 640 ? 'Mobile' : width < 1024 ? 'Tablet' : 'Desktop';

  let source = 'Direct';
  if (document.referrer) {
    try {
      const refUrl = new URL(document.referrer);
      if (refUrl.host && refUrl.host !== window.location.host) {
        source = refUrl.hostname.replace(/^www\./, '');
      }
    } catch {
      source = 'Direct';
    }
  }

  return { visitorId, device, source };
}

export function recordSiteVisit(): void {
  if (typeof window === 'undefined') return;
  const nowMs = Date.now();
  if (nowMs - lastRecordedVisitMs < 1500) return;
  lastRecordedVisitMs = nowMs;

  const current = loadSiteContent();
  const { visitorId, device, source } = getVisitorMeta();
  const now = new Date(nowMs);
  const dateKey = getLocalDateKey(now);

  const uniqueVisitors = current.traffic.uniqueVisitors.includes(visitorId)
    ? current.traffic.uniqueVisitors
    : [...current.traffic.uniqueVisitors, visitorId].slice(-500);

  const event: VisitorEvent = {
    id: `evt-${nowMs.toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
    timestamp: now.toISOString(),
    dateKey,
    type: 'visit',
    label: 'Landing Page',
    device,
    source,
    visitorId,
  };

  saveSiteContent({
    ...current,
    traffic: {
      ...current.traffic,
      totalViews: current.traffic.totalViews + 1,
      uniqueVisitors,
      dailyViews: {
        ...current.traffic.dailyViews,
        [dateKey]: (current.traffic.dailyViews[dateKey] ?? 0) + 1,
      },
      deviceCounts: {
        ...current.traffic.deviceCounts,
        [device]: (current.traffic.deviceCounts[device] ?? 0) + 1,
      },
      sourceCounts: {
        ...current.traffic.sourceCounts,
        [source]: (current.traffic.sourceCounts[source] ?? 0) + 1,
      },
      recentEvents: [event, ...current.traffic.recentEvents].slice(0, 25),
    },
  });
}

export function recordTrafficAction(
  type: Exclude<VisitorEventType, 'visit'>,
  label: string
): void {
  if (typeof window === 'undefined') return;
  const current = loadSiteContent();
  const { visitorId, device, source } = getVisitorMeta();
  const now = new Date();
  const dateKey = getLocalDateKey(now);

  const event: VisitorEvent = {
    id: `evt-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
    timestamp: now.toISOString(),
    dateKey,
    type,
    label,
    device,
    source,
    visitorId,
  };

  saveSiteContent({
    ...current,
    traffic: {
      ...current.traffic,
      ctaClicks: {
        ...current.traffic.ctaClicks,
        [label]: (current.traffic.ctaClicks[label] ?? 0) + 1,
      },
      recentEvents: [event, ...current.traffic.recentEvents].slice(0, 25),
    },
  });
}

export function recordUserLogin(userId: string): void {
  const current = loadSiteContent();
  const nowIso = new Date().toISOString();
  saveSiteContent({
    ...current,
    users: current.users.map((u) =>
      u.id === userId ? { ...u, lastLoginAt: nowIso } : u
    ),
  });
}

export function recordProjectEnquiry(
  enquiry: Omit<ProjectEnquiry, 'id' | 'createdAt' | 'status'>
): void {
  const current = loadSiteContent();
  const now = new Date();
  const entry: ProjectEnquiry = {
    ...enquiry,
    id: `enq-${now.getTime()}-${Math.random().toString(36).slice(2, 7)}`,
    createdAt: now.toISOString(),
    status: 'new',
  };

  const { visitorId, device, source } = getVisitorMeta();
  const evt: VisitorEvent = {
    id: `evt-${now.getTime().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
    timestamp: now.toISOString(),
    dateKey: getLocalDateKey(now),
    type: 'enquiry_submit',
    label: enquiry.category,
    device,
    source,
    visitorId,
  };

  saveSiteContent({
    ...current,
    enquiries: [entry, ...current.enquiries],
    traffic: {
      ...current.traffic,
      recentEvents: [evt, ...current.traffic.recentEvents].slice(0, 25),
    },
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
