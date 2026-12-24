import type { Profile } from "./profile";

export type Lang = "en" | "ar";

export const CV_URL = `${import.meta.env.BASE_URL}AnasAbuNahel_CV_FullStack_2026.pdf`;

/** Automated test counts per repository (from each project's test suite). */
const TEST_COUNTS = {
  shopcraft: 36,
  docmind: 34,
  teamflow: 26,
  bookly: 19,
  insightboard: 13,
  fatoora: 29,
  aqari: 27,
  wajba: 35,
} as const;

export type Group = "gulf" | "sales" | "saas";

export interface Project {
  id: string;
  repo: string;
  groups: Group[];
  stack: string[];
  tests: number;
  need: Record<Lang, string>; // what a client would ask for
  name: string;
  kind: Record<Lang, string>;
  summary: Record<Lang, string>;
  highlights: Record<Lang, string[]>;
}

export const PROJECTS: Project[] = [
  {
    id: "fatoora",
    name: "Fatoora",
    repo: "Fatoora",
    groups: ["gulf", "sales", "saas"],
    stack: ["React", "TypeScript", "Django REST", "PostgreSQL", "ZATCA", "Docker"],
    tests: TEST_COUNTS.fatoora,
    need: { en: "ZATCA e-invoicing", ar: "فوترة إلكترونية (السعودية)" },
    kind: { en: "Saudi VAT e-invoicing", ar: "فوترة إلكترونية وضريبة القيمة المضافة" },
    summary: {
      en: "Bilingual tax invoices for Saudi businesses: ZATCA QR codes, credit notes, customers and products, and a quarterly VAT return ready to file.",
      ar: "فواتير ضريبية بالعربية والإنجليزية للمنشآت السعودية: رمز QR متوافق مع هيئة الزكاة، وإشعارات دائنة، وعملاء ومنتجات، وإقرار ضريبي ربع سنوي جاهز للتقديم.",
    },
    highlights: {
      en: ["ZATCA TLV QR code on every invoice", "Issued invoices are locked and hash-chained, so they can't be quietly edited", "Gap-free invoice numbers, even under simultaneous requests"],
      ar: ["رمز QR بصيغة TLV المعتمدة من الهيئة على كل فاتورة", "الفاتورة بعد إصدارها مقفلة ومتسلسلة بالبصمة، فلا تُعدَّل خلسة", "أرقام فواتير متتابعة دون فجوات حتى مع الطلبات المتزامنة"],
    },
  },
  {
    id: "aqari",
    name: "Aqari",
    repo: "Aqari",
    groups: ["gulf", "sales"],
    stack: ["React", "TypeScript", "Django REST", "PostgreSQL", "Leaflet", "Docker"],
    tests: TEST_COUNTS.aqari,
    need: { en: "A real estate platform", ar: "منصة عقارية" },
    kind: { en: "Real estate marketplace", ar: "سوق عقاري إلكتروني" },
    summary: {
      en: "Search homes for sale or rent across Saudi cities on a live map. Brokers publish listings with photos, track leads and see their numbers; admins review each listing.",
      ar: "ابحث عن عقارات للبيع أو الإيجار في المدن السعودية على خريطة تفاعلية. ينشر الوسطاء إعلاناتهم بالصور ويتابعون العملاء المهتمين وأرقامهم، ويراجع المشرف كل إعلان.",
    },
    highlights: {
      en: ["Map and filters stay in sync with the URL, so searches can be shared", "Photos re-encoded with GPS and camera data stripped", "Market prices per m² by city and district"],
      ar: ["الخريطة والفلاتر مرتبطة بالرابط لمشاركة أي بحث", "إعادة ترميز الصور وحذف بيانات الموقع والكاميرا منها", "متوسط سعر المتر لكل مدينة وحي"],
    },
  },
  {
    id: "wajba",
    name: "Wajba",
    repo: "Wajba",
    groups: ["gulf", "sales"],
    stack: ["React", "TypeScript", "Flask", "PostgreSQL", "SSE", "Docker"],
    tests: TEST_COUNTS.wajba,
    need: { en: "Restaurant QR ordering", ar: "طلب الطعام عبر QR" },
    kind: { en: "Restaurant QR ordering", ar: "طلب الطعام من الطاولة عبر QR" },
    summary: {
      en: "Guests scan the table QR code, order from their phone and watch their food go from the kitchen to the table live. The kitchen screen gets every order in seconds.",
      ar: "يمسح الضيف رمز QR على الطاولة ويطلب من جواله ويتابع طلبه من المطبخ حتى الطاولة مباشرة، وتصل كل الطلبات إلى شاشة المطبخ خلال ثوانٍ.",
    },
    highlights: {
      en: ["Live kitchen board and order tracking with server-sent events", "Calories on every dish (SFDA) and a ZATCA QR on every receipt", "Prices and option rules enforced on the server, never trusted from the phone"],
      ar: ["شاشة مطبخ وتتبّع طلبات مباشر عبر Server-Sent Events", "السعرات على كل طبق (هيئة الغذاء والدواء) ورمز QR للهيئة على كل فاتورة", "الأسعار وقواعد الخيارات تُحسب في الخادم ولا يُوثق بما يرسله الجوال"],
    },
  },
  {
    id: "shopcraft",
    name: "ShopCraft",
    repo: "shopcraft-ecommerce",
    groups: ["sales"],
    stack: ["React", "TypeScript", "Django REST", "PostgreSQL", "Redis", "Stripe", "Docker"],
    tests: TEST_COUNTS.shopcraft,
    need: { en: "An online store", ar: "متجر إلكتروني" },
    kind: { en: "E-commerce platform", ar: "منصة تجارة إلكترونية" },
    summary: {
      en: "A complete store: catalog with search and filters, cart, coupons, Stripe checkout and an admin dashboard with revenue and low-stock alerts.",
      ar: "متجر متكامل: كتالوج مع بحث وفلاتر، سلة، كوبونات خصم، دفع عبر Stripe، ولوحة تحكم للمالك تعرض الإيرادات وتنبّه عند نقص المخزون.",
    },
    highlights: {
      en: ["Stock can't be oversold, even when two people buy the last item at once", "Logins kept in httpOnly cookies with CSRF protection", "Catalog cached in Redis for fast pages"],
      ar: ["لا يمكن بيع منتج نفد، حتى لو اشترى شخصان آخر قطعة في اللحظة نفسها", "تسجيل دخول آمن عبر كوكيز httpOnly مع حماية CSRF", "تخزين مؤقت بـ Redis لصفحات سريعة"],
    },
  },
  {
    id: "docmind",
    name: "DocMind AI",
    repo: "docmind-ai",
    groups: ["saas"],
    stack: ["React", "TypeScript", "Flask", "Claude API", "RAG", "Embeddings"],
    tests: TEST_COUNTS.docmind,
    need: { en: "An AI assistant", ar: "مساعد ذكاء اصطناعي" },
    kind: { en: "AI document assistant", ar: "مساعد ذكي لمستندات الشركة" },
    summary: {
      en: "Upload contracts, policies or manuals and ask questions in plain language. Answers stream in as they're written and cite the exact page they came from.",
      ar: "ارفع العقود أو السياسات أو الأدلة واسأل بلغتك العادية. تظهر الإجابة تدريجياً أثناء كتابتها، ومع كل معلومة رقم الصفحة التي جاءت منها.",
    },
    highlights: {
      en: ["Hybrid search: keywords + meaning, merged for better answers", "Works in Arabic and English", "Uploaded files checked by content, not just extension"],
      ar: ["بحث هجين بالكلمات والمعنى معاً لإجابات أدق", "يعمل بالعربية والإنجليزية", "فحص الملفات المرفوعة بمحتواها الحقيقي لا بامتدادها فقط"],
    },
  },
  {
    id: "teamflow",
    name: "TeamFlow",
    repo: "teamflow-saas",
    groups: ["saas"],
    stack: ["React", "TypeScript", "Django", "Channels", "WebSockets", "Redis"],
    tests: TEST_COUNTS.teamflow,
    need: { en: "A team workspace", ar: "نظام لإدارة فريق العمل" },
    kind: { en: "Real-time project management", ar: "إدارة مشاريع بتحديث فوري" },
    summary: {
      en: "Kanban boards that update live for the whole team. Drag a card and everyone sees it move, with roles, comments and an activity feed.",
      ar: "لوحات مهام تتحدّث فوراً لكل الفريق: حرّك بطاقة فيراها الجميع تتحرك أمامهم، مع صلاحيات وتعليقات وسجل نشاط.",
    },
    highlights: {
      en: ["Owner, admin, member and viewer roles on every action", "Shows who is viewing the board right now", "Secure WebSockets that block other sites"],
      ar: ["صلاحيات مالك ومدير وعضو ومشاهد على كل إجراء", "يظهر من يشاهد اللوحة الآن", "اتصال WebSocket آمن يرفض المواقع الغريبة"],
    },
  },
  {
    id: "bookly",
    name: "Bookly",
    repo: "bookly-appointments",
    groups: ["sales"],
    stack: ["React", "TypeScript", "Flask", "PostgreSQL", "Docker"],
    tests: TEST_COUNTS.bookly,
    need: { en: "A booking system", ar: "نظام حجز مواعيد" },
    kind: { en: "Online appointment booking", ar: "حجز مواعيد أونلاين" },
    summary: {
      en: "Customers pick a service, a professional and a time in under a minute. Staff see their whole day on one screen, and reminders go out by email.",
      ar: "يختار العميل الخدمة والمختص والوقت في أقل من دقيقة، ويرى الطاقم يومه كاملاً في شاشة واحدة، وتُرسل التذكيرات بالبريد تلقائياً.",
    },
    highlights: {
      en: ["No double bookings, tested with simultaneous requests", "Times always shown in the clinic's time zone", "Private link for customers to manage or cancel"],
      ar: ["لا حجز مزدوج، ومختبر بطلبات متزامنة", "الأوقات تظهر دائماً بتوقيت العيادة", "رابط خاص للعميل لإدارة موعده أو إلغائه"],
    },
  },
  {
    id: "insightboard",
    name: "InsightBoard",
    repo: "insightboard",
    groups: ["saas"],
    stack: ["React", "TypeScript", "Django", "pandas", "Recharts", "PostgreSQL"],
    tests: TEST_COUNTS.insightboard,
    need: { en: "A business dashboard", ar: "لوحة تقارير للأعمال" },
    kind: { en: "Sales analytics dashboard", ar: "لوحة تحليلات المبيعات" },
    summary: {
      en: "Upload a sales CSV and get KPIs compared with the previous period, trends, best-selling products, top markets and automatic customer segments.",
      ar: "ارفع ملف مبيعات CSV لتحصل على مؤشرات مقارنة بالفترة السابقة، واتجاهات المبيعات، وأكثر المنتجات مبيعاً، وأفضل الأسواق، وتقسيم تلقائي للعملاء.",
    },
    highlights: {
      en: ["Row-by-row error report for messy spreadsheets", "Re-uploading a file never creates duplicates", "Export exactly what you're looking at"],
      ar: ["تقرير أخطاء لكل سطر في الملفات غير المرتبة", "إعادة رفع الملف لا تكرر البيانات أبداً", "تصدير ما تراه أمامك بالضبط"],
    },
  },
];

