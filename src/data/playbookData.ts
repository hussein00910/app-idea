export interface PlaybookStage {
  id: number;
  code: string;
  title: string;
  shortTitle: string;
  durationHint: string;
  goal: string;
  deliverable: string;
  proRule: string;
  beginnerTrap: string;
  steps: string[];
  inputLabel: string;
  outputLabel: string;
  gateCheck: string;
}

export const PLAYBOOK_STAGES: PlaybookStage[] = [
  {
    id: 1,
    code: '01',
    title: '01. تحديد المشكلة ونطاق النسخة الأولى',
    shortTitle: 'الفكرة والنطاق',
    durationHint: 'يوم واحد',
    goal: 'تحديد مشكلة واحدة واضحة ومستخدم مستهدف، وحصر النسخة الأولى (MVP) في 3 ميزات أساسية فقط.',
    deliverable: 'وثيقة مواصفات من صفحة واحدة (One-Page PRD) تحدد ما ستبنيه وما ستؤجله.',
    proRule: 'إذا لم تستطع شرح قيمة التطبيق في جملة واحدة، فلا تبدأ البرمجة بعد.',
    beginnerTrap: 'تضخيم الميزات قبل الإطلاق (Feature Creep) وقضاء أشهر في خصائص لا يحتاجها المستخدم الأول.',
    steps: [
      'اكتب جملة المشكلة: [المستخدم] يعاني من [المشكلة] والحل هو [التطبيق].',
      'اختر 3 ميزات جوهرية فقط تحقق القيمة الأساسية.',
      'اجعل كل ميزة إضافية في قائمة "الإصدار الثاني" دون تنفيذها الآن.'
    ],
    inputLabel: 'فكرة مبدئية',
    outputLabel: 'وثيقة نطاق (PRD)',
    gateCheck: 'هل تحل الميزات الثلاث المشكلة الأساسية؟'
  },
  {
    id: 2,
    code: '02',
    title: '02. رسم رحلة المستخدم وهيكل البيانات',
    shortTitle: 'التجربة والبيانات',
    durationHint: 'يوم إلى يومين',
    goal: 'رسم الشاشات الأساسية وتدفق البيانات قبل كتابة أي سطر كود، لأن تعديل الرسم أرخص 10 مرات من تعديل الكود.',
    deliverable: 'مخطط شاشات أولي (Wireframe) + جداول قاعدة البيانات (Schema) وعلاقاتها.',
    proRule: 'صمّم نموذج البيانات أولاً؛ الواجهة تتبع البيانات وليس العكس.',
    beginnerTrap: 'فتح محرر الكود مباشرة والارتجال في تصميم الجداول والصفحات أثناء البرمجة.',
    steps: [
      'ارسم مسار المستخدم من الدخول حتى إتمام الهدف (3 إلى 5 شاشات).',
      'حدّد الكيانات الرئيسية في قاعدة البيانات (مثل: User، Project، Order).',
      'حدّد حالات الواجهة الثلاث لكل شاشة: التحميل، الفراغ، والخطأ.'
    ],
    inputLabel: 'وثيقة النطاق',
    outputLabel: 'مخطط UX + Schema',
    gateCheck: 'هل كل شاشة مرتبطة ببيانات واضحة؟'
  },
  {
    id: 3,
    code: '03',
    title: '03. اختيار التقنية والبناء المعياري',
    shortTitle: 'البناء والهيكلة',
    durationHint: '1 إلى 3 أسابيع',
    goal: 'استخدام تقنيات مستقرة تعرفها أو سريعة الإنجاز، وتقسيم الكود إلى وحدات صغيرة قابلة للصيانة.',
    deliverable: 'نسخة أولية تعمل فعلياً (Working MVP) بواجهات متصلة بقاعدة بيانات حقيقية.',
    proRule: 'اختر التقنية المملة والمجربة؛ لا تجعل تطبيقك الأول حقل تجارب لأدوات غير مستقرة.',
    beginnerTrap: 'ملاحقة أحدث إطار عمل كل أسبوع أو بناء أنظمة مصغرة (Microservices) لمشروع صغير.',
    steps: [
      'استخدم Git من الدقيقة الأولى مع حفظ التغييرات في دفعات صغيرة (Commits).',
      'افصل منطق العمل (Services/Hooks) عن مكونات العرض (UI Components).',
      'اعتمد على خدمات جاهزة للمصادقة والدفع بدلاً من بنائها من الصفر.'
    ],
    inputLabel: 'مخطط UX + Schema',
    outputLabel: 'نسخة أولية عاملة',
    gateCheck: 'هل المسار الأساسي يعمل من البداية للنهاية؟'
  },
  {
    id: 4,
    code: '04',
    title: '04. الأمان والاختبار والحالات الحدية',
    shortTitle: 'الجودة والأمان',
    durationHint: 'يومان',
    goal: 'حماية بيانات المستخدمين والتأكد من أن التطبيق لا ينهار عند الإدخالات الخاطئة أو انقطاع الشبكة.',
    deliverable: 'تطبيق محمي الصلاحيات، خالٍ من الثغرات الواضحة، ويعرض رسائل خطأ مفهومة.',
    proRule: 'لا تثق أبداً بالبيانات القادمة من المتصفح؛ التحقق والصلاحيات دائماً في الخادم.',
    beginnerTrap: 'اختبار "المسار السعيد" فقط وتجاهل الأخطاء أو ترك مفاتيح API مكشوفة في الواجهة.',
    steps: [
      'انقل جميع مفاتيح API الحساسة إلى متغيرات البيئة (Environment Variables) في الخادم.',
      'تحقق من الصلاحيات (Authorization) قبل أي قراءة أو تعديل في قاعدة البيانات.',
      'جرّب التطبيق على شاشة جوال حقيقية وببيانات فارغة أو طويلة جداً.'
    ],
    inputLabel: 'نسخة أولية عاملة',
    outputLabel: 'نسخة جاهزة للإنتاج',
    gateCheck: 'هل المفاتيح محمية والصلاحيات مقيدة؟'
  },
  {
    id: 5,
    code: '05',
    title: '05. الإطلاق السريع والقياس والتحسين',
    shortTitle: 'الإطلاق والنمو',
    durationHint: 'مستمر',
    goal: 'نشر التطبيق لأول 10 مستخدمين حقيقيين، ومراقبة أين يتعثرون لتحسين المنتج بناءً على الواقع.',
    deliverable: 'تطبيق منشور على نطاق رسمي مع مراقبة للأخطاء (Error Tracking) وتحليلات استخدام.',
    proRule: 'الإطلاق هو البداية وليس النهاية؛ أسبوع من استخدام العملاء يكشف ما لا تكشفه أشهر من التخطيط.',
    beginnerTrap: 'تأجيل الإطلاق إلى الأبد بحثاً عن الكمال أو إطلاق التطبيق دون متابعة سلوك المستخدمين.',
    steps: [
      'انشر على منصة استضافة موثوقة مع شهادة SSL تلقائية ونسخ احتياطي للبيانات.',
      'أضف أداة تتبع للأخطاء الحقيقية ومعرفة الصفحات الأكثر استخداماً.',
      'اجمع ملاحظات أول 5 مستخدمين وحدث التطبيق أسبوعياً.'
    ],
    inputLabel: 'نسخة جاهزة للإنتاج',
    outputLabel: 'منتج حي يتطور',
    gateCheck: 'هل يختبره مستخدمون حقيقيون الآن؟'
  }
];

