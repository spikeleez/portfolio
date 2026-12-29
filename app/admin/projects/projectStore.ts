import { projectSchema, type Project } from "~/lib/content/project-schema";
import type { ContentRepository, RepositoryFile } from "../github/contentRepository";
import type { PendingUploads } from "./pendingUploads";

const PROJECTS_DIR = "app/content/projects/";
const PUBLIC_DIR = "public/";

export interface StoredProject {
  project: Project;
  file: RepositoryFile;
  raw: Record<string, unknown>;
}

export interface ProjectCollection {
  commitSha: string;
  projects: StoredProject[];
  /** Files that exist but do not match the schema, so they cannot be edited here. */
  invalidPaths: string[];
  mediaPaths: string[];
}

export class ProjectStore {
  readonly #repository: ContentRepository;

  constructor(repository: ContentRepository) {
    this.#repository = repository;
  }

  async load(commitSha?: string): Promise<ProjectCollection> {
    const snapshot = await this.#repository.snapshot(commitSha);
    const files = [...snapshot.files.values()].filter(
      ({ path }) => path.startsWith(PROJECTS_DIR) && path.endsWith(".json"),
    );
    const parsed = await Promise.all(
      files.map(async (file) => parseProject(file, await this.#repository.readText(file.sha))),
    );

    return {
      commitSha: snapshot.commitSha,
      projects: parsed
        .filter((entry) => entry !== null)
        .sort(
          (a, b) =>
            a.project.order - b.project.order || a.project.title.localeCompare(b.project.title),
        ),
      invalidPaths: files.filter((_, index) => parsed[index] === null).map(({ path }) => path),
      mediaPaths: [...snapshot.files.keys()].filter((path) => path.startsWith(mediaDir(""))),
    };
  }

  async save(
    project: Project,
    uploads: PendingUploads,
    original: StoredProject | null,
    collection: ProjectCollection,
  ): Promise<string> {
    const path = projectPath(project.slug);
    return this.#repository.commit({
      message: `${original ? "Update" : "Add"} project: ${project.title}`,
      writes: [
        ...uploads
          .filesFor(project)
          .map(({ src, blob }) => ({ path: PUBLIC_DIR + src, content: blob })),
        { path, content: serialize(project, original) },
      ],
      deletes: findUnusedMedia(project.slug, project, collection),
      expected: { [path]: original?.file.sha ?? null },
    });
  }

  async remove(stored: StoredProject, collection: ProjectCollection): Promise<string> {
    const { slug, title } = stored.project;
    return this.#repository.commit({
      message: `Remove project: ${title}`,
      writes: [],
      deletes: [stored.file.path, ...findUnusedMedia(slug, null, collection)],
      expected: { [stored.file.path]: stored.file.sha },
    });
  }
}

export function mediaSource(slug: string, fileName: string): string {
  return `media/projects/${slug}/${fileName}`;
}

function mediaDir(slug: string): string {
  return PUBLIC_DIR + (slug ? mediaSource(slug, "") : "media/projects/");
}

function projectPath(slug: string): string {
  return `${PROJECTS_DIR}${slug}.json`;
}

function parseProject(file: RepositoryFile, text: string): StoredProject | null {
  try {
    const raw = JSON.parse(text) as Record<string, unknown>;
    const project = projectSchema.parse(raw);
    return projectPath(project.slug) === file.path ? { project, file, raw } : null;
  } catch {
    return null;
  }
}

/** Keeps fields this version of the editor does not know about. */
function serialize(project: Project, original: StoredProject | null): string {
  const unknownFields = Object.entries(original?.raw ?? {}).filter(
    ([key]) => !(key in projectSchema.shape),
  );
  return `${JSON.stringify({ ...project, ...Object.fromEntries(unknownFields) }, null, 2)}\n`;
}

function findUnusedMedia(
  slug: string,
  updated: Project | null,
  { projects, mediaPaths }: ProjectCollection,
): string[] {
  const remaining = projects.map(({ project }) => project).filter((project) => project.slug !== slug);
  const used = new Set(
    [...remaining, ...(updated ? [updated] : [])]
      .flatMap(listSources)
      .map((source) => PUBLIC_DIR + source),
  );
  return mediaPaths.filter((path) => path.startsWith(mediaDir(slug)) && !used.has(path));
}

export function listSources(project: Project): string[] {
  return [
    project.cover?.src,
    project.backdrop?.src,
    project.clip?.src,
    project.clip?.mobileSrc,
    project.clip?.poster,
    ...project.media.flatMap((media) => [media.src, media.poster]),
  ].filter((source) => source !== undefined);
}
