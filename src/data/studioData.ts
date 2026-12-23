import type { AwardItem, ProjectItem, ServiceItem, SystemItem } from '../types/studio';

export const KALI_LOGO_SRC = '/assets/opt/kali-logo.webp';
export const KALI_APP_LOGO_SRC = '/assets/opt/kali-app-logo.webp';
export const KALI_MASCOT_3D_SRC = '/assets/opt/kali-mascot-cutout.webp';
export const MOHAMMED_PHOTO_SRC = '/assets/opt/mohammed.webp';
export const ANAS_PHOTO_SRC = '/assets/opt/anas.webp';

export interface SocialAppItem {
  id: 'whatsapp' | 'telegram' | 'instagram' | 'facebook' | 'tiktok' | 'linkedin' | 'github';
  name: string;
  handle: string;
  href: string;
}

export const SOCIAL_MEDIA_APPS: SocialAppItem[] = [
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    handle: '+964 750 412 8890',
    href: 'https://wa.me/9647504128890',
  },
  {
    id: 'telegram',
    name: 'Telegram',
    handle: '@kalistudio',
    href: 'https://t.me/kalistudio',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    handle: '@kalistudio.tech',
    href: 'https://instagram.com/kalistudio.tech',
  },
  {
    id: 'facebook',
    name: 'Facebook',
    handle: 'Kali Studio',
    href: 'https://facebook.com/kalistudio.tech',
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    handle: '@kalistudio',
    href: 'https://tiktok.com/@kalistudio',
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    handle: 'Kali Studio',
    href: 'https://linkedin.com/company/kalistudio',
  },
  {
    id: 'github',
    name: 'GitHub',
    handle: 'github.com/krdgroup',
    href: 'https://github.com/krdgroup',
  },
];

export const TECH_STACK_MARQUEE: Array<{ name: string; domain: string }> = [
  { name: 'TypeScript', domain: 'Language' },
  { name: 'React & Next.js', domain: 'Frontend' },
  { name: 'Node.js', domain: 'Runtime' },
  { name: 'Rust', domain: 'Systems' },
  { name: 'Python & PyTorch', domain: 'AI' },
  { name: 'PostgreSQL', domain: 'Database' },
  { name: 'Kubernetes', domain: 'Orchestration' },
  { name: 'Docker', domain: 'Containers' },
  { name: 'AWS & GCP', domain: 'Cloud' },
  { name: 'Flutter', domain: 'Mobile' },
  { name: 'GraphQL', domain: 'API' },
  { name: 'Redis', domain: 'Caching' },
  { name: 'Terraform', domain: 'IaC' },
  { name: 'Linux Core', domain: 'Infrastructure' },
  { name: 'Tailwind CSS', domain: 'Design System' },
  { name: 'Kafka', domain: 'Streaming' },
];

