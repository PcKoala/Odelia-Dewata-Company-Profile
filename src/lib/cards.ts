import type { ProjectCard } from "@/components/ProjectGrid";
import { projects } from "./projects";

// Only the fields the grid needs are sent to the browser.
export function projectCards(): ProjectCard[] {
  return projects.map(({ slug, name, type, location, year, cover }) => ({ slug, name, type, location, year, cover }));
}
