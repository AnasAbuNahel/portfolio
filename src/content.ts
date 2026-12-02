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
} as const;

export interface Project {
  id: string;
  repo: string;
  image: string;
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
    id: "shopcraft",
    name: "ShopCraft",
    repo: "shopcraft-ecommerce",
    image: "work/shopcraft.webp",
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
    image: "work/docmind.webp",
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
    image: "work/teamflow.webp",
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
    image: "work/bookly.webp",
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
    image: "work/insightboard.webp",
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
    nav: { work: "Work", services: "Services", process: "Process", about: "About", contact: "Contact" },
    langSwitch: "العربية",
    whatsapp: "WhatsApp me",
    heroTitle: "I build the web apps businesses run on.",
    heroText: "Full-stack developer working in React, Django and Flask. I build online stores, AI assistants, booking systems and dashboards: secure, fast, and tested before they reach your customers.",
    heroPrimary: "Tell me about your project",
    heroSecondary: "See my work",
    available: "Available for freelance projects and full-time roles · Remote or relocation to the GCC",
    consoleAsk: "What do you need?",
    consoleHint: "Pick one to see a real project I built for it.",
    consoleSee: "Show me this project",
    proof: (tests: number) => `5 full-stack projects on GitHub · ${tests} automated tests · every repo with Docker and CI`,
    workTitle: "Selected work",
    workText: "Each project is complete: front end, API, database, tests and deployment setup. The code is public.",
    viewCode: "View code on GitHub",
    testsLabel: (n: number) => `${n} automated tests`,
    earlierTitle: "Earlier projects",
    servicesTitle: "What I can build for you",
    services: [
      ["Online stores", "Catalog, cart, payments, coupons and an admin dashboard that shows what's selling."],
      ["AI features", "Chatbots and assistants that answer from your own documents and data, with sources."],
      ["Booking & scheduling", "Appointments, reservations and reminders for clinics, salons and service businesses."],
      ["Dashboards & reports", "Turn spreadsheets and databases into clear charts, KPIs and exports."],
      ["SaaS & internal tools", "Multi-user apps with roles, real-time updates and audit trails."],
      ["APIs & integrations", "REST APIs, payment gateways, email and third-party services connected reliably."],
    ],
    processTitle: "How we'll work",
    process: [
      ["Talk", "A short call or chat to understand your business, users and deadline."],
      ["Plan", "A clear scope with screens, features and a timeline before any code."],
      ["Build", "Weekly demos you can click through, so there are no surprises."],
      ["Launch", "Deployment, a handover guide and support after go-live."],
    ],
    aboutTitle: "About me",
    about: [
      "I'm Anas Abu Nahel, a full-stack developer based in Gaza, Palestine. I graduated with a bachelor's in Information Technology (Software Development) from the Islamic University of Gaza and have worked as a freelance developer since 2024.",
      "Before that I worked with data as a Data & Information Officer, cleaning and validating records and building reports. That's why I care about details: input validation, clear error messages and numbers that add up.",
      "I write tests for the things that matter: payments, permissions and anything that could double-book or double-charge.",
    ],
    skillsTitle: "Tools I use",
    skills: [
      ["Front end", "React, TypeScript, JavaScript, Tailwind CSS, React Query, HTML & CSS"],
      ["Back end", "Python, Django, Django REST Framework, Flask, WebSockets, REST APIs"],
      ["AI", "Claude API, retrieval-augmented generation (RAG), embeddings"],
      ["Data", "PostgreSQL, MySQL, Redis, pandas, SQL"],
      ["Delivery", "Docker, GitHub Actions, pytest, Vitest, Linux"],
    ],
    languages: "Languages: Arabic (native), English (intermediate)",
    contactTitle: "Let's build your project",
    contactText: "Send a few lines about what you need. I usually reply the same day.",
    formName: "Your name",
    formNeed: "What do you need?",
    formNeedOptions: ["Online store", "AI assistant / chatbot", "Booking system", "Dashboard / reports", "Web app / SaaS", "Something else"],
    formBudget: "Budget (optional)",
    formBudgetOptions: ["Not sure yet", "Under $500", "$500–$1,500", "$1,500–$5,000", "$5,000+"],
    formDetails: "Project details",
    formDetailsPlaceholder: "What should it do? Any deadline?",
    formSend: "Send on WhatsApp",
    formNote: "This opens WhatsApp with your message ready. Nothing is stored on this site.",
    orReach: "Or reach me directly",
    downloadCv: "Download CV (PDF)",
    footer: "Designed and built by Anas Abu Nahel with React, TypeScript and Tailwind CSS.",
    waGreeting: "Hello Anas, I found your portfolio.",
    waNeed: "I need",
    waBudget: "Budget",
    waName: "My name is",
  },
  ar: {
    dir: "rtl",
    nav: { work: "أعمالي", services: "الخدمات", process: "طريقة العمل", about: "عنّي", contact: "تواصل" },
    langSwitch: "English",
    whatsapp: "راسلني واتساب",
    heroTitle: "أبني تطبيقات الويب التي تُدار بها الأعمال.",
    heroText: "مطوّر Full-Stack أعمل بـ React وDjango وFlask. أبني المتاجر الإلكترونية ومساعدي الذكاء الاصطناعي وأنظمة الحجز ولوحات التقارير، آمنة وسريعة ومختبرة قبل أن تصل إلى عملائك.",
    heroPrimary: "حدّثني عن مشروعك",
    heroSecondary: "شاهد أعمالي",
    available: "متاح لمشاريع العمل الحر والوظائف بدوام كامل · عن بُعد أو انتقال إلى دول الخليج",
    consoleAsk: "ماذا تحتاج؟",
    consoleHint: "اختر واحداً لترى مشروعاً حقيقياً بنيته لهذا الغرض.",
    consoleSee: "اعرض هذا المشروع",
    proof: (tests: number) => `5 مشاريع Full-Stack على GitHub · ${tests} اختباراً آلياً · كل مستودع مع Docker وفحص تلقائي`,
    workTitle: "مختارات من أعمالي",
    workText: "كل مشروع متكامل: واجهة، وAPI، وقاعدة بيانات، واختبارات، وإعداد للنشر. والكود متاح للجميع.",
    viewCode: "شاهد الكود على GitHub",
    testsLabel: (n: number) => `${n} اختباراً آلياً`,
    earlierTitle: "مشاريع سابقة",
    servicesTitle: "ما الذي يمكنني بناؤه لك",
    services: [
      ["المتاجر الإلكترونية", "كتالوج وسلة ودفع إلكتروني وكوبونات، ولوحة تحكم تعرض ما يُباع أكثر."],
      ["ميزات الذكاء الاصطناعي", "شات بوت ومساعدون يجيبون من مستنداتك وبياناتك، مع ذكر المصدر."],
      ["الحجوزات والمواعيد", "مواعيد وحجوزات وتذكيرات للعيادات والصالونات وشركات الخدمات."],
      ["لوحات التقارير", "تحويل ملفات Excel وقواعد البيانات إلى رسوم بيانية ومؤشرات وتقارير واضحة."],
      ["أنظمة SaaS والأدوات الداخلية", "تطبيقات متعددة المستخدمين بصلاحيات وتحديث فوري وسجل للنشاط."],
      ["الـ API والتكاملات", "واجهات REST، وبوابات الدفع، والبريد الإلكتروني، وربط الخدمات الخارجية بشكل موثوق."],
    ],
    processTitle: "كيف سنعمل معاً",
    process: [
      ["نتحدث", "مكالمة أو محادثة قصيرة لفهم عملك وعملائك والموعد المطلوب."],
      ["نخطط", "نطاق واضح بالشاشات والميزات والجدول الزمني قبل كتابة أي كود."],
      ["أبني", "عرض أسبوعي تجرّبه بنفسك، فلا مفاجآت في النهاية."],
      ["نطلق", "نشر المشروع، ودليل تسليم، ودعم بعد الإطلاق."],
    ],
    aboutTitle: "عنّي",
    about: [
      "أنا أنس أبو نحل، مطوّر Full-Stack من غزة، فلسطين. تخرجت بدرجة البكالوريوس في تكنولوجيا المعلومات (تطوير البرمجيات) من الجامعة الإسلامية بغزة، وأعمل مطوّراً مستقلاً منذ 2024.",
      "قبل ذلك عملت في مجال البيانات كمسؤول بيانات ومعلومات: تنظيف السجلات والتحقق منها وبناء التقارير. لذلك أهتم بالتفاصيل: التحقق من المدخلات، ورسائل خطأ واضحة، وأرقام دقيقة.",
      "أكتب اختبارات آلية لكل ما هو مهم: الدفع والصلاحيات وأي شيء قد يسبب حجزاً مزدوجاً أو خصماً مكرراً.",
    ],
    skillsTitle: "الأدوات التي أستخدمها",
    skills: [
      ["الواجهات", "React وTypeScript وJavaScript وTailwind CSS وReact Query وHTML وCSS"],
      ["الخوادم", "Python وDjango وDjango REST Framework وFlask وWebSockets وREST APIs"],
      ["الذكاء الاصطناعي", "Claude API، وتقنية RAG، والـ Embeddings"],
      ["البيانات", "PostgreSQL وMySQL وRedis وpandas وSQL"],
      ["التسليم", "Docker وGitHub Actions وpytest وVitest وLinux"],
    ],
    languages: "اللغات: العربية (اللغة الأم)، الإنجليزية (متوسط)",
    contactTitle: "لنبدأ مشروعك",
    contactText: "أرسل لي بضعة أسطر عمّا تحتاجه، وعادةً أرد في اليوم نفسه.",
    formName: "اسمك",
    formNeed: "ماذا تحتاج؟",
    formNeedOptions: ["متجر إلكتروني", "مساعد ذكي / شات بوت", "نظام حجز مواعيد", "لوحة تقارير", "تطبيق ويب / SaaS", "شيء آخر"],
    formBudget: "الميزانية (اختياري)",
    formBudgetOptions: ["لم أحدد بعد", "أقل من 500$", "500$–1,500$", "1,500$–5,000$", "أكثر من 5,000$"],
    formDetails: "تفاصيل المشروع",
    formDetailsPlaceholder: "ما الذي يجب أن يفعله؟ هل هناك موعد محدد؟",
    formSend: "أرسل عبر واتساب",
    formNote: "سيفتح واتساب ورسالتك جاهزة. لا يُحفظ أي شيء على هذا الموقع.",
    orReach: "أو تواصل معي مباشرة",
    downloadCv: "تحميل السيرة الذاتية (PDF)",
    footer: "صمّمه وبرمجه أنس أبو نحل باستخدام React وTypeScript وTailwind CSS.",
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