export const STUDIO_PROJECTS: ProjectItem[] = [
  {
    id: 'krd-qr-generator',
    title: 'KRD QR Code Generator',
    category: 'web',
    categoryLabel: 'Web Platforms',
    year: '2026',
    client: 'KRD Group · Kali Studio',
    summary:
      'ISO/IEC 18004 QR code studio with custom colors, module patterns, embedded logos, Card Designer, Batch Generator, and live camera scanner.',
    challenge:
      'Users needed a fast, offline-ready QR studio that supports Kurdish, Arabic, and English while guaranteeing high contrast and print-ready vector exports.',
    solution:
      'Built an installable PWA workspace supporting Link, Wi-Fi, Email, Phone, WhatsApp, vCard, and Text payloads with live contrast verification (17.1:1) and PNG, SVG, and 300 DPI PDF downloads.',
    impactLabel: 'Export Fidelity',
    impactValue: 'PNG · SVG · 300 DPI PDF',
    stack: ['React', 'TypeScript', 'PWA', 'SVG / PDF', 'EN · KU · AR'],
    image: '/assets/projects/qrcode.webp',
    liveUrl: 'https://qrcode.krdgroup.dev',
    accentGradient: 'from-[#1C0D06] via-[#462411] to-[#754426]',
    featured: true,
  },
  {
    id: 'central-link-clink',
    title: 'Central Link (cLink)',
    category: 'web',
    categoryLabel: 'Web Platforms',
    year: '2026',
    client: 'KRD Group · Kali Studio',
    summary:
      'Public link-page studio, digital business card builder, and print-ready QR platform crafted for media creators, academics, and business owners.',
    challenge:
      'Academics, creators, and local businesses lacked a polished multilingual link hub with real-time mobile preview, contact vCards, and integrated analytics.',
    solution:
      'Engineered a multi-profile studio with live phone preview, special publication/media cards, custom themes, public directory discovery, and built-in QR sharing.',
    impactLabel: 'Studio Modules',
    impactValue: 'Links · Cards · Analytics',
    stack: ['React', 'TypeScript', 'Cloud Auth', 'QR Share', 'EN · KU · AR'],
    image: '/assets/projects/clink.webp',
    liveUrl: 'https://clink.krdgroup.dev',
    accentGradient: 'from-[#170A05] via-[#3E1F0F] to-[#6B3B1E]',
    featured: true,
  },
  {
    id: 'krd-menu-studio',
    title: 'KRD Menu Studio',
    category: 'enterprise',
    categoryLabel: 'Hospitality & SaaS',
    year: '2026',
    client: 'KRD Group · Kali Studio',
    summary:
      'Luxury digital menu builder for restaurants, cafes, and patisseries with direct guest links, print-ready table QR codes, and secure cloud management.',
    challenge:
      'Hospitality venues struggled with expensive printed menu updates and generic templates that lacked refined Kurdish RTL typography.',
    solution:
      'Created a cloud-backed PWA menu studio with Google & email authentication, luxury editorial templates, instant price updates, and high-resolution QR code exports.',
    impactLabel: 'Venue Capabilities',
    impactValue: 'Cloud Sync · Print QR',
    stack: ['React', 'TypeScript', 'Cloud Sync', 'PWA', 'Kurdish RTL · EN'],
    image: '/assets/projects/menustudio.webp',
    liveUrl: 'https://menustudio.krdgroup.dev',
    accentGradient: 'from-[#221007] via-[#4B2714] to-[#7A482A]',
    featured: true,
  },
  {
    id: 'krd-algorithm-lab',
    title: 'KRD Algorithm Lab',
    category: 'ai',
    categoryLabel: 'CS & Education',
    year: '2026',
    client: 'KRD Group · Academic Edition',
    summary:
      'Interactive computer science lab, step-by-step visualizer, and multi-language code reference for 8 foundational sorting and searching algorithms.',
    challenge:
      'Students learning Bubble, Merge, Quick, Heap Sort, and Binary Search needed an interactive visual sandbox to connect execution steps with Big-O complexity.',
    solution:
      'Built an academic dashboard with live step playback, time/space complexity annotations, and side-by-side multi-language algorithm implementations.',
    impactLabel: 'Curriculum Coverage',
    impactValue: '8 Interactive Algorithms',
    stack: ['React', 'TypeScript', 'Algorithm Engine', 'Data Visualization'],
    image: '/assets/projects/algorithm.webp',
    liveUrl: 'https://algorithm.krdgroup.dev',
    accentGradient: 'from-[#140904] via-[#381C0E] to-[#66391D]',
    featured: true,
  },
  {
    id: 'solverx-math-platform',
    title: 'SolverX — Math & Computing',
    category: 'ai',
    categoryLabel: 'CS & Education',
    year: '2026',
    client: 'KRD Group · Kali Studio',
    summary:
      'All-in-one mathematics and computing platform providing step-by-step solvers across Algebra, Calculus, Logic Design, Number Systems, Matrices, and Numerical Analysis.',
    challenge:
      'University and STEM students had to jump across separate calculators for binary/octal/hex conversions, set theory, matrices, and calculus.',
    solution:
      'Unified 9+ interactive mathematical and logic solvers into a calm editorial workspace with clear step-by-step derivations and complexity notes.',
    impactLabel: 'Solver Suite',
    impactValue: '9+ Step-by-Step Solvers',
    stack: ['React', 'TypeScript', 'Symbolic Math', 'Logic Design'],
    image: '/assets/projects/math.webp',
    liveUrl: 'https://math.krdgroup.dev',
    accentGradient: 'from-[#1E0E07] via-[#4A2613] to-[#7B4829]',
    featured: true,
  },
  {
    id: 'kurdistan-weather',
    title: 'Kurdistan Weather',
    category: 'cloud',
    categoryLabel: 'Live Data & APIs',
    year: '2026',
    client: 'KRD Group · Kali Studio',
    summary:
      'Real-time Kurdish weather platform featuring live conditions, hourly and 7-day forecasts, humidity, and wind metrics across 74 cities in Greater Kurdistan.',
    challenge:
      'Global weather apps rarely offer accurate native Sorani Kurdish interfaces or complete regional coverage across all four parts of Greater Kurdistan.',
    solution:
      'Developed a live weather telemetry portal covering 74 cities (South, North, East, West) with instant city search, hourly/weekly charts, and responsive Kurdish RTL design.',
    impactLabel: 'Regional Coverage',
    impactValue: '74 Kurdistan Cities',
    stack: ['React', 'TypeScript', 'Live Weather API', 'Kurdish RTL'],
    image: '/assets/projects/weather.webp',
    liveUrl: 'https://weather.krdgroup.dev/',
    accentGradient: 'from-[#120804] via-[#34190C] to-[#5E341B]',
    featured: true,
  },
  {
    id: 'speedflow-ultimate',
    title: 'SpeedFlow Ultimate',
    category: 'cloud',
    categoryLabel: 'Live Data & APIs',
    year: '2026',
    client: 'KRD Group · Kali Studio',
    summary:
      'Real-time internet speed test and network analytics suite measuring Download, Upload, Ping, Jitter, and connection grade with live waveforms and history.',
    challenge:
      'Users needed a clean, ad-free network diagnostics tool supporting Kurdish and English across desktop, tablet, and mobile devices.',
    solution:
      'Engineered an interactive speed-gauge platform with real-time throughput waveforms, latency/jitter telemetry, persistent test history, and dual Kurdish/English UI.',
    impactLabel: 'Live Telemetry',
    impactValue: 'Download · Upload · Ping',
    stack: ['React', 'TypeScript', 'Network Telemetry', 'Kurdish · EN'],
    image: '/assets/projects/wifi.webp',
    liveUrl: 'https://wifi.krdgroup.dev/',
    accentGradient: 'from-[#1A0B05] via-[#412110] to-[#754426]',
    featured: true,
  },
];

