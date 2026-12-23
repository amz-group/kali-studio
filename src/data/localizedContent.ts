import type {
  AwardItem,
  Lang,
  ProjectItem,
  ServiceItem,
  SystemItem,
} from '../types/studio';
import {
  ABOUT_PRINCIPLES,
  ABOUT_TIMELINE,
  BUDGET_OPTIONS,
  ENGINEERING_PROCESS,
  STUDIO_AWARDS,
  STUDIO_PROJECTS,
  STUDIO_SERVICES,
  STUDIO_SYSTEMS,
} from './studioData';

type ProjectOverlay = Pick<
  ProjectItem,
  'title' | 'categoryLabel' | 'client' | 'summary' | 'challenge' | 'solution' | 'impactLabel' | 'impactValue'
>;

type SystemOverlay = Pick<
  SystemItem,
  'name' | 'categoryLabel' | 'tagline' | 'description' | 'deploymentTime' | 'modules' | 'architectureNote'
>;

type ServiceOverlay = Pick<ServiceItem, 'title' | 'description' | 'deliverables'>;

type AwardOverlay = Pick<AwardItem, 'title' | 'organization' | 'project' | 'category' | 'location'>;

const PROJECT_TRANSLATIONS: Record<Exclude<Lang, 'en'>, Record<string, ProjectOverlay>> = {
  ku: {
    'krd-qr-generator': {
      title: 'KRD QR Code Generator',
      categoryLabel: 'پلاتفۆرمی وێب',
      client: 'KRD Group · Kali Studio',
      summary:
        'ستۆدیۆی دروستکردنی کۆدی QR بە ستانداردی ISO/IEC 18004 لەگەڵ دیزاینی ڕەنگ و لۆگۆ، دروستکەری کارت، کۆمەڵە QR و سکانەری کامێرای ڕاستەوخۆ.',
      challenge:
        'بەکارهێنەران پێویستیان بە ستۆدیۆیەکی خێرا و کارکردنی بێ ئینتەرنێت بوو بۆ QR کە پشتگیری کوردی و عەرەبی و ئینگلیزی بکات بە کوالێتی بەرزی چاپکردن.',
      solution:
        'پلاتفۆرمێکی PWA دروستکرا کە پشتگیری لینک، وایفای، ئیمەیڵ، تەلەفۆن، واتسئەپ و vCard دەکات لەگەڵ پشکنینی ڕووناکایی و داگرتنی PNG و SVG و PDF بە 300 DPI.',
      impactLabel: 'کوالێتی داگرتن',
      impactValue: 'PNG · SVG · 300 DPI PDF',
    },
    'central-link-clink': {
      title: 'Central Link (cLink)',
      categoryLabel: 'پلاتفۆرمی وێب',
      client: 'KRD Group · Kali Studio',
      summary:
        'پلاتفۆرمی کۆکردنەوەی لینک، دروستکەری کارتی بزنس دیجیتاڵی و QR بۆ چاپکردن تایبەت بە خاوەنکار، میدیاکار و ئەکادیمییەکان.',
      challenge:
        'ئەکادیمییەکان و خاوەنکارەکان پێویستیان بە ناوەندێکی فرەزمان بوو بۆ کۆکردنەوەی لینکەکانیان بە پیشاندانی ڕاستەوخۆی مۆبایل و شیکاری سەردان.',
      solution:
        'ستۆدیۆیەکی فرەپڕۆفایل بنیاتنرا بە پیشاندانی ڕاستەوخۆ، کارتی بڵاوکراوە و میدیا، ڕووکاری جیاواز، ڕێنمایی گشتی و هاوبەشکردن بە QR.',
      impactLabel: 'بەشەکانی ستۆدیۆ',
      impactValue: 'لینک · کارت · ئامار',
    },
    'krd-menu-studio': {
      title: 'KRD Menu Studio',
      categoryLabel: 'خواردنگە و SaaS',
      client: 'KRD Group · Kali Studio',
      summary:
        'دروستکەری مینوی دیجیتاڵی شاهانە بۆ چێشتخانە و کافێ و شیرینییەکان بە لینکی ڕاستەوخۆ و کۆدی QR بۆ مێزەکان و بەڕێوەبردنی کڵاود.',
      challenge:
        'چێشتخانە و کافێکان کێشەی تێچووی زۆری چاپی مینو و نەبوونی دیزاینی کوردی ڕاست بۆ چەپی جوانیان هەبوو.',
      solution:
        'ستۆدیۆیەکی کڵاود بنیاتنرا بە چوونەژوورەوەی پارێزراو، قاڵبی کلاسیک و مۆدێرن، گۆڕینی خێرای نرخەکان و داگرتنی QR بە کوالێتی چاپ.',
      impactLabel: 'تایبەتمەندییەکان',
      impactValue: 'هاوگۆڕینی کڵاود · QR مێز',
    },
    'krd-algorithm-lab': {
      title: 'KRD Algorithm Lab',
      categoryLabel: 'زانستی کۆمپیوتەر',
      client: 'KRD Group · چاپی ئەکادیمی',
      summary:
        'تاقیگەی کارلێککەری زانستی کۆمپیوتەر، پیشاندانی هەنگاو بە هەنگاو و کۆدی فرەزمان بۆ ٨ ئەلگۆریزمی سەرەکی ڕیزکردن و گەڕان.',
      challenge:
        'خوێندکارانی زانستی کۆمپیوتەر پێویستیان بە ئامرازێکی بینراو بوو بۆ تێگەیشتن لە چۆنیەتی کارکردنی ئەلگۆریزمەکان و ئاڵۆزی Big-O.',
      solution:
        'داشبۆردێکی فێرکاری دروستکرا بە پیشاندانی زیندووی هەنگاوەکان، شیکاری کات و یادگە، و کۆدی هاوتەریب بە چەند زمانی پرۆگرامسازی.',
      impactLabel: 'بەشەکانی فێرکاری',
      impactValue: '٨ ئەلگۆریزمی کارلێککەر',
    },
    'solverx-math-platform': {
      title: 'SolverX — بیرکاری و کۆمپیوتەر',
      categoryLabel: 'زانستی کۆمپیوتەر',
      client: 'KRD Group · Kali Studio',
      summary:
        'پلاتفۆرمێکی گشتگیر بۆ شیکارکردنی هەنگاو بە هەنگاوی جەبر، کالکولەس، دیزاینی لۆژیک، سیستەمی ژمارەکان، ماتریکس و شیکاری ژمارەیی.',
      challenge:
        'خوێندکارانی زانکۆ ناچار بوون بۆ هەر بابەتێکی بیرکاری و سیستەمی ژمارەکان چەندین بەرنامەی جیاواز بەکاربهێنن.',
      solution:
        'زیاتر لە ٩ شیکارکەری بیرکاری و لۆژیک لە یەک ژینگەی ڕێکخراودا کۆکرانەوە لەگەڵ پیشاندانی هەموو هەنگاوەکانی چارەسەر.',
      impactLabel: 'کۆمەڵەی شیکارکەر',
      impactValue: '٩+ شیکارکەری هەنگاو بە هەنگاو',
    },
    'kurdistan-weather': {
      title: 'کەشوهەوای کوردستان',
      categoryLabel: 'داتای زیندوو و API',
      client: 'KRD Group · Kali Studio',
      summary:
        'پلاتفۆرمی کەشوهەوای کوردی بە زانیاری ڕاستەوخۆ، پێشبینی کاتژمێری و ٧ ڕۆژە، شێ و خێرایی با بۆ ٧٤ شاری کوردستانی گەورە.',
      challenge:
        'ئەپە جیهانییەکانی کەشوهەوا کەمتر پشتگیری زمانی کوردی سۆرانی و هەموو شارەکانی هەر چوار پارچەی کوردستان دەکەن.',
      solution:
        'پۆرتاڵێکی کەشوهەوای زیندوو دروستکرا کە ٧٤ شار دەگرێتەوە بە گەڕانی خێرا، هێڵکاری کاتژمێری و هەفتانە و دیزاینی کوردی تەواو.',
      impactLabel: 'ڕووماڵکردنی ناوچەیی',
      impactValue: '٧٤ شاری کوردستان',
    },
    'speedflow-ultimate': {
      title: 'SpeedFlow Ultimate',
      categoryLabel: 'داتای زیندوو و API',
      client: 'KRD Group · Kali Studio',
      summary:
        'پێوانەکردنی ڕاستەوخۆی خێرایی ئینتەرنێت و شیکاری تۆڕ بۆ دابەزاندن، بارکردن، پینگ، جیتەر و هەڵسەنگاندنی هێڵ بە هێڵکاری زیندوو.',
      challenge:
        'بەکارهێنەران پێویستیان بە ئامرازێکی بێ ڕیکلام و خێرا بوو بە کوردی و ئینگلیزی بۆ پشکنینی خێرایی ئینتەرنێت لە هەموو ئامێرەکاندا.',
      solution:
        'پلاتفۆرمێکی پێوانەکردنی تۆڕ دروستکرا بە پێوەری زیندوو، شەپۆلی خێرایی، تۆماری پشکنینە پێشووەکان و ڕووکاری دووزمانی کوردی و ئینگلیزی.',
      impactLabel: 'پێوەرە زیندووەکان',
      impactValue: 'داگرتن · بارکردن · پینگ',
    },
  },
  ar: {
    'krd-qr-generator': {
      title: 'KRD QR Code Generator',
      categoryLabel: 'منصات الويب',
      client: 'KRD Group · Kali Studio',
      summary:
        'استوديو إنشاء رموز QR بمعيار ISO/IEC 18004 مع تخصيص الألوان والأنماط وإضافة الشعار وتصميم البطاقات والتوليد الجماعي وماسح الكاميرا المباشر.',
      challenge:
        'احتاج المستخدمون إلى استوديو QR سريع يعمل دون إنترنت ويدعم العربية والكردية والإنجليزية مع تصدير فيكتور جاهز للطباعة.',
      solution:
        'بنينا تطبيق ويب متقدم (PWA) يدعم الروابط والواي فاي والبريد والهاتف وواتساب وبطاقات الاتصال مع فحص التباين وتصدير PNG و SVG و PDF بدقة 300 DPI.',
      impactLabel: 'جودة التصدير',
      impactValue: 'PNG · SVG · 300 DPI PDF',
    },
    'central-link-clink': {
      title: 'Central Link (cLink)',
      categoryLabel: 'منصات الويب',
      client: 'KRD Group · Kali Studio',
      summary:
        'استوديو صفحات الروابط العامة، ومنشئ بطاقات العمل الرقمية، ومنصة QR الجاهزة للطباعة لصنّاع المحتوى والأكاديميين وأصحاب الأعمال.',
      challenge:
        'افتقر الأكاديميون وصنّاع المحتوى إلى مركز روابط متعدد اللغات يوفر معاينة حية للهاتف وبطاقات اتصال وتحليلات مدمجة.',
      solution:
        'طورنا استوديو متعدد الملفات مع معاينة فورية للهاتف، بطاقات منشورات وميديا خاصة، ثيمات مخصصة، ودليل عام مع مشاركة QR.',
      impactLabel: 'وحدات الاستوديو',
      impactValue: 'روابط · بطاقات · تحليلات',
    },
    'krd-menu-studio': {
      title: 'KRD Menu Studio',
      categoryLabel: 'الضيافة و SaaS',
      client: 'KRD Group · Kali Studio',
      summary:
        'منشئ قوائم طعام رقمية فاخرة للمطاعم والمقاهي والحلويات مع روابط مباشرة للضيوف ورموز QR للطاولات وإدارة سحابية آمنة.',
      challenge:
        'واجهت المطاعم والمقاهي تكلفة طباعة مرتفعة عند تحديث الأسعار وافتقار القوالب الجاهزة إلى جماليات الخط العربي والكردي.',
      solution:
        'أنشأنا استوديو قوائم سحابي بتسجيل دخول آمن، قوالب فاخرة، تحديث فوري للأسعار، وتصدير رموز QR بدقة عالية للطباعة.',
      impactLabel: 'قدرات المنصة',
      impactValue: 'مزامنة سحابية · QR للطاولات',
    },
    'krd-algorithm-lab': {
      title: 'KRD Algorithm Lab',
      categoryLabel: 'علوم الحاسوب',
      client: 'KRD Group · النسخة الأكاديمية',
      summary:
        'مختبر تفاعلي لعلوم الحاسوب ومحاكاة خطوة بخطوة ومرجع برمجي متعدد اللغات لـ 8 خوارزميات أساسية للفرز والبحث.',
      challenge:
        'احتاج الطلاب إلى بيئة بصرية تفاعلية تربط خطوات تنفيذ خوارزميات الفرز والبحث بتعقيد Big-O الزمني والمكاني.',
      solution:
        'صممنا لوحة تعليمية بتشغيل حي للخطوات، شرح التعقيد الزمني والمكاني، ومقارنة الكود بعدة لغات برمجية.',
      impactLabel: 'تغطية المنهج',
      impactValue: '8 خوارزميات تفاعلية',
    },
    'solverx-math-platform': {
      title: 'SolverX — الرياضيات والحوسبة',
      categoryLabel: 'علوم الحاسوب',
      client: 'KRD Group · Kali Studio',
      summary:
        'منصة شاملة للرياضيات والحوسبة تقدم حلولاً تفصيلية خطوة بخطوة في الجبر، التفاضل والتكامل، التصميم المنطقي، الأنظمة العددية، والمصفوفات.',
      challenge:
        'كان طلاب الجامعات يضطرون للتنقل بين عدة أدوات منفصلة لحل المصفوفات والتحويلات العددية والتفاضل والتكامل.',
      solution:
        'جمعنا أكثر من 9 محركات حل تفاعلية للرياضيات والمنطق في مساحة عمل واحدة هادئة مع عرض جميع خطوات الحل بوضوح.',
      impactLabel: 'مجموعة الحلول',
      impactValue: '9+ محركات حل تفصيلية',
    },
    'kurdistan-weather': {
      title: 'طقس كوردستان',
      categoryLabel: 'بيانات حية و APIs',
      client: 'KRD Group · Kali Studio',
      summary:
        'منصة طقس مباشرة تعرض الحالة الجوية الحالية وتوقعات الساعات و7 أيام مع الرطوبة والرياح لـ 74 مدينة في كوردستان الكبرى.',
      challenge:
        'تفتقر تطبيقات الطقس العالمية إلى واجهات محلية دقيقة وتغطية شاملة لجميع مدن الإقليم والمناطق المجاورة.',
      solution:
        'طورنا بوابة طقس مباشرة تغطي 74 مدينة مع بحث فوري ورسوم بيانية ساعية وأسبوعية وتصميم عربي وكردي متكامل.',
      impactLabel: 'التغطية الإقليمية',
      impactValue: '74 مدينة في كوردستان',
    },
    'speedflow-ultimate': {
      title: 'SpeedFlow Ultimate',
      categoryLabel: 'بيانات حية و APIs',
      client: 'KRD Group · Kali Studio',
      summary:
        'أداة قياس سرعة الإنترنت وتحليل الشبكة المباشر لسرعة التنزيل والرفع والـ Ping والـ Jitter مع موجات حية وسجل للاختبارات.',
      challenge:
        'احتاج المستخدمون إلى أداة نظيفة خالية من الإعلانات لقياس جودة الاتصال تدعم الأجهزة المكتبية واللوحية والهواتف.',
      solution:
        'بنينا منصة تفاعلية لقياس السرعة بمؤشرات حية ومخططات موجية وسجل محفوظ للاختبارات وواجهة متعددة اللغات.',
      impactLabel: 'القياس المباشر',
      impactValue: 'تنزيل · رفع · Ping',
    },
  },
};

