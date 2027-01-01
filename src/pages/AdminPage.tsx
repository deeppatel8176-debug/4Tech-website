import { useState, useEffect } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  BarChart3,
  Check,
  Cpu,
  Edit3,
  Eye,
  EyeOff,
  FileText,
  Inbox,
  Layers,
  Loader2,
  LogOut,
  Moon,
  Plus,
  RotateCcw,
  Save,
  Sun,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { Logo } from '../components/Logo';
import { ScrollProgressBar } from '../components/ScrollProgressBar';
import { ScrollReveal } from '../components/ScrollReveal';
import { AdminLogin } from '../components/admin/AdminLogin';
import { TrafficPanel } from '../components/admin/TrafficPanel';
import {
  UsersPanel,
  type CreateUserInput,
  type UpdateUserInput,
} from '../components/admin/UsersPanel';
import {
  type CategoryBlueprint,
  type CategoryId,
  type ServiceIconKey,
  type ServiceItem,
} from '../data/blueprintData';
import { type ShowcaseItem } from '../data/showcaseData';
import {
  clearTrafficEventsInSupabase,
  invokeAdminUserAction,
  removeEngineeringTrack,
  removeProjectEnquiry,
  removeShowcaseProject,
  resetSiteDefaultsInSupabase,
  saveSettingsAndCategories,
  setEngineeringTrackVisibility,
  setProjectEnquiryStatus,
  setShowcaseProjectVisibility,
  type ProjectEnquiry,
  type SiteSettings,
  upsertEngineeringTrack,
  upsertShowcaseProject,
  useAdminOperations,
  useSiteContent,
} from '../data/siteStore';
import { supabase } from '../lib/supabase';
import {
  getActiveAdminSession,
  signOutAdmin,
  type AdminSessionUser,
} from '../utils/adminAuth';

interface AdminPageProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onExitAdmin: () => void;
}

type AdminTab =
  | 'traffic'
  | 'showcase'
  | 'services'
  | 'copy'
  | 'enquiries'
  | 'users';

const ICON_OPTIONS: { key: ServiceIconKey; label: string }[] = [
  { key: 'globe', label: 'Globe (Websites)' },
  { key: 'smartphone', label: 'Smartphone (Mobile)' },
  { key: 'cpu', label: 'CPU (SaaS / Tech)' },
  { key: 'layers', label: 'Layers (CMS / Portfolio)' },
  { key: 'shopping-bag', label: 'Shopping Bag (Commerce)' },
  { key: 'calendar', label: 'Calendar (Booking)' },
  { key: 'code', label: 'Code (Engineering)' },
  { key: 'rocket', label: 'Rocket (Launch)' },
];

const EMPTY_SHOWCASE_DRAFT: Omit<ShowcaseItem, 'id'> = {
  code: '05',
  filterKey: 'Websites',
  category: 'Showcase & Corporate Website',
  quoteCategory: 'Showcase & Contact Website',
  title: '',
  previewUrl: '',
  liveUrl: 'https://',
  previewImage: '/previews/hype-social.png',
  description: '',
  metrics: ['Live Site'],
  features: [],
  visible: true,
};

const EMPTY_SERVICE_DRAFT: Omit<ServiceItem, 'id'> = {
  code: '07',
  categoryId: 'showcase',
  iconKey: 'globe',
  title: '',
  timeline: '7–10 Days',
  description: '',
  visible: true,
};

function parseCsvList(raw: string): string[] {
  return raw
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
}

