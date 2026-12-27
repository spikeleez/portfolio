const API_ROOT = "https://api.github.com";
const API_VERSION = "2022-11-28";

export class GitHubError extends Error {
  readonly status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = "GitHubError";
    this.status = status;
  }
}

interface RequestOptions {
  method?: "GET" | "POST" | "PATCH";
  body?: unknown;
  signal?: AbortSignal;
}

export class GitHubClient {
  readonly #token: string;

  constructor(token: string) {
    this.#token = token;
  }

  async json<T>(path: string, options: RequestOptions = {}): Promise<T> {
    const response = await this.#send(path, "application/vnd.github+json", options);
    return (await response.json()) as T;
  }

  async text(path: string): Promise<string> {
    const response = await this.#send(path, "application/vnd.github.raw+json", {});
    return response.text();
  }

  async blob(path: string): Promise<Blob> {
    const response = await this.#send(path, "application/vnd.github.raw+json", {});
    return response.blob();
  }

  async #send(path: string, accept: string, options: RequestOptions): Promise<Response> {
    const response = await fetch(`${API_ROOT}${path}`, {
      method: options.method ?? "GET",
      cache: "no-store",
      signal: options.signal,
      headers: {
        Accept: accept,
        Authorization: `Bearer ${this.#token}`,
        "X-GitHub-Api-Version": API_VERSION,
        ...(options.body === undefined ? {} : { "Content-Type": "application/json" }),
      },
      body: options.body === undefined ? undefined : JSON.stringify(options.body),
    });

    if (!response.ok) {
      const payload = (await response.json().catch(() => null)) as { message?: string } | null;
      throw new GitHubError(response.status, payload?.message ?? response.statusText);
    }
    return response;
  }
}