const SYSTEM_TRANSLATIONS: Record<Exclude<Lang, 'en'>, Record<string, SystemOverlay>> = {
  ku: {
    'kali-core-erp': {
      name: 'Kali Core ERP',
      categoryLabel: 'دامەزراوەیی',
      tagline: 'ژمێریاری دارایی، سەرچاوە مرۆییەکان، کڕین و بەڕێوەبردنی فرەلق',
      description:
        'ژێرخانێکی کارپێکردنی تەواو بۆ کۆمپانیا مامناوەند و گەورەکان بە تۆماری وردبینی، پشتگیری کوردی و عەرەبی و ئینگلیزی و ڕاپۆرتی فرەدراو.',
      deploymentTime: '٤–٦ هەفتە',
      modules: ['ژمێریاری گشتی', 'کۆگای فرەلق', 'سەرچاوە مرۆیی و مووچە', 'دەسەڵاتی بەکارهێنەران', 'ڕاپۆرتی جێبەجێکاری'],
      architectureNote: 'بنکەدراوەی PostgreSQL · API جۆری REST و GraphQL · باکئەپی ڕۆژانەی پارێزراو',
    },
    'kali-pos-retail': {
      name: 'Kali Retail & POS OS',
      categoryLabel: 'بازرگانی',
      tagline: 'کاشێری کارکردنی بێ ئینتەرنێت، کۆگای بارکۆد و هاوگۆڕینی لقەکان',
      description:
        'دروستکراوە بۆ سوپەرمارکێت، کافێ و زنجیرە فرۆشگاکان. لە کاتی پچڕانی ئینتەرنێتدا بەردەوام دەبێت و دواتر داتاکان خۆکارانە هاوگۆڕ دەکات.',
      deploymentTime: '٢–٣ هەفتە',
      modules: ['شاشەی کاشێری تاچ', 'هاوگۆڕینی ئۆفلاین', 'داواکاری کڕین لە دابینکەر', 'خاڵی کڕیار و پسووڵە', 'شیکاری لقەکان'],
      architectureNote: 'هەڵگرتنی ناوخۆیی IndexedDB + هاوگۆڕینی کڵاود PostgreSQL · چاپکەری پسووڵەی گەرمی',
    },
    'kali-cloud-gateway': {
      name: 'Kali Cloud Gateway',
      categoryLabel: 'کڵاود و AI',
      tagline: 'بەڕێوەبردنی پارێزراوی API، چوونەژوورەوەی یەکگرتوو و چاودێری زیندوو',
      description:
        'دەروازەیەکی پارێزراو بۆ یەکخستنی خزمەتگوزارییە بچووکەکان، جێبەجێکردنی سیاسەتی OAuth2/JWT، ڕێگری لە هێرش و چاودێری خێرا.',
      deploymentTime: '١–٢ هەفتە',
      modules: ['چوونەژوورەوەی یەکگرتوو', 'سنووردارکردنی داواکاری', 'تۆماری چاودێری', 'دابەشکردنی ترافیک', 'ئاگادارکردنەوەی زیندوو'],
      architectureNote: 'پرۆکسی خێرای Rust · ناردنی داتای OpenTelemetry · بڵاوکردنەوەی Kubernetes',
    },
    'kali-flow-automation': {
      name: 'Kali Flow Automation',
      categoryLabel: 'کڵاود و AI',
      tagline: 'بەستنەوەی CRM، پسووڵە، واتسئەپ و ئاڕاستەکردنی زیرەکی بەڵگەنامەکان',
      description:
        'کۆتایی بە کاری دووبارەی دەستی بهێنە لە نێوان بەشەکاندا. خۆکارانە پسووڵەکان دەخوێنێتەوە، ڕەزامەندی دەنێرێت و سیستەمی ERP نوێ دەکاتەوە.',
      deploymentTime: '٢–٤ هەفتە',
      modules: ['بەڕێوەبەری ڕەوتی کار', 'خوێندنەوەی OCR', 'بەستنەوەی Webhook', 'زنجیرەی ڕەزامەندی', 'تۆماری وردبینی'],
      architectureNote: 'ڕیزی کارپێکەری دابەشکراو · Redis Streams · ژینگەی پارێزراوی Webhook',
    },
    'kali-medclinic-os': {
      name: 'Kali MedClinic OS',
      categoryLabel: 'تەندروستی و فێرکاری',
      tagline: 'نۆرەگرتنی کلینیک، دۆسیەی پزیشکی ئەلیکترۆنی و بەستنەوەی تاقیگە',
      description:
        'بە هاوکاری پزیشکان دیزاین کراوە بۆ ڕێکخستنی پێشوازی، تێبینی پزیشکی، ئەنجامی تاقیگە و تیشک و ژمێریاری سەنتەرە پزیشکییەکان.',
      deploymentTime: '٣–٥ هەفتە',
      modules: ['دۆسیەی ئەلیکترۆنی نەخۆش', 'بەڕێوەبردنی نۆرە', 'بەستنەوەی تاقیگە و تیشک', 'ڕەچەتەی دیجیتاڵی', 'ژمێریاری دڵنیایی'],
      architectureNote: 'شفرەکردنی تەواوی زانیارییەکان · دەسەڵاتی وردی پزیشکی · باکئەپی ناوخۆیی و کڵاود',
    },
    'kali-eduportal': {
      name: 'Kali EduPortal LMS',
      categoryLabel: 'تەندروستی و فێرکاری',
      tagline: 'پۆرتاڵی زانکۆ و پەیمانگا بۆ ئامادەبوون، تاقیکردنەوە و دارایی',
      description:
        'مامۆستا و خوێندکار و کارگێڕی لە پلاتفۆرمێکی فرەزماندا کۆدەکاتەوە بۆ وانەکان، نمرەدانان، کرێی خوێندن و ئاگادارکردنەوەی دایک و باوک.',
      deploymentTime: '٣–٤ هەفتە',
      modules: ['پۆرتاڵی خوێندکار', 'تاقیکردنەوە و نمرە', 'ژمێریاری کرێی خوێندن', 'ئامادەبوون بە QR', 'ئەپی دایک و باوک'],
      architectureNote: 'پشتگیری فرەکامپەس · ڕووکاری ڕەسەنی کوردی و عەرەبی و ئینگلیزی · سیستەمی تاقیکردنەوەی خێرا',
    },
  },
  ar: {
    'kali-core-erp': {
      name: 'Kali Core ERP',
      categoryLabel: 'المؤسسات',
      tagline: 'السجل المالي والموارد البشرية والمشتريات وإدارة الفروع المتعددة',
      description:
        'بنية تشغيلية متكاملة للشركات المتوسطة والكبيرة مع سجلات تدقيق صارمة ودعم كامل للعربية والكردية والإنجليزية وتقارير متعددة العملات.',
      deploymentTime: '4–6 أسابيع',
      modules: ['الأستاذ العام', 'مخزون متعدد المستودعات', 'الموارد البشرية والرواتب', 'صلاحيات الأدوار', 'لوحات القيادة التنفيذية'],
      architectureNote: 'نواة PostgreSQL · واجهات REST و GraphQL · نسخ احتياطي يومي مشفر تلقائياً',
    },
    'kali-pos-retail': {
      name: 'Kali Retail & POS OS',
      categoryLabel: 'التجارة',
      tagline: 'نقطة بيع تعمل دون إنترنت ومخزون باركود ومزامنة الفروع',
      description:
        'مصمم للسوبرماركت والمقاهي وسلاسل التجزئة؛ يواصل إتمام المبيعات بسلاسة عند انقطاع الإنترنت ويتزامن تلقائياً فور عودة الاتصال.',
      deploymentTime: '2–3 أسابيع',
      modules: ['شاشة بيع باللمس', 'مزامنة الأوفلاين', 'أوامر شراء الموردين', 'الولاء والإيصالات', 'تحليلات الفروع'],
      architectureNote: 'تخزين محلي IndexedDB + مزامنة سحابية PostgreSQL · دعم الطابعات الحرارية',
    },
    'kali-cloud-gateway': {
      name: 'Kali Cloud Gateway',
      categoryLabel: 'السحابة و AI',
      tagline: 'توجيه API آمن وتسجيل دخول موحد ومراقبة حية للأداء',
      description:
        'طبقة حماية مؤسسية توحد الخدمات المصغرة وتطبق سياسات OAuth2/JWT وتمنع إساءة الاستخدام مع مراقبة فورية دون أي تأخير.',
      deploymentTime: '1–2 أسبوع',
      modules: ['تسجيل دخول موحد SSO', 'تحديد معدل الطلبات', 'سجلات التدقيق', 'توجيه تدريجي', 'تنبيهات فورية'],
      architectureNote: 'بروكسي حافة بلغة Rust · تصدير OpenTelemetry · نشر عبر Kubernetes Helm',
    },
    'kali-flow-automation': {
      name: 'Kali Flow Automation',
      categoryLabel: 'السحابة و AI',
      tagline: 'ربط CRM والفوترة وواتساب وتوجيه المستندات بالذكاء الاصطناعي',
      description:
        'تخلص من الإدخال اليدوي المتكرر بين الأقسام؛ يقرأ الفواتير تلقائياً ويرسل طلبات الاعتماد ويحدث سجلات ERP ويشعر العملاء فورياً.',
      deploymentTime: '2–4 أسابيع',
      modules: ['منفذ سير العمل المرئي', 'قراءة المستندات OCR', 'روابط Webhook', 'سلاسل الاعتماد', 'إعادة عرض التدقيق'],
      architectureNote: 'طوابير معالجة موزعة · Redis Streams · بيئة معزولة لروابط Webhook',
    },
    'kali-medclinic-os': {
      name: 'Kali MedClinic OS',
      categoryLabel: 'الصحة والتعليم',
      tagline: 'جدولة العيادات والسجل الطبي الإلكتروني وربط المختبرات',
      description:
        'مصمم بالتعاون مع الأطباء لتبسيط طوابير الاستقبال وملاحظات الكشف ونتائج المختبر والأشعة وفوترة التأمين للمراكز الطبية.',
      deploymentTime: '3–5 أسابيع',
      modules: ['السجل الطبي EMR', 'إدارة الطوابير', 'ربط المختبر والأشعة', 'الوصفة الرقمية', 'فوترة التأمين'],
      architectureNote: 'تشفير كامل للحقول · صلاحيات طبية دقيقة · عقدة نسخ احتياطي محلية',
    },
    'kali-eduportal': {
      name: 'Kali EduPortal LMS',
      categoryLabel: 'الصحة والتعليم',
      tagline: 'بوابة الجامعات والأكاديميات للحضور والاختبارات والمالية',
      description:
        'توحد الأساتذة والطلاب والإدارة في منصة متعددة اللغات للمواد الدراسية والدرجات والأقساط الدراسية وإشعارات أولياء الأمور.',
      deploymentTime: '3–4 أسابيع',
      modules: ['بوابة الطالب', 'الاختبارات والدرجات', 'سجل الأقساط', 'الحضور عبر QR', 'تطبيق ولي الأمر'],
      architectureNote: 'دعم الفروع المتعددة · واجهة عربية وكردية أصلية · محرك اختبارات عالي التحمل',
    },
  },
};

