import { GitHubError, type GitHubClient } from "./client";

export interface RepositoryLocation {
  owner: string;
  repo: string;
  branch: string;
}

export interface RepositoryFile {
  path: string;
  sha: string;
}

export interface RepositorySnapshot {
  commitSha: string;
  files: Map<string, RepositoryFile>;
}

export type FileContent = string | Blob;

export interface ChangeSet {
  message: string;
  writes: { path: string; content: FileContent }[];
  deletes: string[];
  /** Blob each path had when it was loaded; null when it must not exist yet. */
  expected: Record<string, string | null>;
}

export class ContentConflictError extends Error {
  readonly path: string;

  constructor(path: string) {
    super(`${path} changed since it was loaded`);
    this.name = "ContentConflictError";
    this.path = path;
  }
}

interface TreeEntry {
  path: string;
  mode: "100644";
  type: "blob";
  sha: string | null;
}

const MAX_COMMIT_ATTEMPTS = 3;

export class ContentRepository {
  readonly #client: GitHubClient;
  readonly #location: RepositoryLocation;

  constructor(client: GitHubClient, location: RepositoryLocation) {
    this.#client = client;
    this.#location = location;
  }

  async snapshot(): Promise<RepositorySnapshot> {
    const { commitSha, treeSha } = await this.#head();
    return { commitSha, files: await this.#listFiles(treeSha) };
  }

  readText(sha: string): Promise<string> {
    return this.#client.text(this.#path(`/git/blobs/${sha}`));
  }

  readBlob(sha: string): Promise<Blob> {
    return this.#client.blob(this.#path(`/git/blobs/${sha}`));
  }

  /** Writes every change in a single commit, so the site is never published half updated. */
  async commit(changes: ChangeSet): Promise<string> {
    const uploaded: TreeEntry[] = [];
    for (const { path, content } of changes.writes) {
      uploaded.push({ path, mode: "100644", type: "blob", sha: await this.createBlob(content) });
    }

    for (let attempt = 1; ; attempt++) {
      const { commitSha, treeSha } = await this.#head();
      const files = await this.#listFiles(treeSha);
      assertUnchanged(files, changes.expected);

      const removed = changes.deletes
        .filter((path) => files.has(path))
        .map((path): TreeEntry => ({ path, mode: "100644", type: "blob", sha: null }));

      const tree = await this.#client.json<{ sha: string }>(this.#path("/git/trees"), {
        method: "POST",
        body: { base_tree: treeSha, tree: [...uploaded, ...removed] },
      });
      const commit = await this.#client.json<{ sha: string }>(this.#path("/git/commits"), {
        method: "POST",
        body: { message: changes.message, tree: tree.sha, parents: [commitSha] },
      });

      try {
        await this.#client.json(this.#path(`/git/refs/heads/${this.#location.branch}`), {
          method: "PATCH",
          body: { sha: commit.sha, force: false },
        });
        return commit.sha;
      } catch (error) {
        const branchMoved = error instanceof GitHubError && [409, 422].includes(error.status);
        if (!branchMoved || attempt === MAX_COMMIT_ATTEMPTS) throw error;
      }
    }
  }

  async createBlob(content: FileContent): Promise<string> {
    const body =
      typeof content === "string"
        ? { content, encoding: "utf-8" }
        : { content: await toBase64(content), encoding: "base64" };
    const blob = await this.#client.json<{ sha: string }>(this.#path("/git/blobs"), {
      method: "POST",
      body,
    });
    return blob.sha;
  }

  async #head(): Promise<{ commitSha: string; treeSha: string }> {
    const ref = await this.#client.json<{ object: { sha: string } }>(
      this.#path(`/git/ref/heads/${this.#location.branch}`),
    );
    const commit = await this.#client.json<{ tree: { sha: string } }>(
      this.#path(`/git/commits/${ref.object.sha}`),
    );
    return { commitSha: ref.object.sha, treeSha: commit.tree.sha };
  }

  async #listFiles(treeSha: string): Promise<Map<string, RepositoryFile>> {
    const result = await this.#client.json<{
      truncated: boolean;
      tree: { path: string; type: string; sha: string }[];
    }>(this.#path(`/git/trees/${treeSha}?recursive=1`));
    if (result.truncated) throw new Error("The repository is too large to list in one request");

    return new Map(
      result.tree
        .filter((entry) => entry.type === "blob")
        .map((entry) => [entry.path, { path: entry.path, sha: entry.sha }]),
    );
  }

  #path(suffix: string): string {
    return `/repos/${this.#location.owner}/${this.#location.repo}${suffix}`;
  }
}

function assertUnchanged(
  files: Map<string, RepositoryFile>,
  expected: Record<string, string | null>,
): void {
  for (const [path, sha] of Object.entries(expected)) {
    if ((files.get(path)?.sha ?? null) !== sha) throw new ContentConflictError(path);
  }
}

function toBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(reader.error);
    reader.onload = () => {
      const dataUrl = reader.result as string;
      resolve(dataUrl.slice(dataUrl.indexOf(",") + 1));
    };
    reader.readAsDataURL(blob);
  });
}
