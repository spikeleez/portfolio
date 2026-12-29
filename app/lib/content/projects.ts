import { DEFAULT_LOCALE, type Locale } from "~/lib/i18n/locale";
import { projectSchema, type Project } from "./project-schema";
import { translateProject } from "./translations";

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

const projectsByLocale = new Map<Locale, Project[]>();

export function getProjects(locale: Locale = DEFAULT_LOCALE): Project[] {
  let localized = projectsByLocale.get(locale);
  if (!localized) {
    localized = projects.map((project) => translateProject(project, locale));
    projectsByLocale.set(locale, localized);
  }
  return localized;
}

export function getFeaturedProjects(locale?: Locale): Project[] {
  return getProjects(locale).filter((project) => project.featured);
}

export function getProjectBySlug(slug: string, locale?: Locale): Project | undefined {
  return getProjects(locale).find((project) => project.slug === slug);
}