export const STUDIO_SYSTEMS: SystemItem[] = [
  {
    id: 'kali-core-erp',
    code: 'KS-01',
    name: 'Kali Core ERP',
    category: 'enterprise',
    categoryLabel: 'Enterprise',
    tagline: 'Financial ledger, HR, procurement & multi-branch operations',
    description:
      'A complete operational backbone engineered for medium-to-large enterprises with strict audit trails, Arabic/Kurdish/English localization, and real-time multi-currency reporting.',
    deploymentTime: '4–6 weeks',
    uptimeSla: '99.98%',
    modules: ['General Ledger', 'Multi-Warehouse Stock', 'HR & Payroll', 'Role Permissions', 'Executive BI'],
    architectureNote: 'Event-sourced PostgreSQL core · REST & GraphQL API · Automated daily encrypted backups',
    accentGradient: 'from-[#1D0E07] to-[#6B3B1E]',
  },
  {
    id: 'kali-pos-retail',
    code: 'KS-02',
    name: 'Kali Retail & POS OS',
    category: 'commerce',
    categoryLabel: 'Commerce',
    tagline: 'Offline-resilient checkout, barcode inventory & chain sync',
    description:
      'Built for high-volume supermarkets, cafes, and retail chains. Continues processing sales seamlessly if internet drops and reconciles instantly upon reconnect.',
    deploymentTime: '2–3 weeks',
    uptimeSla: '99.99%',
    modules: ['Touch POS Terminal', 'Offline Queue Sync', 'Supplier Purchase Orders', 'Loyalty & Receipts', 'Branch Analytics'],
    architectureNote: 'Local-first IndexedDB + Cloud PostgreSQL sync · ESC/POS thermal printer drivers',
    accentGradient: 'from-[#180B05] to-[#5E341B]',
  },
  {
    id: 'kali-cloud-gateway',
    code: 'KS-03',
    name: 'Kali Cloud Gateway',
    category: 'cloud',
    categoryLabel: 'Cloud & AI',
    tagline: 'Zero-trust API routing, SSO identity & live telemetry',
    description:
      'A hardened enterprise ingress layer that unifies microservices, enforces OAuth2/JWT security policies, throttles abuse, and streams metrics without latency overhead.',
    deploymentTime: '1–2 weeks',
    uptimeSla: '99.99%',
    modules: ['Unified SSO', 'Rate Limiting', 'Audit Logging', 'Canary Routing', 'Alert Pipelines'],
    architectureNote: 'Rust edge proxy · OpenTelemetry exporter · Kubernetes Helm deployment',
    accentGradient: 'from-[#140904] to-[#542E17]',
  },
  {
    id: 'kali-flow-automation',
    code: 'KS-04',
    name: 'Kali Flow Automation',
    category: 'cloud',
    categoryLabel: 'Cloud & AI',
    tagline: 'Connect CRM, invoicing, WhatsApp & AI document routing',
    description:
      'Eliminate repetitive manual entry across departments. Automatically parses invoices, triggers approvals, updates ERP records, and notifies clients in real time.',
    deploymentTime: '2–4 weeks',
    uptimeSla: '99.95%',
    modules: ['Visual Workflow Runner', 'Document OCR', 'Webhook Connectors', 'Approval Chains', 'Audit Replay'],
    architectureNote: 'Distributed worker queues · Redis Streams · Isolated webhook sandbox',
    accentGradient: 'from-[#201008] to-[#754426]',
  },
  {
    id: 'kali-medclinic-os',
    code: 'KS-05',
    name: 'Kali MedClinic OS',
    category: 'sector',
    categoryLabel: 'Healthcare & Edu',
    tagline: 'Clinic scheduling, electronic medical records & lab sync',
    description:
      'Designed with physicians to streamline reception queues, doctor consultation notes, diagnostic imaging links, and insurance billing across multi-specialty medical centers.',
    deploymentTime: '3–5 weeks',
    uptimeSla: '99.97%',
    modules: ['Patient EMR', 'Queue Management', 'Lab & Radiology Sync', 'Digital Rx', 'Insurance Billing'],
    architectureNote: 'End-to-end field encryption · Granular HIPAA-inspired RBAC · Local backup node',
    accentGradient: 'from-[#190C06] to-[#61361C]',
  },
  {
    id: 'kali-eduportal',
    code: 'KS-06',
    name: 'Kali EduPortal LMS',
    category: 'sector',
    categoryLabel: 'Healthcare & Edu',
    tagline: 'University & academy portal for attendance, exams & finance',
    description:
      'Unifies faculty, students, and administration in a clean multilingual campus platform supporting course materials, digital grading, tuition ledgers, and parent notifications.',
    deploymentTime: '3–4 weeks',
    uptimeSla: '99.96%',
    modules: ['Student Portal', 'Exam & Gradebook', 'Tuition Ledger', 'Attendance QR', 'Parent Mobile App'],
    architectureNote: 'Multi-campus tenancy · RTL/LTR native interface · High-concurrency exam engine',
    accentGradient: 'from-[#241108] to-[#7A482A]',
  },
];

