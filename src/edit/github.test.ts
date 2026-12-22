import { afterEach, describe, expect, it, vi } from "vitest";
import { PROFILE, type Profile } from "../profile";
import { publish, PublishError, toBase64 } from "./github";

const b64 = (o: unknown) => toBase64(new TextEncoder().encode(JSON.stringify(o)));
const OLD: Profile = { ...PROFILE, rev: 5, photo: "profile/photo-5.jpg" };

function github(live: Profile, status: Record<string, number> = {}) {
  const calls: { method: string; path: string; body: Record<string, unknown>; key: string }[] = [];
  vi.stubGlobal("fetch", vi.fn(async (url: string, init: RequestInit) => {
    const path = url.replace("https://api.github.com/repos/AnasAbuNahel/portfolio", "");
    const method = init.method ?? "GET";
    calls.push({ method, path, body: init.body ? JSON.parse(init.body as string) : {}, key: (init.headers as Record<string, string>).authorization });
    const code = status[`${method} ${path}`] ?? 200;
    const out = path.startsWith("/contents") ? { content: b64(live) } : path.startsWith("/git/ref/") ? { object: { sha: "head" } } : path === "/git/commits/head" ? { tree: { sha: "tree0" } } : { sha: `s${calls.length}` };
    return new Response(JSON.stringify(out), { status: code });
  }));
  return calls;
}
const reason = (p: Promise<unknown>) => p.then(() => "none", (e: PublishError) => e.reason);
afterEach(() => vi.unstubAllGlobals());

describe("publishing from the editor", () => {
  it("makes one commit with the profile, the new photo and the CV, and removes the old photo", async () => {
    const calls = github(OLD);
    const done = await publish("k", { profile: { ...OLD, name: { ar: "أنس", en: "Anas" } }, baseRev: 5, photo: "AAAA", cv: "BBBB" }, 9);
    expect(done).toMatchObject({ rev: 9, photo: "profile/photo-9.jpg" });
    const tree = calls.find((c) => c.path === "/git/trees")!.body as { base_tree: string; tree: { path: string; sha: string | null }[] };
    expect(tree.base_tree).toBe("tree0");
    expect(tree.tree.map((t) => [t.path, t.sha === null])).toEqual([
      ["src/profile.json", false], ["public/profile/photo-9.jpg", false], ["public/AnasAbuNahel_CV_FullStack_2026.pdf", false], ["public/profile/photo-5.jpg", true],
    ]);
    const saved = calls.find((c) => c.path === "/git/blobs")!.body.content as string;
    expect(new TextDecoder().decode(Uint8Array.from(atob(saved), (c) => c.charCodeAt(0)))).toContain("أنس");
    const last = calls[calls.length - 1];
    expect(last).toMatchObject({ method: "PATCH", path: "/git/refs/heads/main", body: { force: false }, key: "Bearer k" });
  });

  it("leaves an unchanged photo alone", async () => {
    const calls = github(OLD);
    await publish("k", { profile: OLD, baseRev: 5 }, 9);
    expect((calls.find((c) => c.path === "/git/trees")!.body.tree as unknown[]).length).toBe(1);
  });

  it("stops without writing when the site changed since the edits began", async () => {
    const calls = github({ ...OLD, rev: 6 });
    expect(await reason(publish("k", { profile: OLD, baseRev: 5 }))).toBe("changed");
    expect(calls.every((c) => c.method === "GET")).toBe(true);
  });

  it("explains what went wrong", async () => {
    const run = (s: Record<string, number>) => { github(OLD, s); return reason(publish("k", { profile: OLD, baseRev: 5 })); };
    expect(await run({ "GET /git/ref/heads/main": 401 })).toBe("key");
    expect(await run({ "POST /git/blobs": 403 })).toBe("access");
    expect(await run({ "PATCH /git/refs/heads/main": 422 })).toBe("changed");
    vi.stubGlobal("fetch", vi.fn(async () => { throw new TypeError("offline"); }));
    expect(await reason(publish("k", { profile: OLD, baseRev: 5 }))).toBe("offline");
  });
});
