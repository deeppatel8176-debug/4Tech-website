import { useState, useCallback, useEffect, useRef, lazy, Suspense } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Camera,
  CheckCircle2,
  Clapperboard,
  Code2,
  Cpu,
  Film,
  Globe,
  KeyRound,
  Layers,
  Mail,
  Megaphone,
  Palette,
  Rocket,
  Search,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Logo } from './components/Logo';
import { ShowcaseSection } from './components/ShowcaseSection';
import { ProjectModal } from './components/ProjectModal';
import { ProjectForm } from './components/ProjectForm';
import { Preloader } from './components/Preloader';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { ScrollReveal } from './components/ScrollReveal';
import {
  CREATIVE_SERVICE_CARDS,
  MARKETING_SERVICE_CARDS,
  OWNERSHIP_PROTOCOLS,
  resolveCategoryBlueprint,
  type ExtraServiceCard,
  type ServiceCategoryTab,
  type ServiceIconKey,
} from './data/blueprintData';
import {
  recordSiteVisit,
  recordTrafficAction,
  useSiteContent,
} from './data/siteStore';

const AdminPage = lazy(() => import('./pages/AdminPage'));

const SERVICE_ICON_MAP: Record<ServiceIconKey, typeof Globe> = {
  globe: Globe,
  smartphone: Smartphone,
  cpu: Cpu,
  layers: Layers,
  'shopping-bag': ShoppingBag,
  calendar: Calendar,
  code: Code2,
  rocket: Rocket,
};

const EXTRA_SERVICE_ICON_MAP: Record<ExtraServiceCard['iconKey'], typeof Globe> = {
  instagram: Camera,
  search: Search,
  megaphone: Megaphone,
  clapperboard: Clapperboard,
  film: Film,
  palette: Palette,
  sparkles: Sparkles,
};

const CURRENT_YEAR = new Date().getFullYear();

function isAdminLocation(): boolean {
  if (typeof window === 'undefined') return false;
  const normalizedPath = window.location.pathname.replace(/\/+$/, '');
  const normalizedHash = window.location.hash.toLowerCase();
  return normalizedPath === '/system-access' || normalizedHash.startsWith('#/system-access');
}

const PRELAUNCH_CHECKLIST = [
  'Enforced SSL / HTTPS Security',
  'Mobile-First Responsive Design',
  'Full SEO Meta Tags & OpenGraph',
  'Search Engine Indexing Ready',
  'End-to-End Form & QA Testing',
  '100% Source Code & Asset Ownership',
];

