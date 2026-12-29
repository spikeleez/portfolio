import AppLink from "~/components/ui/AppLink";
import Icon from "~/components/ui/Icon";
import ProjectBanner from "~/components/projects/banner/ProjectBanner";
import { resolveAsset } from "~/lib/assets";
import type { Project } from "~/lib/content/project-schema";
import { useMessages } from "~/lib/i18n/useLocale";

interface NextProjectProps {
  project: Project;
}

export default function NextProject({ project }: NextProjectProps) {
  const { project: labels } = useMessages();
  const image = project.backdrop?.src ?? project.clip?.poster ?? project.cover?.src;

  return (
    <section data-theme="dark">
      <AppLink to={`/projects/${project.slug}`} className="next-project">
        <span className="next-project-image">
          {image ? <img src={resolveAsset(image)} alt="" loading="lazy" /> : <ProjectBanner project={project} />}
        </span>
        <span className="container-page grid gap-3">
          <span className="text-base font-medium">{labels.next}</span>
          <span className="heading-xl max-w-5xl">
            {project.title}{" "}
            <Icon name="arrow-right" className="next-project-arrow" />
          </span>
        </span>
      </AppLink>
    </section>
  );
}
