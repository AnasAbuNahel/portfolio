import type { Lang } from "./content";
import data from "./profile.json";

export type Text = Record<Lang, string>;
export const PALETTES = ["olive", "sea", "plum", "slate"] as const;
export type Palette = (typeof PALETTES)[number];

/** Everything the owner can change from the editor page. Stored in profile.json. */
export interface Profile {
  rev: number; // set on every publish, so the editor can tell when the new version is live
  photo: string; // path under public/, or ""
  palette: Palette;
  name: Text;
  title: Text;
  location: Text;
  available: Text;
  headline: Text;
  intro: Text;
  contact: { whatsapp: string; email: string; linkedin: string; github: string };
  about: Text[];
  timeline: { when: Text; what: Text; where: Text }[];
  services: { title: Text; text: Text }[];
  skills: { name: Text; items: Text }[];
  languages: Text;
  projects: string[]; // ids of the featured projects to show, in order
}

export const PROFILE = data as Profile;

export const PHOTO_PATH = /^profile\/photo-\d+\.jpg$/;
const MAX_TEXT = 700;
const RULES: Record<keyof Profile["contact"], RegExp> = {
  whatsapp: /^\d{8,15}$/,
  email: /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/,
  linkedin: /^https:\/\/([a-z]+\.)?linkedin\.com\/[^\s"<>]+$/,
  github: /^https:\/\/github\.com\/[\w-]+\/?$/,
};

export type Problem = { at: string; kind: "empty" | "long" | "format" };

/** Checks a profile before it is published. The build runs the same check, so a bad file never goes live. */
export function problems(p: Profile): Problem[] {
  const out: Problem[] = [];
  const text = (at: string, t: Text | undefined): void => {
    for (const lang of ["ar", "en"] as const) {
      const v = t?.[lang];
      if (typeof v !== "string" || !v.trim()) out.push({ at: `${at}.${lang}`, kind: "empty" });
      else if (v.length > MAX_TEXT) out.push({ at: `${at}.${lang}`, kind: "long" });
    }
  };
  for (const k of ["name", "title", "location", "available", "headline", "intro", "languages"] as const) text(k, p[k]);
  p.about.forEach((x, i) => text(`about.${i}`, x));
  p.timeline.forEach((x, i) => { text(`timeline.${i}.when`, x.when); text(`timeline.${i}.what`, x.what); text(`timeline.${i}.where`, x.where); });
  p.services.forEach((x, i) => { text(`services.${i}.title`, x.title); text(`services.${i}.text`, x.text); });
  p.skills.forEach((x, i) => { text(`skills.${i}.name`, x.name); text(`skills.${i}.items`, x.items); });
  for (const [k, re] of Object.entries(RULES)) {
    if (!re.test(p.contact[k as keyof Profile["contact"]] ?? "")) out.push({ at: `contact.${k}`, kind: "format" });
  }
  if (p.photo && !PHOTO_PATH.test(p.photo)) out.push({ at: "photo", kind: "format" });
  if (!PALETTES.includes(p.palette)) out.push({ at: "palette", kind: "format" });
  if (p.projects.length === 0) out.push({ at: "projects", kind: "empty" });
  return out;
}

export const photoUrl = (photo: string): string => (photo.startsWith("data:image/jpeg") ? photo : `${import.meta.env.BASE_URL}${photo}`);

const GROUPS = /^(\d{3})(\d{2})(\d{3})(\d{4})$/;
export const phoneDisplay = (digits: string): string => `+${digits.replace(GROUPS, "$1 $2 $3 $4")}`;

/** Message the editor sends to the site running inside its preview frame. */
export interface PreviewMessage { type: "portfolio-preview"; profile: Profile; lang: Lang; dark: boolean }
