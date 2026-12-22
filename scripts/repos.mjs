// Refreshes src/repos.json from GitHub. Runs on every deploy; if GitHub can't be reached the saved list is kept.
import { readFileSync, writeFileSync } from "node:fs";

const { contact } = JSON.parse(readFileSync("src/profile.json", "utf8"));
const user = contact.github.replace(/\/$/, "").split("/").pop();
const headers = { accept: "application/vnd.github+json", "user-agent": "portfolio-build" };
if (process.env.GH_TOKEN) headers.authorization = `Bearer ${process.env.GH_TOKEN}`;

const res = await fetch(`https://api.github.com/users/${user}/repos?per_page=100&sort=pushed&type=owner`, { headers });
if (!res.ok) {
  console.warn(`GitHub answered ${res.status}; keeping the saved list.`);
  process.exit(0);
}
const repos = (await res.json())
  .filter((r) => !r.private && !r.fork && !r.archived && r.name.toLowerCase() !== user.toLowerCase())
  .map((r) => ({ name: r.name, language: r.language, description: r.description, homepage: /^https:\/\//.test(r.homepage ?? "") ? r.homepage : null, pushed: r.pushed_at.slice(0, 10) }));
if (repos.length > 0) writeFileSync("src/repos.json", `${JSON.stringify(repos, null, 2)}\n`);
console.log(`${repos.length} public repositories.`);
