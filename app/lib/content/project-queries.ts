import {
  PROJECT_CATEGORIES,
  type Project,
  type ProjectCategory,
  type ProjectHighlight,
  type ProjectMedia,
} from "./project-schema";

export interface ProjectGroup {
  id: ProjectCategory;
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
  return PROJECT_CATEGORIES.map(({ id }) => ({
    id,
    projects: projects.filter((project) => project.category === id),
  })).filter((group) => group.projects.length > 0);
}

/** Projects to see after `project`: the ones of its category first, each group starting from the next in the list. */
export function getRelatedProjects(project: Project, projects: Project[], limit: number): Project[] {
  const index = projects.findIndex((other) => other.slug === project.slug);
  const others = [...projects.slice(index + 1), ...projects.slice(0, index)];
  const isSameCategory = (other: Project) => other.category === project.category;

  return [...others.filter(isSameCategory), ...others.filter((other) => !isSameCategory(other))].slice(0, limit);
}

/** Media of a highlight, in its order. Files that left the project are skipped. */
export function getHighlightMedia({ media }: Project, highlight: ProjectHighlight): ProjectMedia[] {
  return highlight.media
    .map((src) => media.find((item) => item.src === src))
    .filter((item) => item !== undefined);
}

/** Whether the page of the project has anything between the overview and the details. */
export function hasShowcase(project: Project): boolean {
  return project.highlights.length > 0 || getGalleryItems(project).length > 0;
}

/** Everything no highlight shows. The cover stands in for projects without any media. */
export function getGalleryItems({ cover, media, highlights }: Project): ProjectMedia[] {
  if (cover && media.length === 0) return [{ type: "image", src: cover.src, alt: cover.alt, caption: "" }];

  const highlighted = new Set(highlights.flatMap((highlight) => highlight.media));
  return media.filter((item) => !highlighted.has(item.src));
}
