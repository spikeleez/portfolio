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
  ps5: "playstation",
  ps4: "playstation",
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
  [/^rust$/i, "rust"],
  [/typescript/i, "typescript"],
  [/steam/i, "steam"],
  [/github/i, "github"],
  [/\bgit\b/i, "git"],
  [/\bsvn\b|subversion/i, "svn"],
  [/combat/i, "combat"],
  [/automation/i, "blueprint"],
  [/ability|\bgas\b/i, "gameplay"],
  [/\bservers?\b/i, "server"],
  [/replicat|multiplayer|network|prediction|co-op/i, "network"],
  [/\bai\b|behavior|query system|state ?tree/i, "ai"],
  [/\bui\b|common ?ui|umg|slate|widget/i, "layers"],
  [/optimi[sz]ation|performance/i, "performance"],
  [/modular|features|inventory|data/i, "modules"],
  [/tool/i, "tools"],
];

/** Picks an icon for a free-text language, engine, technology or skill. */
export function technologyIcon(name: string): IconName {
  return technologyIcons.find(([pattern]) => pattern.test(name))?.[1] ?? "code";
}