const SERVICE_TRANSLATIONS: Record<Exclude<Lang, 'en'>, Record<string, ServiceOverlay>> = {
  ku: {
    'custom-software': {
      title: 'ئەندازیاری نەرمەکاڵای تایبەت',
      description:
        'بنیاتنانی پلاتفۆرمی تەواو بەپێی پێداویستی کارەکەت لە تەلارسازییەوە تا بڵاوکردنەوە بە خاوەندارێتی تەواوی کۆد.',
      deliverables: ['تەلارسازی تەکنیکی', 'API بە TypeScript و Rust', 'تاقیکردنەوەی خۆکار و CI/CD'],
    },
    'enterprise-systems': {
      title: 'سیستەمی دامەزراوەیی و ERP',
      description:
        'نەرمەکاڵای ناوخۆیی یەکگرتوو بۆ دارایی، کۆگا، سەرچاوە مرۆییەکان و بەڕێوەبردنی فرەلق بەپێی شێوازی کارکردنی تۆ.',
      deliverables: ['بەشەکانی ERP تایبەت', 'گواستنەوەی داتای کۆن', 'پاراستنی ئاستی دەسەڵات'],
    },
    'web-mobile-apps': {
      title: 'ئەپلیکەیشنی وێب و مۆبایل',
      description:
        'پۆرتاڵی وێبی خێرا و ئەپی مۆبایلی iOS و Android بە دیزاینێکی ساف بۆ بەکارهێنانی ڕۆژانە بێ هیچ ئاڵۆزییەک.',
      deliverables: ['ئەپی React و Next.js', 'Flutter بۆ iOS و Android', 'فرەزمانی کوردی و عەرەبی و ئینگلیزی'],
    },
    'cloud-devops': {
      title: 'تەلارسازی کڵاود و DevOps',
      description:
        'ژێرخانی کڵاودی بەردەوام، بڵاوکردنەوەی کۆنتەینەری بێ وەستان و بەرزکردنەوەی ئاستی پاراستنی سیستەمەکان.',
      deliverables: ['Kubernetes و Docker', 'ژێرخان وەک کۆد', 'چاودێری ٢٤ کاتژمێری'],
    },
    'ai-automation': {
      title: 'ژیری دەستکرد و ئۆتۆماتیکردن',
      description:
        'بەکارهێنانی پراکتیکی فێربوونی ئامێر، شیکردنەوەی زیرەکی بەڵگەنامەکان و ئۆتۆماتیکردنی کارە دووبارەکانی کۆمپانیا.',
      deliverables: ['پێشبینی خواست', 'دەرهێنانی داتا لە بەڵگەنامە', 'ئۆتۆماتیکردنی ERP و CRM'],
    },
    'product-design': {
      title: 'دیزاینی UI/UX و سیستەمی بەرهەم',
      description:
        'ناسنامەی بینراوی جیاواز، سیستەمی دیزاینی گونجاو و نموونەی کارلێککەر بە وردی و جوانییەکی بەرزی ستۆدیۆ.',
      deliverables: ['سیستەمی دیزاین', 'پرۆتۆتایپی کارلێککەر', 'ئاراستەی براند'],
    },
  },
  ar: {
    'custom-software': {
      title: 'هندسة البرمجيات المخصصة',
      description:
        'منصات متكاملة مصممة خصيصاً لأعمالك بدءاً من المعمارية وحتى الإطلاق مع ملكية كاملة للشيفرة المصدرية.',
      deliverables: ['المعمارية التقنية', 'واجهات TypeScript و Rust', 'اختبارات آلية و CI/CD'],
    },
    'enterprise-systems': {
      title: 'الأنظمة المؤسسية و ERP',
      description:
        'برمجيات داخلية موحدة للمالية واللوجستيات والموارد البشرية وإدارة الفروع مصممة وفق أسلوب عمل مؤسستك.',
      deliverables: ['وحدات ERP مخصصة', 'ترحيل البيانات القديمة', 'حماية قائمة على الصلاحيات'],
    },
    'web-mobile-apps': {
      title: 'تطبيقات الويب والموبايل',
      description:
        'بوابات ويب سريعة ومتجاوبة وتطبيقات iOS و Android مصممة لتجربة يومية سلسة وسريعة.',
      deliverables: ['تطبيقات React و Next.js', 'Flutter لأنظمة iOS و Android', 'دعم أصلي للعربية والكردية'],
    },
    'cloud-devops': {
      title: 'المعمارية السحابية و DevOps',
      description:
        'بنية سحابية عالية التوافر، ونشر حاويات دون توقف، وخطوط إطلاق آلية مع تحصين أمني متقدم.',
      deliverables: ['Kubernetes و Docker', 'البنية التحتية ككود', 'مراقبة على مدار الساعة'],
    },
    'ai-automation': {
      title: 'الذكاء الاصطناعي والأتمتة',
      description:
        'تطبيقات عملية لتعلم الآلة، ومعالجة ذكية للمستندات، وأتمتة سير العمل لتوفير مئات ساعات العمل.',
      deliverables: ['التنبؤ بالطلب', 'استخراج بيانات المستندات', 'أتمتة ERP و CRM'],
    },
    'product-design': {
      title: 'تصميم UI/UX وأنظمة المنتجات',
      description:
        'هويات بصرية مميزة وأنظمة تصميم قابلة للتوسع ونماذج تفاعلية مصنوعة بدقة تحريرية عالية.',
      deliverables: ['أنظمة التصميم', 'نماذج أولية تفاعلية', 'توجيه الهوية البصرية'],
    },
  },
};

