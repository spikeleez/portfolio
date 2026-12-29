import { hasShowcase } from "~/lib/content/project-queries";
import type { Project } from "~/lib/content/project-schema";
import { getProjectBySlug } from "~/lib/content/projects";
import type { Messages } from "~/lib/i18n/messages";

export interface NavigationItem {
  label: string;
  /** Neutral path, or a section of the current page when it starts with `#`. */
  to: string;
}

const PROJECT_PAGE = /^\/projects\/([^/]+)$/;

function projectAt(path: string): Project | undefined {
  const slug = PROJECT_PAGE.exec(path)?.[1];
  return slug ? getProjectBySlug(slug) : undefined;
}

export function isProjectPage(path: string): boolean {
  return projectAt(path) !== undefined;
}

/** Pages that open with full-bleed media, which the header sits on top of. */
export function hasImmersiveOpening(path: string): boolean {
  return path === "/" || isProjectPage(path);
}

/** A project page lists its own sections, after the way back to the other projects. */
export function getNavigation(path: string, { navigation }: Messages): NavigationItem[] {
  const project = projectAt(path);
  if (project) {
    return [
      { label: navigation.projects, to: "/projects" },
      { label: navigation.overview, to: "#overview" },
      ...(hasShowcase(project) ? [{ label: navigation.highlights, to: "#highlights" }] : []),
      { label: navigation.details, to: "#details" },
    ];
  }

  return [
    { label: navigation.projects, to: "/projects" },
    { label: navigation.about, to: "/#about" },
    { label: navigation.skills, to: "/#skills" },
    { label: navigation.journey, to: "/#journey" },
    { label: navigation.contact, to: "/#contact" },
  ];
}
