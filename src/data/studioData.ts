import type { AwardItem, ProjectItem, ServiceItem, SystemItem } from '../types/studio';

export const KALI_LOGO_SRC = '/assets/opt/kali-logo.webp';
export const KALI_APP_LOGO_SRC = '/assets/opt/kali-app-logo.webp';
export const KALI_MASCOT_3D_SRC = '/assets/opt/kali-mascot-cutout.webp';
export const MOHAMMED_PHOTO_SRC = '/assets/opt/mohammed.webp';
export const ANAS_PHOTO_SRC = '/assets/opt/anas.webp';

export const STUDIO_PHONE_DISPLAY = '0751 532 9774';
export const STUDIO_PHONE_INTL = '9647515329774';
export const STUDIO_PHONE_TEL = 'tel:+9647515329774';

export interface SocialAppItem {
  id: 'whatsapp' | 'telegram' | 'instagram' | 'tiktok' | 'linkedin' | 'github';
  name: string;
  handle: string;
  href: string;
}

export const SOCIAL_MEDIA_APPS: SocialAppItem[] = [
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    handle: STUDIO_PHONE_DISPLAY,
    href: `https://wa.me/${STUDIO_PHONE_INTL}`,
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
    id: 'supermarket-mba-pos',
    code: 'KS-01',
    name: 'Super Market POS (MBA POS)',
    category: 'commerce',
    categoryLabel: 'Supermarket & Retail POS',
    tagline:
      'Complete offline desktop supermarket system with high-speed barcode checkout, expiry control, label printing & P&L analytics',
    description:
      'Engineered specifically for supermarkets, mini-markets, and wholesale-retail stores. Runs 100% offline on a fast local database with built-in backup protection, instant Kurdish, Arabic & English switching, Dark/Light themes, retail & wholesale pricing, customer credit ledgers, and thermal barcode label printing.',
    deploymentTime: 'Ready to Deploy',
    uptimeSla: '100% Offline',
    modules: [
      'Executive Live Dashboard',
      'High-Speed Barcode Cashier (F2 / F4 / F8)',
      'Invoices & Partial / Full Returns',
      'Inventory, Cost & Expiry Tracking',
      'Product Categories Manager',
      'Thermal & A4 Barcode Label Designer',
      'P&L Financial Reports & Excel Export',
      'Suppliers, Customer Debts & PIN Security',
    ],
    architectureNote:
      '100% Offline local desktop engine · Instant Kurdish / Arabic / English & Dark/Light themes · Thermal receipt & barcode printers · Encrypted local backup & restore',
    accentGradient: 'from-[#180B05] to-[#6B3B1E]',
    highlights: [
      { label: 'Operation Mode', value: '100% Offline Local DB' },
      { label: 'Languages', value: 'Kurdish · Arabic · EN' },
      { label: 'Barcode & Print', value: 'Thermal Labels & A4' },
      { label: 'Pricing Modes', value: 'Retail & Wholesale' },
    ],
    screenshots: [
      {
        id: 'dashboard',
        src: '/assets/systems/supermarket/01-dashboard.webp',
        title: 'Main Executive Dashboard',
        caption:
          'Real-time daily sales, net profit margin, stock capital, low-stock & expiry alerts, 7-day sales chart, recent invoices, and customer credit overview.',
      },
      {
        id: 'cashier',
        src: '/assets/systems/supermarket/02-cashier.webp',
        title: 'Cashier & Fast Barcode Checkout',
        caption:
          'Instant barcode scanning with keyboard shortcuts (F2 Search, F4 Hold, F8 Checkout), retail/wholesale toggle, held carts, built-in calculator, and IQD/% discounts.',
      },
      {
        id: 'invoices',
        src: '/assets/systems/supermarket/03-invoices.webp',
        title: 'Invoices & Returns History',
        caption:
          'Complete searchable invoice archive with instant thermal reprinting, full or partial returns processing, and status filters.',
      },
      {
        id: 'inventory',
        src: '/assets/systems/supermarket/04-inventory.webp',
        title: 'Inventory, Expiry & Barcode Control',
        caption:
          'Track purchase cost, selling price, live profit per item, stock quantities, and automated near-expiry & expired alerts.',
      },
      {
        id: 'categories',
        src: '/assets/systems/supermarket/05-categories.webp',
        title: 'Product Categories Manager',
        caption:
          'Organize store departments (Dairy, Beverages, Grocery, Bakery, Produce, Snacks & more) with custom icons, colors, and category capital totals.',
      },
      {
        id: 'barcode',
        src: '/assets/systems/supermarket/06-barcode.webp',
        title: 'Barcode Label Designer & Print Center',
        caption:
          'Batch-design and preview thermal shelf & item labels (38×25mm, 50×30mm, 70×40mm, and 3-column A4) with store name, IQD price, and expiry date.',
      },
      {
        id: 'reports',
        src: '/assets/systems/supermarket/07-reports.webp',
        title: 'Financial & P&L Profit Reports',
        caption:
          'Full Profit & Loss statement (Revenue, Discounts, COGS, Gross & Net Profit), custom date ranges, area/bar charts, print view, and one-click Excel export.',
      },
      {
        id: 'settings',
        src: '/assets/systems/supermarket/08-settings.webp',
        title: 'System Settings & Multi-Language Control',
        caption:
          'Customize store identity in Kurdish, Arabic & English, receipt design, currency & tax rules, staff PIN permissions, and local database backups.',
      },
    ],
  },
  {
    id: 'restaurants-mba-pos',
    code: 'KS-02',
    name: 'Restaurants POS (MBA Restaurants)',
    category: 'hospitality',
    categoryLabel: 'Restaurants, Cafes & Hospitality',
    tagline:
      'All-in-one offline restaurant management system with visual POS cashier, live Kitchen Display (KDS), multi-hall table control & staff payroll',
    description:
      'Built end-to-end for restaurants, grills, cafes, and hospitality venues. Operates 100% offline with local multi-device syncing across cashier, waiter, and kitchen screens, instant Kurdish, Arabic & English switching, Dine-in / Takeaway / Delivery workflows, visual dish menus, reservations, and daily/monthly/yearly financial analytics.',
    deploymentTime: 'Ready to Deploy',
    uptimeSla: '100% Offline',
    modules: [
      'Visual Cashier POS (Dine-in · Takeaway · Delivery)',
      'Live Kitchen Display System (KDS) & Station Routing',
      'Multi-Hall Tables, Reservations & Transfers',
      'Multilingual Menu Categories & Dish Photos',
      'Waiters, Chefs, Shifts & Monthly Payroll',
      'Daily / Monthly / Yearly Financial Reports',
      'Receipt Designer, Brand Logo & Color Themes',
      'Local Multi-Device Sync, Roles & Offline Backups',
    ],
    architectureNote:
      '100% Offline local server & multi-device LAN sync · Instant Kurdish / Arabic / English · Kitchen station routing (Grill, Main, Cold/Drinks) · Custom receipt branding, PIN roles & laptop backup',
    accentGradient: 'from-[#140B06] to-[#5E341B]',
    highlights: [
      { label: 'Service Modes', value: 'Dine-in · Takeaway · Delivery' },
      { label: 'Kitchen Display', value: 'Live KDS & Prep Timers' },
      { label: 'Languages', value: 'Kurdish · Arabic · EN' },
      { label: 'Connectivity', value: '100% Offline + LAN Sync' },
    ],
    screenshots: [
      {
        id: 'cashier',
        src: '/assets/systems/restaurants/01-cashier.webp',
        title: 'Restaurant Cashier & Visual Order POS',
        caption:
          'Fast visual dish grid with photos, prep times, Dine-in / Takeaway / Delivery modes, live open-orders strip, waiter & table assignment, preset discounts, Send to Kitchen, and receipt checkout.',
      },
      {
        id: 'kitchen',
        src: '/assets/systems/restaurants/02-kitchen.webp',
        title: 'Live Kitchen Display System (KDS)',
        caption:
          'Real-time station tickets (Grill, Main Kitchen, Cold & Drinks) with consolidated prep totals, elapsed timers, chef notes, item check-offs, and one-tap Ready for Waiter notifications.',
      },
      {
        id: 'tables',
        src: '/assets/systems/restaurants/03-tables.webp',
        title: 'Multi-Hall Floor & Table Management',
        caption:
          'Live hall overview (Main Hall, Family Section, Garden & Outdoor) with color-coded table statuses, order progress timeline, running bill preview, reservations, waiter assignment, and table transfer.',
      },
      {
        id: 'categories',
        src: '/assets/systems/restaurants/04-categories.webp',
        title: 'Menu Categories & Color Coding',
        caption:
          'Organize menu sections in Kurdish, Arabic & English (Charcoal Grills, Kurdish Classics, Fast Food, Soups & Salads, Beverages, Desserts) with custom color accents and dish counts.',
      },
      {
        id: 'menu',
        src: '/assets/systems/restaurants/05-menu.webp',
        title: 'Menu Items, Photos & Pricing Manager',
        caption:
          'Manage dishes with offline local photos, trilingual names, item codes, kitchen station routing, preparation minutes, IQD pricing, and instant Available / Sold-out toggles.',
      },
      {
        id: 'staff',
        src: '/assets/systems/restaurants/06-staff.webp',
        title: 'Staff, Shifts & Monthly Payroll',
        caption:
          'Track waiters, cashiers, chefs, managers, and delivery staff across full-day, morning, and evening shifts with contact details, active status, and monthly payroll totals.',
      },
      {
        id: 'reports',
        src: '/assets/systems/restaurants/07-reports.webp',
        title: 'Financial Reports & Sales Analytics',
        caption:
          'Daily, monthly, and yearly Revenue vs. Expenses charts, net profit margin, payment method breakdown (Cash / Card / Mixed), order type totals, top-selling dishes, print view, and Excel (CSV) export.',
      },
      {
        id: 'settings',
        src: '/assets/systems/restaurants/08-settings.webp',
        title: 'Offline Control, Branding & Device Sync',
        caption:
          'Customize restaurant logo, trilingual branch info, IQD/USD rate & service charge, UI color themes, staff roles & passwords, receipt layout, local device pairing, and offline backups.',
      },
    ],
  },
  {
    id: 'pharmacy-lab-mba',
    code: 'KS-03',
    name: 'Pharmacy & Laboratory (MBA Pharmacy)',
    category: 'sector',
    categoryLabel: 'Pharmacy & Medical Laboratory',
    tagline:
      'Unified offline pharmacy POS and medical laboratory system with batch expiry tracking, barcode camera scanning, official lab reports & P&L accounting',
    description:
      'Purpose-built for pharmacies, medical centers, and diagnostic laboratories. Runs 100% offline on a fast local database with instant Kurdish, Arabic & English switching, trade & generic drug search, barcode camera scanning, batch & expiry warnings, medical lab orders & printable official test reports, patient records, and unified pharmacy + lab accounting.',
    deploymentTime: 'Ready to Deploy',
    uptimeSla: '100% Offline',
    modules: [
      'Executive Pharmacy & Lab Overview Dashboard',
      'Pharmacy POS with Barcode Camera & Generic Search',
      'Drug Inventory, Batch Numbers & Expiry Alerts',
      'Medical Laboratory Orders, Results & Official Reports',
      'Patient Records, Suppliers & Purchase Orders',
      'Unified Pharmacy & Lab Invoices + Debt Settlement',
      'Separated Pharmacy vs. Lab Accounting & P&L',
      'Medical Licensing, Lab Headers, PIN & Offline Backup',
    ],
    architectureNote:
      '100% Offline local laptop database · Instant Kurdish / Arabic / English (RTL & LTR) · Barcode scanner & camera support · Printable official lab reports, thermal receipts & CSV exports · PIN-protected data & local backup',
    accentGradient: 'from-[#101216] to-[#4A2E1B]',
    highlights: [
      { label: 'Dual Suite', value: 'Pharmacy POS + Lab System' },
      { label: 'Drug Control', value: 'Batches, Shelves & Expiry' },
      { label: 'Lab Reports', value: 'Official Printable Results' },
      { label: 'Languages', value: 'Kurdish · Arabic · EN' },
    ],
    screenshots: [
      {
        id: 'dashboard',
        src: '/assets/systems/pharmacy/01-dashboard.webp',
        title: 'Executive Pharmacy & Lab Overview',
        caption:
          'Live IQD totals for combined revenue, net profit, pharmacy sales vs. lab test revenue, 7-day comparison chart, pending lab results queue, recent invoices, and low-stock / near-expiry restock alerts.',
      },
      {
        id: 'pos',
        src: '/assets/systems/pharmacy/02-pos.webp',
        title: 'Pharmacy POS & Barcode Camera Cashier',
        caption:
          'Fast drug dispensing with barcode scanner & built-in barcode camera, scan sound feedback, search by trade or scientific name, shelf codes, expiry warnings, patient selection, and Cash / Card / Credit checkout.',
      },
      {
        id: 'inventory',
        src: '/assets/systems/pharmacy/03-inventory.webp',
        title: 'Drug Inventory, Batches & Expiry Control',
        caption:
          'Track total purchase cost, retail stock value, expected profit, batch numbers, manufacturer & shelf codes, automated low-stock & near-expiry warnings, per-drug barcode printing, and CSV export.',
      },
      {
        id: 'laboratory',
        src: '/assets/systems/pharmacy/04-laboratory.webp',
        title: 'Medical Laboratory & Official Test Reports',
        caption:
          'Manage lab test orders (FBS, HbA1c, TSH, VitD3, CBC, Lipid & more) with referring doctor, sample type (EDTA Blood, Fasting Serum), test catalog pricing, result entry, and one-click printable Official Lab Reports.',
      },
      {
        id: 'invoices',
        src: '/assets/systems/pharmacy/05-invoices.webp',
        title: 'Unified Pharmacy & Lab Invoices Ledger',
        caption:
          'Search and filter all Pharmacy (PH) and Laboratory (LB) receipts by type and payment status (Paid, Partial / Credit), settle patient debts in one click, reprint receipts or lab reports, and export CSV.',
      },
      {
        id: 'accounting',
        src: '/assets/systems/pharmacy/06-accounting.webp',
        title: 'Pharmacy & Lab Accounting & P&L',
        caption:
          'Clear financial breakdown separating pharmacy sales and laboratory test income alongside drug COGS, lab kit & utility expenses, supplier payables, patient receivables, profit margin %, and printable reports.',
      },
      {
        id: 'settings',
        src: '/assets/systems/pharmacy/07-settings.webp',
        title: 'Offline Settings, Licensing & Lab Headers',
        caption:
          'Switch Kurdish / Arabic / English instantly, upload custom pharmacy/lab logo for receipts & lab reports, configure health license ID, pharmacist & lab director names, expiry alert window, PIN security, and offline backup.',
      },
    ],
  },
  {
    id: 'fashion-mba-pos',
    code: 'KS-04',
    name: 'Fashion & Boutique POS (MBA Fashion)',
    category: 'commerce',
    categoryLabel: 'Fashion, Apparel & Boutiques',
    tagline:
      'Complete offline clothing store & boutique management system with size/color variants, returns & exchanges, 14 analytics reports & local tablet sync',
    description:
      'Crafted specifically for fashion boutiques, apparel showrooms, and wholesale-retail clothing stores. Runs 100% offline with local network & tablet support, instant Kurdish, Arabic & English switching, visual garment POS, size & color SKU tracking, dedicated Returns & Size Exchanges, 14 printable/Excel business reports, and full staff activity auditing.',
    deploymentTime: 'Ready to Deploy',
    uptimeSla: '100% Offline',
    modules: [
      'Executive Boutique Dashboard & Sales Charts',
      'Visual Fashion POS (Retail · Wholesale · Held Sales)',
      'Dedicated Returns & Size / Color Exchanges',
      'Trilingual Apparel Categories & Size/Color SKUs',
      'Stock Valuation, Barcode Control & Movements Log',
      'Store Expenses, Suppliers, Customers & Debts',
      '14-Report Analytics Center (PDF · Excel · CSV)',
      'Local Tablet Network, Activity Audit & Offline Backup',
    ],
    architectureNote:
      '100% Offline desktop engine with local LAN & tablet sync · Instant Kurdish / Arabic / English · Size & color variant barcode engine · 14 exportable reports (PDF, Excel, CSV) · Staff audit log & encrypted local backup',
    accentGradient: 'from-[#16120B] to-[#6E5020]',
    highlights: [
      { label: 'Apparel Variants', value: 'Size & Color Barcodes' },
      { label: 'Returns Engine', value: 'Refunds & Size Exchanges' },
      { label: 'Analytics Center', value: '14 Reports · PDF & Excel' },
      { label: 'Connectivity', value: '100% Offline + Tablet LAN' },
    ],
    screenshots: [
      {
        id: 'dashboard',
        src: '/assets/systems/fashion/01-dashboard.webp',
        title: 'Executive Boutique Dashboard',
        caption:
          'Live IQD totals for daily sales, gross & net profit, stock units, customer debts, daily/weekly/monthly sales curve, quick actions, low-stock alerts, top-selling garments, and staff activity log.',
      },
      {
        id: 'pos',
        src: '/assets/systems/fashion/02-pos.webp',
        title: 'Fashion POS & Retail / Wholesale Cashier',
        caption:
          'Visual garment cards with photos, size variants, instant Retail vs. Wholesale pricing toggle, held sales queue, sales history, barcode scanning, customer selection, IQD discounts, and fast checkout.',
      },
      {
        id: 'returns',
        src: '/assets/systems/fashion/03-returns.webp',
        title: 'Returns & Size / Color Exchanges',
        caption:
          'Look up any original invoice by number or customer name to process refunds or size/color exchanges, verify returned garment condition for automatic restocking, and print official return receipts.',
      },
      {
        id: 'categories',
        src: '/assets/systems/fashion/04-categories.webp',
        title: 'Trilingual Clothing Categories',
        caption:
          'Organize store collections simultaneously in Sorani Kurdish, Arabic & English (Suits & Blazers, Shirts & Blouses, Evening Dresses, Trousers & Denim, Outerwear, Children Wear, Footwear & Accessories).',
      },
      {
        id: 'inventory',
        src: '/assets/systems/fashion/05-inventory.webp',
        title: 'Size & Color Stock Control',
        caption:
          'Monitor stock units, purchase cost valuation vs. selling value, per-size & color barcodes (e.g. M · Black), low-stock/out-of-stock filters, stock movement history, and printable inventory sheets.',
      },
      {
        id: 'expenses',
        src: '/assets/systems/fashion/06-expenses.webp',
        title: 'Store Expenses Management',
        caption:
          'Track daily, weekly, and monthly store expenses categorized across Rent, Electricity, Internet, Staff Salaries, Logistics, Maintenance, and Marketing with printable expense statements.',
      },
      {
        id: 'reports',
        src: '/assets/systems/fashion/07-reports.webp',
        title: '14-Report Analytics & Export Center',
        caption:
          'Comprehensive business intelligence covering Daily/Weekly/Monthly/Yearly Sales, Best & Slow Sellers, Stock Valuation, Purchases, Debts, Suppliers, Expenses, P&L, Staff & Returns with Print/PDF, Excel & CSV.',
      },
      {
        id: 'settings',
        src: '/assets/systems/fashion/08-settings.webp',
        title: 'Branding, Tablet Network & Offline Backup',
        caption:
          'Customize shop logo and info on receipts and reports, configure language, IQD currency, tax & max discount rules, receipt layout, local tablet networking, built-in guide, and offline database backups.',
      },
    ],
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