const AWARD_TRANSLATIONS: Record<Exclude<Lang, 'en'>, Record<string, AwardOverlay>> = {
  ku: {
    'aw-2026-1': {
      title: 'باشترین پلاتفۆرمی نەرمەکاڵای دامەزراوەیی',
      organization: 'کۆڕبەندی داهێنانی دیجیتاڵی ڕۆژهەڵاتی ناوەڕاست',
      project: 'Orion Financial ERP',
      category: 'سیستەمی دامەزراوەیی',
      location: 'دوبەی، ئیمارات',
    },
    'aw-2026-2': {
      title: 'نایابی ئەندازیاری ئەپی بانکی و فینتێک',
      organization: 'ئەنجومەنی فینتێکی عەرەبی',
      project: 'Armony Mobile Banking',
      category: 'مۆبایل و فینتێک',
      location: 'عەممان، ئوردن',
    },
    'aw-2025-1': {
      title: 'ستۆدیۆی تەکنەلۆژیای ساڵ',
      organization: 'لوتکەی تەکنەلۆژیا و داهێنانی کوردستان',
      project: 'پۆرتفۆلیۆی Kali Studio',
      category: 'ڕێزلێنانی ستۆدیۆ',
      location: 'هەولێر، کوردستان',
    },
    'aw-2025-2': {
      title: 'خەڵاتی خۆڕاگری و تەلارسازی کڵاود',
      organization: 'خەڵاتە هەرێمییەکانی کڵاود نەیتیڤ',
      project: 'Aether Cloud Infrastructure',
      category: 'ژێرخان',
      location: 'ڕیاز، سعوودیە',
    },
    'aw-2024-1': {
      title: 'خەڵاتی وردی دیزاینی UI/UX و بەرهەم',
      organization: 'کۆمەڵەی دیزاینی ڕۆژهەڵاتی ناوەڕاست',
      project: 'Vela Commerce & Logistics',
      category: 'دیزاینی بەرهەم',
      location: 'دوبەی، ئیمارات',
    },
    'aw-2024-2': {
      title: 'باشترین ستۆدیۆی ئەندازیاری سیستەمی پێشکەوتوو',
      organization: 'کۆمەڵەی نەرمەکاڵای میزۆپۆتامیا',
      project: 'Kali Core ERP',
      category: 'سیستەمەکان',
      location: 'سلێمانی، کوردستان',
    },
  },
  ar: {
    'aw-2026-1': {
      title: 'أفضل منصة برمجيات مؤسسية',
      organization: 'منتدى الابتكار الرقمي للشرق الأوسط',
      project: 'Orion Financial ERP',
      category: 'الأنظمة المؤسسية',
      location: 'دبي، الإمارات',
    },
    'aw-2026-2': {
      title: 'التميز الهندسي لتطبيقات التكنولوجيا المالية',
      organization: 'المجلس العربي للتكنولوجيا المالية',
      project: 'Armony Mobile Banking',
      category: 'الموبايل والفينتك',
      location: 'عمّان، الأردن',
    },
    'aw-2025-1': {
      title: 'استوديو التقنية للعام',
      organization: 'قمة كوردستان للتقنية والابتكار',
      project: 'أعمال Kali Studio',
      category: 'تكريم الاستوديو',
      location: 'أربيل، إقليم كوردستان',
    },
    'aw-2025-2': {
      title: 'شرف مرونة ومعمارية السحابة',
      organization: 'جوائز السحابة الإقليمية',
      project: 'Aether Cloud Infrastructure',
      category: 'البنية التحتية',
      location: 'الرياض، السعودية',
    },
    'aw-2024-1': {
      title: 'التميز في تصميم تجربة المستخدم والمنتجات',
      organization: 'تجمع التصميم في الشرق الأوسط',
      project: 'Vela Commerce & Logistics',
      category: 'تصميم المنتجات',
      location: 'دبي، الإمارات',
    },
    'aw-2024-2': {
      title: 'أفضل استوديو صاعد لهندسة الأنظمة',
      organization: 'نقابة برمجيات بلاد الرافدين',
      project: 'Kali Core ERP',
      category: 'الأنظمة',
      location: 'السليمانية، إقليم كوردستان',
    },
  },
};

