import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import {
  CATEGORY_BLUEPRINTS,
  DEFAULT_SERVICE_CARDS,
  type CategoryBlueprint,
  type CategoryId,
  type ServiceIconKey,
  type ServiceItem,
} from './blueprintData';
import { SHOWCASE_ITEMS, type ShowcaseItem } from './showcaseData';
import { type AdminUserRole } from '../utils/adminAuth';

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
  createdAt: string;
  lastLoginAt: string | null;
  isPrimary?: boolean;
}

export interface PublicSiteContent {
  settings: SiteSettings;
  services: ServiceItem[];
  showcaseItems: ShowcaseItem[];
  categories: CategoryBlueprint[];
}

const VISITOR_ID_KEY = '4tech-visitor-id-v1';
let lastRecordedVisitMs = 0;
let channelCounter = 0;

let latestPublicContent: PublicSiteContent | null = null;
let publicFetchPromise: Promise<PublicSiteContent> | null = null;
let sharedPublicChannel: ReturnType<typeof supabase.channel> | null = null;
const publicContentListeners = new Set<(next: PublicSiteContent) => void>();

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  heroBadge: '// 4 TECH — TECH, MARKETING & CREATIVE AGENCY',
  heroSubtitle:
    '4 TECH builds high-converting websites, mobile apps, and SaaS platforms—paired with Hype Social marketing (Instagram, SEO & ads) and creative video, Reels & branding under one roof.',
  promiseText:
    'Clean engineering, growth marketing, and sharp creative—built to convert visitors into customers.',
  enquiryEmail: '4techsupport.222@gmail.com',
  footerTagline: 'Tech • Marketing (Hype Social) • Creative',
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

export function createDefaultPublicContent(): PublicSiteContent {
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
  };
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

export async function fetchPublicSiteContent(): Promise<PublicSiteContent> {
  const defaults = createDefaultPublicContent();

  const [settingsRes, categoriesRes, tracksRes, showcaseRes] = await Promise.all([
    supabase
      .from('site_settings')
      .select('hero_badge, hero_subtitle, promise_text, enquiry_email, footer_tagline')
      .eq('id', 'default')
      .maybeSingle(),
    supabase
      .from('project_categories')
      .select('id, code, name, short_name, timeline, sort_order')
      .order('sort_order', { ascending: true }),
    supabase
      .from('engineering_tracks')
      .select('id, code, category_id, icon_key, title, timeline, description, visible, sort_order')
      .order('sort_order', { ascending: true }),
    supabase
      .from('showcase_projects')
      .select('id, code, filter_key, category, quote_category, title, preview_url, live_url, preview_image, description, metrics, features, visible, sort_order')
      .order('sort_order', { ascending: true }),
  ]);

  const rawPromise = settingsRes.data?.promise_text ?? '';
  const cleanedPromise = rawPromise
    ? rawPromise
        .replace(/,\s*and\s+100%\s+ownership/gi, '')
        .replace(/\b100%\s+ownership\s*,?\s*/gi, '')
        .replace(/\bpaying\s+/gi, '')
        .trim()
    : defaults.settings.promiseText;

  const settings: SiteSettings = settingsRes.data
    ? {
        heroBadge: settingsRes.data.hero_badge,
        heroSubtitle: settingsRes.data.hero_subtitle,
        promiseText: cleanedPromise || defaults.settings.promiseText,
        enquiryEmail: settingsRes.data.enquiry_email,
        footerTagline: settingsRes.data.footer_tagline,
      }
    : defaults.settings;

  const categories: CategoryBlueprint[] =
    categoriesRes.data && categoriesRes.data.length > 0
      ? categoriesRes.data.map((row) => ({
          id: row.id as CategoryId,
          code: row.code,
          name: row.name,
          shortName: row.short_name,
          timeline: row.timeline,
        }))
      : defaults.categories;

  const services: ServiceItem[] =
    tracksRes.data && tracksRes.data.length > 0
      ? tracksRes.data.map((row) => ({
          id: row.id,
          code: row.code,
          categoryId: row.category_id as CategoryId,
          iconKey: row.icon_key as ServiceIconKey,
          title: row.title,
          timeline: row.timeline,
          description: row.description,
          visible: row.visible,
        }))
      : defaults.services;

  const showcaseItems: ShowcaseItem[] =
    showcaseRes.data !== null && !showcaseRes.error
      ? showcaseRes.data.map((row) => ({
          id: row.id,
          code: row.code,
          filterKey: row.filter_key as ShowcaseItem['filterKey'],
          category: row.category,
          quoteCategory: row.quote_category,
          title: row.title,
          previewUrl: row.preview_url,
          liveUrl: row.live_url,
          previewImage: row.preview_image,
          description: row.description,
          metrics: row.metrics ?? [],
          features: row.features ?? [],
          visible: row.visible,
        }))
      : defaults.showcaseItems;

  return { settings, categories, services, showcaseItems };
}

