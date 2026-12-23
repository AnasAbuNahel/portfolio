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
