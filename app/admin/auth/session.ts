import { GitHubClient, GitHubError } from "../github/client";
import { ContentRepository, type RepositoryLocation } from "../github/contentRepository";

export interface AdminSession {
  login: string;
  client: GitHubClient;
  repository: ContentRepository;
}

export type SignInFailure = "invalid-token" | "not-owner" | "no-write-access" | "unavailable";

export class SignInError extends Error {
  readonly reason: SignInFailure;

  constructor(reason: SignInFailure) {
    super(reason);
    this.name = "SignInError";
    this.reason = reason;
  }
}

/**
 * GitHub enforces the write permission on every save. The checks here only give
 * the owner an early, readable error.
 */
export async function openSession(
  token: string,
  location: RepositoryLocation & { apiRoot: string },
): Promise<AdminSession> {
  const client = new GitHubClient(token, location.apiRoot);
  const repository = new ContentRepository(client, location);

  const { login } = await client.json<{ login: string }>("/user").catch((error: unknown) => {
    throw new SignInError(isStatus(error, 401) ? "invalid-token" : "unavailable");
  });
  if (login.toLowerCase() !== location.owner.toLowerCase()) throw new SignInError("not-owner");

  // An unreferenced blob is the only write that proves the scope without touching the branch.
  await repository.createBlob("").catch((error: unknown) => {
    throw new SignInError(isStatus(error, 403, 404) ? "no-write-access" : "unavailable");
  });

  return { login, client, repository };
}

function isStatus(error: unknown, ...statuses: number[]): boolean {
  return error instanceof GitHubError && statuses.includes(error.status);
}
