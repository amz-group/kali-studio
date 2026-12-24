import type { Lang, PageId } from '../types/studio';

export interface StudioCopy {
  dir: 'ltr' | 'rtl';
  nav: Record<PageId, string>;
  brandName: string;
  brandSubtitle: string;
  hero: {
    kicker: string;
    greeting: string;
    titleLine1: string;
    titleLine2: string;
    specialties: string[];
    description: string;
    primaryCta: string;
    secondaryCta: string;
    stats: Array<{ value: string; label: string }>;
    orbitLabels: [string, string, string, string];
    scrollLabel: string;
  };
  projects: {
    headingStart: string;
    headingAccent: string;
    subtitle: string;
    viewAll: string;
    featuredTag: string;
    searchPlaceholder: string;
    savedOnly: string;
    allCategories: string;
    categoryLabels: {
      web: string;
      enterprise: string;
      ai: string;
      cloud: string;
    };
    emptyTitle: string;
    emptySubtitle: string;
    resetFilters: string;
    viewCaseStudy: string;
    visitLive: string;
    requestSimilar: string;
    similarPrefix: string;
    closeLabel: string;
    clientLabel: string;
    impactLabel: string;
    challengeLabel: string;
    solutionLabel: string;
    stackLabel: string;
    saveShortlist: string;
    removeShortlist: string;
  };
  systems: {
    headingStart: string;
    headingAccent: string;
    subtitle: string;
    viewAll: string;
    allSystems: string;
    categoryLabels: {
      enterprise: string;
      commerce: string;
      hospitality: string;
      cloud: string;
      sector: string;
    };
    specsBtn: string;
    demoPrefix: string;
    deploymentLabel: string;
    slaLabel: string;
    modulesLabel: string;
    architectureLabel: string;
    requestDemo: string;
    screensLabel: string;
    openGallery: string;
    prevScreen: string;
    nextScreen: string;
    highlightsLabel: string;
    closeGallery: string;
    screenPreviewHint: string;
    viewDetails: string;
    demoShort: string;
  };
  services: {
    headingStart: string;
    headingAccent: string;
    subtitle: string;
    processHeadingStart: string;
    processHeadingAccent: string;
    inquireService: string;
  };
  awards: {
    headingStart: string;
    headingAccent: string;
    subtitle: string;
    viewAll: string;
    allYears: string;
  };
  about: {
    kicker: string;
    headingStart: string;
    headingAccent: string;
    subtitle: string;
    expertiseLabel: string;
    leaders: Array<{
      id: 'mohammed' | 'anas';
      name: string;
      role: string;
      badge: string;
      bio: string;
      expertise: string[];
      stats: Array<{ value: string; label: string }>;
    }>;
    principlesTitle: string;
    timelineTitle: string;
  };
  bannerStats: Array<{ value: string; label: string }>;
  cta: {
    headingStart: string;
    headingAccent: string;
    subtitle: string;
    primaryBtn: string;
    secondaryBtn: string;
  };
  contact: {
    headingStart: string;
    headingAccent: string;
    subtitle: string;
    formTitle: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    companyLabel: string;
    companyPlaceholder: string;
    topicLabel: string;
    topicPlaceholder: string;
    budgetLabel: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitBtn: string;
    successTitle: string;
    successBody: string;
    referenceLabel: string;
    sendAnother: string;
    directTitle: string;
    emailCardLabel: string;
    phoneCardLabel: string;
    hubCardLabel: string;
    hoursCardLabel: string;
    studioLocation: string;
    workingHours: string;
    socialTitle: string;
    socialSubtitle: string;
    openChannel: string;
    topicBannerLabel: string;
    whatsappQuickBtn: string;
    emailQuickBtn: string;
    clearTopicLabel: string;
    socialDescriptions: {
      whatsapp: string;
      telegram: string;
      instagram: string;
      tiktok: string;
      linkedin: string;
      github: string;
    };
    validation: {
      name: string;
      email: string;
      topic: string;
      message: string;
    };
  };
  footer: {
    copyright: string;
    tagline: string;
  };
  floating: {
    label: string;
    title: string;
    subtitle: string;
    moreLabel: string;
    callLabel: string;
  };
  controls: {
    selectLanguage: string;
    switchToLight: string;
    switchToDark: string;
  };
  pwa: {
    installBtn: string;
    installShort: string;
    modalTitle: string;
    modalSubtitle: string;
    nativeCta: string;
    iosTitle: string;
    iosStep1: string;
    iosStep2: string;
    androidTitle: string;
    androidStep1: string;
    androidStep2: string;
    desktopTitle: string;
    desktopStep1: string;
    desktopStep2: string;
    closeBtn: string;
    offlineBadge: string;
  };
}

