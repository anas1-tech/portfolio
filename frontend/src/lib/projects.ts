import type { Project } from "@/types/api";

/** Every distinct technology across projects, in first-seen order. */
export function collectTechs(projects: Project[]): string[] {
  return [...new Set(projects.flatMap((p) => p.techs))];
}

export function filterByTech(projects: Project[], tech: string | null): Project[] {
  return tech ? projects.filter((p) => p.techs.includes(tech)) : projects;
}

// Screenshots shipped with the site, matched by repository or live address. They live in the build rather
// than in the database because the API host keeps no disk between deploys. An image uploaded in the admin wins.
const shot = (file: string) => new URL(`../assets/projects/${file}`, import.meta.url).href;
const BUNDLED: Record<string, string> = {
  "https://github.com/anas1-tech/manas": shot("manas.webp"),
  "https://github.com/anas1-tech/portfolio": shot("portfolio.webp"),
  "https://github.com/anas1-tech/Rahal_Project": shot("rahal.webp"),
  "https://hijaz-falcons.com": shot("hijaz-falcons.webp"),
  "https://albarnawi-financial.onrender.com/login": shot("albarnawi-financial.webp"),
};

const clean = (link: string) => link.replace(/\/+$/, "");

export function projectImage(p: Project): string | null {
  return p.image || BUNDLED[clean(p.repo)] || BUNDLED[clean(p.url)] || null;
}
