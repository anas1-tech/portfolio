import { describe, expect, it } from "vitest";
import { projectsFixture } from "@/test/fixtures";
import { collectTechs, filterByTech, projectImage } from "./projects";

describe("collectTechs", () => {
  it("lists each technology once, in first-seen order", () => {
    expect(collectTechs(projectsFixture)).toEqual(["React", "Django", "Vite", "Python"]);
  });

  it("handles no projects", () => {
    expect(collectTechs([])).toEqual([]);
  });
});

describe("filterByTech", () => {
  it("returns everything when no filter is set", () => {
    expect(filterByTech(projectsFixture, null)).toHaveLength(3);
  });

  it("keeps only projects that use the technology", () => {
    expect(filterByTech(projectsFixture, "React").map((p) => p.id)).toEqual([1, 2]);
    expect(filterByTech(projectsFixture, "Python").map((p) => p.id)).toEqual([3]);
  });

  it("returns nothing for an unknown technology", () => {
    expect(filterByTech(projectsFixture, "Cobol")).toEqual([]);
  });
});

describe("projectImage", () => {
  const base = { id: 1, title_ar: "", title_en: "", desc_ar: "", desc_en: "", techs: [], url: "" };

  it("prefers an uploaded image", () => {
    expect(projectImage({ ...base, image: "/media/x.png", repo: "https://github.com/anas1-tech/manas" })).toBe("/media/x.png");
  });

  it("falls back to the bundled screenshot for a known repository", () => {
    expect(projectImage({ ...base, image: null, repo: "https://github.com/anas1-tech/manas/" })).toMatch(/manas.*\.webp/);
  });

  it("matches a project without a repository by its live address", () => {
    expect(projectImage({ ...base, image: null, repo: "", url: "https://hijaz-falcons.com/" })).toMatch(/hijaz-falcons.*\.webp/);
  });

  it("returns null when there is nothing to show", () => {
    expect(projectImage({ ...base, image: null, repo: "https://github.com/someone/else" })).toBeNull();
  });
});
