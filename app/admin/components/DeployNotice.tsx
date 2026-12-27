import { useEffect, useState } from "react";
import type { GitHubClient } from "../github/client";
import type { RepositoryLocation } from "../github/contentRepository";
import { waitForDeploy, type DeployState } from "../github/deployments";
import Notice from "./Notice";

interface DeployNoticeProps {
  client: GitHubClient;
  location: RepositoryLocation;
  commitSha: string;
  summary: string;
}

const messages: Record<DeployState, string> = {
  pending: "O site está sendo atualizado. Costuma levar alguns minutos.",
  published: "Já está no ar.",
  failed: "O GitHub não conseguiu publicar. O site continua na versão anterior.",
  unknown: "Não consegui acompanhar a publicação. Confira no GitHub.",
};

export default function DeployNotice({ client, location, commitSha, summary }: DeployNoticeProps) {
  const [state, setState] = useState<DeployState>("pending");

  useEffect(() => {
    const controller = new AbortController();
    setState("pending");
    waitForDeploy(client, location, commitSha, controller.signal).then(setState, () => {
      if (!controller.signal.aborted) setState("unknown");
    });
    return () => controller.abort();
  }, [client, location, commitSha]);

  const hasProblem = state === "failed" || state === "unknown";
  return (
    <Notice tone={state === "published" ? "success" : state === "failed" ? "error" : "info"}>
      <strong>{summary}</strong> {messages[state]}{" "}
      {hasProblem && (
        <a
          className="underline"
          href={`https://github.com/${location.owner}/${location.repo}/actions`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Ver no GitHub
        </a>
      )}
    </Notice>
  );
}
