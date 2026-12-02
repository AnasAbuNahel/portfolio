import { describe, expect, it } from "vitest";
import { responseBody } from "./response";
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

  it("console response lists the real repo", () => {
    const body = JSON.parse(responseBody(PROJECTS[0]));
    expect(body.repo).toBe("github.com/AnasAbuNahel/shopcraft-ecommerce");
    expect(TOTAL_TESTS).toBe(PROJECTS.reduce((s, p) => s + p.tests, 0));
  });
});