async function syncPublicSiteContent(): Promise<void> {
  try {
    if (!publicFetchPromise) {
      publicFetchPromise = fetchPublicSiteContent().finally(() => {
        publicFetchPromise = null;
      });
    }

    const next = await publicFetchPromise;
    latestPublicContent = next;
    for (const notify of publicContentListeners) {
      notify(next);
    }
  } catch {
    const fallback = latestPublicContent ?? createDefaultPublicContent();
    latestPublicContent = fallback;
    for (const notify of publicContentListeners) {
      notify(fallback);
    }
  }
}

export function useSiteContent() {
  const [content, setContent] = useState<PublicSiteContent>(
    () => latestPublicContent ?? createDefaultPublicContent()
  );
  const [loading, setLoading] = useState(() => latestPublicContent === null);

  const refresh = useCallback(async () => {
    try {
      const next = await fetchPublicSiteContent();
      latestPublicContent = next;
      for (const notify of publicContentListeners) {
        notify(next);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    const listener = (next: PublicSiteContent) => {
      if (!active) return;
      setContent(next);
      setLoading(false);
    };
    publicContentListeners.add(listener);

    if (!sharedPublicChannel) {
      sharedPublicChannel = supabase
        .channel(`public-site-content-${++channelCounter}`)
        .on(
          'postgres_changes',
          { event: '*', schema: 'public', table: 'site_settings' },
          () => void syncPublicSiteContent()
        )
        .on(
          'postgres_changes',
          { event: '*', schema: 'public', table: 'project_categories' },
          () => void syncPublicSiteContent()
        )
        .on(
          'postgres_changes',
          { event: '*', schema: 'public', table: 'engineering_tracks' },
          () => void syncPublicSiteContent()
        )
        .on(
          'postgres_changes',
          { event: '*', schema: 'public', table: 'showcase_projects' },
          () => void syncPublicSiteContent()
        )
        .subscribe();
    }

    if (latestPublicContent === null) {
      void syncPublicSiteContent();
    } else {
      const cached = latestPublicContent;
      queueMicrotask(() => listener(cached));
    }

    return () => {
      active = false;
      publicContentListeners.delete(listener);
      if (publicContentListeners.size === 0 && sharedPublicChannel) {
        const ch = sharedPublicChannel;
        sharedPublicChannel = null;
        void supabase.removeChannel(ch);
      }
    };
  }, []);

  return {
    content,
    loading,
    refresh,
  };
}

async function fetchAdminOperationsData(): Promise<{
  enquiries: ProjectEnquiry[];
  users: ManagedUser[];
  traffic: TrafficState;
}> {
  const [enqRes, usersRes, trafficRes] = await Promise.all([
    supabase
      .from('project_enquiries')
      .select('id, created_at, name, email, company, category, brief, status, delivery')
      .order('created_at', { ascending: false }),
    supabase
      .from('managed_users')
      .select('id, name, email, role, status, is_primary, created_at, last_login_at')
      .order('created_at', { ascending: true }),
    supabase.rpc('get_traffic_summary'),
  ]);

  const enquiries: ProjectEnquiry[] = enqRes.data
    ? enqRes.data.map((row) => ({
        id: row.id,
        createdAt: row.created_at,
        name: row.name,
        email: row.email,
        company: row.company,
        category: row.category,
        brief: row.brief,
        status: row.status as ProjectEnquiry['status'],
        delivery: row.delivery as ProjectEnquiry['delivery'],
      }))
    : [];

  const users: ManagedUser[] = usersRes.data
    ? usersRes.data.map((row) => ({
        id: row.id,
        name: row.name,
        email: row.email,
        role: row.role as UserRole,
        status: row.status as UserStatus,
        isPrimary: row.is_primary,
        createdAt: row.created_at,
        lastLoginAt: row.last_login_at,
      }))
    : [];

  let traffic = createDefaultTraffic();
  if (trafficRes.data) {
    const t = trafficRes.data as Partial<TrafficState>;
    traffic = {
      totalViews: Number(t.totalViews ?? 0),
      uniqueVisitors: Array.isArray(t.uniqueVisitors) ? t.uniqueVisitors : [],
      dailyViews: t.dailyViews ?? {},
      deviceCounts: {
        Desktop: t.deviceCounts?.Desktop ?? 0,
        Tablet: t.deviceCounts?.Tablet ?? 0,
        Mobile: t.deviceCounts?.Mobile ?? 0,
      },
      sourceCounts: t.sourceCounts ?? {},
      ctaClicks: t.ctaClicks ?? {},
      recentEvents: Array.isArray(t.recentEvents) ? t.recentEvents : [],
    };
  }

  return { enquiries, users, traffic };
}

export function useAdminOperations(enabled: boolean) {
  const [enquiries, setEnquiries] = useState<ProjectEnquiry[]>([]);
  const [traffic, setTraffic] = useState<TrafficState>(() => createDefaultTraffic());
  const [users, setUsers] = useState<ManagedUser[]>([]);
  const [loadingAdminData, setLoadingAdminData] = useState(false);

  const refreshAdminData = useCallback(async () => {
    if (!enabled) return;
    setLoadingAdminData(true);
    try {
      const next = await fetchAdminOperationsData();
      setEnquiries(next.enquiries);
      setUsers(next.users);
      setTraffic(next.traffic);
    } finally {
      setLoadingAdminData(false);
    }
  }, [enabled]);

  useEffect(() => {
    if (!enabled) return;
    let active = true;

    void fetchAdminOperationsData().then((next) => {
      if (!active) return;
      setEnquiries(next.enquiries);
      setUsers(next.users);
      setTraffic(next.traffic);
    });

    const channel = supabase
      .channel(`admin-live-ops-${++channelCounter}`)
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'project_enquiries' },
        () => void refreshAdminData()
      )
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'visitor_events' },
        () => void refreshAdminData()
      )
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'managed_users' },
        () => void refreshAdminData()
      )
      .subscribe();

    return () => {
      active = false;
      void supabase.removeChannel(channel);
    };
  }, [enabled, refreshAdminData]);

  return {
    enquiries,
    traffic,
    users,
    loadingAdminData,
    refreshAdminData,
  };
}

