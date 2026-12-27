import { data } from "react-router";
import { resolveAsset } from "~/lib/assets";
import { getProjectBySlug } from "~/lib/content/projects";
import { pageMeta } from "~/lib/meta";
import { coverTransitionName } from "~/lib/motion";
import type { Route } from "./+types/project";

function requireProject(slug: string) {
  const project = getProjectBySlug(slug);
  if (!project) throw data("Project not found", { status: 404 });
  return project;
}

export function meta({ params }: Route.MetaArgs) {
  const project = getProjectBySlug(params.slug);
  return pageMeta({ title: project?.title ?? "Project not found", description: project?.summary });
}

export default function ProjectPage({ params }: Route.ComponentProps) {
  const project = requireProject(params.slug);

  return (
    <article className="section">
      <div className="container-page">
        <h1 className="heading-lg">{project.title}</h1>
        <p className="mt-6 max-w-2xl text-lg text-ink-muted">{project.description}</p>
        {project.cover && (
          <img
            src={resolveAsset(project.cover.src)}
            alt={project.cover.alt}
            className="mt-10 w-full rounded-node"
            style={{ viewTransitionName: coverTransitionName(project.slug) }}
          />
        )}
      </div>
    </article>
  );
}
