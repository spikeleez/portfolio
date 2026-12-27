import ProjectCard from "~/components/projects/ProjectCard";
import Button from "~/components/ui/Button";
import Section from "~/components/ui/Section";
import { getFeaturedProjects } from "~/lib/content/projects";
import { site } from "~/lib/content/site";
import { pageMeta } from "~/lib/meta";

export const meta = () => pageMeta();

export default function Home() {
  return (
    <>
      <section className="section">
        <div className="container-page">
          <h1 className="heading-xl">{site.name}</h1>
          <p className="mt-6 max-w-xl text-xl text-ink-muted">{site.tagline}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/projects" variant="primary" trailingIcon="arrow-right">
              See projects
            </Button>
          </div>
        </div>
      </section>
      <Section title="Selected work">
        <div className="card-grid">
          {getFeaturedProjects().map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </Section>
    </>
  );
}
