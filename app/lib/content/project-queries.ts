import {
  PROJECT_CATEGORIES,
  type Project,
  type ProjectCategory,
  type ProjectMedia,
} from "./project-schema";

export interface ProjectGroup {
  id: ProjectCategory;
  label: string;
  projects: Project[];
}

export function parseCategory(value: string | null): ProjectCategory | null {
  return PROJECT_CATEGORIES.find((category) => category.id === value)?.id ?? null;
}

export function countByCategory(projects: Project[]): Record<ProjectCategory, number> {
  const counts = Object.fromEntries(PROJECT_CATEGORIES.map(({ id }) => [id, 0])) as Record<ProjectCategory, number>;
  projects.forEach((project) => counts[project.category]++);
  return counts;
}

/** Every word of the query must appear somewhere in the project's name, summary or stack. */
export function matchesQuery(project: Project, query: string): boolean {
  const searchable = [
    project.title,
    project.summary,
    project.engine,
    ...project.languages,
    ...project.technologies,
  ]
    .join(" ")
    .toLowerCase();

  return query
    .toLowerCase()
    .split(/\s+/)
    .every((word) => searchable.includes(word));
}

/** Groups projects in the order of `PROJECT_CATEGORIES`, leaving out empty groups. */
export function groupByCategory(projects: Project[]): ProjectGroup[] {
  return PROJECT_CATEGORIES.map(({ id, pluralLabel }) => ({
    id,
    label: pluralLabel,
    projects: projects.filter((project) => project.category === id),
  })).filter((group) => group.projects.length > 0);
}

export function getRelatedProjects(project: Project, projects: Project[], limit: number): Project[] {
  const others = projects.filter((other) => other.slug !== project.slug);
  const isSameCategory = (other: Project) => other.category === project.category;

  return [...others.filter(isSameCategory), ...others.filter((other) => !isSameCategory(other))].slice(0, limit);
}

/** The cover opens the gallery, unless a video does or the gallery already shows it. */
export function getGalleryItems({ cover, media }: Project): ProjectMedia[] {
  const isCoverShown = media.some((item) => item.src === cover?.src);
  if (!cover || isCoverShown || media[0]?.type === "video") return media;

  return [{ type: "image", src: cover.src, alt: cover.alt, caption: "" }, ...media];
}
