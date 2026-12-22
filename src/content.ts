export type Lang = "en" | "ar";

export const CONTACT = {
  whatsapp: "972566838121",
  whatsappDisplay: "+972 56 683 8121",
  email: "anasabunahel8@gmail.com",
  linkedin: "https://www.linkedin.com/in/anas-abu-nahel-000188216",
  github: "https://github.com/AnasAbuNahel",
  cv: `${import.meta.env.BASE_URL}AnasAbuNahel_CV_FullStack_2026.pdf`,
};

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
    need: { en: "ZATCA e-invoicing", ar: "فوترة إلكترونية (الزكاة)" },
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

export const EARLIER = [
  { name: "Beneficiary Manager", repo: "beneficiary-manager", stack: "Django · SQLite · openpyxl", text: { en: "Register and manage programme beneficiaries with duplicate detection, bulk CSV import and Excel export.", ar: "تسجيل وإدارة المستفيدين مع كشف التكرار، واستيراد CSV دفعة واحدة، وتصدير Excel." } },
  { name: "Data Cleaning API", repo: "data-cleaning-api", stack: "Flask · pandas", text: { en: "Send a CSV, get it back clean: phones and dates standardised, invalid IDs flagged, duplicates removed.", ar: "أرسل ملف CSV واستلمه نظيفاً: توحيد الأرقام والتواريخ، وتمييز الهويات غير الصحيحة، وحذف التكرار." } },
];

