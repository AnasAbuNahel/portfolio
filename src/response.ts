import type { Project } from "./content";

const JSON_INDENT = 2;
const STACK_PREVIEW = 4;

export function responseBody(p: Project): string {
  return JSON.stringify(
    {
      project: p.name,
      type: p.kind.en,
      stack: p.stack.slice(0, STACK_PREVIEW),
      tests: p.tests,
      repo: `github.com/AnasAbuNahel/${p.repo}`,
    },
    null,
    JSON_INDENT,
  );
}
