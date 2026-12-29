import ProjectGrid from "~/components/projects/ProjectGrid";
import AppLink from "~/components/ui/AppLink";
import Icon from "~/components/ui/Icon";
import Section from "~/components/ui/Section";
import type { Project } from "~/lib/content/project-schema";
import { useMessages } from "~/lib/i18n/useLocale";

interface MoreProjectsProps {
  projects: Project[];
}

export default function MoreProjects({ projects }: MoreProjectsProps) {
  const { common, project: labels } = useMessages();
  if (projects.length === 0) return null;

  return (
    <Section
      id="more-projects"
      title={labels.more}
      action={
        <AppLink to="/projects" className="arrow-link">
          {common.allProjects}
          <Icon name="arrow-right" size={18} />
        </AppLink>
      }
    >
      <ProjectGrid projects={projects} />
    </Section>
  );
}