const PROCESS_TRANSLATIONS: Record<
  Exclude<Lang, 'en'>,
  Array<{ step: string; title: string; detail: string }>
> = {
  ku: [
    {
      step: '01',
      title: 'لێکۆڵینەوە و تەلارسازی',
      detail:
        'ڕەوتی کارەکەت شیدەکەینەوە، مۆدێلی داتا دادەڕێژین و پلانێکی تەکنیکی ڕوون ئامادە دەکەین پێش نووسینی کۆد.',
    },
    {
      step: '02',
      title: 'سیستەمی دیزاین و پرۆتۆتایپ',
      detail:
        'هەموو شاشە و جووڵەکان بە وردی دیزاین دەکرێن تا پێش دەستپێکی گەشەپێدان ئەزموونێکی ڕاستەقینە ببینیت.',
    },
    {
      step: '03',
      title: 'ئەندازیاری قۆناغ بە قۆناغ',
      detail:
        'وەشانی تاقیکردنەوەی هەفتانە، تاقیکردنەوەی خۆکار و ڕاپۆرتی شەفاف بۆ ئەوەی هەمیشە ئاگاداری پێشکەوتن بیت.',
    },
    {
      step: '04',
      title: 'بڵاوکردنەوە و پشتگیری درێژخایەن',
      detail:
        'کارپێکردنی بێ وەستان، ڕاهێنانی تیم، سیستەمی چاودێری و پشتگیری تەکنیکی بەردەوام لە دوای تەواوبوون.',
    },
  ],
  ar: [
    {
      step: '01',
      title: 'الاستكشاف والمعمارية',
      detail:
        'نحلل سير عملياتك ونصمم نماذج البيانات ونقدم مخططاً تقنياً واضح النطاق قبل كتابة أي سطر برمجي.',
    },
    {
      step: '02',
      title: 'نظام التصميم والنموذج الأولي',
      detail:
        'نصمم كل شاشة وتفاعل بدقة عالية ليتمكن أصحاب المصلحة من تجربة المسارات مبكراً دون أي تخمين.',
    },
    {
      step: '03',
      title: 'الهندسة التكرارية',
      detail:
        'إصدارات تجريبية أسبوعية واختبارات آلية ومراجعات شفافة تمنح فريقك تحكماً كاملاً في التقدم.',
    },
    {
      step: '04',
      title: 'الإطلاق والدعم طويل الأمد',
      detail:
        'إطلاق سلس دون توقف، وتدريب الفريق، ولوحات مراقبة، ودعم هندسي مخصص بعد الإطلاق.',
    },
  ],
};

