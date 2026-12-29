import { z } from "zod";

export const PROJECT_CATEGORIES = [
  { id: "game", label: "Game", pluralLabel: "Games" },
  { id: "plugin", label: "Plugin", pluralLabel: "Plugins" },
  { id: "project", label: "Project", pluralLabel: "Projects" },
  { id: "tool", label: "Tool", pluralLabel: "Tools" },
] as const;

export const PROJECT_STATUSES = [
  { id: "released", label: "Released" },
  { id: "in-development", label: "In development" },
  { id: "prototype", label: "Prototype" },
  { id: "archived", label: "Completed study" },
] as const;

export const PLATFORMS = [
  { id: "pc", label: "PC" },
  { id: "ps5", label: "PlayStation 5" },
  { id: "ps4", label: "PlayStation 4" },
  { id: "xbox-series", label: "Xbox Series X|S" },
  { id: "xbox-one", label: "Xbox One" },
  { id: "switch-2", label: "Nintendo Switch 2" },
  { id: "switch", label: "Nintendo Switch" },
  { id: "android", label: "Android" },
  { id: "ios", label: "iOS" },
  { id: "web", label: "Web" },
] as const;

export const LINK_KINDS = [
  { id: "github", label: "Source code" },
  { id: "store", label: "Store page" },
  { id: "docs", label: "Documentation" },
  { id: "download", label: "Download" },
  { id: "website", label: "Website" },
  { id: "video", label: "Video" },
] as const;

export const MEDIA_TYPES = [
  { id: "image", label: "Image" },
  { id: "video", label: "Video" },
] as const;

type Option = { readonly id: string; readonly label: string };

function idsOf<const T extends readonly Option[]>(options: T) {
  return options.map((option) => option.id) as [T[number]["id"], ...T[number]["id"][]];
}

const EXTERNAL_URL = /^https?:\/\/\S+$/;
const PUBLIC_PATH = /^(?![/\\]|\.{1,2}\/)[^\s:?#]+\.[a-z0-9]+$/i;

const externalUrlSchema = z.string().regex(EXTERNAL_URL, "Use a full http(s) URL");

/** Path relative to `public/` (e.g. `images/cover.webp`) or a full external URL. */
const assetSchema = z
  .string()
  .refine((value) => EXTERNAL_URL.test(value) || PUBLIC_PATH.test(value), {
    message: "Use a path relative to public/ or a full http(s) URL",
  });

export const imageSchema = z.object({
  src: assetSchema,
  alt: z.string().default(""),
});

export const mediaSchema = z.object({
  type: z.enum(idsOf(MEDIA_TYPES)),
  src: assetSchema,
  poster: assetSchema.optional(),
  alt: z.string().default(""),
  caption: z.string().default(""),
});

export const linkSchema = z.object({
  kind: z.enum(idsOf(LINK_KINDS)),
  label: z.string().default(""),
  url: externalUrlSchema,
});

export const codeSnippetSchema = z.object({
  title: z.string(),
  language: z.string(),
  code: z.string(),
});

/** Short silent loop that plays behind text. */
export const clipSchema = z.object({
  src: assetSchema,
  /** Smaller file for phones. */
  mobileSrc: assetSchema.optional(),
  poster: assetSchema,
});

export const highlightSchema = z.object({
  title: z.string().min(1),
  text: z.string().default(""),
  /** `src` of the entries of `media` shown with it. */
  media: z.array(assetSchema).default([]),
});

export const projectSchema = z.object({
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers and hyphens"),
  title: z.string().min(1),
  category: z.enum(idsOf(PROJECT_CATEGORIES)),
  status: z.enum(idsOf(PROJECT_STATUSES)),
  summary: z.string().default(""),
  lead: z.string().default(""),
  description: z.string().default(""),
  period: z.string().default(""),
  role: z.string().default(""),
  team: z.string().default(""),
  engine: z.string().default(""),
  languages: z.array(z.string()).default([]),
  technologies: z.array(z.string()).default([]),
  platforms: z.array(z.enum(idsOf(PLATFORMS))).default([]),
  features: z.array(z.string()).default([]),
  highlights: z.array(highlightSchema).default([]),
  cover: imageSchema.optional(),
  clip: clipSchema.optional(),
  backdrop: imageSchema.optional(),
  media: z.array(mediaSchema).default([]),
  links: z.array(linkSchema).default([]),
  callToAction: z.string().default(""),
  codeSnippets: z.array(codeSnippetSchema).default([]),
  featured: z.boolean().default(false),
  draft: z.boolean().default(false),
  order: z.number().default(100),
});

export type Project = z.infer<typeof projectSchema>;
export type ProjectInput = z.input<typeof projectSchema>;
export type ProjectCategory = Project["category"];
export type ProjectStatus = Project["status"];
export type ProjectMedia = z.infer<typeof mediaSchema>;
export type ProjectLink = z.infer<typeof linkSchema>;
export type ProjectImage = z.infer<typeof imageSchema>;
export type ProjectClip = z.infer<typeof clipSchema>;
export type ProjectHighlight = z.infer<typeof highlightSchema>;
export type CodeSnippet = z.infer<typeof codeSnippetSchema>;
export type Platform = Project["platforms"][number];
export type LinkKind = ProjectLink["kind"];

export function labelOf<const T extends readonly Option[]>(options: T, id: T[number]["id"]): string {
  return options.find((option) => option.id === id)?.label ?? id;
}
