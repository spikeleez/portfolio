import { copyFileSync, cpSync, existsSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { join } from "node:path";
import type { Config } from "@react-router/dev/config";
import { LOCALES, localizePath } from "./app/lib/i18n/locale";

const PROJECTS_DIR = new URL("./app/content/projects/", import.meta.url);

function getProjectPaths(): string[] {
  return readdirSync(PROJECTS_DIR)
    .filter((file) => file.endsWith(".json"))
    .map((file) => JSON.parse(readFileSync(new URL(file, PROJECTS_DIR), "utf-8")))
    .filter((project) => !project.draft)
    .map((project) => `/projects/${project.slug}`);
}

function getPrerenderedPaths(): string[] {
  const pages = ["/", "/projects", ...getProjectPaths()];
  return [...LOCALES.flatMap(({ id }) => pages.map((page) => localizePath(page, id))), "/admin"];
}

const BASENAME = process.env.VITE_BASE || "/";

/**
 * GitHub Pages already serves the artifact under the basename, so pages prerendered into
 * `<basename>/` move to the root, and the SPA fallback becomes the 404 page.
 */
function prepareForGitHubPages(clientDir: string): void {
  const prerenderedDir = join(clientDir, BASENAME);
  if (BASENAME !== "/" && existsSync(prerenderedDir)) {
    cpSync(prerenderedDir, clientDir, { recursive: true });
    rmSync(prerenderedDir, { recursive: true });
  }

  copyFileSync(join(clientDir, "__spa-fallback.html"), join(clientDir, "404.html"));
}

export default {
  ssr: false,
  basename: BASENAME,
  prerender: getPrerenderedPaths,
  buildEnd: ({ reactRouterConfig }) =>
    prepareForGitHubPages(join(reactRouterConfig.buildDirectory, "client")),
} satisfies Config;
