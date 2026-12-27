import { projectSchema, type Project, type ProjectCategory } from "./project-schema";

const modules = import.meta.glob<unknown>("../../content/projects/*.json", {
  eager: true,
  import: "default",
});

function parseProject(path: string, data: unknown): Project {
  const result = projectSchema.safeParse(data);
  if (!result.success) {
    const issues = result.error.issues
      .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
      .join("; ");
    throw new Error(`Invalid project in ${path}: ${issues}`);
  }

  const fileName = path.split("/").pop()?.replace(/\.json$/, "");
  if (fileName !== result.data.slug) {
    throw new Error(`Project slug "${result.data.slug}" must match its file name (${path})`);
  }

  return result.data;
}

const projects = Object.entries(modules)
  .map(([path, data]) => parseProject(path, data))
  .filter((project) => !project.draft)
  .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));

export function getProjects(): Project[] {
  return projects;
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((project) => project.featured);
}

export function getProjectsByCategory(category: ProjectCategory): Project[] {
  return projects.filter((project) => project.category === category);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
