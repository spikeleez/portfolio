import Reveal from "~/components/ui/Reveal";
import Tilt from "~/components/ui/Tilt";
import type { Project } from "~/lib/content/project-schema";
import ProjectCard from "./ProjectCard";

interface ProjectGridProps {
  projects: Project[];
}

const CARDS_PER_ROW = 3;

export default function ProjectGrid({ projects }: ProjectGridProps) {
  return (
    <ul className="card-grid">
      {projects.map((project, index) => (
        <Reveal key={project.slug} as="li" order={index % CARDS_PER_ROW}>
          <Tilt className="h-full">
            <ProjectCard project={project} />
          </Tilt>
        </Reveal>
      ))}
    </ul>
  );
}