// --- Public Telemetry & Enquiry Operations ---

export async function recordSiteVisit(): Promise<void> {
  if (typeof window === 'undefined') return;
  const nowMs = Date.now();
  if (nowMs - lastRecordedVisitMs < 1500) return;
  lastRecordedVisitMs = nowMs;

  const { visitorId, device, source } = getVisitorMeta();
  const dateKey = getLocalDateKey(new Date(nowMs));

  await supabase.from('visitor_events').insert({
    date_key: dateKey,
    event_type: 'visit',
    label: 'Landing Page',
    device,
    source,
    visitor_id: visitorId,
  });
}

export async function recordTrafficAction(
  type: Exclude<VisitorEventType, 'visit'>,
  label: string
): Promise<void> {
  if (typeof window === 'undefined') return;
  const { visitorId, device, source } = getVisitorMeta();
  const dateKey = getLocalDateKey();

  await supabase.from('visitor_events').insert({
    date_key: dateKey,
    event_type: type,
    label,
    device,
    source,
    visitor_id: visitorId,
  });
}

export async function recordProjectEnquiry(
  enquiry: Omit<ProjectEnquiry, 'id' | 'createdAt' | 'status'>
): Promise<void> {
  const { error } = await supabase.from('project_enquiries').insert({
    name: enquiry.name,
    email: enquiry.email,
    company: enquiry.company,
    category: enquiry.category,
    brief: enquiry.brief,
    status: 'new',
    delivery: enquiry.delivery,
  });

  if (error) {
    throw new Error(error.message);
  }

  try {
    await recordTrafficAction('enquiry_submit', enquiry.category);
  } catch {
    // Telemetry is non-fatal after enquiry is saved
  }
}

// --- Admin Mutations ---

export async function upsertShowcaseProject(
  item: ShowcaseItem,
  isNew: boolean,
  sortOrder = 99
): Promise<void> {
  const payload = {
    id: item.id,
    code: item.code,
    filter_key: item.filterKey,
    category: item.category,
    quote_category: item.quoteCategory,
    title: item.title,
    preview_url: item.previewUrl,
    live_url: item.liveUrl,
    preview_image: item.previewImage,
    description: item.description,
    metrics: item.metrics,
    features: item.features,
    visible: item.visible ?? true,
    updated_at: new Date().toISOString(),
  };

  if (isNew) {
    const { error } = await supabase
      .from('showcase_projects')
      .insert({ ...payload, sort_order: sortOrder });
    if (error) throw new Error(error.message);
    return;
  }

  const { error } = await supabase
    .from('showcase_projects')
    .update(payload)
    .eq('id', item.id);
  if (error) throw new Error(error.message);
}

export async function setShowcaseProjectVisibility(
  id: string,
  visible: boolean
): Promise<void> {
  const { error } = await supabase
    .from('showcase_projects')
    .update({ visible, updated_at: new Date().toISOString() })
    .eq('id', id);
  if (error) throw new Error(error.message);
}

