import type { GitHubClient } from "./client";
import type { RepositoryLocation } from "./contentRepository";

export type DeployState = "pending" | "published" | "failed" | "unknown";

const POLL_INTERVAL_MS = 10_000;
const MAX_POLLS = 40;

interface WorkflowRun {
  path: string;
  status: string;
  conclusion: string | null;
}

export async function waitForDeploy(
  client: GitHubClient,
  { owner, repo }: RepositoryLocation,
  commitSha: string,
  signal: AbortSignal,
): Promise<DeployState> {
  for (let poll = 0; poll < MAX_POLLS; poll++) {
    await delay(POLL_INTERVAL_MS, signal);
    const { workflow_runs: runs } = await client.json<{ workflow_runs: WorkflowRun[] }>(
      `/repos/${owner}/${repo}/actions/runs?head_sha=${commitSha}`,
      { signal },
    );
    const deploy = runs.find((run) => run.path.endsWith("deploy.yml"));
    if (deploy?.status === "completed") {
      return deploy.conclusion === "success" ? "published" : "failed";
    }
  }
  return "unknown";
}

function delay(ms: number, signal: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(resolve, ms);
    signal.addEventListener(
      "abort",
      () => {
        clearTimeout(timer);
        reject(signal.reason);
      },
      { once: true },
    );
  });
}
