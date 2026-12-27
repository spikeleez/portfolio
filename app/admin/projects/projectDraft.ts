import { projectSchema, type Project, type ProjectMedia } from "~/lib/content/project-schema";

/** Field path, such as `links.0.url`, to the message shown next to it. */
export type FieldErrors = Record<string, string>;

export type DraftResult = { project: Project; errors: null } | { project: null; errors: FieldErrors };

const ORDER_STEP = 10;
const EMBEDDABLE_VIDEO =
  /^https?:\/\/(?:(?:www\.|m\.)?youtube(?:-nocookie)?\.com|youtu\.be|(?:www\.|player\.)?vimeo\.com)\//i;
const VIDEO_FILE = /\.(?:mp4|webm|ogg|mov)(?:\?.*)?$/i;

export function createDraft(existing: Project[]): Project {
  const lastOrder = Math.max(0, ...existing.map(({ order }) => order));
  return {
    ...projectSchema.parse({
      slug: "new",
      title: "New",
      category: "game",
      status: "in-development",
      order: lastOrder + ORDER_STEP,
    }),
    slug: "",
    title: "",
  };
}

export function validateDraft(draft: Project, takenSlugs: string[]): DraftResult {
  const errors: FieldErrors = {};

  const result = projectSchema.safeParse(tidy(draft));
  for (const issue of result.error?.issues ?? []) {
    errors[issue.path.join(".")] ??= describeIssue(String(issue.path.at(-1)));
  }
  if (takenSlugs.includes(draft.slug)) {
    errors.slug = "Já existe um projeto com este endereço. Mude o título ou o endereço.";
  }
  draft.media.forEach((media, index) => {
    if (!isPlayable(media)) {
      errors[`media.${index}.src`] ??=
        "Use um link do YouTube ou do Vimeo, ou o endereço direto de um arquivo MP4 ou WebM.";
    }
  });

  return result.success && Object.keys(errors).length === 0
    ? { project: result.data, errors: null }
    : { project: null, errors };
}

function isPlayable({ type, src }: ProjectMedia): boolean {
  return type === "image" || EMBEDDABLE_VIDEO.test(src) || VIDEO_FILE.test(src);
}

function tidy(draft: Project): Project {
  const trimAll = (values: string[]) => values.map((value) => value.trim()).filter(Boolean);
  return {
    ...draft,
    title: draft.title.trim(),
    summary: draft.summary.trim(),
    description: draft.description.trim(),
    features: trimAll(draft.features),
    links: draft.links.map((link) => ({ ...link, url: link.url.trim() })),
    media: draft.media.map((media) => ({ ...media, src: media.src.trim() })),
    codeSnippets: draft.codeSnippets.filter(({ code }) => code.trim()),
  };
}

function describeIssue(field: string): string {
  switch (field) {
    case "title":
      return "Dê um título ao projeto.";
    case "slug":
      return "Use só letras minúsculas, números e hífens.";
    case "url":
      return "Cole o endereço completo, começando com https://";
    case "src":
    case "poster":
      return "Escolha um arquivo ou cole um endereço completo, começando com https://";
    case "order":
      return "Use um número.";
    default:
      return "Este campo tem um valor inválido.";
  }
}
