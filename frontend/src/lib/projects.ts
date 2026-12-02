import type { Project } from "@/types/api";

/** Every distinct technology across projects, in first-seen order. */
export function collectTechs(projects: Project[]): string[] {
  return [...new Set(projects.flatMap((p) => p.techs))];
}

export function filterByTech(projects: Project[], tech: string | null): Project[] {
  return tech ? projects.filter((p) => p.techs.includes(tech)) : projects;
}

// Screenshots shipped with the site, matched by repository. They live in the build rather than in the
// database because the API host keeps no disk between deploys. An image uploaded in the admin wins.
const BUNDLED: Record<string, string> = {
  "https://github.com/anas1-tech/manas": new URL("../assets/projects/manas.webp", import.meta.url).href,
  "https://github.com/anas1-tech/portfolio": new URL("../assets/projects/portfolio.webp", import.meta.url).href,
};

export function projectImage(p: Project): string | null {
  return p.image || BUNDLED[p.repo.replace(/\/+$/, "")] || null;
}
