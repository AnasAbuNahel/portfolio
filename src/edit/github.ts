import { PHOTO_PATH, type Profile } from "../profile";

const REPO = "AnasAbuNahel/portfolio";
const API = `https://api.github.com/repos/${REPO}`;
const PROFILE_PATH = "src/profile.json";
const CV_PATH = "public/AnasAbuNahel_CV_FullStack_2026.pdf";
const AUTHOR = { name: "Anas Abu Nahel", email: "anasabunahel8@gmail.com" };
const FILE = "100644";

/** Opens GitHub's own form with the name and permission filled in; the owner still chooses the repository. */
export const NEW_KEY_URL = `https://github.com/settings/personal-access-tokens/new?${new URLSearchParams({
  name: "Portfolio editor", description: "Publishes edits from my portfolio editor page.", target_name: REPO.split("/")[0], expires_in: "90", contents: "write",
})}`;
export const ACTIONS_URL = `https://github.com/${REPO}/actions`;

export type Failure = "key" | "access" | "changed" | "offline" | "github";
export class PublishError extends Error {
  constructor(public reason: Failure) { super(reason); }
}

const UNAUTHORIZED = 401;
const CONFLICT = [409, 422];
const NO_ACCESS = [403, 404];

async function call<R>(key: string, path: string, method = "GET", body?: unknown): Promise<R> {
  let res: Response;
  try {
    res = await fetch(`${API}${path}`, {
      method, cache: "no-store", body: body === undefined ? undefined : JSON.stringify(body),
      headers: { accept: "application/vnd.github+json", authorization: `Bearer ${key}` },
    });
  } catch {
    throw new PublishError("offline");
  }
  if (res.ok) return res.json() as Promise<R>;
  if (res.status === UNAUTHORIZED) throw new PublishError("key");
  if (NO_ACCESS.includes(res.status)) throw new PublishError("access");
  throw new PublishError(CONFLICT.includes(res.status) && method === "PATCH" ? "changed" : "github");
}

export function toBase64(bytes: Uint8Array): string {
  let s = "";
  for (const b of bytes) s += String.fromCharCode(b);
  return btoa(s);
}
const fromBase64 = (s: string): string => new TextDecoder().decode(Uint8Array.from(atob(s.replace(/\s/g, "")), (c) => c.charCodeAt(0)));

export interface Edits {
  profile: Profile;
  baseRev: number; // revision the edits started from
  photo?: string; // base64 JPEG
  cv?: string; // base64 PDF
}

/** Publishes everything as one commit on main. Never forces: if the site changed meanwhile, it stops. */
export async function publish(key: string, edits: Edits, now = Date.now()): Promise<Profile> {
  const head = await call<{ object: { sha: string } }>(key, "/git/ref/heads/main");
  const parent = head.object.sha;
  const [commit, file] = await Promise.all([
    call<{ tree: { sha: string } }>(key, `/git/commits/${parent}`),
    call<{ content: string }>(key, `/contents/${PROFILE_PATH}?ref=${parent}`),
  ]);
  const live = JSON.parse(fromBase64(file.content)) as Profile;
  if (live.rev !== edits.baseRev) throw new PublishError("changed");

  const profile: Profile = { ...edits.profile, rev: now, photo: edits.photo ? `profile/photo-${now}.jpg` : edits.profile.photo };
  const blob = async (content: string): Promise<string> => (await call<{ sha: string }>(key, "/git/blobs", "POST", { content, encoding: "base64" })).sha;
  const entry = (path: string, sha: string | null) => ({ path, mode: FILE, type: "blob", sha });

  const tree = [entry(PROFILE_PATH, await blob(toBase64(new TextEncoder().encode(`${JSON.stringify(profile, null, 2)}\n`))))];
  if (edits.photo) tree.push(entry(`public/${profile.photo}`, await blob(edits.photo)));
  if (edits.cv) tree.push(entry(CV_PATH, await blob(edits.cv)));
  if (live.photo !== profile.photo && PHOTO_PATH.test(live.photo)) tree.push(entry(`public/${live.photo}`, null)); // remove the old photo

  const next = await call<{ sha: string }>(key, "/git/trees", "POST", { base_tree: commit.tree.sha, tree });
  const made = await call<{ sha: string }>(key, "/git/commits", "POST", { message: "Update profile from the site editor", tree: next.sha, parents: [parent], author: AUTHOR });
  await call(key, "/git/refs/heads/main", "PATCH", { sha: made.sha, force: false });
  return profile;
}

/** The revision visitors are getting right now, read from the live page. */
export async function liveRev(): Promise<number> {
  const res = await fetch(`${import.meta.env.BASE_URL}?check=${Date.now()}`, { cache: "no-store" });
  return Number(/name="profile-rev" content="(\d+)"/.exec(await res.text())?.[1] ?? -1);
}
