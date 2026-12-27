import { site } from "~/lib/content/site";

interface PageMeta {
  title?: string;
  description?: string;
}

export function pageMeta({ title, description = site.description }: PageMeta = {}) {
  const fullTitle = title ? `${title} | ${site.name}` : `${site.name} | ${site.role}`;

  return [
    { title: fullTitle },
    { name: "description", content: description },
    { property: "og:title", content: fullTitle },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
  ];
}