/** Short descriptions for repositories outside the featured projects; any other repository shows its GitHub description. */
export const REPO_TEXT: Record<string, Record<Lang, string>> = {
  "beneficiary-manager": { en: "Register and manage programme beneficiaries with duplicate detection, bulk CSV import and Excel export.", ar: "تسجيل وإدارة المستفيدين مع كشف التكرار، واستيراد CSV دفعة واحدة، وتصدير Excel." },
  "data-cleaning-api": { en: "Send a CSV, get it back clean: phones and dates standardised, invalid IDs flagged, duplicates removed.", ar: "أرسل ملف CSV واستلمه نظيفاً: توحيد الأرقام والتواريخ، وتمييز الهويات غير الصحيحة، وحذف التكرار." },
  sanad: { en: "Ask your documents in Arabic or English and see the exact passages behind each answer.", ar: "اسأل مستنداتك بالعربية أو الإنجليزية، وشاهد المقاطع التي استندت إليها كل إجابة." },
  "daily-builds": { en: "Small web tools, one folder per project, all running in the browser.", ar: "أدوات ويب صغيرة، كل مجلد مشروع مستقل يعمل في المتصفح." },
  portfolio: { en: "This website, including the editor I update it with.", ar: "هذا الموقع، مع لوحة التعديل التي أحدّثه بها." },
};