export const T = {
  en: {
    dir: "ltr",
    nav: { work: "Work", services: "Services", about: "About", contact: "Contact" },
    langSwitch: "العربية",
    themeLight: "Switch to light mode",
    themeDark: "Switch to dark mode",
    whatsapp: "WhatsApp me",
    role: "Full-stack developer · React · Django · Flask · AI",
    heroTitle: "I build the web apps businesses run on.",
    heroText: "Online stores, AI assistants, ZATCA e-invoicing, restaurant ordering, booking systems and dashboards: designed, built and tested end to end, so they're secure and fast from day one.",
    heroPrimary: "Start a project",
    heroSecondary: "See my work",
    available: "Available for freelance projects and full-time roles, remote or in the GCC",
    stats: [
      ["8", "complete projects, code public"],
      ["247", "automated tests across my repos"],
      ["2024", "started freelancing"],
    ],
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
    proof: (tests: number) => `Every project ships with Docker, CI and automated tests (${tests} in the eight featured projects).`,
    workTitle: "Selected work",
    workText: "Each project is complete: interface, API, database, tests and deployment setup. Open the code and see for yourself.",
    viewCode: "View code",
    testsLabel: (n: number) => `${n} automated tests`,
    labTitle: "Daily builds",
    labText: "Small, useful tools I build and publish one at a time. Each one runs in your browser, so try it right here.",
    labTry: "Try it live",
    earlierTitle: "Earlier projects",
    whyTitle: "Why clients work with me",
    why: [
      ["Security by default", "Protected logins, CSRF protection, rate limits and role-based access are part of the first version, not an extra."],
      ["Tested where it matters", "Payments, permissions and bookings are covered by automated tests, so new features don't break old ones."],
      ["Fast for your users", "Caching, efficient database queries and lightweight pages keep the app quick on any phone."],
      ["You always know where things stand", "Weekly demos you can click through, plain-language updates, and a handover guide at the end."],
    ],
    servicesTitle: "What I can build for you",
    services: [
      ["Online stores", "Catalog, cart, online payments, coupons and an admin dashboard that shows what's selling."],
      ["AI assistants", "Chatbots that answer from your own documents and data, and show where each answer came from."],
      ["Booking & scheduling", "Appointments, reservations and reminders for clinics, salons and service businesses."],
      ["Dashboards & reports", "Spreadsheets and databases turned into clear charts, KPIs and exports."],
      ["SaaS & internal tools", "Multi-user apps with roles, real-time updates and an activity log."],
      ["APIs & integrations", "REST APIs, payment gateways, email and third-party services, connected reliably."],
    ],
    processTitle: "How we'll work",
    process: [
      ["Talk", "A short call or chat to understand your business, users and deadline."],
      ["Plan", "A clear scope with screens, features and a timeline, agreed before any code."],
      ["Build", "Weekly demos you can click through, so there are no surprises."],
      ["Launch", "Deployment, a handover guide and support after go-live."],
    ],
    aboutTitle: "About me",
    about: [
      "I'm Anas Abu Nahel, a full-stack developer from Gaza, Palestine. I hold a bachelor's degree in Information Technology (Software Development) from the Islamic University of Gaza and have worked as a freelance developer since 2024.",
      "Before that I worked with data as a Data & Information Officer, cleaning and validating records and building reports. It taught me to care about details: validated input, clear error messages, and numbers that add up.",
    ],
    timelineTitle: "Experience & education",
    timeline: [
      ["2024 – now", "Full-Stack Developer, freelance", "Web applications with React, Django and Flask for remote clients."],
      ["2025", "B.IT, Software Development", "Islamic University of Gaza · Grade: Very Good"],
      ["2023", "Data & Information Officer", "Amjaad Association (ACCDA), Gaza: databases, data quality and reporting."],
    ],
    skillsTitle: "Tools I use",
    skills: [
      ["Front end", "React, TypeScript, JavaScript, Tailwind CSS, React Query"],
      ["Back end", "Python, Django, Django REST Framework, Flask, WebSockets"],
      ["AI", "Claude API, retrieval-augmented generation (RAG), embeddings"],
      ["Data", "PostgreSQL, MySQL, Redis, pandas, SQL"],
      ["Delivery", "Docker, GitHub Actions, pytest, Vitest, Linux"],
    ],
    languages: "Languages: Arabic (native), English (intermediate)",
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
    footer: "Designed and built by Anas Abu Nahel.",
    waGreeting: "Hello Anas, I found your portfolio.",
    waNeed: "I need",
    waBudget: "Budget",
    waName: "My name is",
  },
  ar: {
    dir: "rtl",
    nav: { work: "أعمالي", services: "خدماتي", about: "من أنا", contact: "تواصل معي" },
    langSwitch: "English",
    themeLight: "التبديل إلى الوضع النهاري",
    themeDark: "التبديل إلى الوضع الليلي",
    whatsapp: "راسلني واتساب",
    role: "مطوّر Full-Stack · React · Django · Flask · ذكاء اصطناعي",
    heroTitle: "أبني تطبيقات ويب تعتمد عليها أعمالك.",
    heroText: "متاجر إلكترونية، ومساعدون بالذكاء الاصطناعي، وفوترة إلكترونية متوافقة مع الزكاة، وأنظمة طلب للمطاعم، وأنظمة حجز، ولوحات تقارير؛ أصمّمها وأبنيها وأختبرها كاملةً، لتكون آمنة وسريعة من اليوم الأول.",
    heroPrimary: "ابدأ مشروعك",
    heroSecondary: "شاهد أعمالي",
    available: "متاح لمشاريع العمل الحر والوظائف بدوام كامل، عن بُعد أو في دول الخليج",
    stats: [
      ["8", "مشاريع متكاملة والكود متاح للجميع"],
      ["247", "اختباراً آلياً في مستودعاتي"],
      ["2024", "بداية عملي مطوّراً مستقلاً"],
    ],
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
    proof: (tests: number) => `كل مشروع مجهّز بـ Docker وفحص تلقائي واختبارات آلية (${tests} اختباراً في المشاريع الثمانية).`,
    workTitle: "مختارات من أعمالي",
    workText: "كل مشروع متكامل: واجهة، وAPI، وقاعدة بيانات، واختبارات، وإعداد للنشر. الكود متاح؛ افتحه وتحقّق بنفسك.",
    viewCode: "شاهد الكود",
    testsLabel: (n: number) => `${n} اختباراً آلياً`,
    labTitle: "أعمال يومية",
    labText: "أدوات صغيرة ومفيدة أبنيها وأنشرها تباعاً. كلها تعمل في متصفحك، فجرّبها مباشرة من هنا.",
    labTry: "جرّبها الآن",
    earlierTitle: "مشاريع سابقة",
    whyTitle: "لماذا يعمل العملاء معي",
    why: [
      ["الأمان أساس العمل", "تسجيل دخول محمي، وحماية من هجمات CSRF، وتحديد لعدد الطلبات، وصلاحيات لكل مستخدم؛ كلها من النسخة الأولى لا إضافةً لاحقة."],
      ["اختبارات حيث يهمّ الأمر", "الدفع والصلاحيات والحجوزات مغطّاة باختبارات آلية، فلا تُفسد الميزات الجديدة ما سبقها."],
      ["سرعة يشعر بها عملاؤك", "تخزين مؤقت، واستعلامات قاعدة بيانات مدروسة، وصفحات خفيفة تعمل بسرعة على أي هاتف."],
      ["وضوح في كل مرحلة", "عرض أسبوعي تجرّبه بنفسك، وتحديثات بلغة بسيطة، ودليل تسليم في النهاية."],
    ],
    servicesTitle: "ما الذي يمكنني بناؤه لك",
    services: [
      ["المتاجر الإلكترونية", "كتالوج وسلة مشتريات ودفع إلكتروني وكوبونات، ولوحة تحكم تعرض ما يُباع أكثر."],
      ["مساعدو الذكاء الاصطناعي", "شات بوت يجيب من مستنداتك وبياناتك، ويوضّح مصدر كل إجابة."],
      ["الحجوزات والمواعيد", "مواعيد وحجوزات وتذكيرات للعيادات والصالونات وشركات الخدمات."],
      ["لوحات التقارير", "تحويل ملفات Excel وقواعد البيانات إلى رسوم بيانية ومؤشرات وتقارير واضحة."],
      ["أنظمة SaaS والأدوات الداخلية", "تطبيقات متعددة المستخدمين بصلاحيات وتحديث فوري وسجلّ للنشاط."],
      ["الـ API والتكاملات", "واجهات REST، وبوابات الدفع، والبريد الإلكتروني، وربط موثوق بالخدمات الخارجية."],
    ],
    processTitle: "كيف سنعمل معاً",
    process: [
      ["نتحدّث", "مكالمة أو محادثة قصيرة لفهم عملك وعملائك والموعد المطلوب."],
      ["نخطّط", "نطاق واضح بالشاشات والميزات والجدول الزمني، نتّفق عليه قبل كتابة أي كود."],
      ["أبني", "عرض أسبوعي تجرّبه بنفسك، فلا مفاجآت في النهاية."],
      ["نُطلق", "نشر المشروع، ودليل تسليم، ودعم بعد الإطلاق."],
    ],
    aboutTitle: "من أنا",
    about: [
      "أنا أنس أبو نحل، مطوّر Full-Stack من غزة، فلسطين. حاصل على بكالوريوس تكنولوجيا المعلومات (تخصص تطوير البرمجيات) من الجامعة الإسلامية بغزة، وأعمل مطوّراً مستقلاً منذ عام 2024.",
      "قبل ذلك عملت في مجال البيانات مسؤولاً للبيانات والمعلومات: أنظّف السجلات وأتحقق من صحتها وأبني التقارير. تعلّمت من ذلك الاهتمام بالتفاصيل: مدخلات مُتحقَّق منها، ورسائل خطأ واضحة، وأرقام دقيقة.",
    ],
    timelineTitle: "الخبرة والتعليم",
    timeline: [
      ["2024 – الآن", "مطوّر Full-Stack مستقل", "تطبيقات ويب لعملاء عن بُعد باستخدام React، Django، Flask."],
      ["2025", "بكالوريوس تكنولوجيا المعلومات – تطوير البرمجيات", "الجامعة الإسلامية بغزة · التقدير: جيد جداً"],
      ["2023", "مسؤول بيانات ومعلومات", "جمعية أمجاد (ACCDA)، غزة: قواعد البيانات وجودة البيانات والتقارير."],
    ],
    skillsTitle: "الأدوات التي أستخدمها",
    skills: [
      ["الواجهات", "React، TypeScript، JavaScript، Tailwind CSS، React Query"],
      ["الخوادم", "Python، Django، Django REST Framework، Flask، WebSockets"],
      ["الذكاء الاصطناعي", "Claude API، RAG، Embeddings"],
      ["البيانات", "PostgreSQL، MySQL، Redis، pandas، SQL"],
      ["التسليم", "Docker، GitHub Actions، pytest، Vitest، Linux"],
    ],
    languages: "اللغات: العربية (اللغة الأم)، الإنجليزية (متوسط)",
    contactTitle: "لنبدأ مشروعك",
    contactText: "أخبرني بما تحتاجه في بضعة أسطر، وعادةً أردّ في اليوم نفسه.",
    formName: "اسمك",
    formNeed: "ماذا تحتاج؟",
    formNeedPlaceholder: "اختر نوع المشروع",
    formNeedOptions: ["متجر إلكتروني", "مساعد ذكي / شات بوت", "نظام حجز مواعيد", "لوحة تقارير", "فوترة إلكترونية (الزكاة)", "منصة عقارية", "نظام طلبات للمطاعم", "تطبيق ويب / SaaS", "شيء آخر"],
    formBudget: "الميزانية (اختياري)",
    formBudgetOptions: ["لم أحدّد بعد", "أقل من 500$", "500$–1,500$", "1,500$–5,000$", "أكثر من 5,000$"],
    formDetails: "تفاصيل المشروع",
    formDetailsPlaceholder: "ما الذي يجب أن يفعله؟ وهل هناك موعد للتسليم؟",
    formSend: "أرسل عبر واتساب",
    formNote: "سيفتح واتساب ورسالتك جاهزة للإرسال. لا يُحفظ أي شيء تكتبه على هذا الموقع.",
    orReach: "أو تواصل معي مباشرة",
    downloadCv: "تحميل السيرة الذاتية (PDF)",
    footer: "صمّمه وبرمجه أنس أبو نحل.",
    waGreeting: "مرحباً أنس، شاهدت موقعك.",
    waNeed: "أحتاج",
    waBudget: "الميزانية",
    waName: "اسمي",
  },
} as const;

export type Copy = (typeof T)[Lang];

export function whatsappLink(lang: Lang, form: { name: string; need: string; budget: string; details: string }): string {
  const t = T[lang];
  const lines = [
    t.waGreeting,
    form.name && `${t.waName}: ${form.name}`,
    form.need && `${t.waNeed}: ${form.need}`,
    form.budget && `${t.waBudget}: ${form.budget}`,
    form.details,
  ].filter(Boolean);
  return `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
}

export const TOTAL_TESTS = PROJECTS.reduce((s, p) => s + p.tests, 0);