export const STUDIO_SERVICES: ServiceItem[] = [
  {
    id: 'custom-software',
    number: '01',
    title: 'Custom Software Engineering',
    description:
      'Tailored full-stack platforms built cleanly from architecture to production release with full source ownership.',
    deliverables: ['Technical Architecture', 'TypeScript & Rust APIs', 'Automated QA & CI/CD'],
    iconKey: 'code',
  },
  {
    id: 'enterprise-systems',
    number: '02',
    title: 'Enterprise Systems & ERP',
    description:
      'Unified internal software for finance, logistics, HR, and multi-branch control tailored to how your business actually operates.',
    deliverables: ['Custom ERP Modules', 'Legacy Data Migration', 'Role-Based Security'],
    iconKey: 'layers',
  },
  {
    id: 'web-mobile-apps',
    number: '03',
    title: 'Web & Mobile Applications',
    description:
      'Fast, responsive web portals and cross-platform iOS/Android applications designed for effortless daily use.',
    deliverables: ['React & Next.js Apps', 'Flutter iOS / Android', 'Multilingual RTL & LTR'],
    iconKey: 'smartphone',
  },
  {
    id: 'cloud-devops',
    number: '04',
    title: 'Cloud Architecture & DevOps',
    description:
      'High-availability cloud infrastructure, containerized deployments, zero-downtime pipelines, and security hardening.',
    deliverables: ['Kubernetes & Docker', 'Infrastructure as Code', '24/7 Monitoring Setup'],
    iconKey: 'cloud',
  },
  {
    id: 'ai-automation',
    number: '05',
    title: 'AI & Workflow Automation',
    description:
      'Practical machine learning, intelligent document pipelines, and automated business workflows that save hundreds of hours.',
    deliverables: ['Demand Forecasting', 'Document Extraction', 'ERP & CRM Automations'],
    iconKey: 'cpu',
  },
  {
    id: 'product-design',
    number: '06',
    title: 'UI/UX & Product Systems',
    description:
      'Distinctive visual identities, scalable design systems, and interactive prototypes crafted with editorial precision.',
    deliverables: ['Design Systems', 'Interactive Prototyping', 'Brand Direction'],
    iconKey: 'palette',
  },
];