export function App() {
  const [isAdminRoute, setIsAdminRoute] = useState<boolean>(() => isAdminLocation());
  const [loading, setLoading] = useState(() => !isAdminLocation());
  const [modalOpen, setModalOpen] = useState(false);
  const [modalCategory, setModalCategory] = useState<string | undefined>(undefined);
  const [serviceTab, setServiceTab] = useState<ServiceCategoryTab | null>(null);
  const [servicePanelOpen, setServicePanelOpen] = useState(false);
  const closeServiceTimerRef = useRef<number | null>(null);
  const openServiceRafRef = useRef<number | null>(null);

  const clearServiceTimers = useCallback(() => {
    if (closeServiceTimerRef.current !== null) {
      window.clearTimeout(closeServiceTimerRef.current);
      closeServiceTimerRef.current = null;
    }
    if (openServiceRafRef.current !== null) {
      window.cancelAnimationFrame(openServiceRafRef.current);
      openServiceRafRef.current = null;
    }
  }, []);

  const handleCloseServiceTab = useCallback(() => {
    if (!serviceTab) return;
    clearServiceTimers();
    setServicePanelOpen(false);
    closeServiceTimerRef.current = window.setTimeout(() => {
      setServiceTab(null);
      closeServiceTimerRef.current = null;
    }, 620);
  }, [serviceTab, clearServiceTimers]);

  const handleSelectServiceTab = useCallback(
    (tabId: ServiceCategoryTab) => {
      clearServiceTimers();
      if (serviceTab === tabId && servicePanelOpen) {
        handleCloseServiceTab();
        return;
      }
      if (serviceTab === null) {
        setServiceTab(tabId);
        openServiceRafRef.current = window.requestAnimationFrame(() => {
          openServiceRafRef.current = window.requestAnimationFrame(() => {
            setServicePanelOpen(true);
            openServiceRafRef.current = null;
          });
        });
        return;
      }
      setServiceTab(tabId);
      setServicePanelOpen(true);
    },
    [serviceTab, servicePanelOpen, clearServiceTimers, handleCloseServiceTab]
  );

  useEffect(() => {
    return clearServiceTimers;
  }, [clearServiceTimers]);
  const [contactSelection, setContactSelection] = useState<{
    category?: string;
    seq: number;
  }>({ seq: 0 });
  const { content } = useSiteContent();
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('4tech-theme');
      if (saved === 'dark' || saved === 'light') return saved;
    }
    return 'light';
  });

  useEffect(() => {
    const syncRoute = () => {
      const admin = isAdminLocation();
      setIsAdminRoute(admin);
      if (admin) setLoading(false);
    };
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, []);

  useEffect(() => {
    if (!isAdminRoute) {
      recordSiteVisit();
    }
  }, [isAdminRoute]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('4tech-theme', theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const handlePreloaderComplete = useCallback(() => {
    setLoading(false);
  }, []);

  const handleExitAdmin = useCallback(() => {
    const applyExit = () => {
      window.history.pushState({}, '', '/');
      setIsAdminRoute(false);
      setLoading(false);
    };

    const docWithTransition = document as Document & {
      startViewTransition?: (cb: () => void) => void;
    };
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!prefersReduced && typeof docWithTransition.startViewTransition === 'function') {
      docWithTransition.startViewTransition(applyExit);
    } else {
      applyExit();
    }
  }, []);

  const openQuote = (category?: string) => {
    const resolvedName = category
      ? resolveCategoryBlueprint(category, content.categories).name
      : undefined;
    recordTrafficAction('track_select', resolvedName ?? 'General Quote Modal');
    setModalCategory(resolvedName);
    if (resolvedName) {
      setContactSelection((prev) => ({ category: resolvedName, seq: prev.seq + 1 }));
    }
    setModalOpen(true);
  };

  if (isAdminRoute) {
    return (
      <Suspense
        fallback={
          <div className="bg-blueprint-grid flex min-h-screen items-center justify-center bg-white font-mono text-xs font-bold uppercase tracking-wider text-[#1638FF] dark:bg-[#090B10] dark:text-[#7C93FF]">
            // LOADING ADMIN CONSOLE...
          </div>
        }
      >
        <AdminPage
          theme={theme}
          onToggleTheme={toggleTheme}
          onExitAdmin={handleExitAdmin}
        />
      </Suspense>
    );
  }

  const visibleServices = content.services.filter((s) => s.visible);

  return (
    <>
      {loading && <Preloader onComplete={handlePreloaderComplete} />}
      <ScrollProgressBar />
      <div
        id="top"
        className={`min-h-screen overflow-x-clip bg-white text-neutral-950 transition-colors duration-200 dark:bg-[#090B10] dark:text-neutral-100 ${
          !loading ? 'animate-site-reveal' : ''
        }`}
      >
        <Navbar theme={theme} onToggleTheme={toggleTheme} onOpenQuote={openQuote} />

        {/* HERO SECTION */}
        <section className="bg-blueprint-grid relative overflow-hidden border-b-2 border-neutral-950 py-16 dark:border-neutral-800 sm:py-24">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            {/* Left Copy */}
            <div className="animate-hero-enter lg:col-span-7">
              <div className="shadow-4tech mb-5 inline-flex items-center gap-2 rounded-lg border-2 border-neutral-950 bg-white px-3 py-1.5 dark:border-neutral-700 dark:bg-[#111520]">
                <span className="h-2.5 w-2.5 rounded-full bg-[#1638FF]" />
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-neutral-950 dark:text-white">
                  {content.settings.heroBadge}
                </span>
              </div>

              <h1 className="font-display text-3xl font-bold leading-[1.08] tracking-tight text-neutral-950 dark:text-white sm:text-5xl lg:text-6xl">
                We Build{' '}
                <span className="inline-block bg-[#1638FF] px-2 py-0.5 text-white sm:px-2.5">
                  Tech, Marketing
                </span>{' '}
                &amp; Creative Under One Roof.
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-neutral-700 dark:text-neutral-300 sm:text-lg">
                {content.settings.heroSubtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => openQuote()}
                  className="shadow-4tech shadow-4tech-hover inline-flex cursor-pointer items-center gap-2 rounded-xl border-2 border-neutral-950 bg-[#1638FF] px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-wider text-white dark:border-white/80 sm:text-sm"
                >
                  Launch Your Project
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <a
                  href="#services"
                  className="shadow-4tech shadow-4tech-hover inline-flex items-center gap-2 rounded-xl border-2 border-neutral-950 bg-white px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-wider text-neutral-950 dark:border-neutral-700 dark:bg-[#111520] dark:text-white sm:text-sm"
                >
                  Explore Services
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>

              {/* Key Stats Strip */}
              <div className="mt-10 grid grid-cols-3 gap-4 border-t-2 border-neutral-950 pt-6 dark:border-neutral-800 sm:max-w-lg">
                <div>
                  <div className="font-display text-2xl font-bold text-[#1638FF] dark:text-[#7C93FF] sm:text-3xl">
                    Fast
                  </div>
                  <div className="font-mono text-[11px] font-semibold uppercase text-neutral-600 dark:text-neutral-400">
                    Rapid Delivery
                  </div>
                </div>
                <div>
                  <div className="font-display text-2xl font-bold text-neutral-950 dark:text-white sm:text-3xl">
                    100%
                  </div>
                  <div className="font-mono text-[11px] font-semibold uppercase text-neutral-600 dark:text-neutral-400">
                    Client Asset Ownership
                  </div>
                </div>
                <div>
                  <div className="whitespace-nowrap font-display text-2xl font-bold text-neutral-950 dark:text-white sm:text-3xl">
                    3 Teams
                  </div>
                  <div className="font-mono text-[11px] font-semibold uppercase text-neutral-600 dark:text-neutral-400">
                    Tech, Marketing &amp; Creative
                  </div>
                </div>
              </div>
            </div>

            {/* Right Brand & Architecture Spec Card */}
            <div className="animate-hero-enter scroll-parallax-card lg:col-span-5">
              <div className="shadow-4tech-lg rounded-2xl border-2 border-neutral-950 bg-white p-6 dark:border-neutral-700 dark:bg-[#111520] sm:p-8">
                <div className="mb-6 flex items-center justify-between border-b-2 border-neutral-950 pb-5 dark:border-neutral-800">
                  <Logo size="md" />
                  <span className="rounded-md border border-neutral-950 bg-[#EEF2FF] px-2.5 py-1 font-mono text-[11px] font-bold uppercase text-[#1638FF] dark:border-[#4D6BFF]/40 dark:bg-[#1638FF]/20 dark:text-[#93A6FF]">
                    STD-2026
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="font-mono text-xs font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                    // WHAT WE DELIVER
                  </div>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {[
                      { label: 'Tech & Web', val: 'Websites, Mobile Apps & SaaS' },
                      { label: 'Marketing', val: 'Instagram, SEO & Ads (Hype Social)' },
                      { label: 'Creative', val: 'Video Editing, Reels & Graphics' },
                      { label: 'Brand & Store', val: 'Branding, E-Commerce & Portals' },
                    ].map((item) => (
                      <div
                        key={item.label}
                        className="rounded-lg border border-neutral-950 bg-[#F7F9FF] p-3 dark:border-neutral-800 dark:bg-[#090B10]"
                      >
                        <div className="font-mono text-[10px] font-bold uppercase text-[#1638FF] dark:text-[#7C93FF]">
                          {item.label}
                        </div>
                        <div className="mt-1 font-display text-xs font-bold text-neutral-950 dark:text-white sm:text-sm">
                          {item.val}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 rounded-xl border-2 border-neutral-950 bg-neutral-950 p-4 text-white dark:border-neutral-800 dark:bg-[#090B10]">
                  <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#7C93FF]">
                    <Terminal className="h-4 w-4" />
                    THE 4 TECH PROMISE
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-neutral-300">
                    {content.settings.promiseText}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CAPABILITIES MARQUEE STRIP */}
        <div className="border-b-2 border-neutral-950 bg-neutral-950 py-3.5 text-white dark:border-neutral-800 dark:bg-[#111520]">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 font-mono text-xs font-semibold uppercase tracking-widest sm:px-6 lg:px-8">
            <span className="text-[#7C93FF]">// WE BUILD:</span>
            <span>CUSTOM WEBSITES</span>
            <span>•</span>
            <span>MOBILE APPS (IOS &amp; ANDROID)</span>
            <span>•</span>
            <span>SAAS PLATFORMS</span>
            <span>•</span>
            <span>DYNAMIC PORTFOLIOS</span>
            <span>•</span>
            <span>E-COMMERCE STORES</span>
            <span>•</span>
            <span>BOOKING PORTALS</span>
            <span>•</span>
            <span>MARKETING (HYPE SOCIAL)</span>
            <span>•</span>
            <span>VIDEO &amp; BRANDING</span>
          </div>
        </div>

        {/* 01 SERVICES & CAPABILITIES */}
        <section id="services" className="border-b-2 border-neutral-950 bg-white py-20 dark:border-neutral-800 dark:bg-[#090B10] lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <ScrollReveal>
              <div className="mb-12 flex flex-col justify-between gap-6 border-b-2 border-neutral-950 pb-8 dark:border-neutral-800 lg:flex-row lg:items-end">
                <div>
                  <div className="mb-3 inline-flex items-center gap-2">
                    <span className="bg-[#1638FF] px-2.5 py-1 font-mono text-xs font-bold text-white">
                      01
                    </span>
                    <span className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#1638FF] dark:text-[#7C93FF]">
                      // WHAT WE DO
                    </span>
                  </div>
                  <h2 className="font-display text-3xl font-bold tracking-tight text-neutral-950 dark:text-white sm:text-4xl">
                    Tech, Marketing &amp; Creative Services
                  </h2>
                </div>
                <p className="max-w-xl text-sm leading-relaxed text-neutral-600 dark:text-neutral-400 sm:text-base">
                  From websites, mobile apps, and SaaS to Hype Social marketing, SEO, Reels, and branding—click any category below to explore all services.
                </p>
              </div>
            </ScrollReveal>

            {/* Large Category Boxes: Tech / Marketing / Creative */}
            <div
              role="tablist"
              aria-label="Service categories"
              className="grid gap-6 md:grid-cols-3"
            >
              {(
                [
                  {
                    id: 'tech',
                    code: '01',
                    label: 'Tech',
                    sublabel: '4 TECH',
                    summary:
                      'Websites, mobile apps, SaaS platforms, CMS, e-commerce, and booking systems.',
                    count: visibleServices.length,
                    icon: Code2,
                  },
                  {
                    id: 'marketing',
                    code: '02',
                    label: 'Marketing',
                    sublabel: 'Hype Social',
                    summary:
                      'Instagram growth, SEO, paid ads, and social media management.',
                    count: MARKETING_SERVICE_CARDS.length,
                    icon: Megaphone,
                  },
                  {
                    id: 'creative',
                    code: '03',
                    label: 'Creative',
                    sublabel: 'Studio',
                    summary:
                      'Video editing, Reels, graphic design, and brand identity.',
                    count: CREATIVE_SERVICE_CARDS.length,
                    icon: Clapperboard,
                  },
                ] as const
              ).map((box, idx) => {
                const BoxIcon = box.icon;
                const active = serviceTab === box.id && servicePanelOpen;
                return (
                  <ScrollReveal key={box.id} delayMs={idx * 60}>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => handleSelectServiceTab(box.id)}
                      className={`group flex h-full w-full cursor-pointer flex-col justify-between rounded-2xl border-2 border-neutral-950 p-6 text-left transition-all sm:p-8 ${
                        active
                          ? 'bg-[#1638FF] text-white shadow-[-5px_5px_0px_#0a0a0a] dark:border-white/80 dark:shadow-[-5px_5px_0px_#ffffff]'
                          : 'shadow-4tech shadow-4tech-hover bg-white text-neutral-950 dark:border-neutral-700 dark:bg-[#111520] dark:text-white'
                      }`}
                    >
                      <div>
                        <div className="mb-6 flex items-center justify-between">
                          <div
                            className={`flex h-14 w-14 items-center justify-center rounded-xl border-2 ${
                              active
                                ? 'border-white/40 bg-white/15 text-white'
                                : 'border-neutral-950 bg-[#EEF2FF] text-[#1638FF] dark:border-neutral-700 dark:bg-[#1638FF]/20 dark:text-[#7C93FF]'
                            }`}
                          >
                            <BoxIcon className="h-7 w-7" />
                          </div>
                          <span
                            className={`rounded-md border px-2.5 py-1 font-mono text-xs font-bold uppercase ${
                              active
                                ? 'border-white/40 bg-white/15 text-white'
                                : 'border-neutral-950 bg-neutral-100 text-neutral-900 dark:border-neutral-700 dark:bg-[#090B10] dark:text-neutral-200'
                            }`}
                          >
                            {box.sublabel}
                          </span>
                        </div>

                        <div
                          className={`mb-1 font-mono text-xs font-bold uppercase tracking-wider ${
                            active
                              ? 'text-white/80'
                              : 'text-[#1638FF] dark:text-[#7C93FF]'
                          }`}
                        >
                          CATEGORY {box.code}
                        </div>
                        <h3 className="font-display text-2xl font-bold sm:text-3xl">
                          {box.label}
                        </h3>
                        <p
                          className={`mt-2.5 text-sm leading-relaxed ${
                            active
                              ? 'text-white/90'
                              : 'text-neutral-600 dark:text-neutral-400'
                          }`}
                        >
                          {box.summary}
                        </p>
                      </div>

                      <div
                        className={`mt-6 flex items-center justify-between border-t pt-4 font-mono text-xs font-bold uppercase tracking-wider ${
                          active
                            ? 'border-white/25 text-white'
                            : 'border-neutral-200 text-neutral-950 group-hover:text-[#1638FF] dark:border-neutral-800 dark:text-neutral-200 dark:group-hover:text-[#7C93FF]'
                        }`}
                      >
                        <span>{box.count} Services</span>
                        <span className="inline-flex items-center gap-1">
                          {active ? 'Hide Details' : 'View Services'}
                          <ArrowRight
                            className={`h-4 w-4 transition-transform ${
                              active ? 'rotate-90' : 'group-hover:translate-x-0.5'
                            }`}
                          />
                        </span>
                      </div>
                    </button>
                  </ScrollReveal>
                );
              })}
            </div>

            {serviceTab !== null && (
              <div
                data-open={servicePanelOpen ? 'true' : 'false'}
                className="service-panel-shell"
              >
                <div className="service-panel-inner">
                  <div
                    key={serviceTab}
                    className="service-panel-card rounded-2xl border-2 border-neutral-950 bg-[#F7F9FF] p-5 dark:border-neutral-700 dark:bg-[#0D111A] sm:p-7"
                  >
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b-2 border-neutral-950 pb-4 dark:border-neutral-800">
                  <div>
                    <div className="font-mono text-xs font-bold uppercase tracking-wider text-[#1638FF] dark:text-[#7C93FF]">
                      // {serviceTab.toUpperCase()} SERVICES
                    </div>
                    <h3 className="font-display text-2xl font-bold text-neutral-950 dark:text-white">
                      {serviceTab === 'tech'
                        ? 'Tech Engineering Tracks'
                        : serviceTab === 'marketing'
                        ? 'Marketing Services (Hype Social)'
                        : 'Creative Studio Services'}
                    </h3>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    {serviceTab === 'marketing' && (
                      <a
                        href="https://thehypesocial.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border-2 border-neutral-950 bg-[#1638FF] px-3 py-1.5 font-mono text-xs font-bold uppercase text-white hover:opacity-90 dark:border-white/70"
                      >
                        Visit Hype Social
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={handleCloseServiceTab}
                      className="cursor-pointer rounded-lg border-2 border-neutral-950 bg-white px-3 py-1.5 font-mono text-xs font-bold uppercase text-neutral-950 transition-colors hover:bg-neutral-100 dark:border-neutral-700 dark:bg-[#111520] dark:text-white dark:hover:bg-neutral-800"
                    >
                      Close
                    </button>
                  </div>
                </div>

                {serviceTab === 'tech' && (
                  <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {visibleServices.map((service) => {
                      const Icon = SERVICE_ICON_MAP[service.iconKey] ?? Globe;
                      return (
                        <div
                          key={service.id}
                          className="group shadow-4tech shadow-4tech-hover relative flex h-full flex-col justify-between rounded-2xl border-2 border-neutral-950 bg-white p-6 dark:border-neutral-700 dark:bg-[#111520]"
                        >
                          <div>
                            <div className="mb-5 flex items-center justify-between">
                              <div className="flex h-12 w-12 items-center justify-center rounded-xl border-2 border-neutral-950 bg-[#EEF2FF] text-[#1638FF] dark:border-neutral-700 dark:bg-[#1638FF]/20 dark:text-[#7C93FF]">
                                <Icon className="h-6 w-6" />
                              </div>
                              <span className="rounded-md border border-neutral-950 bg-neutral-100 px-2.5 py-1 font-mono text-xs font-bold text-neutral-900 dark:border-neutral-700 dark:bg-[#090B10] dark:text-neutral-200">
                                {service.timeline}
                              </span>
                            </div>
                            <div className="mb-1 font-mono text-xs font-bold text-[#1638FF] dark:text-[#7C93FF]">
                              TRACK {service.code}
                            </div>
                            <h4 className="font-display text-xl font-bold text-neutral-950 dark:text-white">
                              {service.title}
                            </h4>
                            <p className="mt-2.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                              {service.description}
                            </p>
                          </div>

                          <div className="mt-6 border-t border-neutral-200 pt-4 dark:border-neutral-800">
                            <button
                              type="button"
                              onClick={() => openQuote(service.categoryId)}
                              className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-neutral-950 group-hover:text-[#1638FF] hover:text-[#1638FF] after:absolute after:inset-0 after:rounded-2xl dark:text-neutral-200 dark:group-hover:text-[#7C93FF] dark:hover:text-[#7C93FF]"
                            >
                              Scope This Track
                              <ArrowRight className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {serviceTab !== 'tech' && (
                  <div
                    className={`grid gap-6 md:grid-cols-2 ${
                      serviceTab === 'marketing' ? 'lg:grid-cols-3' : 'lg:grid-cols-4'
                    }`}
                  >
                    {(serviceTab === 'marketing'
                      ? MARKETING_SERVICE_CARDS
                      : CREATIVE_SERVICE_CARDS
                    ).map((card) => {
                      const Icon = EXTRA_SERVICE_ICON_MAP[card.iconKey] ?? Sparkles;
                      return (
                        <div
                          key={card.id}
                          className="group shadow-4tech shadow-4tech-hover relative flex h-full flex-col justify-between rounded-2xl border-2 border-neutral-950 bg-white p-6 dark:border-neutral-700 dark:bg-[#111520]"
                        >
                          <div>
                            <div className="mb-5 flex items-center justify-between">
                              <div className="flex h-12 w-12 items-center justify-center rounded-xl border-2 border-neutral-950 bg-[#EEF2FF] text-[#1638FF] dark:border-neutral-700 dark:bg-[#1638FF]/20 dark:text-[#7C93FF]">
                                <Icon className="h-6 w-6" />
                              </div>
                              <span className="rounded-md border border-neutral-950 bg-neutral-100 px-2.5 py-1 font-mono text-xs font-bold text-neutral-900 dark:border-neutral-700 dark:bg-[#090B10] dark:text-neutral-200">
                                {card.badge}
                              </span>
                            </div>
                            <div className="mb-1 font-mono text-xs font-bold text-[#1638FF] dark:text-[#7C93FF]">
                              {serviceTab === 'marketing' ? 'MARKETING' : 'CREATIVE'} {card.code}
                            </div>
                            <h4 className="font-display text-xl font-bold text-neutral-950 dark:text-white">
                              {card.title}
                            </h4>
                            <p className="mt-2.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                              {card.description}
                            </p>
                          </div>

                          <div className="mt-6 border-t border-neutral-200 pt-4 dark:border-neutral-800">
                            <button
                              type="button"
                              onClick={() => openQuote()}
                              className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-neutral-950 group-hover:text-[#1638FF] hover:text-[#1638FF] after:absolute after:inset-0 after:rounded-2xl dark:text-neutral-200 dark:group-hover:text-[#7C93FF] dark:hover:text-[#7C93FF]"
                            >
                              Enquire Now
                              <ArrowRight className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* 02 PROJECT SHOWCASE */}
        <ShowcaseSection
          items={content.showcaseItems}
          onSelectProject={(cat) => openQuote(cat)}
        />

        {/* 03 WHY CHOOSE 4 TECH */}
        <section id="why-us" className="border-b-2 border-neutral-950 bg-white py-20 dark:border-neutral-800 dark:bg-[#090B10] lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <ScrollReveal>
              <div className="mb-12 flex flex-col justify-between gap-6 border-b-2 border-neutral-950 pb-8 dark:border-neutral-800 lg:flex-row lg:items-end">
                <div>
                  <div className="mb-3 inline-flex items-center gap-2">
                    <span className="bg-[#1638FF] px-2.5 py-1 font-mono text-xs font-bold text-white">
                      03
                    </span>
                    <span className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#1638FF] dark:text-[#7C93FF]">
                      // WHY CHOOSE 4 TECH
                    </span>
                  </div>
                  <h2 className="font-display text-3xl font-bold tracking-tight text-neutral-950 dark:text-white sm:text-4xl">
                    Built to Scale. Owned 100% By You.
                  </h2>
                </div>
                <p className="max-w-xl text-sm leading-relaxed text-neutral-600 dark:text-neutral-400 sm:text-base">
                  We partner with startups, studios, and growing businesses across tech, marketing, and creative—with complete transparency, clean execution, and zero vendor lock-in.
                </p>
              </div>
            </ScrollReveal>

            <div className="grid gap-6 lg:grid-cols-3">
              {OWNERSHIP_PROTOCOLS.map((tier, idx) => {
                const Icons = [KeyRound, ShieldCheck, Rocket];
                const TierIcon = Icons[idx];
                return (
                  <ScrollReveal key={tier.code} delayMs={idx * 70}>
                    <div className="shadow-4tech h-full rounded-2xl border-2 border-neutral-950 bg-[#F7F9FF] p-6 dark:border-neutral-700 dark:bg-[#111520] sm:p-7">
                      <div className="mb-4 flex items-center justify-between">
                        <span className="bg-[#1638FF] px-2.5 py-1 font-mono text-xs font-bold text-white">
                          {tier.code}
                        </span>
                        <TierIcon className="h-6 w-6 text-neutral-950 dark:text-white" />
                      </div>
                      <h3 className="font-display text-xl font-bold text-neutral-950 dark:text-white">
                        {tier.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
                        {tier.description}
                      </p>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>

            {/* Universal Pre-Launch QA Checklist Banner */}
            <ScrollReveal>
              <div className="shadow-4tech-blue mt-10 rounded-2xl border-2 border-neutral-950 bg-neutral-950 p-6 text-white dark:border-neutral-700 dark:bg-[#111520] sm:p-8">
                <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
                  <div>
                    <div className="font-mono text-xs font-bold uppercase tracking-wider text-[#7C93FF]">
                      // MANDATORY SIGN-OFF GATE
                    </div>
                    <h3 className="mt-1 font-display text-2xl font-bold">
                      Universal Pre-Launch QA Checklist
                    </h3>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {PRELAUNCH_CHECKLIST.map((item) => (
                      <div key={item} className="flex items-center gap-2 text-xs sm:text-sm">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#4D6BFF]" />
                        <span className="text-neutral-200">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* 04 FEATURED BUILDS / PORTFOLIO (commented out for now)
        <section id="work" className="bg-blueprint-dots border-b-2 border-neutral-950 bg-[#F7F9FF] py-20 dark:border-neutral-800 dark:bg-[#0D111A] lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12 flex flex-col justify-between gap-6 border-b-2 border-neutral-950 pb-8 dark:border-neutral-800 lg:flex-row lg:items-end">
              <div>
                <div className="mb-3 inline-flex items-center gap-2">
                  <span className="bg-[#1638FF] px-2.5 py-1 font-mono text-xs font-bold text-white">
                    04
                  </span>
                  <span className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#1638FF] dark:text-[#7C93FF]">
                    // REPRESENTATIVE ARCHITECTURE BUILDS
                  </span>
                </div>
                <h2 className="font-display text-3xl font-bold tracking-tight text-neutral-950 dark:text-white sm:text-4xl">
                  Built for Speed, Scale &amp; Revenue
                </h2>
              </div>
              <button
                type="button"
                onClick={() => openQuote()}
                className="shadow-4tech shadow-4tech-hover inline-flex cursor-pointer items-center gap-2 self-start rounded-xl border-2 border-neutral-950 bg-white px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-neutral-950 dark:border-neutral-700 dark:bg-[#111520] dark:text-white lg:self-auto"
              >
                Build Yours Next
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {SHOWCASE_PROJECTS.map((project) => (
                <div
                  key={project.code}
                  className="shadow-4tech shadow-4tech-hover flex flex-col justify-between rounded-2xl border-2 border-neutral-950 bg-white p-6 dark:border-neutral-700 dark:bg-[#111520] sm:p-7"
                >
                  <div>
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-[#1638FF] dark:text-[#7C93FF]">
                        {project.code} // {project.category.toUpperCase()}
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {project.metrics.map((metric) => (
                          <span
                            key={metric}
                            className="rounded border border-neutral-950 bg-[#EEF2FF] px-2 py-0.5 font-mono text-[10px] font-bold text-neutral-950 dark:border-[#4D6BFF]/40 dark:bg-[#1638FF]/20 dark:text-[#93A6FF]"
                          >
                            {metric}
                          </span>
                        ))}
                      </div>
                    </div>
                    <h3 className="font-display text-2xl font-bold text-neutral-950 dark:text-white">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-neutral-200 pt-4 dark:border-neutral-800">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded bg-neutral-100 px-2.5 py-1 font-mono text-xs font-medium text-neutral-800 dark:bg-[#090B10] dark:text-neutral-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => openQuote(project.category)}
                      className="inline-flex cursor-pointer items-center gap-1 font-mono text-xs font-bold uppercase text-[#1638FF] hover:underline dark:text-[#7C93FF]"
                    >
                      Similar Build
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        */}

        {/* 04 CONTACT / LEAD CAPTURE */}
        <section id="contact" className="bg-white py-20 dark:bg-[#090B10] lg:py-24">
          <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-5">
              <ScrollReveal>
                <div className="mb-3 inline-flex items-center gap-2">
                  <span className="bg-[#1638FF] px-2.5 py-1 font-mono text-xs font-bold text-white">
                    04
                  </span>
                  <span className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#1638FF] dark:text-[#7C93FF]">
                    // INITIATE BUILD
                  </span>
                </div>
                <h2 className="font-display text-3xl font-bold tracking-tight text-neutral-950 dark:text-white sm:text-4xl">
                  Ready to Grow With Tech, Marketing &amp; Creative?
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400 sm:text-base">
                  Share your goals—website, app, SaaS, marketing, or video. We&apos;ll review your vision and send back a clear scope, timeline, and quote.
                </p>

                <div className="mt-8 space-y-4">
                  <div className="flex items-start gap-3.5 rounded-xl border-2 border-neutral-950 bg-[#F7F9FF] p-4 dark:border-neutral-700 dark:bg-[#111520]">
                    <Code2 className="mt-0.5 h-5 w-5 shrink-0 text-[#1638FF] dark:text-[#7C93FF]" />
                    <div>
                      <div className="font-display text-sm font-bold text-neutral-950 dark:text-white">
                        100% Ownership &amp; One Team
                      </div>
                      <div className="text-xs text-neutral-600 dark:text-neutral-400">
                        Clean code, sharp creative, and full ownership of every digital asset from day one.
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3.5 rounded-xl border-2 border-neutral-950 bg-[#F7F9FF] p-4 dark:border-neutral-700 dark:bg-[#111520]">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#1638FF] dark:text-[#7C93FF]" />
                    <div>
                      <div className="font-display text-sm font-bold text-neutral-950 dark:text-white">
                        Direct Team Response
                      </div>
                      <div className="text-xs text-neutral-600 dark:text-neutral-400">
                        Replies from{' '}
                        <a
                          href={`mailto:${content.settings.enquiryEmail}`}
                          className="font-mono font-semibold text-[#1638FF] hover:underline dark:text-[#7C93FF]"
                        >
                          {content.settings.enquiryEmail}
                        </a>{' '}
                        within 24 hours.
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            <div className="lg:col-span-7">
              <ScrollReveal delayMs={80}>
                <div className="shadow-4tech-lg rounded-2xl border-2 border-neutral-950 bg-white p-6 dark:border-neutral-700 dark:bg-[#111520] sm:p-8">
                  <ProjectForm
                    initialCategory={contactSelection.category}
                    selectionSeq={contactSelection.seq}
                  />
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="border-t-2 border-neutral-950 bg-neutral-950 py-12 text-white dark:border-neutral-800 dark:bg-[#05070B]">
          <ScrollReveal>
            <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
              <div className="flex items-center gap-4">
                <img
                  src="/logo.png"
                  alt="4 TECH Logo"
                  className="h-12 w-12 rounded-xl border border-white/20 bg-white object-contain p-0.5"
                />
                <div>
                  <div className="font-display text-lg font-bold tracking-[0.18em]">4 TECH</div>
                  <div className="font-mono text-xs text-neutral-400">
                    {content.settings.footerTagline}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-6 font-mono text-xs uppercase tracking-wider text-neutral-300">
                <a href="#services" className="hover:text-[#7C93FF]">
                  Services
                </a>
                <a href="#showcase" className="hover:text-[#7C93FF]">
                  Showcase
                </a>
                <a href="#why-us" className="hover:text-[#7C93FF]">
                  Why 4 TECH
                </a>
                {/* <a href="#work" className="hover:text-[#7C93FF]">
                  Work
                </a> */}
                <a href="#contact" className="hover:text-[#7C93FF]">
                  Contact
                </a>
              </div>

              <div className="font-mono text-xs text-neutral-500">
                © {CURRENT_YEAR} 4 TECH. All rights reserved.
              </div>
            </div>
          </ScrollReveal>
        </footer>
      </div>

      <ProjectModal
        isOpen={modalOpen}
        initialCategory={modalCategory}
        onClose={() => setModalOpen(false)}
      />
    </>
  );
}

export default App;
