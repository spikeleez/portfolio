import { SITE_URL } from "~/config";
import { site } from "~/lib/content/site";

interface PageMeta {
  title?: string;
  description?: string;
  /** Path relative to `public/` or a full URL, shown when the page is shared. */
  image?: string;
}

export function pageMeta({ title, description = site.description, image = "og.jpg" }: PageMeta = {}) {
  const fullTitle = title ? `${title} | ${site.name}` : `${site.name} | ${site.role}`;

  return [
    { title: fullTitle },
    { name: "description", content: description },
    { property: "og:title", content: fullTitle },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:image", content: new URL(image, SITE_URL).href },
    { name: "twitter:card", content: "summary_large_image" },
  ];
}
