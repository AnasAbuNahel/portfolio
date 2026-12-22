import data from "./shots.json";
import type { Lang } from "./content";

export interface Shot {
  src: string; // path without extension; "-t" suffix is the thumbnail
  phone: boolean;
  caption: Record<Lang, string>;
}

export const SHOTS: Record<string, Shot[]> = data;

const base = import.meta.env.BASE_URL;
export const full = (s: Shot): string => `${base}${s.src}.webp`;
export const thumb = (s: Shot): string => `${base}${s.src}-t.webp`;

export const shotsOf = (id: string): Shot[] => SHOTS[id] ?? [];
export const wideOf = (id: string): Shot[] => shotsOf(id).filter((s) => !s.phone);
export const phoneOf = (id: string): Shot | undefined => shotsOf(id).find((s) => s.phone);
