import MediaGallery from "~/components/media/MediaGallery";
import ProjectBanner from "~/components/projects/banner/ProjectBanner";
import CodeBlock from "~/components/projects/CodeBlock";
import ProjectCard from "~/components/projects/ProjectCard";
import ProjectDetails from "~/components/projects/ProjectDetails";
import ProjectLinks from "~/components/projects/ProjectLinks";
import Button from "~/components/ui/Button";
import Icon from "~/components/ui/Icon";
import Section from "~/components/ui/Section";
import { getGalleryItems, getRelatedProjects } from "~/lib/content/project-queries";
import { getProjectBySlug, getProjects } from "~/lib/content/projects";
import { pageMeta } from "~/lib/meta";
import { coverTransitionName } from "~/lib/motion";
import type { Route } from "./+types/project";

const RELATED_LIMIT = 3;

export function meta({ params }: Route.MetaArgs) {
  const project = getProjectBySlug(params.slug);
  return pageMeta({
    title: project?.title ?? "Project not found",
    description: project?.summary,
    image: project?.cover?.src,
  });
}

function ProjectNotFound() {
  return (
    <div className="section container-page">
      <h1 className="heading-lg">Project not found</h1>
      <p className="mt-4 mb-8 text-lg text-ink-muted">This project does not exist or was renamed.</p>
      <Button to="/projects" variant="primary" icon="arrow-left">
        All projects
      </Button>
    </div>
  );
}

export default function ProjectPage({ params }: Route.ComponentProps) {
  const project = getProjectBySlug(params.slug);
  if (!project) return <ProjectNotFound />;

  const { slug, title, summary, description, features, codeSnippets, links, cover } = project;
  const galleryItems = getGalleryItems(project);
  const paragraphs = description.split(/\n{2,}/).filter(Boolean);
  const related = getRelatedProjects(project, getProjects(), RELATED_LIMIT);

  return (
    <>
      <article className="container-page pt-6 pb-16">
        <Button to="/projects" variant="ghost" icon="arrow-left" className="-ml-5">
          All projects
        </Button>

        <header className="mt-4 mb-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div className="max-w-3xl">
            <h1 className="heading-lg">{title}</h1>
            <p className="mt-4 text-lg text-ink-muted">{summary}</p>
          </div>
          <ProjectLinks links={links} />
        </header>

        <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-x-10 gap-y-12 lg:grid-cols-[minmax(0,1fr)_21rem]">
          {galleryItems.length > 0 ? (
            <MediaGallery
              key={slug}
              items={galleryItems}
              title={title}
              cover={cover}
              transitionName={coverTransitionName(slug)}
            />
          ) : (
            <div className="media-frame" style={{ viewTransitionName: coverTransitionName(slug) }}>
              <ProjectBanner project={project} />
            </div>
          )}

          <aside className="lg:sticky lg:top-24 lg:row-span-2">
            <ProjectDetails project={project} />
          </aside>

          <div className="grid min-w-0 gap-12">
            {paragraphs.length > 0 && (
              <section>
                <h2 className="heading-md mb-4">About</h2>
                <div className="grid max-w-[68ch] gap-4 text-lg text-ink-muted">
                  {paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </section>
            )}

            {features.length > 0 && (
              <section>
                <h2 className="heading-md mb-4">Highlights</h2>
                <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
                  {features.map((feature) => (
                    <li key={feature} className="flex gap-3">
                      <Icon name="check" size={20} className="mt-1 text-ink-muted" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {codeSnippets.length > 0 && (
              <section className="min-w-0">
                <h2 className="heading-md mb-4">Code</h2>
                <div className="grid gap-6">
                  {codeSnippets.map((snippet) => (
                    <CodeBlock key={snippet.title} snippet={snippet} />
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <Section title="More projects" className="border-t border-line">
          <div className="card-grid">
            {related.map((other) => (
              <ProjectCard key={other.slug} project={other} />
            ))}
          </div>
        </Section>
      )}
    </>
  );
}
