export interface InfraLayer {
  layer: string;
  platform: string;
  purpose: string;
}

export interface RoadmapPhase {
  phase: string;
  milestone: string;
  deliverables: string;
}

export interface CategoryBlueprint {
  id: string;
  code: string;
  name: string;
  shortName: string;
  timeline: string;
  useCase: string;
  summary: string;
  stack: string[];
  infrastructure: InfraLayer[];
  roadmap: RoadmapPhase[];
}

export const CATEGORY_BLUEPRINTS: CategoryBlueprint[] = [
  {
    id: 'showcase',
    code: '01',
    name: 'Showcase & Contact Website',
    shortName: 'Showcase & Contact',
    timeline: '5–7 Days',
    useCase: 'Agencies, architecture firms, consultants, and local businesses needing brand credibility and lead capture.',
    summary:
      'High-converting digital presence designed for service businesses, architecture firms, and corporate portfolios where speed, visual polish, and reliable lead capture are the primary goals.',
    stack: ['Google', 'GitHub', 'Vercel', 'Hostinger', 'Supabase', 'Resend'],
    infrastructure: [
      {
        layer: 'Identity & OAuth',
        platform: 'Google Account + Cloud Console',
        purpose: 'Master email for all sign-ups; OAuth 2.0 credentials if admin login or Google Maps embeds are required.',
      },
      {
        layer: 'Source Control',
        platform: 'GitHub',
        purpose: 'Private repository storing the AI-assisted codebase; linked directly to Vercel for automatic builds.',
      },
      {
        layer: 'Frontend Hosting',
        platform: 'Vercel',
        purpose: 'Global edge CDN deployment with instant preview URLs and automatic SSL certificate generation.',
      },
      {
        layer: 'Domain & DNS',
        platform: 'Hostinger',
        purpose: 'Custom domain registration and DNS management (pointing A and CNAME records to Vercel).',
      },
      {
        layer: 'Lead Database',
        platform: 'Supabase',
        purpose: 'Lightweight PostgreSQL table storing contact form inquiries as a permanent backup to email alerts.',
      },
      {
        layer: 'Transactional Email',
        platform: 'Resend',
        purpose: "Verified domain email API ensuring inquiry notifications land in the client's inbox without spam flags.",
      },
    ],
    roadmap: [
      {
        phase: 'Day 1',
        milestone: 'Provisioning & Assets',
        deliverables: 'Create client Google, GitHub, Vercel, Supabase, and Resend accounts; collect brand logo, copy, and photos.',
      },
      {
        phase: 'Days 2–3',
        milestone: 'UI & Core Build',
        deliverables: 'Develop responsive pages (Home, About, Services, Work, Contact) using AI-assisted workflow and push to GitHub.',
      },
      {
        phase: 'Day 4',
        milestone: 'Backend & Forms',
        deliverables: 'Connect contact forms to Supabase lead table and configure Resend API for instant email notifications.',
      },
      {
        phase: 'Day 5',
        milestone: 'Domain & QA Audit',
        deliverables: 'Point Hostinger DNS to Vercel, verify SSL, test mobile responsiveness, and check page load speeds.',
      },
      {
        phase: 'Days 6–7',
        milestone: 'Buffer & Handover',
        deliverables: 'Incorporate client feedback, finalize SEO meta tags, and deliver the master credentials document.',
      },
    ],
  },
  {
    id: 'cms-portfolio',
    code: '02',
    name: 'Dynamic CMS & Portfolio',
    shortName: 'Dynamic CMS & Portfolio',
    timeline: '7–10 Days',
    useCase: 'Design studios, real estate, blogs, and media brands requiring frequent content or project uploads.',
    summary:
      'Built for clients—such as architects, interior designers, real estate agencies, and publications—who need to add, edit, or delete case studies, listings, or articles without touching code.',
    stack: ['Google', 'GitHub', 'Vercel', 'Supabase (DB + Storage)', 'Hostinger'],
    infrastructure: [
      {
        layer: 'Database & Auth',
        platform: 'Supabase',
        purpose: 'Relational tables for projects/posts, Row-Level Security (RLS) policies, and secure admin authentication.',
      },
      {
        layer: 'Media Storage',
        platform: 'Supabase Storage',
        purpose: 'Dedicated cloud storage buckets with image compression and CDN caching for high-resolution galleries.',
      },
      {
        layer: 'Admin Dashboard',
        platform: 'Custom Route (/admin)',
        purpose: 'Protected internal editor built into the web app so the client can publish updates from any browser.',
      },
      {
        layer: 'Hosting & DNS',
        platform: 'Vercel + Hostinger',
        purpose: 'On-demand revalidation (ISR) so newly published content appears live on the domain within seconds.',
      },
    ],
    roadmap: [
      {
        phase: 'Days 1–2',
        milestone: 'Schema & Storage',
        deliverables: 'Provision accounts; design Supabase database schema (categories, projects, media) and storage buckets.',
      },
      {
        phase: 'Days 3–5',
        milestone: 'Public Frontend',
        deliverables: 'Build dynamic listing grids, filtering, search, and detail templates connected to live database queries.',
      },
      {
        phase: 'Days 6–7',
        milestone: 'Client Admin Panel',
        deliverables: 'Build password-protected /admin dashboard for creating, editing, reordering, and deleting entries.',
      },
      {
        phase: 'Days 8–10',
        milestone: 'Content & Training',
        deliverables: 'Upload initial client portfolio items, configure DNS/SSL, and record a 5-minute walkthrough video for the client.',
      },
    ],
  },
  {
    id: 'ecommerce',
    code: '03',
    name: 'E-Commerce Storefront',
    shortName: 'E-Commerce Storefront',
    timeline: '12–18 Days',
    useCase: 'Retail brands, D2C products, and digital goods requiring cart, inventory, and online checkout.',
    summary:
      'Full-featured online store engineered for physical or digital product sales, complete with inventory tracking, secure payment gateway integration, and automated order receipts.',
    stack: ['Google', 'GitHub', 'Vercel', 'Supabase', 'Razorpay / Stripe', 'Resend'],
    infrastructure: [
      {
        layer: 'Commerce Database',
        platform: 'Supabase',
        purpose: 'Tables for products, variants (size/color), stock counts, customer addresses, and order status tracking.',
      },
      {
        layer: 'Payment Gateway',
        platform: 'Razorpay / Stripe',
        purpose: 'Client-owned merchant account (requires client PAN/GST/bank KYC) connected via secure webhook keys.',
      },
      {
        layer: 'Order Emails',
        platform: 'Resend',
        purpose: 'Automated transactional receipts for buyers and instant fulfillment alerts for the store owner.',
      },
      {
        layer: 'Hosting & Security',
        platform: 'Vercel + Hostinger',
        purpose: 'Server-side API routes for payment signature verification to prevent price tampering.',
      },
    ],
    roadmap: [
      {
        phase: 'Days 1–3',
        milestone: 'KYC & Data Modeling',
        deliverables: 'Initiate Razorpay/Stripe merchant KYC with client; configure Supabase product, cart, and order schemas.',
      },
      {
        phase: 'Days 4–8',
        milestone: 'Catalog & Cart UX',
        deliverables: 'Develop product pages, variant selectors, persistent shopping cart, and mobile-optimized checkout flow.',
      },
      {
        phase: 'Days 9–12',
        milestone: 'Payments & Webhooks',
        deliverables: 'Integrate payment gateway SDK, server-side webhook verification, inventory deduction, and Resend receipts.',
      },
      {
        phase: 'Days 13–15',
        milestone: 'Store Admin Panel',
        deliverables: 'Build order management view for updating shipping status, tracking numbers, and stock quantities.',
      },
      {
        phase: 'Days 16–18',
        milestone: 'Sandbox & Live Cutover',
        deliverables: 'Run end-to-end test transactions in sandbox mode, switch to live API keys, and launch on custom domain.',
      },
    ],
  },
  {
    id: 'booking',
    code: '04',
    name: 'Booking & Service Portal',
    shortName: 'Booking & Service Portal',
    timeline: '10–14 Days',
    useCase: 'Clinics, salons, coaches, and studios needing calendar scheduling, slots, and automated reminders.',
    summary:
      'Automated appointment and consultation platform for clinics, fitness studios, salons, and advisors where real-time slot availability and calendar syncing eliminate manual scheduling.',
    stack: ['Google', 'GitHub', 'Vercel', 'Supabase (Auth + DB)', 'Cal.com / API', 'Resend'],
    infrastructure: [
      {
        layer: 'Scheduling Engine',
        platform: 'Supabase / Cal.com API',
        purpose: 'Time-slot locking logic, buffer times between appointments, and staff/service availability rules.',
      },
      {
        layer: 'Calendar Sync',
        platform: 'Google Cloud Console',
        purpose: 'Google Calendar API integration to automatically block busy hours and generate Google Meet links.',
      },
      {
        layer: 'Reminders & Alerts',
        platform: 'Resend / WhatsApp API',
        purpose: 'Instant booking confirmation emails with calendar invites (.ics) and 24-hour pre-session reminders.',
      },
      {
        layer: 'Advance Payments',
        platform: 'Razorpay / Stripe (Optional)',
        purpose: 'Optional deposit or full consultation fee collection prior to confirming the calendar slot.',
      },
    ],
    roadmap: [
      {
        phase: 'Days 1–2',
        milestone: 'Rules & API Setup',
        deliverables: 'Define working hours, slot durations, and holidays; configure Google Calendar OAuth and Supabase tables.',
      },
      {
        phase: 'Days 3–6',
        milestone: 'Booking Widget & Site',
        deliverables: 'Build service showcase pages and interactive date/time slot picker preventing double-bookings.',
      },
      {
        phase: 'Days 7–10',
        milestone: 'Notifications & Payments',
        deliverables: 'Connect Resend confirmation emails, calendar invites, and optional advance payment checkout.',
      },
      {
        phase: 'Days 11–14',
        milestone: 'Staff View & Launch',
        deliverables: 'Build daily schedule dashboard for the client, run timezone edge-case tests, and deploy live.',
      },
    ],
  },
  {
    id: 'saas',
    code: '05',
    name: 'Custom Web App / SaaS',
    shortName: 'Custom Web App / SaaS',
    timeline: '21–30+ Days',
    useCase: 'Client portals, internal dashboards, and subscription platforms with role-based user accounts.',
    summary:
      'Multi-user software platforms, B2B client portals, and internal business tools requiring authenticated user accounts, role-based access control, and subscription billing.',
    stack: ['Google', 'GitHub', 'Vercel', 'Supabase (Full Suite)', 'Resend', 'Stripe / Razorpay'],
    infrastructure: [
      {
        layer: 'Auth & Security',
        platform: 'Supabase Auth + Google OAuth',
        purpose: 'Email/password login, magic links, Google Sign-In, and strict Row-Level Security isolating user data.',
      },
      {
        layer: 'Relational Backend',
        platform: 'Supabase PostgreSQL',
        purpose: 'Normalized multi-tenant database tables, database functions, and real-time subscriptions.',
      },
      {
        layer: 'Billing & Plans',
        platform: 'Stripe / Razorpay Subscriptions',
        purpose: 'Recurring monthly/annual billing tiers, customer billing portal, and webhook-driven plan gating.',
      },
      {
        layer: 'System Emails',
        platform: 'Resend',
        purpose: 'Welcome onboarding sequences, password resets, team invitations, and billing alerts.',
      },
    ],
    roadmap: [
      {
        phase: 'Days 1–5',
        milestone: 'Architecture & Auth',
        deliverables: 'Map user roles and database ERD; configure Supabase Auth, Google OAuth, and Row-Level Security rules.',
      },
      {
        phase: 'Days 6–15',
        milestone: 'Core Product Workflows',
        deliverables: 'Develop authenticated app shell, core CRUD features, dashboard analytics, and file upload pipelines.',
      },
      {
        phase: 'Days 16–22',
        milestone: 'Subscriptions & Emails',
        deliverables: 'Integrate recurring billing webhooks, feature-tier access limits, and Resend transactional triggers.',
      },
      {
        phase: 'Days 23–30',
        milestone: 'Security Audit & Launch',
        deliverables: 'Penetration-test RLS policies, verify rate limiting, deploy production environment, and hand over docs.',
      },
    ],
  },
  {
    id: 'mobile',
    code: '06',
    name: 'Mobile Application (iOS & Android)',
    shortName: 'Mobile Apps',
    timeline: '14–25+ Days',
    useCase: 'Consumer apps, on-demand marketplaces, field-ops tools, and companion apps for SaaS products.',
    summary:
      'Native-feel cross-platform mobile applications engineered with React Native / Expo or Flutter, backed by Supabase real-time APIs, push notifications, and full App Store & Google Play deployment.',
    stack: ['React Native / Flutter', 'Expo', 'Supabase', 'Push Notifications', 'App Store / Play Store'],
    infrastructure: [
      {
        layer: 'Mobile Client',
        platform: 'React Native / Expo / Flutter',
        purpose: 'Single high-performance codebase compiled for both iOS and Android with 60fps native navigation.',
      },
      {
        layer: 'API & Realtime DB',
        platform: 'Supabase + Edge Functions',
        purpose: 'Shared PostgreSQL backend, offline-capable sync, JWT auth, and secure file uploads.',
      },
      {
        layer: 'Push & Alerts',
        platform: 'FCM / APNs / Expo Push',
        purpose: 'Targeted push notifications, deep linking, and real-time order or booking status updates.',
      },
      {
        layer: 'Store Release',
        platform: 'Apple Developer & Google Play',
        purpose: 'Client-owned developer accounts, TestFlight / internal beta tracks, and production store submission.',
      },
    ],
    roadmap: [
      {
        phase: 'Days 1–4',
        milestone: 'UX Flows & Navigation',
        deliverables: 'Wireframe mobile screens, set up Expo/Flutter repo under client GitHub, and configure Supabase auth.',
      },
      {
        phase: 'Days 5–13',
        milestone: 'Core Screens & APIs',
        deliverables: 'Implement core mobile features, camera/media uploads, push notifications, and real-time data sync.',
      },
      {
        phase: 'Days 14–19',
        milestone: 'QA & Beta Testing',
        deliverables: 'Device testing across iOS & Android viewports, crash-free verification, and TestFlight/APK distribution.',
      },
      {
        phase: 'Days 20–25+',
        milestone: 'Store Review & Launch',
        deliverables: 'Prepare store screenshots, privacy manifests, submit to App Store & Play Store, and hand over credentials.',
      },
    ],
  },
];