const PRINCIPLES_TRANSLATIONS: Record<
  Exclude<Lang, 'en'>,
  Array<{ number: string; title: string; detail: string }>
> = {
  ku: [
    {
      number: '01',
      title: 'تەلارسازی پێش ڕووکەش',
      detail:
        'ڕووکارە جوانەکان کاتێک بەهای ڕاستەقینەیان هەیە کە لەسەر بنکەدراوەی پاک و API جێگیر و ژێرخانی بەهێز بنیات نرابن.',
    },
    {
      number: '02',
      title: 'پشتگیری ڕەسەنی فرەزمان',
      detail:
        'زمانی کوردی (سۆرانی)، عەرەبی و ئینگلیزی بە یەک ئاستی گرنگی دیزاین دەکرێن — ڕێکخستنی تەواوی RTL و LTR لە یەکەم ڕۆژەوە.',
    },
    {
      number: '03',
      title: 'کاریگەری پێوانەکراوی کرداری',
      detail:
        'هەموو وەشانێک دەبەسترێتەوە بە ئەنجامی ڕاستەقینە: خێراترکردنی کارەکان، کەمکردنەوەی وەستان و ئاسانکاری ڕۆژانە.',
    },
  ],
  ar: [
    {
      number: '01',
      title: 'المعمارية قبل المظهر',
      detail:
        'الواجهات الجميلة لا تتألق حقاً إلا حين تستند إلى قواعد بيانات نظيفة وواجهات برمجة موثوقة وبنية سحابية صلبة.',
    },
    {
      number: '02',
      title: 'حرفية أصلية متعددة اللغات',
      detail:
        'نتعامل مع العربية والكردية (السورانية) والإنجليزية بنفس الدقة الطباعية — تخطيطات RTL و LTR أصلية منذ اليوم الأول.',
    },
    {
      number: '03',
      title: 'أثر تشغيلي قابل للقياس',
      detail:
        'كل إطلاق مرتبط بنتائج ملموسة: إغلاق مالي أسرع، توقف أقل، وتدفقات عمل يومية أكثر سلاسة.',
    },
  ],
};