export function AdminPage({
  theme,
  onToggleTheme,
  onExitAdmin,
}: AdminPageProps) {
  const [session, setSession] = useState<AdminSessionUser | null>(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const { content, refresh: refreshPublic } = useSiteContent();
  const { enquiries, traffic, users, refreshAdminData } = useAdminOperations(
    Boolean(session)
  );
  const [activeTab, setActiveTab] = useState<AdminTab>('traffic');
  const [toast, setToast] = useState<{
    message: string;
    isError?: boolean;
  } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  // Showcase editor state
  const [editingShowcaseId, setEditingShowcaseId] = useState<string | null>(null);
  const [creatingShowcase, setCreatingShowcase] = useState(false);
  const [showcaseDraft, setShowcaseDraft] = useState(EMPTY_SHOWCASE_DRAFT);
  const [metricsInput, setMetricsInput] = useState('Live Site');
  const [featuresInput, setFeaturesInput] = useState('');
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  // Service track editor state
  const [editingServiceId, setEditingServiceId] = useState<string | null>(null);
  const [creatingService, setCreatingService] = useState(false);
  const [serviceDraft, setServiceDraft] = useState(EMPTY_SERVICE_DRAFT);

  // Site settings + categories draft state
  const [settingsDraft, setSettingsDraft] = useState<SiteSettings>(content.settings);
  const [categoriesDraft, setCategoriesDraft] = useState<CategoryBlueprint[]>(
    content.categories
  );
  const [prevStoreRef, setPrevStoreRef] = useState({
    settings: content.settings,
    categories: content.categories,
  });

  if (
    prevStoreRef.settings !== content.settings ||
    prevStoreRef.categories !== content.categories
  ) {
    setPrevStoreRef({
      settings: content.settings,
      categories: content.categories,
    });
    setSettingsDraft(content.settings);
    setCategoriesDraft(content.categories);
  }

  useEffect(() => {
    let mounted = true;

    const syncSession = async () => {
      try {
        const active = await getActiveAdminSession();
        if (mounted) {
          setSession(active);
        }
      } finally {
        if (mounted) {
          setCheckingAuth(false);
        }
      }
    };

    void syncSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event) => {
      if (event === 'SIGNED_OUT') {
        if (mounted) setSession(null);
        return;
      }
      if (
        event === 'SIGNED_IN' ||
        event === 'TOKEN_REFRESHED' ||
        event === 'USER_UPDATED'
      ) {
        void syncSession();
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    const prevTitle = document.title;
    document.title = '4 TECH — Admin Console';

    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex, nofollow';
    document.head.appendChild(meta);

    return () => {
      document.title = prevTitle;
      meta.remove();
    };
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3400);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const notifySaved = (message: string) => {
    setToast({ message });
  };

  const notifyError = (err: unknown, fallback: string) => {
    const message =
      err instanceof Error && err.message ? err.message : fallback;
    setToast({ message, isError: true });
  };

  if (checkingAuth) {
    return (
      <div className="bg-blueprint-grid flex min-h-screen items-center justify-center bg-white px-4 text-neutral-950 dark:bg-[#090B10] dark:text-neutral-100">
        <div className="shadow-4tech-lg flex items-center gap-3 rounded-2xl border-2 border-neutral-950 bg-white px-6 py-5 font-mono text-xs font-bold uppercase tracking-wider dark:border-neutral-700 dark:bg-[#111520]">
          <Loader2 className="h-4 w-4 animate-spin text-[#1638FF] dark:text-[#7C93FF]" />
          <span>Verifying Supabase Admin Session...</span>
        </div>
      </div>
    );
  }

  if (!session) {
    return (
      <AdminLogin
        theme={theme}
        onToggleTheme={onToggleTheme}
        onAuthenticated={(user) => {
          setSession(user);
        }}
        onExitAdmin={onExitAdmin}
      />
    );
  }

  const isSuperAdmin = session.role === 'Super Admin';
  const canEditContent =
    session.role === 'Super Admin' || session.role === 'Editor';

  const handleSignOut = async () => {
    await signOutAdmin();
    setSession(null);
  };

  // --- Showcase Handlers ---
  const startCreateShowcase = () => {
    const nextCode = String(content.showcaseItems.length + 1).padStart(2, '0');
    setCreatingShowcase(true);
    setEditingShowcaseId(null);
    setShowcaseDraft({
      ...EMPTY_SHOWCASE_DRAFT,
      code: nextCode,
      quoteCategory: content.categories[0]?.name ?? 'Showcase & Contact Website',
    });
    setMetricsInput('Live Site');
    setFeaturesInput('');
  };

  const startEditShowcase = (item: ShowcaseItem) => {
    setCreatingShowcase(false);
    setEditingShowcaseId(item.id);
    setShowcaseDraft({
      code: item.code,
      filterKey: item.filterKey,
      category: item.category,
      quoteCategory: item.quoteCategory,
      title: item.title,
      previewUrl: item.previewUrl,
      liveUrl: item.liveUrl,
      previewImage: item.previewImage,
      description: item.description,
      metrics: [...item.metrics],
      features: [...item.features],
      visible: item.visible ?? true,
    });
    setMetricsInput(item.metrics.join(', '));
    setFeaturesInput(item.features.join(', '));
  };

  const saveShowcaseForm = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned: Omit<ShowcaseItem, 'id'> = {
      ...showcaseDraft,
      title: showcaseDraft.title.trim(),
      previewUrl:
        showcaseDraft.previewUrl.trim() ||
        showcaseDraft.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, ''),
      liveUrl: showcaseDraft.liveUrl.trim(),
      previewImage: showcaseDraft.previewImage.trim() || '/previews/hype-social.png',
      description: showcaseDraft.description.trim(),
      metrics: parseCsvList(metricsInput),
      features: parseCsvList(featuresInput),
    };

    try {
      if (creatingShowcase) {
        const id = `proj-${Date.now().toString(36)}`;
        await upsertShowcaseProject(
          { id, ...cleaned },
          true,
          content.showcaseItems.length + 1
        );
        await refreshPublic();
        setCreatingShowcase(false);
        notifySaved('Showcase project added to live user page.');
      } else if (editingShowcaseId) {
        await upsertShowcaseProject({ id: editingShowcaseId, ...cleaned }, false);
        await refreshPublic();
        setEditingShowcaseId(null);
        notifySaved('Showcase project updated.');
      }
    } catch (err) {
      notifyError(err, 'Unable to save showcase project.');
    }
  };

  const toggleShowcaseVisibility = async (id: string) => {
    const target = content.showcaseItems.find((it) => it.id === id);
    if (!target) return;
    try {
      await setShowcaseProjectVisibility(id, !(target.visible ?? true));
      await refreshPublic();
      notifySaved('Showcase visibility updated.');
    } catch (err) {
      notifyError(err, 'Unable to update showcase visibility.');
    }
  };

  const deleteShowcaseItem = async (id: string) => {
    try {
      await removeShowcaseProject(id);
      await refreshPublic();
      setDeleteConfirmId(null);
      if (editingShowcaseId === id) setEditingShowcaseId(null);
      notifySaved('Showcase project removed.');
    } catch (err) {
      notifyError(err, 'Unable to remove showcase project.');
    }
  };

  // --- Engineering Track Handlers ---
  const startCreateService = () => {
    const nextCode = String(content.services.length + 1).padStart(2, '0');
    setCreatingService(true);
    setEditingServiceId(null);
    setServiceDraft({ ...EMPTY_SERVICE_DRAFT, code: nextCode });
  };

  const startEditService = (service: ServiceItem) => {
    setCreatingService(false);
    setEditingServiceId(service.id);
    setServiceDraft({
      code: service.code,
      categoryId: service.categoryId,
      iconKey: service.iconKey,
      title: service.title,
      timeline: service.timeline,
      description: service.description,
      visible: service.visible,
    });
  };

  const saveServiceForm = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned: Omit<ServiceItem, 'id'> = {
      ...serviceDraft,
      code: serviceDraft.code.trim() || '01',
      title: serviceDraft.title.trim(),
      timeline: serviceDraft.timeline.trim(),
      description: serviceDraft.description.trim(),
    };

    try {
      if (creatingService) {
        const id = `track-${Date.now().toString(36)}`;
        await upsertEngineeringTrack(
          { id, ...cleaned },
          true,
          content.services.length + 1
        );
        await refreshPublic();
        setCreatingService(false);
        notifySaved('Engineering track added.');
      } else if (editingServiceId) {
        await upsertEngineeringTrack({ id: editingServiceId, ...cleaned }, false);
        await refreshPublic();
        setEditingServiceId(null);
        notifySaved('Engineering track updated.');
      }
    } catch (err) {
      notifyError(err, 'Unable to save engineering track.');
    }
  };

  const toggleServiceVisibility = async (id: string) => {
    const target = content.services.find((s) => s.id === id);
    if (!target) return;
    try {
      await setEngineeringTrackVisibility(id, !target.visible);
      await refreshPublic();
      notifySaved('Track visibility updated.');
    } catch (err) {
      notifyError(err, 'Unable to update track visibility.');
    }
  };

  const deleteServiceItem = async (id: string) => {
    if (content.services.length <= 1) {
      notifySaved('At least one engineering track must remain.');
      return;
    }
    try {
      await removeEngineeringTrack(id);
      await refreshPublic();
      setDeleteConfirmId(null);
      if (editingServiceId === id) setEditingServiceId(null);
      notifySaved('Engineering track deleted.');
    } catch (err) {
      notifyError(err, 'Unable to delete engineering track.');
    }
  };

  // --- Copy & Categories Handler ---
  const saveCopyAndCategories = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await saveSettingsAndCategories(settingsDraft, categoriesDraft);
      await refreshPublic();
      notifySaved('Site copy, contact email, and categories updated.');
    } catch (err) {
      notifyError(err, 'Unable to save site copy and categories.');
    }
  };

  // --- Enquiry Handlers ---
  const updateEnquiryStatus = async (
    id: string,
    status: ProjectEnquiry['status']
  ) => {
    try {
      await setProjectEnquiryStatus(id, status);
      await refreshAdminData();
      notifySaved('Enquiry status updated.');
    } catch (err) {
      notifyError(err, 'Unable to update enquiry status.');
    }
  };

  const deleteEnquiry = async (id: string) => {
    try {
      await removeProjectEnquiry(id);
      await refreshAdminData();
      notifySaved('Enquiry removed.');
    } catch (err) {
      notifyError(err, 'Unable to remove enquiry.');
    }
  };

  const newEnquiryCount = enquiries.filter((e) => e.status === 'new').length;
  const visibleShowcaseCount = content.showcaseItems.filter(
    (item) => item.visible ?? true
  ).length;
  const visibleServiceCount = content.services.filter((s) => s.visible).length;
  const activeUsersCount = users.filter((u) => u.status === 'Active').length;

  const handleClearTraffic = async () => {
    if (!isSuperAdmin) return;
    try {
      await clearTrafficEventsInSupabase();
      await refreshAdminData();
      notifySaved('Site visitor traffic counters cleared.');
    } catch (err) {
      notifyError(err, 'Unable to clear visitor traffic.');
    }
  };

  const handleAddUser = async (input: CreateUserInput) => {
    if (!isSuperAdmin) return;
    await invokeAdminUserAction({
      action: 'create',
      ...input,
    });
    await refreshAdminData();
    notifySaved(`User ${input.email} added.`);
  };

  const handleUpdateUser = async (input: UpdateUserInput) => {
    if (!isSuperAdmin) return;
    await invokeAdminUserAction({
      action: 'update',
      ...input,
    });
    await refreshAdminData();
    notifySaved('User account updated.');
  };

  const handleDeleteUser = async (id: string) => {
    if (!isSuperAdmin) return;
    await invokeAdminUserAction({
      action: 'delete',
      id,
    });
    await refreshAdminData();
    notifySaved('User removed.');
  };

  const inputClass =
    'w-full rounded-lg border-2 border-neutral-950 bg-white px-3.5 py-2 text-sm text-neutral-950 placeholder:text-neutral-400 focus:border-[#1638FF] focus:outline-none dark:border-neutral-700 dark:bg-[#090B10] dark:text-white dark:placeholder:text-neutral-500 dark:focus:border-[#4D6BFF]';

  const labelClass =
    'mb-1 block font-mono text-[11px] font-bold uppercase tracking-wider text-neutral-700 dark:text-neutral-300';

  return (
    <div className="min-h-screen overflow-x-clip bg-white text-neutral-950 transition-colors duration-200 dark:bg-[#090B10] dark:text-neutral-100">
      <ScrollProgressBar />

      {/* Admin Header */}
      <header className="sticky top-0 z-40 border-b-2 border-neutral-950 bg-white/95 backdrop-blur-sm dark:border-neutral-800 dark:bg-[#090B10]/95">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-3">
            <Logo size="sm" />
            <span className="rounded-md border border-neutral-950 bg-[#EEF2FF] px-2.5 py-1 font-mono text-[11px] font-bold uppercase text-[#1638FF] dark:border-[#4D6BFF]/40 dark:bg-[#1638FF]/20 dark:text-[#93A6FF]">
              ADMIN CONSOLE
            </span>
            <span className="hidden rounded-md border border-neutral-300 bg-neutral-100 px-2.5 py-1 font-mono text-[11px] font-semibold text-neutral-700 dark:border-neutral-700 dark:bg-[#111520] dark:text-neutral-300 md:inline-block">
              {session.email} • {session.role}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="shadow-4tech shadow-4tech-hover inline-flex cursor-pointer items-center justify-center rounded-lg border-2 border-neutral-950 bg-white p-2 text-neutral-950 dark:border-neutral-700 dark:bg-[#111520] dark:text-white"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4 text-amber-400" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>

            <button
              type="button"
              onClick={onExitAdmin}
              className="shadow-4tech shadow-4tech-hover inline-flex cursor-pointer items-center gap-1.5 rounded-lg border-2 border-neutral-950 bg-white px-3.5 py-2 font-mono text-xs font-bold uppercase tracking-wider text-neutral-950 dark:border-neutral-700 dark:bg-[#111520] dark:text-white"
            >
              View Live Site
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>

            {isSuperAdmin &&
              (confirmReset ? (
                <div className="inline-flex items-center gap-1.5 rounded-lg border-2 border-red-600 bg-red-50 px-2.5 py-1 dark:bg-red-950/40">
                  <span className="font-mono text-[11px] font-bold text-red-700 dark:text-red-300">
                    Reset defaults?
                  </span>
                  <button
                    type="button"
                    onClick={async () => {
                      try {
                        await resetSiteDefaultsInSupabase();
                        await refreshPublic();
                        setConfirmReset(false);
                        setEditingShowcaseId(null);
                        setCreatingShowcase(false);
                        setEditingServiceId(null);
                        setCreatingService(false);
                        notifySaved('Restored default site copy, services, and showcase.');
                      } catch (err) {
                        notifyError(err, 'Unable to restore site defaults.');
                      }
                    }}
                    className="cursor-pointer rounded bg-red-600 px-2 py-0.5 font-mono text-[11px] font-bold text-white"
                  >
                    Confirm
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="cursor-pointer rounded px-1.5 py-0.5 font-mono text-[11px] font-bold text-neutral-700 dark:text-neutral-200"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="shadow-4tech shadow-4tech-hover inline-flex cursor-pointer items-center gap-1.5 rounded-lg border-2 border-neutral-950 bg-white px-3.5 py-2 font-mono text-xs font-bold uppercase tracking-wider text-neutral-950 dark:border-neutral-700 dark:bg-[#111520] dark:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset
                </button>
              ))}

            <button
              type="button"
              onClick={handleSignOut}
              className="shadow-4tech shadow-4tech-hover inline-flex cursor-pointer items-center gap-1.5 rounded-lg border-2 border-neutral-950 bg-[#1638FF] px-3.5 py-2 font-mono text-xs font-bold uppercase tracking-wider text-white dark:border-white/80"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </button>
          </div>
        </div>
      </header>

      {/* Top Overview Band */}
      <section className="bg-blueprint-grid border-b-2 border-neutral-950 py-10 dark:border-neutral-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="animate-hero-enter flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <div className="mb-2 inline-flex items-center gap-2">
                <span className="bg-[#1638FF] px-2.5 py-1 font-mono text-xs font-bold text-white">
                  ADMIN
                </span>
                <span className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#1638FF] dark:text-[#7C93FF]">
                  // SITE MANAGEMENT WORKSPACE
                </span>
              </div>
              <h1 className="font-display text-3xl font-bold tracking-tight text-neutral-950 dark:text-white sm:text-4xl">
                Manage 4 TECH User Page Content
              </h1>
              <p className="mt-2 max-w-2xl text-sm text-neutral-600 dark:text-neutral-400">
                Monitor visitor traffic, manage admin &amp; team users, and update live user page content.
              </p>
            </div>

            {toast && (
              <div
                role="status"
                className={`shadow-4tech inline-flex items-center gap-2 rounded-xl border-2 border-neutral-950 px-4 py-2.5 font-mono text-xs font-bold text-white dark:border-white/80 ${
                  toast.isError ? 'bg-red-600' : 'bg-[#1638FF]'
                }`}
              >
                {toast.isError ? (
                  <AlertCircle className="h-4 w-4 shrink-0" />
                ) : (
                  <Check className="h-4 w-4 shrink-0" />
                )}
                <span>{toast.message}</span>
              </div>
            )}
          </div>

          {/* Stat Summary Cards */}
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="animate-hero-enter shadow-4tech rounded-xl border-2 border-neutral-950 bg-white p-4 dark:border-neutral-700 dark:bg-[#111520]">
              <div className="font-mono text-[11px] font-bold uppercase text-[#1638FF] dark:text-[#7C93FF]">
                Visitor Traffic
              </div>
              <div className="mt-1 font-display text-2xl font-bold">
                {traffic.totalViews} Views{' '}
                <span className="font-mono text-xs font-semibold text-neutral-500 dark:text-neutral-400">
                  ({traffic.uniqueVisitors.length} unique)
                </span>
              </div>
            </div>
            <div className="animate-hero-enter shadow-4tech rounded-xl border-2 border-neutral-950 bg-white p-4 dark:border-neutral-700 dark:bg-[#111520]">
              <div className="font-mono text-[11px] font-bold uppercase text-[#1638FF] dark:text-[#7C93FF]">
                Showcase &amp; Tracks
              </div>
              <div className="mt-1 font-display text-2xl font-bold">
                {visibleShowcaseCount} Projects • {visibleServiceCount} Tracks
              </div>
            </div>
            <div className="animate-hero-enter shadow-4tech rounded-xl border-2 border-neutral-950 bg-white p-4 dark:border-neutral-700 dark:bg-[#111520]">
              <div className="font-mono text-[11px] font-bold uppercase text-[#1638FF] dark:text-[#7C93FF]">
                Managed Users
              </div>
              <div className="mt-1 font-display text-2xl font-bold">
                {activeUsersCount} / {users.length} Active
              </div>
            </div>
            <div className="animate-hero-enter shadow-4tech rounded-xl border-2 border-neutral-950 bg-white p-4 dark:border-neutral-700 dark:bg-[#111520]">
              <div className="font-mono text-[11px] font-bold uppercase text-[#1638FF] dark:text-[#7C93FF]">
                Captured Enquiries
              </div>
              <div className="mt-1 font-display text-2xl font-bold">
                {enquiries.length}{' '}
                <span className="font-mono text-xs font-semibold text-neutral-500 dark:text-neutral-400">
                  ({newEnquiryCount} new)
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Management Workspace */}
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {!canEditContent && (
          <div className="mb-6 rounded-xl border-2 border-neutral-950 bg-[#EEF2FF] px-4 py-3 font-mono text-xs font-bold text-[#1638FF] dark:border-[#4D6BFF]/40 dark:bg-[#1638FF]/20 dark:text-[#93A6FF]">
            Read-Only Viewer Mode: You can inspect traffic, enquiries, and content, while editing requires Editor or Super Admin access.
          </div>
        )}

        {/* Section Tabs */}
        <div
          role="tablist"
          aria-label="Admin sections"
          className="mb-8 flex flex-wrap gap-2.5 border-b-2 border-neutral-950 pb-6 dark:border-neutral-800"
        >
          {(
            [
              { id: 'traffic', label: 'Visitor Traffic', icon: BarChart3 },
              { id: 'users', label: `Users (${users.length})`, icon: Users },
              { id: 'showcase', label: 'Showcase Projects', icon: Layers },
              { id: 'services', label: 'What We Engineer', icon: Cpu },
              { id: 'copy', label: 'Page Copy & Categories', icon: FileText },
              {
                id: 'enquiries',
                label:
                  newEnquiryCount > 0 ? `Enquiries (${newEnquiryCount})` : 'Enquiries',
                icon: Inbox,
              },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => {
                  setActiveTab(tab.id);
                  setDeleteConfirmId(null);
                }}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-xl border-2 px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider transition-all ${
                  active
                    ? 'shadow-4tech border-neutral-950 bg-[#1638FF] text-white dark:border-white/80'
                    : 'border-neutral-950 bg-white text-neutral-900 hover:bg-[#EEF2FF] dark:border-neutral-700 dark:bg-[#111520] dark:text-neutral-200 dark:hover:border-[#4D6BFF]'
                }`}
              >
                <Icon className="h-4 w-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* TAB: VISITOR TRAFFIC */}
        {activeTab === 'traffic' && (
          <TrafficPanel
            traffic={traffic}
            enquiryCount={enquiries.length}
            canClear={isSuperAdmin}
            onClearTraffic={handleClearTraffic}
          />
        )}

        {/* TAB: USER MANAGEMENT */}
        {activeTab === 'users' && (
          <UsersPanel
            users={users}
            currentUserId={session.id}
            canManageUsers={isSuperAdmin}
            onAddUser={handleAddUser}
            onUpdateUser={handleUpdateUser}
            onDeleteUser={handleDeleteUser}
          />
        )}

        {/* TAB 1: SHOWCASE PROJECTS */}
        {activeTab === 'showcase' && (
          <section className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-2xl font-bold">
                  Showcase Projects Manager
                </h2>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                  Add, edit, hide, or remove projects displayed in Section 02 (Project Showcase).
                </p>
              </div>
              {canEditContent && (
                <button
                  type="button"
                  onClick={startCreateShowcase}
                  className="shadow-4tech shadow-4tech-hover inline-flex cursor-pointer items-center gap-2 rounded-xl border-2 border-neutral-950 bg-[#1638FF] px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-white dark:border-white/80"
                >
                  <Plus className="h-4 w-4" />
                  Add Showcase Project
                </button>
              )}
            </div>

            {canEditContent && (creatingShowcase || editingShowcaseId) && (
              <form
                onSubmit={saveShowcaseForm}
                className="shadow-4tech-lg rounded-2xl border-2 border-neutral-950 bg-[#F7F9FF] p-6 dark:border-neutral-700 dark:bg-[#111520]"
              >
                <div className="mb-4 flex items-center justify-between border-b border-neutral-300 pb-3 dark:border-neutral-800">
                  <h3 className="font-display text-lg font-bold">
                    {creatingShowcase ? 'New Showcase Project' : 'Edit Showcase Project'}
                  </h3>
                  <button
                    type="button"
                    onClick={() => {
                      setCreatingShowcase(false);
                      setEditingShowcaseId(null);
                    }}
                    className="cursor-pointer rounded-lg border border-neutral-950 p-1.5 dark:border-neutral-700"
                    aria-label="Cancel editing"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  <div>
                    <label className={labelClass}>Code</label>
                    <input
                      type="text"
                      required
                      value={showcaseDraft.code}
                      onChange={(e) =>
                        setShowcaseDraft((p) => ({ ...p, code: e.target.value }))
                      }
                      className={inputClass}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className={labelClass}>Project Title *</label>
                    <input
                      type="text"
                      required
                      value={showcaseDraft.title}
                      onChange={(e) =>
                        setShowcaseDraft((p) => ({ ...p, title: e.target.value }))
                      }
                      placeholder="e.g., Acme Analytics — SaaS Platform"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Filter Tab</label>
                    <select
                      value={showcaseDraft.filterKey}
                      onChange={(e) =>
                        setShowcaseDraft((p) => ({
                          ...p,
                          filterKey: e.target.value as ShowcaseItem['filterKey'],
                        }))
                      }
                      className={inputClass}
                    >
                      <option value="Websites">Websites</option>
                      <option value="Portfolios">Portfolios</option>
                      <option value="SaaS">SaaS</option>
                    </select>
                  </div>
                  <div>
                    <label className={labelClass}>Card Category Label</label>
                    <input
                      type="text"
                      required
                      value={showcaseDraft.category}
                      onChange={(e) =>
                        setShowcaseDraft((p) => ({ ...p, category: e.target.value }))
                      }
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Linked Build Category</label>
                    <select
                      value={showcaseDraft.quoteCategory}
                      onChange={(e) =>
                        setShowcaseDraft((p) => ({ ...p, quoteCategory: e.target.value }))
                      }
                      className={inputClass}
                    >
                      {content.categories.map((cat) => (
                        <option key={cat.id} value={cat.name}>
                          {cat.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className={labelClass}>Live URL *</label>
                    <input
                      type="url"
                      required
                      value={showcaseDraft.liveUrl}
                      onChange={(e) =>
                        setShowcaseDraft((p) => ({ ...p, liveUrl: e.target.value }))
                      }
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Display Domain</label>
                    <input
                      type="text"
                      value={showcaseDraft.previewUrl}
                      onChange={(e) =>
                        setShowcaseDraft((p) => ({ ...p, previewUrl: e.target.value }))
                      }
                      placeholder="example.com"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Preview Image Path / URL</label>
                    <input
                      type="text"
                      value={showcaseDraft.previewImage}
                      onChange={(e) =>
                        setShowcaseDraft((p) => ({ ...p, previewImage: e.target.value }))
                      }
                      placeholder="/previews/sattva.png"
                      className={inputClass}
                    />
                  </div>
                  <div className="sm:col-span-2 lg:col-span-3">
                    <label className={labelClass}>Description *</label>
                    <textarea
                      required
                      rows={2}
                      value={showcaseDraft.description}
                      onChange={(e) =>
                        setShowcaseDraft((p) => ({ ...p, description: e.target.value }))
                      }
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Metrics (comma separated)</label>
                    <input
                      type="text"
                      value={metricsInput}
                      onChange={(e) => setMetricsInput(e.target.value)}
                      placeholder="SaaS Platform, Live App"
                      className={inputClass}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className={labelClass}>Feature Tags (comma separated)</label>
                    <input
                      type="text"
                      value={featuresInput}
                      onChange={(e) => setFeaturesInput(e.target.value)}
                      placeholder="Member Plans, Renewal Tracking, Dashboard"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="mt-5 flex justify-end gap-3">
                  <button
                    type="submit"
                    className="shadow-4tech shadow-4tech-hover inline-flex cursor-pointer items-center gap-2 rounded-xl border-2 border-neutral-950 bg-[#1638FF] px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-white dark:border-white/80"
                  >
                    <Save className="h-4 w-4" />
                    Save Project
                  </button>
                </div>
              </form>
            )}

            <div className="grid gap-5 md:grid-cols-2">
              {content.showcaseItems.map((item, idx) => {
                const isVisible = item.visible ?? true;
                return (
                  <ScrollReveal key={item.id} delayMs={idx * 45}>
                    <div
                      className={`shadow-4tech shadow-4tech-hover flex h-full flex-col justify-between rounded-2xl border-2 border-neutral-950 bg-white p-5 dark:border-neutral-700 dark:bg-[#111520] ${
                        !isVisible ? 'opacity-65' : ''
                      }`}
                    >
                      <div>
                        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono text-xs font-bold text-[#1638FF] dark:text-[#7C93FF]">
                            {item.code} // {item.filterKey}
                          </span>
                          <span
                            className={`rounded border px-2 py-0.5 font-mono text-[10px] font-bold uppercase ${
                              isVisible
                                ? 'border-emerald-600 bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300'
                                : 'border-neutral-400 bg-neutral-100 text-neutral-600 dark:border-neutral-600 dark:bg-neutral-800 dark:text-neutral-400'
                            }`}
                          >
                            {isVisible ? 'Visible on Site' : 'Hidden'}
                          </span>
                        </div>
                        <h3 className="font-display text-lg font-bold">{item.title}</h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
                          {item.description}
                        </p>
                        <div className="mt-3 font-mono text-[11px] text-neutral-500 dark:text-neutral-400">
                          Build Similar → <strong className="text-neutral-900 dark:text-white">{item.quoteCategory}</strong>
                        </div>
                      </div>

                      {canEditContent && (
                        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-neutral-200 pt-3 dark:border-neutral-800">
                          <button
                            type="button"
                            onClick={() => startEditShowcase(item)}
                            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border-2 border-neutral-950 bg-white px-3 py-1.5 font-mono text-[11px] font-bold uppercase dark:border-neutral-700 dark:bg-[#090B10]"
                          >
                            <Edit3 className="h-3.5 w-3.5" />
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleShowcaseVisibility(item.id)}
                            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border-2 border-neutral-950 bg-white px-3 py-1.5 font-mono text-[11px] font-bold uppercase dark:border-neutral-700 dark:bg-[#090B10]"
                          >
                            {isVisible ? (
                              <>
                                <EyeOff className="h-3.5 w-3.5" />
                                Hide
                              </>
                            ) : (
                              <>
                                <Eye className="h-3.5 w-3.5" />
                                Show
                              </>
                            )}
                          </button>

                          {deleteConfirmId === item.id ? (
                            <div className="ml-auto inline-flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => deleteShowcaseItem(item.id)}
                                className="cursor-pointer rounded-lg border-2 border-red-600 bg-red-600 px-3 py-1.5 font-mono text-[11px] font-bold uppercase text-white"
                              >
                                Confirm Delete
                              </button>
                              <button
                                type="button"
                                onClick={() => setDeleteConfirmId(null)}
                                className="cursor-pointer rounded-lg border border-neutral-400 px-2.5 py-1.5 font-mono text-[11px] font-bold uppercase"
                              >
                                Cancel
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setDeleteConfirmId(item.id)}
                              className="ml-auto inline-flex cursor-pointer items-center gap-1 rounded-lg border-2 border-red-600/70 px-3 py-1.5 font-mono text-[11px] font-bold uppercase text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/30"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                              Delete
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </section>
        )}

        {/* TAB 2: WHAT WE ENGINEER TRACKS */}
        {activeTab === 'services' && (
          <section className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-2xl font-bold">
                  Engineering Tracks Manager
                </h2>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                  Manage Section 01 (What We Engineer) cards and their linked Project Category auto-selection.
                </p>
              </div>
              {canEditContent && (
                <button
                  type="button"
                  onClick={startCreateService}
                  className="shadow-4tech shadow-4tech-hover inline-flex cursor-pointer items-center gap-2 rounded-xl border-2 border-neutral-950 bg-[#1638FF] px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-white dark:border-white/80"
                >
                  <Plus className="h-4 w-4" />
                  Add Engineering Track
                </button>
              )}
            </div>

            {canEditContent && (creatingService || editingServiceId) && (
              <form
                onSubmit={saveServiceForm}
                className="shadow-4tech-lg rounded-2xl border-2 border-neutral-950 bg-[#F7F9FF] p-6 dark:border-neutral-700 dark:bg-[#111520]"
              >
                <div className="mb-4 flex items-center justify-between border-b border-neutral-300 pb-3 dark:border-neutral-800">
                  <h3 className="font-display text-lg font-bold">
                    {creatingService ? 'New Engineering Track' : 'Edit Engineering Track'}
                  </h3>
                  <button
                    type="button"
                    onClick={() => {
                      setCreatingService(false);
                      setEditingServiceId(null);
                    }}
                    className="cursor-pointer rounded-lg border border-neutral-950 p-1.5 dark:border-neutral-700"
                    aria-label="Cancel editing track"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  <div>
                    <label className={labelClass}>Track Code</label>
                    <input
                      type="text"
                      required
                      value={serviceDraft.code}
                      onChange={(e) =>
                        setServiceDraft((p) => ({ ...p, code: e.target.value }))
                      }
                      className={inputClass}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className={labelClass}>Track Title *</label>
                    <input
                      type="text"
                      required
                      value={serviceDraft.title}
                      onChange={(e) =>
                        setServiceDraft((p) => ({ ...p, title: e.target.value }))
                      }
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Delivery Timeline *</label>
                    <input
                      type="text"
                      required
                      value={serviceDraft.timeline}
                      onChange={(e) =>
                        setServiceDraft((p) => ({ ...p, timeline: e.target.value }))
                      }
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Auto-Selected Project Category *</label>
                    <select
                      value={serviceDraft.categoryId}
                      onChange={(e) =>
                        setServiceDraft((p) => ({
                          ...p,
                          categoryId: e.target.value as CategoryId,
                        }))
                      }
                      className={inputClass}
                    >
                      {content.categories.map((cat) => (
                        <option key={cat.id} value={cat.id}>
                          {cat.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className={labelClass}>Card Icon</label>
                    <select
                      value={serviceDraft.iconKey}
                      onChange={(e) =>
                        setServiceDraft((p) => ({
                          ...p,
                          iconKey: e.target.value as ServiceIconKey,
                        }))
                      }
                      className={inputClass}
                    >
                      {ICON_OPTIONS.map((opt) => (
                        <option key={opt.key} value={opt.key}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="sm:col-span-2 lg:col-span-3">
                    <label className={labelClass}>Description *</label>
                    <textarea
                      required
                      rows={2}
                      value={serviceDraft.description}
                      onChange={(e) =>
                        setServiceDraft((p) => ({ ...p, description: e.target.value }))
                      }
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="mt-5 flex justify-end">
                  <button
                    type="submit"
                    className="shadow-4tech shadow-4tech-hover inline-flex cursor-pointer items-center gap-2 rounded-xl border-2 border-neutral-950 bg-[#1638FF] px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-white dark:border-white/80"
                  >
                    <Save className="h-4 w-4" />
                    Save Track
                  </button>
                </div>
              </form>
            )}

            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {content.services.map((service, idx) => {
                const linkedCategory = content.categories.find(
                  (c) => c.id === service.categoryId
                );
                return (
                  <ScrollReveal key={service.id} delayMs={idx * 40}>
                    <div
                      className={`shadow-4tech shadow-4tech-hover flex h-full flex-col justify-between rounded-2xl border-2 border-neutral-950 bg-white p-5 dark:border-neutral-700 dark:bg-[#111520] ${
                        !service.visible ? 'opacity-65' : ''
                      }`}
                    >
                      <div>
                        <div className="mb-3 flex items-center justify-between gap-2">
                          <span className="font-mono text-xs font-bold text-[#1638FF] dark:text-[#7C93FF]">
                            TRACK {service.code}
                          </span>
                          <span className="rounded border border-neutral-950 bg-neutral-100 px-2 py-0.5 font-mono text-[11px] font-bold dark:border-neutral-700 dark:bg-[#090B10]">
                            {service.timeline}
                          </span>
                        </div>
                        <h3 className="font-display text-lg font-bold">{service.title}</h3>
                        <p className="mt-2 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
                          {service.description}
                        </p>
                        <div className="mt-3 rounded-lg border border-neutral-200 bg-[#F7F9FF] px-2.5 py-1.5 font-mono text-[11px] dark:border-neutral-800 dark:bg-[#090B10]">
                          Auto-selects:{' '}
                          <span className="font-bold text-[#1638FF] dark:text-[#7C93FF]">
                            {linkedCategory?.shortName ?? service.categoryId}
                          </span>
                        </div>
                      </div>

                      {canEditContent && (
                        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-neutral-200 pt-3 dark:border-neutral-800">
                          <button
                            type="button"
                            onClick={() => startEditService(service)}
                            className="inline-flex cursor-pointer items-center gap-1 rounded-lg border-2 border-neutral-950 bg-white px-2.5 py-1.5 font-mono text-[11px] font-bold uppercase dark:border-neutral-700 dark:bg-[#090B10]"
                          >
                            <Edit3 className="h-3.5 w-3.5" />
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleServiceVisibility(service.id)}
                            className="inline-flex cursor-pointer items-center gap-1 rounded-lg border-2 border-neutral-950 bg-white px-2.5 py-1.5 font-mono text-[11px] font-bold uppercase dark:border-neutral-700 dark:bg-[#090B10]"
                          >
                            {service.visible ? 'Hide' : 'Show'}
                          </button>

                          {deleteConfirmId === service.id ? (
                            <button
                              type="button"
                              onClick={() => deleteServiceItem(service.id)}
                              className="ml-auto cursor-pointer rounded-lg border-2 border-red-600 bg-red-600 px-2.5 py-1.5 font-mono text-[11px] font-bold uppercase text-white"
                            >
                              Confirm
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setDeleteConfirmId(service.id)}
                              className="ml-auto inline-flex cursor-pointer items-center gap-1 rounded-lg border-2 border-red-600/70 px-2.5 py-1.5 font-mono text-[11px] font-bold uppercase text-red-600 dark:text-red-400"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </section>
        )}

        {/* TAB 3: PAGE COPY & CATEGORIES */}
        {activeTab === 'copy' && (
          <form onSubmit={saveCopyAndCategories} className="space-y-8">
            <ScrollReveal>
              <div className="shadow-4tech rounded-2xl border-2 border-neutral-950 bg-white p-6 dark:border-neutral-700 dark:bg-[#111520]">
                <h2 className="font-display text-2xl font-bold">
                  Hero, Contact &amp; Footer Copy
                </h2>
                <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
                  Update the live copy and enquiry email displayed on the public user page.
                </p>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className={labelClass}>Hero Top Badge</label>
                    <input
                      type="text"
                      required
                      value={settingsDraft.heroBadge}
                      onChange={(e) =>
                        setSettingsDraft((p) => ({ ...p, heroBadge: e.target.value }))
                      }
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Enquiry Target Email *</label>
                    <input
                      type="email"
                      required
                      value={settingsDraft.enquiryEmail}
                      onChange={(e) =>
                        setSettingsDraft((p) => ({ ...p, enquiryEmail: e.target.value }))
                      }
                      className={inputClass}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className={labelClass}>Hero Subtitle</label>
                    <textarea
                      rows={2}
                      required
                      value={settingsDraft.heroSubtitle}
                      onChange={(e) =>
                        setSettingsDraft((p) => ({ ...p, heroSubtitle: e.target.value }))
                      }
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>4 TECH Promise Box Text</label>
                    <textarea
                      rows={2}
                      required
                      value={settingsDraft.promiseText}
                      onChange={(e) =>
                        setSettingsDraft((p) => ({ ...p, promiseText: e.target.value }))
                      }
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Footer Tagline</label>
                    <input
                      type="text"
                      required
                      value={settingsDraft.footerTagline}
                      onChange={(e) =>
                        setSettingsDraft((p) => ({
                          ...p,
                          footerTagline: e.target.value,
                        }))
                      }
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal>
              <div className="shadow-4tech rounded-2xl border-2 border-neutral-950 bg-white p-6 dark:border-neutral-700 dark:bg-[#111520]">
                <h2 className="font-display text-2xl font-bold">
                  Project Category Options &amp; Timelines
                </h2>
                <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
                  These labels and timelines power the Project Category selector on the user page.
                </p>

                <div className="mt-5 grid gap-4 md:grid-cols-2">
                  {categoriesDraft.map((cat, idx) => (
                    <div
                      key={cat.id}
                      className="rounded-xl border-2 border-neutral-950 bg-[#F7F9FF] p-4 dark:border-neutral-700 dark:bg-[#090B10]"
                    >
                      <div className="mb-3 font-mono text-xs font-bold uppercase text-[#1638FF] dark:text-[#7C93FF]">
                        {cat.code} // ID: {cat.id}
                      </div>
                      <div className="space-y-2.5">
                        <div>
                          <label className={labelClass}>Full Dropdown Name</label>
                          <input
                            type="text"
                            required
                            value={cat.name}
                            onChange={(e) =>
                              setCategoriesDraft((prev) =>
                                prev.map((item, i) =>
                                  i === idx ? { ...item, name: e.target.value } : item
                                )
                              )
                            }
                            className={inputClass}
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-2.5">
                          <div>
                            <label className={labelClass}>Short Button Label</label>
                            <input
                              type="text"
                              required
                              value={cat.shortName}
                              onChange={(e) =>
                                setCategoriesDraft((prev) =>
                                  prev.map((item, i) =>
                                    i === idx
                                      ? { ...item, shortName: e.target.value }
                                      : item
                                  )
                                )
                              }
                              className={inputClass}
                            />
                          </div>
                          <div>
                            <label className={labelClass}>Timeline</label>
                            <input
                              type="text"
                              required
                              value={cat.timeline}
                              onChange={(e) =>
                                setCategoriesDraft((prev) =>
                                  prev.map((item, i) =>
                                    i === idx
                                      ? { ...item, timeline: e.target.value }
                                      : item
                                  )
                                )
                              }
                              className={inputClass}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {canEditContent && (
                  <div className="mt-6 flex justify-end">
                    <button
                      type="submit"
                      className="shadow-4tech shadow-4tech-hover inline-flex cursor-pointer items-center gap-2 rounded-xl border-2 border-neutral-950 bg-[#1638FF] px-6 py-3 font-mono text-xs font-bold uppercase tracking-wider text-white dark:border-white/80"
                    >
                      <Save className="h-4 w-4" />
                      Save Copy &amp; Categories
                    </button>
                  </div>
                )}
              </div>
            </ScrollReveal>
          </form>
        )}

        {/* TAB 4: ENQUIRIES */}
        {activeTab === 'enquiries' && (
          <section className="space-y-6">
            <div>
              <h2 className="font-display text-2xl font-bold">
                Submitted Project Enquiries
              </h2>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">
                Project inquiries submitted from the modal or contact form and stored in Supabase.
              </p>
            </div>

            {enquiries.length === 0 ? (
              <div className="shadow-4tech rounded-2xl border-2 border-neutral-950 bg-[#F7F9FF] p-10 text-center dark:border-neutral-700 dark:bg-[#111520]">
                <Inbox className="mx-auto h-10 w-10 text-[#1638FF] dark:text-[#7C93FF]" />
                <h3 className="mt-3 font-display text-lg font-bold">
                  No Enquiries Recorded Yet
                </h3>
                <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
                  Submissions sent through the public project form will appear here for tracking.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {enquiries.map((enq, idx) => (
                  <ScrollReveal key={enq.id} delayMs={idx * 35}>
                    <div className="shadow-4tech rounded-2xl border-2 border-neutral-950 bg-white p-5 dark:border-neutral-700 dark:bg-[#111520]">
                      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-neutral-200 pb-3 dark:border-neutral-800">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="font-display text-lg font-bold">{enq.name}</h3>
                            <span className="rounded border border-neutral-950 bg-[#EEF2FF] px-2 py-0.5 font-mono text-[11px] font-bold text-[#1638FF] dark:border-[#4D6BFF]/40 dark:bg-[#1638FF]/20 dark:text-[#93A6FF]">
                              {enq.category}
                            </span>
                            <span className="font-mono text-[11px] text-neutral-500">
                              {new Date(enq.createdAt).toLocaleString()}
                            </span>
                          </div>
                          <div className="mt-1 font-mono text-xs text-neutral-600 dark:text-neutral-400">
                            {enq.email} • {enq.company}
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <select
                            aria-label={`Status for ${enq.name}`}
                            disabled={!canEditContent}
                            value={enq.status}
                            onChange={(e) =>
                              updateEnquiryStatus(
                                enq.id,
                                e.target.value as ProjectEnquiry['status']
                              )
                            }
                            className="rounded-lg border-2 border-neutral-950 bg-white px-2.5 py-1 font-mono text-xs font-bold uppercase disabled:opacity-60 dark:border-neutral-700 dark:bg-[#090B10]"
                          >
                            <option value="new">New</option>
                            <option value="reviewed">Reviewed</option>
                            <option value="replied">Replied</option>
                          </select>
                          {canEditContent && (
                            <button
                              type="button"
                              onClick={() => deleteEnquiry(enq.id)}
                              aria-label={`Delete enquiry from ${enq.name}`}
                              className="cursor-pointer rounded-lg border-2 border-red-600/70 p-1.5 text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/30"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          )}
                        </div>
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
                        {enq.brief}
                      </p>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            )}
          </section>
        )}
      </main>
    </div>
  );
}

export default AdminPage;