export const OWNERSHIP_PROTOCOLS = [
  {
    code: 'TIER 01',
    title: 'Client-Owned Foundation',
    description:
      'We create a dedicated project Google Account (or use your official workspace email) and register GitHub, Supabase, Vercel, Hostinger, and Resend under your identity—so legal ownership belongs to you from Day 1.',
  },
  {
    code: 'TIER 02',
    title: 'Non-Tech-Savvy Handover Protocol',
    description:
      'Want 100% ownership without managing technical dashboards? We provision everything under your email, retain collaborator access for 4 TECH, and deliver a printed/PDF Asset Handover Deed with all master credentials.',
  },
  {
    code: 'TIER 03',
    title: 'Universal Pre-Launch Checklist',
    description:
      'Every build passes strict QA before sign-off: enforced SSL/HTTPS certificates, mobile-first viewport responsiveness, SEO meta tags, Google Search Console indexing, and automated form/email bounce testing.',
  },
];

export const SHOWCASE_PROJECTS = [
  {
    code: 'PRJ-01',
    category: 'Custom Web App / SaaS',
    title: 'FinPulse Multi-Tenant Billing Portal',
    description:
      'Role-based B2B client dashboard with Supabase Row-Level Security, Stripe recurring subscriptions, and automated Resend onboarding sequences.',
    metrics: ['28 Days Delivery', '99.98% Uptime', 'Multi-Tenant RLS'],
    stack: ['Next.js', 'Supabase', 'Stripe', 'Resend'],
  },
  {
    code: 'PRJ-02',
    category: 'Mobile Application',
    title: 'SwiftCare Patient & Booking App',
    description:
      'Cross-platform iOS & Android mobile app with real-time clinic slot locking, Google Calendar sync, and automated 24-hour push & WhatsApp reminders.',
    metrics: ['iOS & Android', 'Live Slot Sync', '22 Days Delivery'],
    stack: ['React Native', 'Expo', 'Supabase', 'Cal.com API'],
  },
  {
    code: 'PRJ-03',
    category: 'Dynamic CMS & Portfolio',
    title: 'Kinetix Architecture Studio',
    description:
      'High-resolution project showcase with a password-protected /admin editor, Supabase Storage CDN compression, and instant ISR page revalidation.',
    metrics: ['9 Days Delivery', 'Custom /admin CMS', '100 Lighthouse'],
    stack: ['React', 'Vercel ISR', 'Supabase Storage', 'Hostinger'],
  },
  {
    code: 'PRJ-04',
    category: 'E-Commerce Storefront',
    title: 'Veloce D2C Gear Store',
    description:
      'Full-featured storefront with size/color variant selectors, persistent cart, Razorpay webhook signature verification, and automated order receipts.',
    metrics: ['15 Days Delivery', 'Zero Price Tamper', 'Auto Inventory'],
    stack: ['Next.js', 'Supabase', 'Razorpay', 'Resend'],
  },
];