export async function removeShowcaseProject(id: string): Promise<void> {
  const { error } = await supabase
    .from('showcase_projects')
    .delete()
    .eq('id', id);
  if (error) throw new Error(error.message);
}

export async function upsertEngineeringTrack(
  track: ServiceItem,
  isNew: boolean,
  sortOrder = 99
): Promise<void> {
  const payload = {
    id: track.id,
    code: track.code,
    category_id: track.categoryId,
    icon_key: track.iconKey,
    title: track.title,
    timeline: track.timeline,
    description: track.description,
    visible: track.visible,
    updated_at: new Date().toISOString(),
  };

  if (isNew) {
    const { error } = await supabase
      .from('engineering_tracks')
      .insert({ ...payload, sort_order: sortOrder });
    if (error) throw new Error(error.message);
    return;
  }

  const { error } = await supabase
    .from('engineering_tracks')
    .update(payload)
    .eq('id', track.id);
  if (error) throw new Error(error.message);
}

export async function setEngineeringTrackVisibility(
  id: string,
  visible: boolean
): Promise<void> {
  const { error } = await supabase
    .from('engineering_tracks')
    .update({ visible, updated_at: new Date().toISOString() })
    .eq('id', id);
  if (error) throw new Error(error.message);
}

export async function removeEngineeringTrack(id: string): Promise<void> {
  const { error } = await supabase
    .from('engineering_tracks')
    .delete()
    .eq('id', id);
  if (error) throw new Error(error.message);
}

export async function saveSettingsAndCategories(
  settings: SiteSettings,
  categories: CategoryBlueprint[]
): Promise<void> {
  const nowIso = new Date().toISOString();

  const { error: settingsErr } = await supabase.from('site_settings').upsert({
    id: 'default',
    hero_badge: settings.heroBadge,
    hero_subtitle: settings.heroSubtitle,
    promise_text: settings.promiseText,
    enquiry_email: settings.enquiryEmail,
    footer_tagline: settings.footerTagline,
    updated_at: nowIso,
  });
  if (settingsErr) throw new Error(settingsErr.message);

  const catRows = categories.map((cat, idx) => ({
    id: cat.id,
    code: cat.code,
    name: cat.name,
    short_name: cat.shortName,
    timeline: cat.timeline,
    sort_order: idx + 1,
    updated_at: nowIso,
  }));

  const { error: catErr } = await supabase
    .from('project_categories')
    .upsert(catRows);
  if (catErr) throw new Error(catErr.message);
}

export async function setProjectEnquiryStatus(
  id: string,
  status: ProjectEnquiry['status']
): Promise<void> {
  const { error } = await supabase
    .from('project_enquiries')
    .update({ status })
    .eq('id', id);
  if (error) throw new Error(error.message);
}

export async function removeProjectEnquiry(id: string): Promise<void> {
  const { error } = await supabase
    .from('project_enquiries')
    .delete()
    .eq('id', id);
  if (error) throw new Error(error.message);
}

export async function clearTrafficEventsInSupabase(): Promise<void> {
  const { error } = await supabase.rpc('clear_traffic_events');
  if (error) throw new Error(error.message);
}

export async function resetSiteDefaultsInSupabase(): Promise<void> {
  const { error } = await supabase.rpc('reset_site_defaults');
  if (error) throw new Error(error.message);
}

async function extractEdgeFunctionError(error: unknown): Promise<string> {
  if (error && typeof error === 'object' && 'context' in error) {
    const ctx = (error as { context?: Response }).context;
    if (ctx && typeof ctx.json === 'function') {
      try {
        const body = (await ctx.json()) as { error?: string };
        if (body?.error) return body.error;
      } catch {
        // Fallback below
      }
    }
  }
  if (error instanceof Error) return error.message;
  return 'Request failed';
}

export async function invokeAdminUserAction(
  body: Record<string, unknown>
): Promise<ManagedUser | null> {
  const { data, error } = await supabase.functions.invoke('admin-users', {
    body,
  });

  if (error) {
    const message = await extractEdgeFunctionError(error);
    throw new Error(message);
  }

  const row = (data as { user?: Record<string, unknown> } | null)?.user;
  if (!row) return null;

  return {
    id: String(row.id),
    name: String(row.name),
    email: String(row.email),
    role: row.role as UserRole,
    status: row.status as UserStatus,
    isPrimary: Boolean(row.is_primary),
    createdAt: String(row.created_at),
    lastLoginAt: row.last_login_at ? String(row.last_login_at) : null,
  };
}
