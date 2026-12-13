import { useState, useCallback, useEffect } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Code2,
  Cpu,
  Globe,
  KeyRound,
  Layers,
  Mail,
  Rocket,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Terminal,
} from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Logo } from './components/Logo';
import { BlueprintExplorer } from './components/BlueprintExplorer';
import { ProjectModal } from './components/ProjectModal';
import { ProjectForm } from './components/ProjectForm';
import { Preloader } from './components/Preloader';
import {
  OWNERSHIP_PROTOCOLS,
  // SHOWCASE_PROJECTS,
} from './data/blueprintData';

const SERVICE_CARDS = [
  {
    code: '01',
    icon: Globe,
    title: 'Showcase & Corporate Websites',
    timeline: '5–7 Days',
    description:
      'High-converting brand websites for agencies, firms, and consultants with edge CDN speed, SEO, and Supabase + Resend lead capture.',
  },
  {
    code: '02',
    icon: Smartphone,
    title: 'Mobile Applications (iOS & Android)',
    timeline: '14–25+ Days',
    description:
      'Cross-platform React Native & Flutter apps with 60fps native navigation, real-time Supabase APIs, push notifications, and Store deployment.',
  },
  {
    code: '03',
    icon: Cpu,
    title: 'Custom Web Apps & SaaS',
    timeline: '21–30+ Days',
    description:
      'Multi-tenant software platforms, client portals, and internal dashboards with Row-Level Security, Google OAuth, and Stripe/Razorpay billing.',
  },
  {
    code: '04',
    icon: Layers,
    title: 'Dynamic CMS & Portfolios',
    timeline: '7–10 Days',
    description:
      'Architects, studios, and media brands get a protected /admin editor and instant ISR publishing without touching a single line of code.',
  },
  {
    code: '05',
    icon: ShoppingBag,
    title: 'E-Commerce Storefronts',
    timeline: '12–18 Days',
    description:
      'Full D2C & digital product stores with variant inventory, persistent carts, Razorpay/Stripe webhooks, and automated order receipts.',
  },
  {
    code: '06',
    icon: Calendar,
    title: 'Booking & Service Portals',
    timeline: '10–14 Days',
    description:
      'Real-time slot locking, Google Calendar sync, .ics + WhatsApp reminders, and optional advance payments for clinics, salons, and coaches.',
  },
];

const PRELAUNCH_CHECKLIST = [
  'Enforced SSL / HTTPS Certificates',
  'Mobile-First Viewport Responsiveness',
  'Full SEO Meta Tags & OpenGraph',
  'Google Search Console Indexing',
  'Automated Form & Email Bounce Testing',
  'Printed / PDF Asset Handover Deed',
];

