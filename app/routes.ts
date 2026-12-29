import { type RouteConfig, index, layout, prefix, route } from "@react-router/dev/routes";
import { DEFAULT_LOCALE, LOCALES, type Locale } from "./lib/i18n/locale";

function siteRoutes(locale: Locale) {
  const id = (name: string) => ({ id: `${locale}/${name}` });

  return layout("routes/site-layout.tsx", id("site-layout"), [
    index("routes/home.tsx", id("home")),
    route("projects", "routes/projects.tsx", id("projects")),
    route("projects/:slug", "routes/project.tsx", id("project")),
    route("*", "routes/not-found.tsx", id("not-found")),
  ]);
}

export default [
  ...LOCALES.flatMap(({ id }) =>
    id === DEFAULT_LOCALE ? [siteRoutes(id)] : prefix(id, [siteRoutes(id)]),
  ),
  route("admin", "routes/admin.tsx"),
] satisfies RouteConfig;
