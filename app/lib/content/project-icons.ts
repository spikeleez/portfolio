import type { IconName } from "~/components/ui/Icon";
import type { Platform, ProjectCategory } from "./project-schema";

export const categoryIcons: Record<ProjectCategory, IconName> = {
  game: "game",
  plugin: "plugin",
  project: "project",
  tool: "tools",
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
