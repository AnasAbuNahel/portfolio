import { describe, expect, it } from "vitest";
import { LAB } from "./lab";
import { SHOTS } from "./shots";
import { existsSync } from "node:fs";
import { CONTACT, PROJECTS, T, TOTAL_TESTS, whatsappLink } from "./content";

describe("content", () => {
  it("has matching Arabic and English copy for every section", () => {
    const keys = (o: object) => Object.keys(o).sort();
    expect(keys(T.ar)).toEqual(keys(T.en));
    expect(T.ar.services.length).toBe(T.en.services.length);
    expect(T.ar.process.length).toBe(T.en.process.length);
    for (const p of PROJECTS) expect(p.highlights.ar.length).toBe(p.highlights.en.length);
  });

  it("builds a WhatsApp link with the brief prefilled", () => {
    const url = whatsappLink("en", { name: "Sara", need: "Online store", budget: "", details: "Ship in May" });
    expect(url.startsWith(`https://wa.me/${CONTACT.whatsapp}?text=`)).toBe(true);
    const text = decodeURIComponent(url.split("text=")[1]);
    expect(text).toContain("My name is: Sara");
    expect(text).toContain("I need: Online store");
    expect(text).not.toContain("Budget");
  });

  it("every project has screens, and every screen file exists", () => {
    for (const p of PROJECTS) {
      const shots = SHOTS[p.id] ?? [];
      expect(shots.some((s) => !s.phone), p.id).toBe(true);
      for (const s of shots) {
        expect(existsSync(`public/${s.src}.webp`), s.src).toBe(true);
        expect(existsSync(`public/${s.src}-t.webp`), s.src).toBe(true);
        expect(s.caption.ar && s.caption.en).toBeTruthy();
      }
    }
    expect(TOTAL_TESTS).toBe(PROJECTS.reduce((s, p) => s + p.tests, 0));
  });

  it("every daily build has a published demo and covers, newest first", () => {
    for (const { slug } of LAB) {
      for (const f of ["index.html", "cover-en.webp", "cover-ar.webp"]) expect(existsSync(`public/lab/${slug}/${f}`), `${slug}/${f}`).toBe(true);
    }
    const dates = LAB.map((l) => l.date);
    expect(dates).toEqual([...dates].sort().reverse());
  });
});
