import { DEFAULT_LOCALE, type Locale } from "~/lib/i18n/locale";
import { createTranslate, type Dictionary, type Translate } from "~/lib/i18n/translate";
import type { Project } from "./project-schema";

/** `../../content/<locale>/site.json`, `terms.json` and `projects/<slug>.json`. */
const files = import.meta.glob<Dictionary>("../../content/*/{site,terms,projects/*}.json", {
  eager: true,
  import: "default",
});

const keepOriginal: Translate = (text) => text;

function dictionary(locale: Locale, name: string): Dictionary {
  return files[`../../content/${locale}/${name}.json`] ?? {};
}

export function siteTranslate(locale: Locale): Translate {
  return locale === DEFAULT_LOCALE ? keepOriginal : createTranslate(dictionary(locale, "site"));
}

function projectTranslate(locale: Locale, slug: string): Translate {
  return createTranslate(dictionary(locale, `projects/${slug}`), dictionary(locale, "terms"));
}

export function translateProject(project: Project, locale: Locale): Project {
  if (locale === DEFAULT_LOCALE) return project;

  const t = projectTranslate(locale, project.slug);
  return {
    ...project,
    title: t(project.title),
    summary: t(project.summary),
    lead: t(project.lead),
    description: project.description.split(/\n{2,}/).map(t).join("\n\n"),
    role: t(project.role),
    team: t(project.team),
    engine: t(project.engine),
    technologies: project.technologies.map(t),
    features: project.features.map(t),
    backdrop: project.backdrop && { ...project.backdrop, alt: t(project.backdrop.alt) },
    highlights: project.highlights.map((item) => ({ ...item, title: t(item.title), text: t(item.text) })),
    cover: project.cover && { ...project.cover, alt: t(project.cover.alt) },
    media: project.media.map((item) => ({ ...item, alt: t(item.alt), caption: t(item.caption) })),
    links: project.links.map((link) => ({ ...link, label: t(link.label) })),
    callToAction: t(project.callToAction),
  };
}
