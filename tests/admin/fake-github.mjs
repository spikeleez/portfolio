/**
 * In-memory stand-in for the GitHub endpoints the editor uses, seeded from the working tree.
 * Run: node tests/admin/fake-github.mjs
 * Then: VITE_GITHUB_API=http://localhost:4010 npm run dev, and open /admin.
 */
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { createServer } from "node:http";
import { pathToFileURL } from "node:url";

export const TOKENS = {
  owner: { login: "spikeleez", canWrite: true },
  "owner-read-only": { login: "spikeleez", canWrite: false },
  stranger: { login: "someone-else", canWrite: false },
};

const REPO_PATH = "/repos/spikeleez/portfolio";
const BRANCH = "master";

const hash = (type, data) =>
  createHash("sha1").update(`${type} ${data.length}\0`).update(data).digest("hex");

export function createFakeGitHub() {
  const blobs = new Map();
  const trees = new Map();
  const commits = new Map();
  const state = { head: "" };

  const addBlob = (data) => {
    const sha = hash("blob", data);
    blobs.set(sha, data);
    return sha;
  };
  const addTree = (files) => {
    const sha = hash("tree", Buffer.from(JSON.stringify([...files].sort())));
    trees.set(sha, files);
    return sha;
  };
  const addCommit = (commit) => {
    const sha = hash("commit", Buffer.from(JSON.stringify([commit, commits.size])));
    commits.set(sha, commit);
    return sha;
  };

  const tracked = execFileSync("git", ["ls-files", "app/content", "public"], { encoding: "utf-8" });
  state.head = addCommit({
    message: "Seed",
    tree: addTree(
      new Map(
        tracked
          .trim()
          .split("\n")
          .map((path) => [path, addBlob(readFileSync(path))]),
      ),
    ),
    parents: [],
  });

  const files = () => trees.get(commits.get(state.head).tree);

  const routes = [
    ["GET", /^\/user$/, ({ user }) => [200, { login: user.login }]],
    [
      "GET",
      new RegExp(`^${REPO_PATH}/git/ref/heads/${BRANCH}$`),
      () => [200, { object: { sha: state.head } }],
    ],
    [
      "GET",
      new RegExp(`^${REPO_PATH}/git/commits/(\\w+)$`),
      ({ params: [sha] }) => [200, { sha, tree: { sha: commits.get(sha).tree } }],
    ],
    [
      "GET",
      new RegExp(`^${REPO_PATH}/git/trees/(\\w+)$`),
      ({ params: [sha] }) => [
        200,
        {
          truncated: false,
          tree: [...trees.get(sha)].map(([path, blob]) => ({ path, type: "blob", sha: blob })),
        },
      ],
    ],
    [
      "GET",
      new RegExp(`^${REPO_PATH}/git/blobs/(\\w+)$`),
      ({ params: [sha] }) => [200, blobs.get(sha)],
    ],
    [
      "GET",
      new RegExp(`^${REPO_PATH}/actions/runs$`),
      () => [
        200,
        {
          workflow_runs: [
            { path: ".github/workflows/deploy.yml", status: "completed", conclusion: "success" },
          ],
        },
      ],
    ],
    [
      "POST",
      new RegExp(`^${REPO_PATH}/git/blobs$`),
      ({ body }) => [201, { sha: addBlob(Buffer.from(body.content, body.encoding)) }],
    ],
    [
      "POST",
      new RegExp(`^${REPO_PATH}/git/trees$`),
      ({ body }) => {
        const next = new Map(trees.get(body.base_tree));
        for (const { path, sha } of body.tree) {
          if (sha === null) next.delete(path);
          else next.set(path, sha);
        }
        return [201, { sha: addTree(next) }];
      },
    ],
    [
      "POST",
      new RegExp(`^${REPO_PATH}/git/commits$`),
      ({ body }) => [201, { sha: addCommit(body) }],
    ],
    [
      "PATCH",
      new RegExp(`^${REPO_PATH}/git/refs/heads/${BRANCH}$`),
      ({ body }) => {
        if (commits.get(body.sha).parents[0] !== state.head) {
          return [422, { message: "Update is not a fast forward" }];
        }
        state.head = body.sha;
        return [200, { object: { sha: body.sha } }];
      },
    ],
  ];

  const server = createServer(async (request, response) => {
    const chunks = [];
    for await (const chunk of request) chunks.push(chunk);
    const headers = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Headers": "authorization,content-type,x-github-api-version",
      "Access-Control-Allow-Methods": "GET,POST,PATCH",
    };
    const reply = (status, body) => {
      response.writeHead(status, headers);
      response.end(Buffer.isBuffer(body) ? body : JSON.stringify(body));
    };

    if (request.method === "OPTIONS") return reply(204, {});
    const user = TOKENS[request.headers.authorization?.replace("Bearer ", "")];
    if (!user) return reply(401, { message: "Bad credentials" });
    if (request.method !== "GET" && !user.canWrite) {
      return reply(403, { message: "Resource not accessible by personal access token" });
    }

    const { pathname } = new URL(request.url, "http://localhost");
    for (const [method, pattern, handle] of routes) {
      const match = method === request.method && pathname.match(pattern);
      if (!match) continue;
      const body = chunks.length > 0 ? JSON.parse(Buffer.concat(chunks).toString()) : null;
      return reply(...handle({ user, params: match.slice(1), body }));
    }
    return reply(404, { message: "Not Found" });
  });

  return {
    server,
    state,
    files,
    lastCommit: () => commits.get(state.head),
    readText: (path) => blobs.get(files().get(path))?.toString("utf-8"),
    /** Simulates a change pushed from outside the editor. */
    push(path, text) {
      const next = new Map(files()).set(path, addBlob(Buffer.from(text)));
      state.head = addCommit({ message: "External", tree: addTree(next), parents: [state.head] });
    },
  };
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const port = Number(process.env.PORT ?? 4010);
  createFakeGitHub().server.listen(port, () => {
    console.log(`Fake GitHub on http://localhost:${port}. Keys: ${Object.keys(TOKENS).join(", ")}`);
  });
}
