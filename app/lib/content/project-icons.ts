import type { IconName } from "~/components/ui/Icon";
import type { LinkKind, Platform, ProjectCategory, ProjectStatus } from "./project-schema";

export const categoryIcons: Record<ProjectCategory, IconName> = {
  game: "game",
  plugin: "plugin",
  project: "project",
  tool: "tools",
};

export const statusIcons: Record<ProjectStatus, IconName> = {
  released: "released",
  "in-development": "in-development",
  prototype: "prototype",
  archived: "archive",
};

export const platformIcons: Record<Platform, IconName> = {
  pc: "windows",
  ps5: "ps5",
  ps4: "ps4",
  "xbox-series": "xbox",
  "xbox-one": "xbox",
  "switch-2": "switch",
  switch: "switch",
  android: "android",
  ios: "apple",
  web: "website",
};

export const linkIcons: Record<LinkKind, IconName> = {
  github: "github",
  store: "store",
  docs: "docs",
  download: "download",
  website: "website",
  video: "video",
};

const technologyIcons: [pattern: RegExp, icon: IconName][] = [
  [/^c\+\+$/i, "cpp"],
  [/blueprint/i, "blueprint"],
  [/unreal/i, "unreal"],
  [/game ?maker|gml/i, "gamemaker"],
  [/twinmotion/i, "twinmotion"],
  [/python/i, "python"],
  [/github/i, "github"],
  [/\bgit\b/i, "git"],
  [/\bsvn\b|subversion/i, "svn"],
  [/ability|\bgas\b/i, "gameplay"],
  [/server/i, "server"],
  [/replicat|multiplayer|network|prediction/i, "network"],
  [/\bai\b|behavior|query system|state ?tree/i, "ai"],
  [/\bui\b|umg|widget/i, "layers"],
  [/optimi[sz]ation|performance/i, "performance"],
  [/modular|features|inventory/i, "modules"],
  [/tool/i, "tools"],
];

/** Picks an icon for a free-text language, engine, technology or skill. */
export function technologyIcon(name: string): IconName {
  return technologyIcons.find(([pattern]) => pattern.test(name))?.[1] ?? "code";
}