const TIMELINE_TRANSLATIONS: Record<
  Exclude<Lang, 'en'>,
  Array<{ year: string; title: string; detail: string }>
> = {
  ku: [
    {
      year: '2019',
      title: 'دامەزراندنی Kali Studio',
      detail: 'دەستپێکردن وەک تیمێکی پسپۆڕی ئەندازیاری سیستەم بۆ دروستکردنی پلاتفۆرمی وێب و API تایبەت.',
    },
    {
      year: '2021',
      title: 'ڕاگەیاندنی Kali Core ERP و POS',
      detail: 'بەرهەمهێنانی سیستەمی ژمێریاری دامەزراوەیی و کاشێری ئۆفلاین بۆ کۆمپانیا فرەلقەکان.',
    },
    {
      year: '2023',
      title: 'فراوانکردنی بەشی کڵاود و فینتێک',
      detail: 'دامەزراندنی تیمی تایبەت بۆ DevOps، ئۆتۆماتیکردنی Kubernetes و گەشەپێدانی ئەپی مۆبایل.',
    },
    {
      year: '2026',
      title: 'زیاتر لە ٤٨ پلاتفۆرم و سیستەمی AI',
      detail: 'خزمەتکردنی دامەزراوەکانی تەندروستی، دارایی، بازرگانی و فێرکاری بە بەردەوامی ٩٩.٩٪.',
    },
  ],
  ar: [
    {
      year: '2019',
      title: 'تأسيس Kali Studio',
      detail: 'البداية كمجموعة متخصصة في هندسة الأنظمة وبناء منصات الويب والواجهات البرمجية المخصصة.',
    },
    {
      year: '2021',
      title: 'إطلاق Kali Core ERP و POS',
      detail: 'تطوير نظامنا المؤسسي للمحاسبة ونقاط البيع التي تعمل دون إنترنت للشركات متعددة الفروع.',
    },
    {
      year: '2023',
      title: 'التوسع في السحابة والتكنولوجيا المالية',
      detail: 'تأسيس فرق متخصصة في DevOps وأتمتة Kubernetes وتطوير تطبيقات الهاتف الأصلية.',
    },
    {
      year: '2026',
      title: 'أكثر من 48 منصة ونظام ذكاء اصطناعي',
      detail: 'خدمة مؤسسات الرعاية الصحية والمالية واللوجستيات والتجزئة بمتوسط استقرار 99.9%.',
    },
  ],
};