export const STUDIO_AWARDS: AwardItem[] = [
  {
    id: 'aw-2026-1',
    year: '2026',
    title: 'Best Enterprise Software Platform',
    organization: 'MENA Digital Innovation Forum',
    project: 'Orion Financial ERP',
    category: 'Enterprise Systems',
    location: 'Dubai, UAE',
  },
  {
    id: 'aw-2026-2',
    year: '2026',
    title: 'FinTech Mobile Engineering Excellence',
    organization: 'Arab FinTech Council',
    project: 'Armony Mobile Banking',
    category: 'Mobile & FinTech',
    location: 'Amman, Jordan',
  },
  {
    id: 'aw-2025-1',
    year: '2025',
    title: 'Technology Studio of the Year',
    organization: 'Kurdistan Tech & Innovation Summit',
    project: 'Kali Studio Portfolio',
    category: 'Studio Recognition',
    location: 'Erbil, KRI',
  },
  {
    id: 'aw-2025-2',
    year: '2025',
    title: 'Cloud Resilience & Architecture Honor',
    organization: 'Regional Cloud Native Awards',
    project: 'Aether Cloud Infrastructure',
    category: 'Infrastructure',
    location: 'Riyadh, KSA',
  },
  {
    id: 'aw-2024-1',
    year: '2024',
    title: 'UX Craft & Product Design Distinction',
    organization: 'Middle East Design Collective',
    project: 'Vela Commerce & Logistics',
    category: 'Product Design',
    location: 'Dubai, UAE',
  },
  {
    id: 'aw-2024-2',
    year: '2024',
    title: 'Emerging Systems Engineering Studio',
    organization: 'Mesopotamia Software Guild',
    project: 'Kali Core ERP',
    category: 'Systems',
    location: 'Sulaymaniyah, KRI',
  },
];

export const ENGINEERING_PROCESS = [
  {
    step: '01',
    title: 'Discovery & Architecture',
    detail:
      'We map your operational workflows, define data models, and deliver a fixed-scope technical blueprint before writing production code.',
  },
  {
    step: '02',
    title: 'Design System & Prototype',
    detail:
      'Every screen and interaction is prototyped in high fidelity so stakeholders validate user flows early with zero guesswork.',
  },
  {
    step: '03',
    title: 'Iterative Engineering',
    detail:
      'Weekly staging builds, automated test suites, and transparent progress reviews keep your team in full control.',
  },
  {
    step: '04',
    title: 'Deployment & Long-Term SLA',
    detail:
      'Zero-downtime rollout, team onboarding, observability dashboards, and dedicated post-launch engineering support.',
  },
];

export const ABOUT_TIMELINE = [
  {
    year: '2019',
    title: 'Founded Kali Studio',
    detail: 'Started as a focused systems engineering collective building custom web platforms and API backends.',
  },
  {
    year: '2021',
    title: 'Launched Kali Core ERP & POS',
    detail: 'Productized our enterprise ledger and offline-first retail checkout engine for multi-branch businesses.',
  },
  {
    year: '2023',
    title: 'Expanded Cloud & FinTech Practice',
    detail: 'Established dedicated DevOps, Kubernetes automation, and native mobile engineering teams.',
  },
  {
    year: '2026',
    title: '48+ Shipped Platforms & AI Systems',
    detail: 'Serving enterprise groups across healthcare, finance, logistics, and retail with 99.9% average uptime.',
  },
];

export const ABOUT_PRINCIPLES = [
  {
    number: '01',
    title: 'Architecture Before Aesthetics',
    detail: 'Great interfaces only shine when backed by clean databases, predictable APIs, and resilient cloud pipelines.',
  },
  {
    number: '02',
    title: 'Multilingual Native Craft',
    detail: 'We treat Kurdish (Sorani), Arabic, and English with equal typographic rigor — true RTL/LTR layouts from day one.',
  },
  {
    number: '03',
    title: 'Measurable Operational Impact',
    detail: 'Every release is tied to real metrics: faster accounting closes, lower downtime, and cleaner daily workflows.',
  },
];

export const BUDGET_OPTIONS = [
  '$5,000 – $15,000',
  '$15,000 – $35,000',
  '$35,000 – $75,000',
  '$75,000+ Enterprise',
];
