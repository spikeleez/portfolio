import type { Project } from "~/lib/content/project-schema";
import { prepareMedia, type MediaKind, type PreparedMedia } from "../media/prepareMedia";
import { listSources, mediaSource } from "./projectStore";
import { slugify } from "./slug";

interface PendingUpload extends PreparedMedia {
  fileName: string;
}

const HASH_LENGTH = 8;

/**
 * Files picked in the form but not published yet. The form refers to them by object URL,
 * which previews like any other source and is swapped for the final path on save.
 */
export class PendingUploads {
  readonly #uploads = new Map<string, PendingUpload>();

  async add(file: File, kind: MediaKind): Promise<string> {
    const prepared = await prepareMedia(file, kind);
    const baseName = slugify(file.name.replace(/\.[^.]+$/, "")) || kind;
    const hash = await contentHash(prepared.blob);
    const url = URL.createObjectURL(prepared.blob);
    this.#uploads.set(url, {
      ...prepared,
      fileName: `${baseName}-${hash}.${prepared.extension}`,
    });
    return url;
  }

  resolve(project: Project): Project {
    const toSource = (source: string): string => {
      const upload = this.#uploads.get(source);
      return upload ? mediaSource(project.slug, upload.fileName) : source;
    };
    return {
      ...project,
      cover: project.cover && { ...project.cover, src: toSource(project.cover.src) },
      media: project.media.map((media) => ({
        ...media,
        src: toSource(media.src),
        ...(media.poster ? { poster: toSource(media.poster) } : {}),
      })),
    };
  }

  /** Files referenced by an already resolved project. */
  filesFor(project: Project): { src: string; blob: Blob }[] {
    const sources = new Set(listSources(project));
    const files = new Map<string, Blob>();
    for (const upload of this.#uploads.values()) {
      const src = mediaSource(project.slug, upload.fileName);
      if (sources.has(src)) files.set(src, upload.blob);
    }
    return [...files].map(([src, blob]) => ({ src, blob }));
  }

  dispose(): void {
    for (const url of this.#uploads.keys()) URL.revokeObjectURL(url);
    this.#uploads.clear();
  }
}

async function contentHash(blob: Blob): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", await blob.arrayBuffer());
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0"))
    .join("")
    .slice(0, HASH_LENGTH);
}