export function App() {
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalCategory, setModalCategory] = useState<string | undefined>(undefined);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('4tech-theme');
      if (saved === 'dark' || saved === 'light') return saved;
    }
    return 'light';
  });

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

  const openQuote = (category?: string) => {
    setModalCategory(category);
    setModalOpen(true);
  };

  return (
    <>
      {loading && <Preloader onComplete={handlePreloaderComplete} />}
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
            <div className="lg:col-span-7">
              <div className="shadow-4tech mb-5 inline-flex items-center gap-2 rounded-lg border-2 border-neutral-950 bg-white px-3 py-1.5 dark:border-neutral-700 dark:bg-[#111520]">
                <span className="h-2.5 w-2.5 rounded-full bg-[#1638FF]" />
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-neutral-950 dark:text-white">
                  // 4 TECH — SOFTWARE &amp; INFRASTRUCTURE STUDIO
                </span>
              </div>

              <h1 className="font-display text-3xl font-bold leading-[1.08] tracking-tight text-neutral-950 dark:text-white sm:text-5xl lg:text-6xl">
                We Build{' '}
                <span className="inline-block bg-[#1638FF] px-2 py-0.5 text-white sm:px-2.5">
                  Websites, Mobile Apps
                </span>{' '}
                &amp; SaaS You Own 100%.
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-neutral-700 dark:text-neutral-300 sm:text-lg">
                4 TECH engineers high-converting websites, cross-platform mobile applications, dynamic CMS portfolios, e-commerce stores, and custom SaaS platforms—provisioned on clean, client-owned cloud infrastructure from Day 1.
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
                  href="#blueprint"
                  className="shadow-4tech shadow-4tech-hover inline-flex items-center gap-2 rounded-xl border-2 border-neutral-950 bg-white px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-wider text-neutral-950 dark:border-neutral-700 dark:bg-[#111520] dark:text-white sm:text-sm"
                >
                  Explore Delivery Blueprint
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>

              {/* Key Stats Strip */}
              <div className="mt-10 grid grid-cols-3 gap-4 border-t-2 border-neutral-950 pt-6 dark:border-neutral-800 sm:max-w-lg">
                <div>
                  <div className="font-display text-2xl font-bold text-[#1638FF] dark:text-[#7C93FF] sm:text-3xl">
                    5–30d
                  </div>
                  <div className="font-mono text-[11px] font-semibold uppercase text-neutral-600 dark:text-neutral-400">
                    Blueprint Delivery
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
                  <div className="font-display text-2xl font-bold text-neutral-950 dark:text-white sm:text-3xl">
                    6 Tracks
                  </div>
                  <div className="font-mono text-[11px] font-semibold uppercase text-neutral-600 dark:text-neutral-400">
                    Web, Mobile &amp; SaaS
                  </div>
                </div>
              </div>
            </div>

            {/* Right Brand & Architecture Spec Card */}
            <div className="lg:col-span-5">
              <div className="shadow-4tech-lg rounded-2xl border-2 border-neutral-950 bg-white p-6 dark:border-neutral-700 dark:bg-[#111520] sm:p-8">
                <div className="mb-6 flex items-center justify-between border-b-2 border-neutral-950 pb-5 dark:border-neutral-800">
                  <Logo size="md" />
                  <span className="rounded-md border border-neutral-950 bg-[#EEF2FF] px-2.5 py-1 font-mono text-[11px] font-bold uppercase text-[#1638FF] dark:border-[#4D6BFF]/40 dark:bg-[#1638FF]/20 dark:text-[#93A6FF]">
                    STD-2026
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="font-mono text-xs font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                    // CORE INFRASTRUCTURE STACK
                  </div>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {[
                      { label: 'Frontend / Edge', val: 'React / Next.js / Vercel' },
                      { label: 'Mobile Apps', val: 'React Native / Flutter' },
                      { label: 'Auth & Database', val: 'Supabase PostgreSQL' },
                      { label: 'Payments & Mail', val: 'Stripe / Razorpay / Resend' },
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
                    OPERATIONAL GUARANTEE
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-neutral-300">
                    Every repository, database, domain, and payment account is registered under your identity—eliminating vendor lock-in forever.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* TECH STACK MARQUEE STRIP */}
        <div className="border-b-2 border-neutral-950 bg-neutral-950 py-3.5 text-white dark:border-neutral-800 dark:bg-[#111520]">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 font-mono text-xs font-semibold uppercase tracking-widest sm:px-6 lg:px-8">
            <span className="text-[#7C93FF]">// PRODUCTION STACK:</span>
            <span>NEXT.JS &amp; REACT</span>
            <span>•</span>
            <span>REACT NATIVE &amp; FLUTTER</span>
            <span>•</span>
            <span>SUPABASE POSTGRESQL</span>
            <span>•</span>
            <span>VERCEL EDGE</span>
            <span>•</span>
            <span>STRIPE &amp; RAZORPAY</span>
            <span>•</span>
            <span>RESEND API</span>
          </div>
        </div>

        {/* 01 SERVICES & CAPABILITIES */}
        <section id="services" className="border-b-2 border-neutral-950 bg-white py-20 dark:border-neutral-800 dark:bg-[#090B10] lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12 flex flex-col justify-between gap-6 border-b-2 border-neutral-950 pb-8 dark:border-neutral-800 lg:flex-row lg:items-end">
              <div>
                <div className="mb-3 inline-flex items-center gap-2">
                  <span className="bg-[#1638FF] px-2.5 py-1 font-mono text-xs font-bold text-white">
                    01
                  </span>
                  <span className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#1638FF] dark:text-[#7C93FF]">
                    // WHAT WE ENGINEER
                  </span>
                </div>
                <h2 className="font-display text-3xl font-bold tracking-tight text-neutral-950 dark:text-white sm:text-4xl">
                  Full-Spectrum Digital Product Engineering
                </h2>
              </div>
              <p className="max-w-xl text-sm leading-relaxed text-neutral-600 dark:text-neutral-400 sm:text-base">
                From rapid 5-day brand websites to multi-tenant SaaS platforms and native-feel mobile apps, every build follows our strict delivery architecture.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {SERVICE_CARDS.map((service) => {
                const Icon = service.icon;
                return (
                  <div
                    key={service.code}
                    className="shadow-4tech shadow-4tech-hover flex flex-col justify-between rounded-2xl border-2 border-neutral-950 bg-white p-6 dark:border-neutral-700 dark:bg-[#111520]"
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
                      <h3 className="font-display text-xl font-bold text-neutral-950 dark:text-white">
                        {service.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                        {service.description}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-neutral-200 pt-4 dark:border-neutral-800">
                      <button
                        type="button"
                        onClick={() => openQuote(service.title)}
                        className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-neutral-950 hover:text-[#1638FF] dark:text-neutral-200 dark:hover:text-[#7C93FF]"
                      >
                        Scope This Track
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 02 INTERACTIVE BLUEPRINT EXPLORER */}
        <BlueprintExplorer onSelectCategoryForQuote={(cat) => openQuote(cat)} />

        {/* 03 UNIVERSAL OWNERSHIP & HANDOVER PROTOCOL */}
        <section id="ownership" className="border-b-2 border-neutral-950 bg-white py-20 dark:border-neutral-800 dark:bg-[#090B10] lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12 flex flex-col justify-between gap-6 border-b-2 border-neutral-950 pb-8 dark:border-neutral-800 lg:flex-row lg:items-end">
              <div>
                <div className="mb-3 inline-flex items-center gap-2">
                  <span className="bg-[#1638FF] px-2.5 py-1 font-mono text-xs font-bold text-white">
                    03
                  </span>
                  <span className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#1638FF] dark:text-[#7C93FF]">
                    // UNIVERSAL OWNERSHIP &amp; HANDOVER PROTOCOL
                  </span>
                </div>
                <h2 className="font-display text-3xl font-bold tracking-tight text-neutral-950 dark:text-white sm:text-4xl">
                  Zero Lock-In. Your Accounts From Day One.
                </h2>
              </div>
              <p className="max-w-xl text-sm leading-relaxed text-neutral-600 dark:text-neutral-400 sm:text-base">
                Many agencies hold client domains, code, and databases hostage. 4 TECH enforces a strict three-tier ownership protocol so your business always controls its digital assets.
              </p>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              {OWNERSHIP_PROTOCOLS.map((tier, idx) => {
                const Icons = [KeyRound, ShieldCheck, Rocket];
                const TierIcon = Icons[idx];
                return (
                  <div
                    key={tier.code}
                    className="shadow-4tech rounded-2xl border-2 border-neutral-950 bg-[#F7F9FF] p-6 dark:border-neutral-700 dark:bg-[#111520] sm:p-7"
                  >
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
                );
              })}
            </div>

            {/* Universal Pre-Launch QA Checklist Banner */}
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

        {/* 05 CONTACT / LEAD CAPTURE */}
        <section id="contact" className="bg-white py-20 dark:bg-[#090B10] lg:py-24">
          <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-5">
              <div className="mb-3 inline-flex items-center gap-2">
                <span className="bg-[#1638FF] px-2.5 py-1 font-mono text-xs font-bold text-white">
                  04
                </span>
                <span className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#1638FF] dark:text-[#7C93FF]">
                  // INITIATE BUILD
                </span>
              </div>
              <h2 className="font-display text-3xl font-bold tracking-tight text-neutral-950 dark:text-white sm:text-4xl">
                Ready to Ship Your Website, App, or SaaS?
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400 sm:text-base">
                Share your project category and requirements. We&apos;ll classify your scope, map out the exact cloud infrastructure, and send a day-by-day delivery roadmap.
              </p>

              <div className="mt-8 space-y-4">
                <div className="flex items-start gap-3.5 rounded-xl border-2 border-neutral-950 bg-[#F7F9FF] p-4 dark:border-neutral-700 dark:bg-[#111520]">
                  <Code2 className="mt-0.5 h-5 w-5 shrink-0 text-[#1638FF] dark:text-[#7C93FF]" />
                  <div>
                    <div className="font-display text-sm font-bold text-neutral-950 dark:text-white">
                      Clean Account Separation
                    </div>
                    <div className="text-xs text-neutral-600 dark:text-neutral-400">
                      GitHub, Vercel, Supabase, Hostinger &amp; Resend provisioned in your name.
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3.5 rounded-xl border-2 border-neutral-950 bg-[#F7F9FF] p-4 dark:border-neutral-700 dark:bg-[#111520]">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#1638FF] dark:text-[#7C93FF]" />
                  <div>
                    <div className="font-display text-sm font-bold text-neutral-950 dark:text-white">
                      Direct Engineering Response
                    </div>
                    <div className="text-xs text-neutral-600 dark:text-neutral-400">
                      Replies from{' '}
                      <a
                        href="mailto:4techsupport.222@gmail.com"
                        className="font-mono font-semibold text-[#1638FF] hover:underline dark:text-[#7C93FF]"
                      >
                        4techsupport.222@gmail.com
                      </a>{' '}
                      within 24 hours.
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="shadow-4tech-lg rounded-2xl border-2 border-neutral-950 bg-white p-6 dark:border-neutral-700 dark:bg-[#111520] sm:p-8">
                <ProjectForm />
              </div>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="border-t-2 border-neutral-950 bg-neutral-950 py-12 text-white dark:border-neutral-800 dark:bg-[#05070B]">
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
                  Websites • Mobile Apps • SaaS • Portfolios
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-6 font-mono text-xs uppercase tracking-wider text-neutral-300">
              <a href="#services" className="hover:text-[#7C93FF]">
                Services
              </a>
              <a href="#blueprint" className="hover:text-[#7C93FF]">
                Blueprint
              </a>
              <a href="#ownership" className="hover:text-[#7C93FF]">
                Ownership
              </a>
              {/* <a href="#work" className="hover:text-[#7C93FF]">
                Work
              </a> */}
              <a href="#contact" className="hover:text-[#7C93FF]">
                Contact
              </a>
            </div>

            <div className="font-mono text-xs text-neutral-500">
              © {new Date().getFullYear()} 4 TECH. All rights reserved.
            </div>
          </div>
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
