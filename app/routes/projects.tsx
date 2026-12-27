import ProjectCard from "~/components/projects/ProjectCard";
import Section from "~/components/ui/Section";
import { getProjects } from "~/lib/content/projects";
import { pageMeta } from "~/lib/meta";

export const meta = () => pageMeta({ title: "Projects" });

export default function Projects() {
  return (
    <Section title="Projects">
      <div className="card-grid">
        {getProjects().map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </Section>
  );
}
