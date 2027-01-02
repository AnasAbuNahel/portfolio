import type { Lang } from "./content";

/** One small project a day, newest first. Code: daily-builds/<slug>; built demo and covers: public/lab/<slug>. */
export interface LabItem {
  slug: string;
  date: string; // ISO day it was published
  name: Record<Lang, string>;
  kind: Record<Lang, string>;
  text: Record<Lang, string>;
  tests: number;
}

export const LAB: LabItem[] = [
  {
    slug: "hissa",
    date: "2027-01-02",
    name: { en: "Hissa", ar: "حصة" },
    kind: { en: "Shared costs for apartment buildings", ar: "مصاريف العمارة المشتركة" },
    text: {
      en: "Enter a building's monthly costs and split each one equally, by area, by people or by floor. Each flat's window lights up when it pays, and its bill is ready to send by WhatsApp.",
      ar: "أدخل مصاريف العمارة الشهرية، وقسّم كلاً منها بالتساوي أو حسب المساحة أو السكان أو الطابق. تضيء نافذة كل شقة حين تدفع، وفاتورتها جاهزة للإرسال عبر واتساب.",
    },
    tests: 13,
  },
  {
    slug: "tasleem",
    date: "2027-01-01",
    name: { en: "Tasleem", ar: "تسليم" },
    kind: { en: "Project schedule for fit-out companies", ar: "جدول المشاريع لشركات التشطيب" },
    text: {
      en: "Enter the tasks of a fit-out project. It works out the handover date, marks the tasks that hold it up, shows how long the others can slip, and prepares each crew's dates for WhatsApp.",
      ar: "أدخل أعمال مشروع التشطيب. تحسب الأداة موعد التسليم، وتبيّن الأعمال التي تؤخّره وكم يحتمل غيرها من التأخير، وتجهّز مواعيد كل فريق لإرسالها عبر واتساب.",
    },
    tests: 15,
  },
  {
    slug: "mishwar",
    date: "2026-12-31",
    name: { en: "Mishwar", ar: "مشوار" },
    kind: { en: "Delivery rounds for shops", ar: "جولات التوصيل للمحلات" },
    text: {
      en: "Paste your customers' locations. It shares them between your drivers, puts each round in order, respects the hours customers asked for, and prepares a WhatsApp message for every driver.",
      ar: "الصق مواقع زبائنك. توزّعها الأداة على السائقين، وترتّب جولة كل سائق، وتراعي الأوقات التي طلبها الزبائن، وتجهّز رسالة واتساب لكل سائق.",
    },
    tests: 25,
  },
  {
    slug: "shahna",
    date: "2026-12-30",
    name: { en: "Shahna", ar: "شحنة" },
    kind: { en: "Container loading for importers", ar: "رصّ الحاويات للمستوردين" },
    text: {
      en: "Enter the size, weight and number of your cartons. It tells you which container they need, draws the load wall by wall, keeps the weight near the middle, and prints a sheet for the warehouse.",
      ar: "أدخل مقاسات الكراتين وأوزانها وأعدادها. تخبرك الأداة أي حاوية تكفيها، وترسم الحمولة جداراً بعد جدار، وتقرّب الوزن من المنتصف، وتطبع ورقة عمل للمستودع.",
    },
    tests: 19,
  },
  {
    slug: "muayana",
    date: "2026-12-29",
    name: { en: "Muayana", ar: "معاينة" },
    kind: { en: "Damage check for rental cars", ar: "معاينة سيارات الإيجار" },
    text: {
      en: "Mark scratches and dents on a drawing of the car at pickup and at return. It keeps the old damage apart from the new, adds extra kilometres, fuel and late hours, and tells you how much of the deposit to give back.",
      ar: "علّم الخدوش والانبعاجات على رسم السيارة عند التسليم والإرجاع. تفصل الأداة الضرر القديم عن الجديد، وتحسب المسافة الزائدة والوقود والتأخير، وتخبرك كم تعيد من التأمين.",
    },
    tests: 19,
  },
  {
    slug: "taklifa",
    date: "2026-12-28",
    name: { en: "Taklifa", ar: "تكلفة" },
    kind: { en: "Dish costs and prices for restaurants", ar: "تكلفة الأطباق وأسعارها للمطاعم" },
    text: {
      en: "Enter your ingredients as you buy them and what goes into each dish. It works out the cost of a portion, suggests a price for the shop and for delivery apps, and shows what is left for you.",
      ar: "أدخل مكوناتك كما تشتريها ومقادير كل طبق. تحسب الأداة تكلفة الحصة، وتقترح سعراً للمحل وآخر لتطبيقات التوصيل، وتبيّن لك كم يبقى من كل سعر.",
    },
    tests: 13,
  },
  {
    slug: "wardiya",
    date: "2026-12-27",
    name: { en: "Wardiya", ar: "وردية" },
    kind: { en: "Weekly shift planner for small teams", ar: "جدول ورديات أسبوعي للفرق الصغيرة" },
    text: {
      en: "Say who can work when and how many people each shift needs. It fills the week, shares the hours, and tells you why any place is still open. Then send the plan on WhatsApp or print it.",
      ar: "حدّد من يعمل ومتى، وكم موظفاً تحتاج كل وردية. تملأ الأداة جدول الأسبوع وتوازن الساعات، وتذكر سبب أي مكان يبقى شاغراً، ثم ترسل الجدول عبر واتساب أو تطبعه.",
    },
    tests: 12,
  },
  {
    slug: "mutabaqa",
    date: "2026-12-26",
    name: { en: "Mutabaqa", ar: "مطابقة" },
    kind: { en: "Matching bank deposits to invoices", ar: "مطابقة إيداعات البنك مع الفواتير" },
    text: {
      en: "Add your bank statement and your invoices to see which were paid. It matches them by number, name and amount, says why, and leaves anything uncertain for you to decide.",
      ar: "أضف كشف البنك والفواتير لتعرف ما سُدّد منها. تطابق الأداة بينها بالرقم والاسم والمبلغ، وتذكر السبب، وتترك لك القرار في كل ما هو غير مؤكد.",
    },
    tests: 15,
  },
  {
    slug: "mulsaq",
    date: "2026-12-25",
    name: { en: "Mulsaq", ar: "ملصق" },
    kind: { en: "Price and barcode labels for shops", ar: "ملصقات الأسعار والباركود للمتاجر" },
    text: {
      en: "List your products and print bilingual labels with prices and barcodes, on A4 sheets or a label printer. It catches mistyped barcodes and numbers products that have none.",
      ar: "أدخل منتجاتك واطبع ملصقات بالعربية والإنجليزية فيها السعر والباركود، على ورق A4 أو طابعة ملصقات. تكشف الأداة أخطاء الباركود، وتنشئ رقماً للمنتج الذي لا رقم له.",
    },
    tests: 12,
  },
  {
    slug: "maqaad",
    date: "2026-12-24",
    name: { en: "Maqaad", ar: "مقاعد" },
    kind: { en: "Seating planner for weddings and events", ar: "توزيع الضيوف في الأعراس والمناسبات" },
    text: {
      en: "Paste the guest list and seat everyone in one click. Families stay together, guests of honour sit near the stage, and people who shouldn't meet never share a table.",
      ar: "الصق قائمة الضيوف وأجلس الجميع بضغطة واحدة: تبقى كل عائلة معاً، ويجلس كبار الضيوف قرب المنصّة، ولا يجتمع على طاولة من تريد الإبعاد بينهم.",
    },
    tests: 10,
  },
  {
    slug: "lawh",
    date: "2026-12-23",
    name: { en: "Lawh", ar: "لوح" },
    kind: { en: "Sheet cutting planner for joiners", ar: "خطة قصّ الألواح لورش النجارة" },
    text: {
      en: "List the pieces a cabinet job needs and see how to cut them from plywood or MDF with less waste. Then follow the plan on the saw, one cut at a time, or print it.",
      ar: "أدخل قطع الخزائن المطلوبة لترى كيف تُقصّ من ألواح الخشب بهدر أقل، ثم اتبع الخطة على المنشار قصّةً بعد قصّة، أو اطبعها.",
    },
    tests: 11,
  },
  {
    slug: "mukafaa",
    date: "2026-12-22",
    name: { en: "Mukafaa", ar: "مكافأة" },
    kind: { en: "End-of-service calculator", ar: "حاسبة نهاية الخدمة" },
    text: {
      en: "Works out the end-of-service award under Saudi and UAE law. Drag the leaving date along the chart to see when waiting a little longer pays more.",
      ar: "تحسب مكافأة نهاية الخدمة وفق النظامين السعودي والإماراتي. اسحب تاريخ ترك العمل على الرسم لترى متى يزيد المبلغ إذا انتظرت قليلاً.",
    },
    tests: 12,
  },
];

const base = `${import.meta.env.BASE_URL}lab/`;
export const demoUrl = (i: LabItem, lang: Lang): string => `${base}${i.slug}/?lang=${lang}`;
export const coverUrl = (i: LabItem, lang: Lang): string => `${base}${i.slug}/cover-${lang}.webp`;
export const codeUrl = (i: LabItem): string => `https://github.com/AnasAbuNahel/daily-builds/tree/main/${i.slug}`;