export type AppCategoryId = 'saas' | 'mobile' | 'ecommerce' | 'mvp';
export type TeamSizeId = 'solo' | 'small_team';

export interface StackRecommendation {
  title: string;
  summary: string;
  frontend: string;
  backend: string;
  database: string;
  authAndPayments: string;
  hosting: string;
  whyProsPickIt: string;
  skipForNow: string;
}

export const APP_CATEGORIES: { id: AppCategoryId; label: string }[] = [
  { id: 'saas', label: 'تطبيق ويب / SaaS' },
  { id: 'mobile', label: 'تطبيق جوال (iOS / Android)' },
  { id: 'ecommerce', label: 'متجر إلكتروني' },
  { id: 'mvp', label: 'أداة سريعة / MVP' }
];

export const STACK_MATRIX: Record<AppCategoryId, Record<TeamSizeId, StackRecommendation>> = {
  saas: {
    solo: {
      title: 'حزمة المطور الفردي السريعة',
      summary: 'أسرع مسار لإطلاق نظام اشتراكات ولوحة تحكم بقاعدة بيانات كاملة دون إدارة خوادم.',
      frontend: 'React + TypeScript + Tailwind CSS (أو Next.js)',
      backend: 'Node.js / Express أو Next.js API Routes',
      database: 'PostgreSQL (Supabase / Neon) مع Drizzle أو Prisma',
      authAndPayments: 'Firebase Auth أو Supabase Auth + Stripe',
      hosting: 'Vercel أو Cloud Run',
      whyProsPickIt: 'لغة واحدة (TypeScript) في الواجهة والخادم تقلل التشتت وتسرّع الإنجاز للضعف.',
      skipForNow: 'تجنب Kubernetes والخدمات المصغرة (Microservices) وبناء نظام مصادقة يدوي.'
    },
    small_team: {
      title: 'حزمة الفريق الصغير القابلة للتوسع',
      summary: 'معمارية واضحة تفصل الواجهة عن الخادم مع توحيد الأنواع (Types) لتسهيل عمل أكثر من مطور.',
      frontend: 'Next.js (App Router) + TypeScript + Tailwind CSS',
      backend: 'خادم Node.js / NestJS أو ترحيل API منظّم',
      database: 'PostgreSQL مُدار (Cloud SQL / RDS) + Redis للكاش',
      authAndPayments: 'Auth مُدار (Clerk / Firebase Auth) + Stripe Webhooks',
      hosting: 'Cloud Run / AWS ECS مع CI/CD تلقائي',
      whyProsPickIt: 'تمنح الفريق عقود بيانات واضحة وتسمح بالعمل المتوازي دون تعارضات.',
      skipForNow: 'تجنب تقسيم الكود إلى مستودعات متعددة (Multi-repo) في البداية؛ استخدم Monorepo.'
    }
  },
  mobile: {
    solo: {
      title: 'كود واحد للمنصتين (Cross-Platform)',
      summary: 'تطبيق واحد يعمل على iOS و Android بنفس الجودة وبنصف الوقت والتكلفة.',
      frontend: 'React Native (Expo) أو Flutter',
      backend: 'Firebase (Firestore + Cloud Functions) أو Supabase',
      database: 'Firestore أو PostgreSQL عبر Supabase',
      authAndPayments: 'Firebase Auth + RevenueCat للاشتراكات',
      hosting: 'Expo EAS للنشر السريع على المتاجر',
      whyProsPickIt: 'Expo و Firebase يغنيانك عن إعداد خوادم معقدة ويسرّعان تحديثات المتجر.',
      skipForNow: 'لا تكتب تطبيقين منفصلين بـ Swift و Kotlin ما لم تكن تبني لعبة 3D ثقيلة.'
    },
    small_team: {
      title: 'تطبيق جوال احترافي بخادم مخصص',
      summary: 'تحكم كامل في الأداء والمنطق المعقد مع نشر مستمر عبر المتاجر.',
      frontend: 'Flutter أو React Native (Expo)',
      backend: 'Node.js / Go API موحد',
      database: 'PostgreSQL + تخزين ملفات S3 / Cloud Storage',
      authAndPayments: 'OAuth 2.0 + Apple/Google Pay + RevenueCat',
      hosting: 'Fastlane / EAS Build + Cloud Run للخادم',
      whyProsPickIt: 'فصل الخادم يسمح لك بإطلاق نسخة ويب مستقبلاً على نفس قاعدة البيانات بسهولة.',
      skipForNow: 'تجنب بناء نظام إشعارات أو محادثة فورية من الصفر؛ اعتمد على FCM أو خدمات جاهزة.'
    }
  },
  ecommerce: {
    solo: {
      title: 'متجر جاهز قابل للتخصيص السريع',
      summary: 'التركيز على المبيعات وتجربة الشراء بدلاً من إعادة اختراع سلة التسوق.',
      frontend: 'Next.js Storefront أو منصة Shopify Headless',
      backend: 'Shopify APIs أو Medusa.js',
      database: 'مُدار ضمن المنصة أو PostgreSQL',
      authAndPayments: 'Stripe / Moyasar / Tabby + Apple Pay',
      hosting: 'Vercel + CDN للصور',
      whyProsPickIt: 'إدارة المخزون والضرائب وبوابات الدفع جاهزة ومختبرة أمنياً منذ اليوم الأول.',
      skipForNow: 'لا تبرمج بوابة دفع أو نظام فواتير وشحن معقد من الصفر في النسخة الأولى.'
    },
    small_team: {
      title: 'منصة تجارة مرنة (Composable Commerce)',
      summary: 'تحكم كامل بتجربة العلامة التجارية مع ربط مستودعات وشحن متعدد.',
      frontend: 'Next.js + Tailwind CSS مع تحسين SEO عالٍ',
      backend: 'Medusa.js أو Shopify Plus + Webhooks',
      database: 'PostgreSQL + محرك بحث سريع (Algolia / Meilisearch)',
      authAndPayments: 'بوابات دفع محلية وعالمية + OTP',
      hosting: 'Vercel + Cloud Storage للوسائط',
      whyProsPickIt: 'سرعة تحميل عالية ترفع نسبة إتمام الشراء مع قابلية ربط أنظمة ERP.',
      skipForNow: 'تجنب بناء محرك بحث نصي معقد بـ SQL فقط؛ أضف محرك بحث مخصص لاحقاً.'
    }
  },
  mvp: {
    solo: {
      title: 'حزمة التحقق من الفكرة في عطلة نهاية الأسبوع',
      summary: 'أقل عدد ممكن من الأدوات للوصول إلى رابط حي يختبره المستخدمون اليوم.',
      frontend: 'React + Vite + Tailwind CSS',
      backend: 'Express خفيف أو Serverless Functions',
      database: 'Firestore أو SQLite / Supabase',
      authAndPayments: 'دخول جوجل السريع + رابط دفع مباشر',
      hosting: 'Vercel / Netlify / Cloud Run',
      whyProsPickIt: 'صفر تعقيد في الإعدادات؛ كل تركيزك يذهب لحل مشكلة المستخدم.',
      skipForNow: 'تجنب لوحات الإدارة المعقدة وتعدد اللغات والتقارير المتقدمة حتى يطلبها المستخدمون.'
    },
    small_team: {
      title: 'نموذج أولي متين قابل للتحول لمنتج',
      summary: 'سرعة MVP مع أساس نظيف لا يضطرك لإعادة كتابة المشروع بعد نجاح الفكرة.',
      frontend: 'React + TypeScript + Tailwind CSS',
      backend: 'Node.js (Express / Fastify) بمسارات REST واضحة',
      database: 'PostgreSQL أو Firestore مع قواعد تحقق صارمة',
      authAndPayments: 'Firebase Auth + بوابة دفع واحدة',
      hosting: 'Cloud Run مع بيئة تجربة (Staging) وإنتاج',
      whyProsPickIt: 'تحصل على سرعة الإطلاق مع هيكل كود نظيف يقبل التوسع فوراً.',
      skipForNow: 'تجنب التحسينات المفرطة للأداء (Premature Optimization) قبل وجود مستخدمين.'
    }
  }
};