export const T = {
  en: {
    dir: "ltr",
    nav: { top: "Home", work: "Projects", daily: "Daily builds", github: "On GitHub", services: "Services", about: "About", contact: "Contact" },
    langSwitch: "العربية",
    themeLight: "Switch to light mode",
    themeDark: "Switch to dark mode",
    whatsapp: "WhatsApp me",
    heroPrimary: "Tell me about your project",
    heroSecondary: "See my work",
    pickAsk: "What do you need built?",
    pickHint: "Pick one to see a real project I built for it.",
    openGallery: "See all screens",
    filters: { all: "All projects", gulf: "Gulf market", sales: "Sales & orders", saas: "SaaS & AI" },
    screens: (n: number) => `${n} screens`,
    shotOf: (i: number, n: number) => `Screen ${i} of ${n}`,
    prev: "Previous screen",
    next: "Next screen",
    close: "Close",
    enlarge: "Enlarge screen",
    proof: (tests: number) => `Every project ships with Docker, CI and automated tests: ${tests} tests in total.`,
    workTitle: "Selected work",
    workText: "Each project is complete: interface, API, database, tests and deployment setup. Try any project live, or read the code.",
    viewCode: "View code",
    tryIt: "Try it live",
    githubTry: "Try it",
    tryHint: "Opens in a new tab with sample data. No sign-up needed.",
    testsLabel: (n: number) => `${n} automated tests`,
    labTitle: "Daily builds",
    labText: "Small, useful tools I build and publish one at a time. Each one runs in your browser, so try it right here.",
    labTry: "Try it live",
    menu: "Sections",
    edit: "Edit this site",
    githubTitle: "Everything on my GitHub",
    githubText: "All my public repositories, newest activity first. The list refreshes itself every day.",
    githubSearch: "Search repositories",
    githubAll: "All languages",
    githubNone: "No repository matches. Try another word or language.",
    githubMore: (n: number) => `Show all ${n} repositories`,
    githubUpdated: "Updated",
    githubProfile: "Open my GitHub profile",
    whyTitle: "What you get when we work together",
    why: [
      ["Security by default", "Protected logins, defences against common attacks and repeated sign-in attempts, and permissions for each user are part of the first version, not an extra."],
      ["Tested where it matters", "Payments, permissions and bookings are covered by automated tests, so new features don't break old ones."],
      ["Fast for your users", "Caching, efficient database queries and lightweight pages keep the app quick on any phone."],
      ["You always know where things stand", "Weekly demos you can click through, plain-language updates, and a handover guide at the end."],
    ],
    servicesTitle: "What I can build for you",
    processTitle: "How we'll work",
    process: [
      ["Talk", "A short call or chat to understand your business, users and deadline."],
      ["Plan", "A clear scope with screens, features and a timeline, agreed before any code."],
      ["Build", "Weekly demos you can click through, so there are no surprises."],
      ["Launch", "Deployment, a handover guide and support after go-live."],
    ],
    aboutTitle: "About me",
    timelineTitle: "Experience & education",
    skillsTitle: "Tools I use",
    contactTitle: "Let's build your project",
    contactText: "Tell me what you need in a few lines. I usually reply the same day.",
    formName: "Your name",
    formNeed: "What do you need?",
    formNeedPlaceholder: "Choose one",
    formNeedOptions: ["Online store", "AI assistant / chatbot", "Booking system", "Dashboard / reports", "E-invoicing (ZATCA)", "Real estate platform", "Restaurant ordering", "Web app / SaaS", "Something else"],
    formBudget: "Budget (optional)",
    formBudgetOptions: ["Not sure yet", "Under $500", "$500–$1,500", "$1,500–$5,000", "$5,000+"],
    formDetails: "Project details",
    formDetailsPlaceholder: "What should it do? Is there a deadline?",
    formSend: "Send on WhatsApp",
    formNote: "WhatsApp opens with your message ready to send. Nothing you type is stored on this site.",
    orReach: "Or contact me directly",
    downloadCv: "Download CV (PDF)",
    footer: (name: string) => `Designed and built by ${name}.`,
    waGreeting: (name: string) => `Hello ${name}, I found your portfolio.`,
    waNeed: "I need",
    waBudget: "Budget",
    waName: "My name is",
  },
  ar: {
    dir: "rtl",
    nav: { top: "الرئيسية", work: "المشاريع", daily: "أعمال يومية", github: "على جيت هب", services: "الخدمات", about: "من أنا", contact: "تواصل معي" },
    langSwitch: "English",
    themeLight: "التبديل إلى الوضع النهاري",
    themeDark: "التبديل إلى الوضع الليلي",
    whatsapp: "راسلني واتساب",
    heroPrimary: "أخبرني عن مشروعك",
    heroSecondary: "شاهد أعمالي",
    pickAsk: "ماذا تريد أن تبني؟",
    pickHint: "اختر واحداً لترى مشروعاً حقيقياً بنيته لهذا الغرض.",
    openGallery: "شاهد كل الشاشات",
    filters: { all: "كل المشاريع", gulf: "سوق الخليج", sales: "المبيعات والطلبات", saas: "SaaS وذكاء اصطناعي" },
    screens: (n: number) => (n > 10 ? `${n} شاشة` : `${n} شاشات`),
    shotOf: (i: number, n: number) => `الشاشة ${i} من ${n}`,
    prev: "الشاشة السابقة",
    next: "الشاشة التالية",
    close: "إغلاق",
    enlarge: "تكبير الشاشة",
    proof: (tests: number) => `كل مشروع مجهّز بـ Docker وفحص تلقائي واختبارات آلية، ومجموعها ${tests} اختباراً.`,
    workTitle: "مختارات من أعمالي",
    workText: "كل مشروع متكامل: واجهة، وAPI، وقاعدة بيانات، واختبارات، وإعداد للنشر. جرّب أي مشروع الآن، أو اطّلع على الكود.",
    viewCode: "شاهد الكود",
    tryIt: "جرّب المشروع",
    githubTry: "جرّبه",
    tryHint: "يفتح في صفحة جديدة ببيانات جاهزة، دون تسجيل.",
    testsLabel: (n: number) => n % 100 >= 3 && n % 100 <= 10 ? `${n} اختبارات آلية` : `${n} اختباراً آلياً`,
    labTitle: "أعمال يومية",
    labText: "أدوات صغيرة ومفيدة أبنيها وأنشرها تباعاً. كلها تعمل في متصفحك، فجرّبها مباشرة من هنا.",
    labTry: "جرّبها الآن",
    menu: "الأقسام",
    edit: "تعديل الموقع",
    githubTitle: "كل مشاريعي على جيت هب",
    githubText: "كل مستودعاتي العامة، الأحدث نشاطاً أولاً. تتحدّث القائمة تلقائياً كل يوم.",
    githubSearch: "ابحث في المستودعات",
    githubAll: "كل اللغات",
    githubNone: "لا يوجد مستودع مطابق. جرّب كلمة أو لغة أخرى.",
    githubMore: (n: number) => `عرض كل المستودعات (${n})`,
    githubUpdated: "آخر تحديث",
    githubProfile: "افتح حسابي على جيت هب",
    whyTitle: "ماذا تكسب عند العمل معي",
    why: [
      ["الأمان أساس العمل", "تسجيل دخول محمي، وحماية من الهجمات الشائعة ومحاولات الدخول المتكررة، وصلاحيات لكل مستخدم؛ كلها من النسخة الأولى لا إضافةً لاحقة."],
      ["اختبارات حيث يهمّ الأمر", "الدفع والصلاحيات والحجوزات مغطّاة باختبارات آلية، فلا تُفسد الميزات الجديدة ما سبقها."],
      ["سرعة يشعر بها عملاؤك", "تخزين مؤقت، واستعلامات قاعدة بيانات مدروسة، وصفحات خفيفة تعمل بسرعة على أي هاتف."],
      ["وضوح في كل مرحلة", "عرض أسبوعي تجرّبه بنفسك، وتحديثات بلغة بسيطة، ودليل تسليم في النهاية."],
    ],
    servicesTitle: "ما الذي يمكنني بناؤه لك",
    processTitle: "كيف سنعمل معاً",
    process: [
      ["نتحدّث", "مكالمة أو محادثة قصيرة لفهم عملك وعملائك والموعد المطلوب."],
      ["نخطّط", "نطاق واضح بالشاشات والميزات والجدول الزمني، نتّفق عليه قبل كتابة أي كود."],
      ["أبني", "عرض أسبوعي تجرّبه بنفسك، فلا مفاجآت في النهاية."],
      ["نُطلق", "نشر المشروع، ودليل تسليم، ودعم بعد الإطلاق."],
    ],
    aboutTitle: "من أنا",
    timelineTitle: "الخبرة والتعليم",
    skillsTitle: "الأدوات التي أستخدمها",
    contactTitle: "لنبدأ مشروعك",
    contactText: "أخبرني بما تحتاجه في بضعة أسطر، وعادةً أردّ في اليوم نفسه.",
    formName: "اسمك",
    formNeed: "ماذا تحتاج؟",
    formNeedPlaceholder: "اختر نوع المشروع",
    formNeedOptions: ["متجر إلكتروني", "مساعد ذكي / شات بوت", "نظام حجز مواعيد", "لوحة تقارير", "فوترة إلكترونية (السعودية)", "منصة عقارية", "نظام طلبات للمطاعم", "تطبيق ويب / SaaS", "شيء آخر"],
    formBudget: "الميزانية (اختياري)",
    formBudgetOptions: ["لم أحدّد بعد", "أقل من 500$", "500$–1,500$", "1,500$–5,000$", "أكثر من 5,000$"],
    formDetails: "تفاصيل المشروع",
    formDetailsPlaceholder: "ما الذي يجب أن يفعله؟ وهل هناك موعد للتسليم؟",
    formSend: "أرسل عبر واتساب",
    formNote: "سيفتح واتساب ورسالتك جاهزة للإرسال. لا يُحفظ أي شيء تكتبه على هذا الموقع.",
    orReach: "أو تواصل معي مباشرة",
    downloadCv: "تحميل السيرة الذاتية (PDF)",
    footer: (name: string) => `صمّمه وبرمجه ${name}.`,
    waGreeting: (name: string) => `مرحباً ${name}، شاهدت موقعك.`,
    waNeed: "أحتاج",
    waBudget: "الميزانية",
    waName: "اسمي",
  },
} as const;

export type Copy = (typeof T)[Lang];

export function whatsappLink(lang: Lang, profile: Profile, form: { name: string; need: string; budget: string; details: string }): string {
  const t = T[lang];
  const lines = [
    t.waGreeting(profile.name[lang].split(" ")[0]),
    form.name && `${t.waName}: ${form.name}`,
    form.need && `${t.waNeed}: ${form.need}`,
    form.budget && `${t.waBudget}: ${form.budget}`,
    form.details,
  ].filter(Boolean);
  return `https://wa.me/${profile.contact.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
}

/** The featured projects the owner chose to show, in their order. */
export const shownProjects = (profile: Profile): Project[] => {
  const list = profile.projects.flatMap((id) => PROJECTS.filter((p) => p.id === id));
  return list.length > 0 ? list : PROJECTS;
};

/** Each featured project runs in the visitor's browser (built by scripts/demo). */
export const demoLink = (id: string): string => `${import.meta.env.BASE_URL}demo/${id}/`;
