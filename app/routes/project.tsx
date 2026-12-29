import CodeBlock from "~/components/projects/CodeBlock";
import MoreProjects from "~/components/projects/page/MoreProjects";
import ProjectFacts from "~/components/projects/page/ProjectFacts";
import ProjectHighlights from "~/components/projects/page/ProjectHighlights";
import ProjectOpening from "~/components/projects/page/ProjectOpening";
import ProjectOverview from "~/components/projects/page/ProjectOverview";
import ProjectSpecs from "~/components/projects/page/ProjectSpecs";
import ProjectLinks from "~/components/projects/ProjectLinks";
import AnimatedHeading from "~/components/ui/AnimatedHeading";
import Button from "~/components/ui/Button";
import { getRelatedProjects } from "~/lib/content/project-queries";
import { getProjectBySlug, getProjects } from "~/lib/content/projects";
import { localeOf } from "~/lib/i18n/locale";
import { getMessages } from "~/lib/i18n/messages";
import { useLocale, useMessages } from "~/lib/i18n/useLocale";
import { pageMeta } from "~/lib/meta";
import "~/components/projects/page/project-page.css";

const MAX_RELATED = 3;

interface ProjectParams {
  params: { slug?: string };
}

export function meta({ params, location: { pathname } }: ProjectParams & { location: { pathname: string } }) {
  const locale = localeOf(pathname);
  const project = getProjectBySlug(params.slug ?? "", locale);
  return pageMeta({
    pathname,
    title: project?.title ?? getMessages(locale).project.notFoundTitle,
    description: project?.summary,
    image: project?.cover?.src,
  });
}

function ProjectNotFound() {
  const { common, project } = useMessages();

  return (
    <div className="section container-page">
      <h1 className="heading-xl">{project.notFoundTitle}</h1>
      <p className="mt-6 mb-10 text-xl text-ink-muted">{project.notFoundText}</p>
      <Button to="/projects" variant="primary">
        {common.allProjects}
      </Button>
    </div>
  );
}

export default function ProjectPage({ params }: ProjectParams) {
  const locale = useLocale();
  const { project: labels } = useMessages();
  const project = getProjectBySlug(params.slug ?? "", locale);
  if (!project) return <ProjectNotFound />;

  const { slug, codeSnippets, links, callToAction } = project;
  const related = getRelatedProjects(project, getProjects(locale), MAX_RELATED);

  return (
    <article key={slug}>
      <ProjectOpening project={project} />

      <div className="project-body container-page">
        <ProjectFacts project={project} />
        <div className="project-sections">
          <ProjectOverview project={project} />
          <ProjectHighlights project={project} />
          <ProjectSpecs project={project} />
          {codeSnippets.length > 0 && (
            <section className="min-w-0">
              <h2 className="heading-md mb-6">{labels.code}</h2>
              <div className="grid gap-6">
                {codeSnippets.map((snippet) => (
                  <CodeBlock key={snippet.title} snippet={snippet} />
                ))}
              </div>
            </section>
          )}
        </div>
      </div>

      {callToAction && links.length > 0 && (
        <section className="inverted section">
          <div className="container-page">
            <AnimatedHeading className="heading-xl max-w-[68.75rem]">{callToAction}</AnimatedHeading>
            <div className="mt-10 flex flex-wrap gap-3 md:mt-12">
              <ProjectLinks links={links} />
            </div>
          </div>
        </section>
      )}

      <MoreProjects projects={related} />
    </article>
  );
}