export interface ChecklistItem {
  id: string;
  category: string;
  title: string;
  detail: string;
}

export const LAUNCH_CHECKLIST: ChecklistItem[] = [
  {
    id: 'secrets',
    category: 'الأمان',
    title: 'حماية مفاتيح API والأسرار',
    detail: 'التأكد من عدم وجود أي مفتاح سري في كود المتصفح وأن جميعها في متغيرات البيئة.'
  },
  {
    id: 'validation',
    category: 'الأمان',
    title: 'التحقق من المدخلات والصلاحيات في الخادم',
    detail: 'رفض أي طلب غير مصرح به وتنظيف البيانات قبل حفظها في قاعدة البيانات.'
  },
  {
    id: 'states',
    category: 'تجربة المستخدم',
    title: 'تغطية حالات التحميل والفراغ والخطأ',
    detail: 'ألا يرى المستخدم شاشة بيضاء أو صامتة عند بطء الإنترنت أو غياب البيانات.'
  },
  {
    id: 'responsive',
    category: 'التصميم',
    title: 'اختبار التجاوب على الجوال وسطح المكتب',
    detail: 'عدم تداخل النصوص أو خروج الأزرار عن الشاشة في المقاسات الصغيرة.'
  },
  {
    id: 'backup',
    category: 'البيانات',
    title: 'تفعيل النسخ الاحتياطي التلقائي لقاعدة البيانات',
    detail: 'ضمان إمكانية استعادة بيانات المستخدمين عند حدوث أي عطل غير متوقع.'
  },
  {
    id: 'telemetry',
    category: 'المراقبة',
    title: 'ربط مراقبة الأخطاء والتحليلات الأساسية',
    detail: 'معرفة الأعطال فور حدوثها لدى المستخدمين وقياس عدد المستخدمين الفعليين.'
  },
  {
    id: 'domain',
    category: 'البنية',
    title: 'ربط النطاق الرسمي وشهادة HTTPS',
    detail: 'التأكد من عمل الموقع عبر رابط آمن وسرعة تحميل مقبولة.'
  },
  {
    id: 'real_user',
    category: 'التحقق',
    title: 'اختبار مسار كامل مع مستخدم حقيقي واحد على الأقل',
    detail: 'مراقبة شخص يستخدم التطبيق دون أن تشرح له كيف يعمل لتكتشف نقاط الغموض فوراً.'
  }
];