export const TRANSLATIONS: Record<Lang, StudioCopy> = {
  en: {
    dir: 'ltr',
    nav: {
      home: 'Home',
      about: 'About',
      projects: 'Projects',
      systems: 'Systems',
      services: 'Services',
      contact: 'Contact',
    },
    brandName: 'Kali Studio',
    brandSubtitle: 'Technology & Systems Studio',
    hero: {
      kicker: 'Technology & Software Studio',
      greeting: 'Welcome to',
      titleLine1: 'Kali',
      titleLine2: 'Studio',
      specialties: [
        'Enterprise Software & Systems',
        'Cloud Infrastructure & DevOps',
        'AI & Workflow Automation',
        'Web & Mobile Engineering',
      ],
      description:
        'Engineering is not just code — it is dependable architecture crafted for ambitious companies that refuse to settle.',
      primaryCta: 'Explore Projects',
      secondaryCta: 'Start a Project',
      stats: [
        { value: '48+', label: 'Projects Delivered' },
        { value: '14+', label: 'Production Systems' },
        { value: '7+', label: 'Years Engineering' },
      ],
      orbitLabels: ['AI & Data', 'Cloud Ops', 'Full-Stack', 'Systems'],
      scrollLabel: 'Scroll',
    },
    projects: {
      headingStart: 'Featured',
      headingAccent: 'Projects',
      subtitle: 'Selected platforms, enterprise systems, and digital products built by Kali Studio',
      viewAll: 'View all projects',
      featuredTag: 'Featured',
      searchPlaceholder: 'Search projects, clients, or technologies...',
      savedOnly: 'Shortlisted',
      allCategories: 'All',
      categoryLabels: {
        web: 'Web Platforms',
        enterprise: 'Hospitality & SaaS',
        ai: 'CS & Education',
        cloud: 'Live Data & APIs',
      },
      emptyTitle: 'No matching projects found',
      emptySubtitle: 'Try clearing your search term or switching to another discipline.',
      resetFilters: 'Reset filters',
      viewCaseStudy: 'View Case Study',
      visitLive: 'Visit Live Site',
      requestSimilar: 'Build Something Similar',
      similarPrefix: 'Similar to',
      closeLabel: 'Close',
      clientLabel: 'Client',
      impactLabel: 'Measured Outcome',
      challengeLabel: 'The Challenge',
      solutionLabel: 'Architecture & Solution',
      stackLabel: 'Technology Stack',
      saveShortlist: 'Save to shortlist',
      removeShortlist: 'Remove from shortlist',
    },
    systems: {
      headingStart: 'Production',
      headingAccent: 'Systems',
      subtitle: 'Modular, battle-tested software foundations engineered for rapid enterprise deployment',
      viewAll: 'Explore all systems',
      allSystems: 'All Systems',
      categoryLabels: {
        enterprise: 'Enterprise',
        commerce: 'Commerce',
        hospitality: 'Hospitality & F&B',
        cloud: 'Cloud & AI',
        sector: 'Healthcare & Medical',
      },
      specsBtn: 'Specs',
      demoPrefix: 'System Demo',
      deploymentLabel: 'Deployment',
      slaLabel: 'Reliability SLA',
      modulesLabel: 'Included Modules',
      architectureLabel: 'Architecture',
      requestDemo: 'Request System Demo',
      screensLabel: 'Screens',
      openGallery: 'View All Screens',
      prevScreen: 'Previous screen',
      nextScreen: 'Next screen',
      highlightsLabel: 'System Highlights',
      closeGallery: 'Close',
      screenPreviewHint: 'Click screen to expand full view',
      viewDetails: 'Details & Screens',
      demoShort: 'Demo',
    },
    services: {
      headingStart: 'What We',
      headingAccent: 'Build',
      subtitle: 'End-to-end technology capabilities to design, ship, and scale modern software',
      processHeadingStart: 'Engineering',
      processHeadingAccent: 'Process',
      inquireService: 'Discuss this service',
    },
    awards: {
      headingStart: 'Honors &',
      headingAccent: 'Awards',
      subtitle: 'Independent recognition for software craftsmanship, reliability, and product design',
      viewAll: 'View all awards',
      allYears: 'All Years',
    },
    about: {
      kicker: 'About',
      headingStart: 'About',
      headingAccent: 'us',
      subtitle: 'Meet the founders and engineering leaders behind Kali Studio.',
      expertiseLabel: 'Expertise',
      leaders: [
        {
          id: 'mohammed',
          name: 'Mohammed Barzan Ali',
          role: 'Full Stack Developer · Founder / Leader',
          badge: 'Founder / Leader',
          bio: 'I am Mohammed Barzan Ali, Full Stack Developer and Founder & Leader of Kali Studio. I architect end-to-end web platforms, enterprise systems, and scalable cloud solutions — combining clean software engineering with disciplined leadership to deliver dependable digital products with full trust.',
          expertise: [
            'Full-Stack Engineering',
            'Enterprise Systems',
            'Cloud Architecture',
            'Technical Leadership',
          ],
          stats: [
            { value: '48+', label: 'Projects Led' },
            { value: '14+', label: 'Systems Built' },
            { value: '7+', label: 'Years experience' },
          ],
        },
        {
          id: 'anas',
          name: 'Anas Mohasin',
          role: 'Developer · Leader',
          badge: 'Developer · Leader',
          bio: 'I am Anas Mohasin, Software Developer and Leader at Kali Studio. I focus on building resilient application workflows, high-performance APIs, and production software systems — guiding engineering execution from blueprint to launch with precision and speed.',
          expertise: [
            'Software Development',
            'Backend & APIs',
            'Systems Integration',
            'Team Leadership',
          ],
          stats: [
            { value: '32+', label: 'Projects Shipped' },
            { value: '10+', label: 'Core Systems' },
            { value: '5+', label: 'Years experience' },
          ],
        },
      ],
      principlesTitle: 'How We Engineer',
      timelineTitle: 'Studio Journey',
    },
    bannerStats: [
      { value: '48+', label: 'Projects Shipped' },
      { value: '14', label: 'Core Systems' },
      { value: '30+', label: 'Global Clients' },
      { value: '99.9%', label: 'Average Uptime' },
    ],
    cta: {
      headingStart: 'Ready to',
      headingAccent: 'build?',
      subtitle: 'Tell us about your platform, internal system, or product roadmap — we reply within 24 hours.',
      primaryBtn: 'Start a Project',
      secondaryBtn: 'Explore Systems',
    },
    contact: {
      headingStart: 'Contact',
      headingAccent: 'Kali Studio',
      subtitle: 'Share your technical goals or request a live walkthrough of our production systems.',
      formTitle: 'Project & System Inquiry',
      nameLabel: 'Full Name',
      namePlaceholder: 'e.g. Diyar Mahmood',
      emailLabel: 'Email Address',
      emailPlaceholder: 'you@company.com',
      companyLabel: 'Company or Organization',
      companyPlaceholder: 'Optional',
      topicLabel: 'Service or System Area',
      topicPlaceholder: 'Select an area...',
      budgetLabel: 'Estimated Scope',
      messageLabel: 'Project Details',
      messagePlaceholder: 'Describe what you want to build, your timeline, and any existing systems...',
      submitBtn: 'Send Inquiry',
      successTitle: 'Inquiry received by Kali Studio',
      successBody: 'Thank you for reaching out. Our engineering lead will review your brief and respond within one business day.',
      referenceLabel: 'Reference ID',
      sendAnother: 'Send another inquiry',
      directTitle: 'Direct Channels',
      emailCardLabel: 'Email',
      phoneCardLabel: 'Phone',
      hubCardLabel: 'Studio Hub',
      hoursCardLabel: 'Hours',
      studioLocation: 'Erbil & Sulaymaniyah · Remote Worldwide',
      workingHours: 'Sat – Thu · 09:00 – 18:00 (GMT+3)',
      socialTitle: 'Social Media & Messaging',
      socialSubtitle: 'Connect with Kali Studio directly on your favorite platform for fast replies, demos, and project updates.',
      openChannel: 'Open',
      topicBannerLabel: 'Selected Inquiry',
      whatsappQuickBtn: 'Chat on WhatsApp',
      emailQuickBtn: 'Send Email',
      clearTopicLabel: 'Dismiss',
      socialDescriptions: {
        whatsapp: 'Fastest direct response for projects & demos',
        telegram: 'Direct messaging, files & technical specs',
        instagram: 'Latest launches, visuals & studio highlights',
        tiktok: 'Short tech clips, UI motion & behind the scenes',
        linkedin: 'Enterprise partnerships & company updates',
        github: 'Open-source tools & engineering repositories',
      },
      validation: {
        name: 'Please enter your full name (at least 2 characters).',
        email: 'Please enter a valid work or personal email address.',
        topic: 'Please select a service or system area.',
        message: 'Please share a brief overview of your project (at least 12 characters).',
      },
    },
    footer: {
      copyright: '© 2026 Kali Studio — All rights reserved.',
      tagline: 'Technology & Systems Engineering',
    },
    floating: {
      label: 'Social Media Apps',
      title: 'Connect With Us',
      subtitle: 'Social Media Apps',
      moreLabel: 'More',
      callLabel: 'Call',
    },
    controls: {
      selectLanguage: 'Select Language',
      switchToLight: 'Switch to light mode',
      switchToDark: 'Switch to dark mode',
    },
    pwa: {
      installBtn: 'Install App',
      installShort: 'App',
      modalTitle: 'Install Kali Studio App',
      modalSubtitle: 'Add Kali Studio to your home screen or desktop for instant full-screen access and offline support on any device.',
      nativeCta: 'Install Now',
      iosTitle: 'iPhone & iPad (Safari)',
      iosStep1: 'Tap the Share icon at the bottom of Safari.',
      iosStep2: 'Scroll down and tap "Add to Home Screen", then tap Add.',
      androidTitle: 'Android (Chrome)',
      androidStep1: 'Tap the browser menu (⋮) in the top corner.',
      androidStep2: 'Tap "Install app" or "Add to Home screen".',
      desktopTitle: 'Windows & Mac (Chrome / Edge)',
      desktopStep1: 'Click the Install icon inside the browser address bar.',
      desktopStep2: 'Confirm "Install" to launch Kali Studio as a standalone desktop app.',
      closeBtn: 'Got it',
      offlineBadge: 'Offline Mode — Viewing cached Kali Studio content',
    },
  },
  ku: {
    dir: 'rtl',
    nav: {
      home: 'سەرەکی',
      about: 'دەربارە',
      projects: 'پڕۆژەکان',
      systems: 'سیستەمەکان',
      services: 'خزمەتگوزاری',
      contact: 'پەیوەندی',
    },
    brandName: 'Kali Studio',
    brandSubtitle: 'ستۆدیۆی تەکنەلۆژیا و سیستەم',
    hero: {
      kicker: 'ستۆدیۆی تەکنەلۆژیا و نەرمەکاڵا',
      greeting: 'بەخێربێیت بۆ',
      titleLine1: 'Kali',
      titleLine2: 'Studio',
      specialties: [
        'سیستەمی دامەزراوەیی و ERP',
        'ژێرخانی کڵاود و DevOps',
        'ژیری دەستکرد و ئۆتۆماتیکردن',
        'دروستکردنی وێب و ئەپلیکەیشن',
      ],
      description:
        'تەکنەلۆژیا تەنها کۆد نییە — بەڵکو بنیاتنانی سیستەمی متمانەپێکراوە بۆ گەشەپێدانی کۆمپانیا و کارە گەورەکان.',
      primaryCta: 'بینینی پڕۆژەکان',
      secondaryCta: 'دەستپێکردنی پڕۆژە',
      stats: [
        { value: '48+', label: 'پڕۆژەی تەواوکراو' },
        { value: '14+', label: 'سیستەمی چالاک' },
        { value: '7+', label: 'ساڵ ئەزموون' },
      ],
      orbitLabels: ['ژیری دەستکرد', 'کڵاود', 'فوڵ ستاک', 'سیستەم'],
      scrollLabel: 'خوارەوە',
    },
    projects: {
      headingStart: 'پڕۆژە',
      headingAccent: 'هەڵبژێردراوەکان',
      subtitle: 'بەشێک لەو پلاتفۆرم و سیستەم و ئەپلیکەیشنانەی لە Kali Studio دروستکراون',
      viewAll: 'بینینی هەموو پڕۆژەکان',
      featuredTag: 'تایبەت',
      searchPlaceholder: 'گەڕان بۆ پڕۆژە، کڕیار، یان تەکنەلۆژیا...',
      savedOnly: 'هەڵگیراوەکان',
      allCategories: 'هەمووی',
      categoryLabels: {
        web: 'پلاتفۆرمی وێب',
        enterprise: 'خواردنگە و SaaS',
        ai: 'زانستی کۆمپیوتەر',
        cloud: 'داتای زیندوو و API',
      },
      emptyTitle: 'هیچ پڕۆژەیەک نەدۆزرایەوە',
      emptySubtitle: 'تکایە گەڕانەکەت بگۆڕە یان هەموو بەشەکان هەڵبژێرە.',
      resetFilters: 'سڕینەوەی فلتەرەکان',
      viewCaseStudy: 'وردەکاری پڕۆژە',
      visitLive: 'کردنەوەی پڕۆژە',
      requestSimilar: 'داواکردنی پڕۆژەی هاوشێوە',
      similarPrefix: 'هاوشێوەی',
      closeLabel: 'داخستن',
      clientLabel: 'کڕیار',
      impactLabel: 'ئەنجامی بەدەستهاتوو',
      challengeLabel: 'ئاستەنگی سەرەکی',
      solutionLabel: 'چارەسەر و تەلارسازی',
      stackLabel: 'تەکنەلۆژیا بەکارهاتووەکان',
      saveShortlist: 'هەڵگرتن لە لیستی هەڵبژێردراو',
      removeShortlist: 'لابردن لە لیستی هەڵبژێردراو',
    },
    systems: {
      headingStart: 'سیستەمە',
      headingAccent: 'ئامادەکان',
      subtitle: 'سیستەمی نەرمەکاڵای تۆکمە و خێرا بۆ بەڕێوەبردنی کۆمپانیا و دامەزراوەکان',
      viewAll: 'بینینی هەموو سیستەمەکان',
      allSystems: 'هەموو سیستەمەکان',
      categoryLabels: {
        enterprise: 'دامەزراوەیی',
        commerce: 'بازرگانی',
        hospitality: 'چێشتخانە و میوانداری',
        cloud: 'کڵاود و AI',
        sector: 'تەندروستی و پزیشکی',
      },
      specsBtn: 'تایبەتمەندی',
      demoPrefix: 'دیمۆی سیستەم',
      deploymentLabel: 'ماوەی جێبەجێکردن',
      slaLabel: 'ئاستی جێگیری',
      modulesLabel: 'بەشە سەرەکییەکان',
      architectureLabel: 'ژێرخان',
      requestDemo: 'داواکردنی دیمۆی سیستەم',
      screensLabel: 'شاشە',
      openGallery: 'بینینی هەموو شاشەکان',
      prevScreen: 'شاشەی پێشوو',
      nextScreen: 'شاشەی دواتر',
      highlightsLabel: 'تایبەتمەندییە سەرەکییەکان',
      closeGallery: 'داخستن',
      screenPreviewHint: 'کرتە لە وێنەکە بکە بۆ گەورەکردن',
      viewDetails: 'وردەکاری و شاشەکان',
      demoShort: 'دیمۆ',
    },
    services: {
      headingStart: 'چی',
      headingAccent: 'دروست دەکەین',
      subtitle: 'هەموو خزمەتگوزارییە تەکنەلۆژییەکان لە دیزاینەوە تا جێبەجێکردن و گەشەپێدان',
      processHeadingStart: 'هەنگاوەکانی',
      processHeadingAccent: 'کارکردن',
      inquireService: 'داواکردنی ئەم خزمەتگوزارییە',
    },
    awards: {
      headingStart: 'ڕێزلێنان و',
      headingAccent: 'خەڵاتەکان',
      subtitle: 'خەڵات و دانپێدانانەکان بۆ کوالێتی ئەندازیاری و دیزاینی سیستەمەکانمان',
      viewAll: 'هەموو خەڵاتەکان',
      allYears: 'هەموو ساڵەکان',
    },
    about: {
      kicker: 'دەربارە',
      headingStart: 'دەربارەی',
      headingAccent: 'ئێمە',
      subtitle: 'ئاشنابە بە دامەزرێنەر و سەرکردەکانی ئەندازیاری لە Kali Studio.',
      expertiseLabel: 'پسپۆڕییەکان',
      leaders: [
        {
          id: 'mohammed',
          name: 'Mohammed Barzan Ali',
          role: 'Full Stack Developer · Founder / Leader',
          badge: 'Founder / Leader',
          bio: 'من محەمەد بەرزان عەلی، گەشەپێدەری Full Stack و دامەزرێنەر و سەرکردەی Kali Studio. کار دەکەم لەسەر بنیاتنانی پلاتفۆرمی وێب، سیستەمی دامەزراوەیی و ژێرخانی کڵاود بە بەرزترین کوالێتی و متمانەی تەواو بۆ کۆمپانیا و کڕیارەکانمان.',
          expertise: [
            'گەشەپێدانی Full-Stack',
            'سیستەمی دامەزراوەیی',
            'تەلارسازی کڵاود',
            'سەرکردایەتی تەکنیکی',
          ],
          stats: [
            { value: '48+', label: 'پڕۆژەی سەرپەرشتیکراو' },
            { value: '14+', label: 'سیستەمی دروستکراو' },
            { value: '7+', label: 'ساڵ ئەزموون' },
          ],
        },
        {
          id: 'anas',
          name: 'Anas Mohasin',
          role: 'Developer · Leader',
          badge: 'Developer · Leader',
          bio: 'من ئەنەس موحسین، گەشەپێدەر و سەرکردە لە Kali Studio. تیشک دەخەمە سەر پەرەپێدانی نەرمەکاڵای خێرا، API و سیستەمی بەهێز، و سەرکردایەتیکردنی تیمی گەشەپێدان بۆ گەیاندنی پڕۆژەکان بە وردی و ستانداردی بەرز.',
          expertise: [
            'گەشەپێدانی نەرمەکاڵا',
            'باکئێند و API',
            'بەستنەوەی سیستەمەکان',
            'سەرکردایەتی تیم',
          ],
          stats: [
            { value: '32+', label: 'پڕۆژەی جێبەجێکراو' },
            { value: '10+', label: 'سیستەمی سەرەکی' },
            { value: '5+', label: 'ساڵ ئەزموون' },
          ],
        },
      ],
      principlesTitle: 'بنەماکانی کارکردنمان',
      timelineTitle: 'گەشتی ستۆدیۆکەمان',
    },
    bannerStats: [
      { value: '48+', label: 'پڕۆژەی سەرکەوتوو' },
      { value: '14', label: 'سیستەمی سەرەکی' },
      { value: '30+', label: 'کڕیاری جیهانی' },
      { value: '99.9%', label: 'بەردەوامی کارکردن' },
    ],
    cta: {
      headingStart: 'ئامادەیت بۆ',
      headingAccent: 'دەستپێکردن؟',
      subtitle: 'وردەکاری پڕۆژە یان سیستەمەکەتمان بۆ بنێرە — لە ماوەی ٢٤ کاتژمێردا وەڵامت دەدەینەوە.',
      primaryBtn: 'دەستپێکردنی پڕۆژە',
      secondaryBtn: 'بینینی سیستەمەکان',
    },
    contact: {
      headingStart: 'پەیوەندی بە',
      headingAccent: 'Kali Studio',
      subtitle: 'پڕۆژەکەت باس بکە یان داوای پیشاندانی ڕاستەوخۆی سیستەمەکانمان بکە.',
      formTitle: 'فۆڕمی داواکاری پڕۆژە و سیستەم',
      nameLabel: 'ناوی تەواو',
      namePlaceholder: 'بۆ نموونە: دیار مەحموود',
      emailLabel: 'ئیمەیڵ',
      emailPlaceholder: 'you@company.com',
      companyLabel: 'کۆمپانیا یان دامەزراوە',
      companyPlaceholder: 'ئارەزوومەندانە',
      topicLabel: 'بەشی خزمەتگوزاری یان سیستەم',
      topicPlaceholder: 'بەشێک هەڵبژێرە...',
      budgetLabel: 'ئاستی بودجە',
      messageLabel: 'وردەکاری پڕۆژە',
      messagePlaceholder: 'باسی پڕۆژە، ئامانج و کاتی پێویست بکە...',
      submitBtn: 'ناردنی داواکاری',
      successTitle: 'داواکارییەکەت گەیشتە Kali Studio',
      successBody: 'سوپاس بۆ پەیوەندیکردنت. تیمی ئەندازیاری ئێمە پێداچوونەوەی بۆ دەکات و لە ماوەی یەک ڕۆژی کارکردندا وەڵامت دەداتەوە.',
      referenceLabel: 'ژمارەی بەدواداچوون',
      sendAnother: 'ناردنی داواکارییەکی تر',
      directTitle: 'کەناڵە ڕاستەوخۆکان',
      emailCardLabel: 'ئیمەیڵ',
      phoneCardLabel: 'تەلەفۆن',
      hubCardLabel: 'شوێنی ستۆدیۆ',
      hoursCardLabel: 'کاتەکانی کارکردن',
      studioLocation: 'هەولێر و سلێمانی · خزمەتگوزاری جیهانی',
      workingHours: 'شەممە – پێنجشەممە · ٠٩:٠٠ – ١٨:٠٠',
      socialTitle: 'سۆشیال میدیا و پەیوەندی ڕاستەوخۆ',
      socialSubtitle: 'بە شێوەی ڕاستەوخۆ لە ڕێگەی سۆشیال میدیاوە پەیوەندی بە Kali Studio بکە بۆ وەڵامی خێرا و دەستپێکردنی پڕۆژە.',
      openChannel: 'کردنەوە',
      topicBannerLabel: 'بابەتی هەڵبژێردراو',
      whatsappQuickBtn: 'نامە لە واتساپ',
      emailQuickBtn: 'ناردنی ئیمەیڵ',
      clearTopicLabel: 'داخستن',
      socialDescriptions: {
        whatsapp: 'خێراترین وەڵامدانەوە بۆ پڕۆژە و دیمۆی سیستەم',
        telegram: 'نامەناردن، فایل و وردەکاری تەکنیکی',
        instagram: 'نوێترین کارەکان و دیزاینەکانی ستۆدیۆ',
        tiktok: 'ڤیدیۆی تەکنەلۆژیا و پشتی پەردەی کارەکانمان',
        linkedin: 'هاوبەشی کۆمپانیاکان و هەواڵی فەرمی',
        github: 'پڕۆژە سەرچاوە کراوەکان و کۆدی ئەندازیاری',
      },
      validation: {
        name: 'تکایە ناوی تەواوت بنووسە (بەلایەنی کەم ٢ پیت).',
        email: 'تکایە ناونیشانی ئیمەیڵێکی دروست بنووسە.',
        topic: 'تکایە بەشێکی خزمەتگوزاری یان سیستەم هەڵبژێرە.',
        message: 'تکایە کورتەیەک دەربارەی پڕۆژەکەت بنووسە (بەلایەنی کەم ١٢ پیت).',
      },
    },
    footer: {
      copyright: '© 2026 Kali Studio — هەموو مافەکان پارێزراون.',
      tagline: 'ستۆدیۆی ئەندازیاری تەکنەلۆژیا و سیستەم',
    },
    floating: {
      label: 'ئەپەکانی سۆشیال میدیا',
      title: 'پەیوەندیمان پێوە بکە',
      subtitle: 'ئەپەکانی سۆشیال میدیا',
      moreLabel: 'زیاتر',
      callLabel: 'پەیوەندی',
    },
    controls: {
      selectLanguage: 'هەڵبژاردنی زمان',
      switchToLight: 'گۆڕین بۆ مۆدی ڕووناک',
      switchToDark: 'گۆڕین بۆ مۆدی تاریک',
    },
    pwa: {
      installBtn: 'داگرتنی ئەپ',
      installShort: 'ئەپ',
      modalTitle: 'داگرتنی ئەپی Kali Studio',
      modalSubtitle: 'ئەپی Kali Studio بخەرە سەر شاشەی مۆبایل یان کۆمپیوتەرەکەت بۆ کردنەوەی خێرا و کارکردن لەسەر هەموو ئامێرەکان.',
      nativeCta: 'ئێستا دایبەزێنە',
      iosTitle: 'ئایفۆن و ئایپاد (Safari)',
      iosStep1: 'پەنجە بنێ بە دوگمەی Share لە خوارەوەی Safari.',
      iosStep2: 'بچۆ خوارەوە و "Add to Home Screen" هەڵبژێرە پاشان Add دابگرە.',
      androidTitle: 'ئەندرۆید (Chrome)',
      androidStep1: 'پەنجە بنێ بە لیستی سێ خاڵەکە (⋮) لە گۆشەی سەرەوە.',
      androidStep2: 'بژاردەی "Install app" یان "Add to Home screen" هەڵبژێرە.',
      desktopTitle: 'ویندۆز و ماک (Chrome / Edge)',
      desktopStep1: 'کرتە لەسەر ئایکۆنی Install بکە لە ناو شریتی ناونیشانی وێبگەڕەکە.',
      desktopStep2: 'کرتە لەسەر "Install" بکە تا وەک ئەپێکی سەربەخۆ بکرێتەوە.',
      closeBtn: 'تێگەیشتم',
      offlineBadge: 'دۆخی بێ ئینتەرنێت — پیشاندانی ناوەڕۆکی پاشەکەوتکراو',
    },
  },
  ar: {
    dir: 'rtl',
    nav: {
      home: 'الرئيسية',
      about: 'عن الاستوديو',
      projects: 'المشاريع',
      systems: 'الأنظمة',
      services: 'الخدمات',
      contact: 'تواصل معنا',
    },
    brandName: 'Kali Studio',
    brandSubtitle: 'استوديو التقنية والأنظمة',
    hero: {
      kicker: 'استوديو التقنية والبرمجيات',
      greeting: 'مرحباً بك في',
      titleLine1: 'Kali',
      titleLine2: 'Studio',
      specialties: [
        'الأنظمة المؤسسية و ERP',
        'البنية السحابية و DevOps',
        'الذكاء الاصطناعي والأتمتة',
        'تطوير الويب والتطبيقات',
      ],
      description:
        'الهندسة ليست مجرد سطور برمجية — بل معمارية متينة مصممة للشركات الطموحة التي تبحث عن الموثوقية والأداء.',
      primaryCta: 'استكشف المشاريع',
      secondaryCta: 'ابدأ مشروعك',
      stats: [
        { value: '48+', label: 'مشروع منجز' },
        { value: '14+', label: 'نظام إنتاجي' },
        { value: '7+', label: 'سنوات خبرة' },
      ],
      orbitLabels: ['الذكاء الاصطناعي', 'السحابة', 'تطوير شامل', 'الأنظمة'],
      scrollLabel: 'تمرير',
    },
    projects: {
      headingStart: 'مشاريع',
      headingAccent: 'مختارة',
      subtitle: 'منصات وأنظمة مؤسسية ومنتجات رقمية تم بناؤها في Kali Studio',
      viewAll: 'عرض جميع المشاريع',
      featuredTag: 'مميز',
      searchPlaceholder: 'ابحث عن مشروع، عميل، أو تقنية...',
      savedOnly: 'المحفوظة',
      allCategories: 'الكل',
      categoryLabels: {
        web: 'منصات الويب',
        enterprise: 'الضيافة و SaaS',
        ai: 'علوم الحاسوب',
        cloud: 'بيانات حية و APIs',
      },
      emptyTitle: 'لم يتم العثور على مشاريع مطابقة',
      emptySubtitle: 'جرب تغيير كلمة البحث أو إعادة ضبط التصنيفات.',
      resetFilters: 'إعادة ضبط الفلاتر',
      viewCaseStudy: 'عرض دراسة الحالة',
      visitLive: 'زيارة المشروع',
      requestSimilar: 'اطلب مشروعاً مشابهاً',
      similarPrefix: 'مشابه لـ',
      closeLabel: 'إغلاق',
      clientLabel: 'العميل',
      impactLabel: 'النتيجة المحققة',
      challengeLabel: 'التحدي',
      solutionLabel: 'الحل والمعمارية',
      stackLabel: 'التقنيات المستخدمة',
      saveShortlist: 'حفظ في القائمة',
      removeShortlist: 'إزالة من القائمة',
    },
    systems: {
      headingStart: 'أنظمة',
      headingAccent: 'الإنتاج',
      subtitle: 'بنية برمجية معيارية جاهزة للتخصيص والنشر السريع للمؤسسات',
      viewAll: 'استكشف جميع الأنظمة',
      allSystems: 'جميع الأنظمة',
      categoryLabels: {
        enterprise: 'المؤسسات',
        commerce: 'التجارة',
        hospitality: 'المطاعم والضيافة',
        cloud: 'السحابة و AI',
        sector: 'الصحة والطب',
      },
      specsBtn: 'المواصفات',
      demoPrefix: 'عرض النظام',
      deploymentLabel: 'مدة النشر',
      slaLabel: 'مستوى التوافر',
      modulesLabel: 'الوحدات المضمنة',
      architectureLabel: 'البنية التقنية',
      requestDemo: 'اطلب عرضاً للنظام',
      screensLabel: 'شاشات',
      openGallery: 'استعراض جميع الشاشات',
      prevScreen: 'الشاشة السابقة',
      nextScreen: 'الشاشة التالية',
      highlightsLabel: 'أبرز المزايا',
      closeGallery: 'إغلاق',
      screenPreviewHint: 'اضغط على الشاشة للتكبير الكامل',
      viewDetails: 'التفاصيل والشاشات',
      demoShort: 'عرض',
    },
    services: {
      headingStart: 'ما الذي',
      headingAccent: 'نبنيه',
      subtitle: 'قدرات تقنية متكاملة لتصميم وإطلاق وتوسيع البرمجيات الحديثة',
      processHeadingStart: 'منهجية',
      processHeadingAccent: 'الهندسة',
      inquireService: 'استفسر عن هذه الخدمة',
    },
    awards: {
      headingStart: 'التكريمات و',
      headingAccent: 'الجوائز',
      subtitle: 'اعتراف مستقل بجودة الهندسة البرمجية وتصميم المنتجات الرقمية',
      viewAll: 'عرض جميع الجوائز',
      allYears: 'كل السنوات',
    },
    about: {
      kicker: 'عن الاستوديو',
      headingStart: 'عن',
      headingAccent: 'الفريق',
      subtitle: 'تعرف على المؤسس وقادة الهندسة البرمجية في Kali Studio.',
      expertiseLabel: 'الخبرات',
      leaders: [
        {
          id: 'mohammed',
          name: 'Mohammed Barzan Ali',
          role: 'Full Stack Developer · Founder / Leader',
          badge: 'Founder / Leader',
          bio: 'أنا محمد برزان علي، مطور Full Stack ومؤسس وقائد Kali Studio. أعمل على تصميم وبناء منصات الويب والأنظمة المؤسسية والبنية السحابية المتكاملة لتقديم حلول تقنية موثوقة وعالية الأداء لعملائنا.',
          expertise: [
            'تطوير Full-Stack',
            'الأنظمة المؤسسية',
            'المعمارية السحابية',
            'القيادة التقنية',
          ],
          stats: [
            { value: '48+', label: 'مشروعاً بقيادته' },
            { value: '14+', label: 'نظاماً مبنياً' },
            { value: '7+', label: 'سنوات خبرة' },
          ],
        },
        {
          id: 'anas',
          name: 'Anas Mohasin',
          role: 'Developer · Leader',
          badge: 'Developer · Leader',
          bio: 'أنا أنس محسن، مطور برمجيات وقائد في Kali Studio. أركز على هندسة الأنظمة البرمجية وبناء واجهات البرمجة عالية الكفاءة وقيادة تنفيذ المشاريع بدقة وموثوقية عالية.',
          expertise: [
            'تطوير البرمجيات',
            'الأنظمة الخلفية و APIs',
            'تكامل الأنظمة',
            'قيادة الفريق',
          ],
          stats: [
            { value: '32+', label: 'مشروعاً منجزاً' },
            { value: '10+', label: 'أنظمة أساسية' },
            { value: '5+', label: 'سنوات خبرة' },
          ],
        },
      ],
      principlesTitle: 'مبادئنا الهندسية',
      timelineTitle: 'مسيرة الاستوديو',
    },
    bannerStats: [
      { value: '48+', label: 'مشروع مطلق' },
      { value: '14', label: 'نظام أساسي' },
      { value: '30+', label: 'عميل حول العالم' },
      { value: '99.9%', label: 'متوسط الاستقرار' },
    ],
    cta: {
      headingStart: 'مستعد',
      headingAccent: 'للانطلاق؟',
      subtitle: 'شاركنا تفاصيل منصتك أو نظامك المؤسسي — نرد خلال 24 ساعة.',
      primaryBtn: 'ابدأ مشروعاً',
      secondaryBtn: 'استكشف الأنظمة',
    },
    contact: {
      headingStart: 'تواصل مع',
      headingAccent: 'Kali Studio',
      subtitle: 'شاركنا أهدافك التقنية أو اطلب عرضاً مباشراً لأنظمتنا.',
      formTitle: 'نموذج طلب مشروع أو نظام',
      nameLabel: 'الاسم الكامل',
      namePlaceholder: 'مثال: ديار محمود',
      emailLabel: 'البريد الإلكتروني',
      emailPlaceholder: 'you@company.com',
      companyLabel: 'الشركة أو المؤسسة',
      companyPlaceholder: 'اختياري',
      topicLabel: 'مجال الخدمة أو النظام',
      topicPlaceholder: 'اختر مجالاً...',
      budgetLabel: 'الميزانية التقديرية',
      messageLabel: 'تفاصيل المشروع',
      messagePlaceholder: 'اشرح ما تريد بناءه والجدول الزمني المتوقع...',
      submitBtn: 'إرسال الطلب',
      successTitle: 'تم استلام طلبك في Kali Studio',
      successBody: 'شكراً لتواصلك معنا. سيراجع فريق الهندسة تفاصيل مشروعك ويرد خلال يوم عمل واحد.',
      referenceLabel: 'رقم المرجع',
      sendAnother: 'إرسال طلب آخر',
      directTitle: 'قنوات التواصل المباشر',
      emailCardLabel: 'البريد الإلكتروني',
      phoneCardLabel: 'الهاتف',
      hubCardLabel: 'مقر الاستوديو',
      hoursCardLabel: 'ساعات العمل',
      studioLocation: 'أربيل والسليمانية · نعمل عالمياً',
      workingHours: 'السبت – الخميس · 09:00 – 18:00',
      socialTitle: 'منصات التواصل الاجتماعي',
      socialSubtitle: 'تواصل مع Kali Studio مباشرة عبر منصتك المفضلة للحصول على رد سريع وعروض الأنظمة.',
      openChannel: 'فتح',
      topicBannerLabel: 'الاستفسار المحدد',
      whatsappQuickBtn: 'تواصل عبر واتساب',
      emailQuickBtn: 'إرسال بريد',
      clearTopicLabel: 'إغلاق',
      socialDescriptions: {
        whatsapp: 'أسرع رد مباشر للمشاريع وعروض الأنظمة',
        telegram: 'مراسلة مباشرة وإرسال الملفات والمواصفات',
        instagram: 'أحدث الإطلاقات والأعمال البصرية للاستوديو',
        tiktok: 'مقاطع تقنية قصيرة وكواليس التصميم والبرمجة',
        linkedin: 'الشراكات المؤسسية وتحديثات الشركة',
        github: 'الأدوات مفتوحة المصدر والمستودعات الهندسية',
      },
      validation: {
        name: 'يرجى إدخال اسمك الكامل (حرفين على الأقل).',
        email: 'يرجى إدخال بريد إلكتروني صحيح.',
        topic: 'يرجى اختيار مجال الخدمة أو النظام.',
        message: 'يرجى مشاركة نبذة مختصرة عن مشروعك (12 حرفاً على الأقل).',
      },
    },
    footer: {
      copyright: '© 2026 Kali Studio — جميع الحقوق محفوظة.',
      tagline: 'هندسة التقنية والأنظمة',
    },
    floating: {
      label: 'تطبيقات التواصل الاجتماعي',
      title: 'تواصل معنا',
      subtitle: 'تطبيقات التواصل الاجتماعي',
      moreLabel: 'المزيد',
      callLabel: 'اتصال',
    },
    controls: {
      selectLanguage: 'اختر اللغة',
      switchToLight: 'التبديل إلى الوضع الفاتح',
      switchToDark: 'التبديل إلى الوضع الداكن',
    },
    pwa: {
      installBtn: 'تثبيت التطبيق',
      installShort: 'تطبيق',
      modalTitle: 'تثبيت تطبيق Kali Studio',
      modalSubtitle: 'أضف Kali Studio إلى شاشتك الرئيسية أو سطح المكتب للوصول السريع بملء الشاشة والعمل دون إنترنت على جميع الأجهزة.',
      nativeCta: 'تثبيت الآن',
      iosTitle: 'آيفون وآيباد (Safari)',
      iosStep1: 'اضغط على زر المشاركة (Share) في أسفل متصفح Safari.',
      iosStep2: 'مرر للأسفل واختر "إضافة إلى الشاشة الرئيسية" ثم اضغط إضافة.',
      androidTitle: 'أندرويد (Chrome)',
      androidStep1: 'اضغط على قائمة المتصفح (⋮) في الزاوية العلوية.',
      androidStep2: 'اختر "تثبيت التطبيق" أو "الإضافة إلى الشاشة الرئيسية".',
      desktopTitle: 'ويندوز وماك (Chrome / Edge)',
      desktopStep1: 'انقر على أيقونة التثبيت داخل شريط العنوان في المتصفح.',
      desktopStep2: 'أكد التثبيت لتشغيل Kali Studio كتطبيق مستقل على جهازك.',
      closeBtn: 'حسناً',
      offlineBadge: 'الوضع دون إنترنت — يتم عرض المحتوى المحفوظ',
    },
  },
};
