import { SITE_URL } from "~/config";
import { getSiteContent } from "~/lib/content/site";
import { LOCALES, localeOf, localizePath, neutralPath } from "~/lib/i18n/locale";

interface PageMeta {
  /** Address of the page, which also decides its language. */
  pathname: string;
  title?: string;
  description?: string;
  /** Path relative to `public/` or a full URL, shown when the page is shared. */
  image?: string;
}

function absoluteUrl(path: string): string {
  return new URL(path.replace(/^\//, ""), SITE_URL).href;
}

export function pageMeta({ pathname, title, description, image = "og.jpg" }: PageMeta) {
  const { site } = getSiteContent(localeOf(pathname));
  const fullTitle = title ? `${title} | ${site.name}` : `${site.name} | ${site.role}`;
  const summary = description || site.description;
  const path = neutralPath(pathname);

  return [
    { title: fullTitle },
    { name: "description", content: summary },
    { property: "og:title", content: fullTitle },
    { property: "og:description", content: summary },
    { property: "og:type", content: "website" },
    { property: "og:image", content: absoluteUrl(image) },
    { name: "twitter:card", content: "summary_large_image" },
    ...LOCALES.map(({ id, htmlLang }) => ({
      tagName: "link" as const,
      rel: "alternate",
      hrefLang: htmlLang,
      href: absoluteUrl(localizePath(path, id)),
    })),
  ];
}
