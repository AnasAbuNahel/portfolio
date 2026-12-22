import { describe, expect, it } from "vitest";
import { LAB } from "./lab";
import { SHOTS } from "./shots";
import { existsSync } from "node:fs";
import { PROJECTS, shownProjects, T, whatsappLink } from "./content";
import { problems, PROFILE, type Profile } from "./profile";
import demos from "../scripts/demo/projects.json";
import repos from "./repos.json";

describe("content", () => {
  it("has matching Arabic and English copy for every section", () => {
    const keys = (o: object) => Object.keys(o).sort();
    expect(keys(T.ar)).toEqual(keys(T.en));
    expect(T.ar.process.length).toBe(T.en.process.length);
    for (const p of PROJECTS) expect(p.highlights.ar.length).toBe(p.highlights.en.length);
  });

  it("builds a WhatsApp link with the brief prefilled", () => {
    const url = whatsappLink("en", PROFILE, { name: "Sara", need: "Online store", budget: "", details: "Ship in May" });
    expect(url.startsWith(`https://wa.me/${PROFILE.contact.whatsapp}?text=`)).toBe(true);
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
  });

  it("every daily build has a published demo and covers, newest first", () => {
    for (const { slug } of LAB) {
      for (const f of ["index.html", "cover-en.webp", "cover-ar.webp"]) expect(existsSync(`public/lab/${slug}/${f}`), `${slug}/${f}`).toBe(true);
    }
    const dates = LAB.map((l) => l.date);
    expect(dates).toEqual([...dates].sort().reverse());
  });

  it("the published profile is valid and its photo exists", () => {
    expect(problems(PROFILE)).toEqual([]);
    if (PROFILE.photo) expect(existsSync(`public/${PROFILE.photo}`)).toBe(true);
    expect(PROFILE.projects.every((id) => PROJECTS.some((p) => p.id === id))).toBe(true);
  });

  it("finds bad edits, including unsafe links", () => {
    const bad: Profile = { ...PROFILE, name: { ar: " ", en: "A" }, photo: "../x.jpg", contact: { ...PROFILE.contact, linkedin: "javascript:alert(1)", whatsapp: "05-66" }, projects: [] };
    expect(problems(bad).map((p) => p.at).sort()).toEqual(["contact.linkedin", "contact.whatsapp", "name.ar", "photo", "projects"]);
  });

  it("shows the chosen projects in the chosen order", () => {
    expect(shownProjects({ ...PROFILE, projects: ["bookly", "aqari", "gone"] }).map((p) => p.id)).toEqual(["bookly", "aqari"]);
  });

  it("lists only well-formed repositories", () => {
    expect(repos.length).toBeGreaterThan(0);
    for (const r of repos) expect(r.name).toMatch(/^[\w.-]+$/);
  });

  it("every featured project can be tried, from its own repository", () => {
    expect(demos.map((d) => [d.id, d.dir]).sort()).toEqual(PROJECTS.map((p) => [p.id, p.repo]).sort());
    for (const d of demos) expect(d.commit).toMatch(/^[0-9a-f]{40}$/);
  });
});