const BUDGET_TRANSLATIONS: Record<Exclude<Lang, 'en'>, string[]> = {
  ku: [
    '$5,000 – $15,000',
    '$15,000 – $35,000',
    '$35,000 – $75,000',
    '$75,000+ (ئاستی دامەزراوەیی)',
  ],
  ar: [
    '$5,000 – $15,000',
    '$15,000 – $35,000',
    '$35,000 – $75,000',
    '$75,000+ (مستوى المؤسسات)',
  ],
};

export function getLocalizedProjects(lang: Lang): ProjectItem[] {
  if (lang === 'en') return STUDIO_PROJECTS;
  const map = PROJECT_TRANSLATIONS[lang];
  return STUDIO_PROJECTS.map((project) => {
    const overlay = map[project.id];
    return overlay ? { ...project, ...overlay } : project;
  });
}

export function getLocalizedSystems(lang: Lang): SystemItem[] {
  if (lang === 'en') return STUDIO_SYSTEMS;
  const map = SYSTEM_TRANSLATIONS[lang];
  return STUDIO_SYSTEMS.map((sys) => {
    const overlay = map[sys.id];
    return overlay ? { ...sys, ...overlay } : sys;
  });
}

export function getLocalizedServices(lang: Lang): ServiceItem[] {
  if (lang === 'en') return STUDIO_SERVICES;
  const map = SERVICE_TRANSLATIONS[lang];
  return STUDIO_SERVICES.map((service) => {
    const overlay = map[service.id];
    return overlay ? { ...service, ...overlay } : service;
  });
}

export function getLocalizedAwards(lang: Lang): AwardItem[] {
  if (lang === 'en') return STUDIO_AWARDS;
  const map = AWARD_TRANSLATIONS[lang];
  return STUDIO_AWARDS.map((award) => {
    const overlay = map[award.id];
    return overlay ? { ...award, ...overlay } : award;
  });
}

export function getLocalizedProcess(lang: Lang) {
  return lang === 'en' ? ENGINEERING_PROCESS : PROCESS_TRANSLATIONS[lang];
}

export function getLocalizedPrinciples(lang: Lang) {
  return lang === 'en' ? ABOUT_PRINCIPLES : PRINCIPLES_TRANSLATIONS[lang];
}

export function getLocalizedTimeline(lang: Lang) {
  return lang === 'en' ? ABOUT_TIMELINE : TIMELINE_TRANSLATIONS[lang];
}

export function getLocalizedBudgets(lang: Lang): string[] {
  return lang === 'en' ? BUDGET_OPTIONS : BUDGET_TRANSLATIONS[lang];
}
