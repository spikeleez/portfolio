import AnimatedHeading from "~/components/ui/AnimatedHeading";
import Button from "~/components/ui/Button";
import type { Project } from "~/lib/content/project-schema";
import { site } from "~/lib/content/site";
import HeroGraph from "./HeroGraph";

interface HeroProps {
  projects: Project[];
}

const MAX_SOCIALS = 2;

export default function Hero({ projects }: HeroProps) {
  return (
    <section className="hero">
      <div className="hero-layout container-page">
        <div className="hero-copy">
          <AnimatedHeading as="h1" className="heading-xl">
            {site.name}
          </AnimatedHeading>
          <p className="heading-md mt-4 text-ink-muted">{site.role}</p>
          <p className="mt-6 max-w-md text-xl">{site.tagline}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/projects" variant="primary" trailingIcon="arrow-right">
              See projects
            </Button>
            {site.socials.slice(0, MAX_SOCIALS).map((social) => (
              <Button key={social.url} to={social.url} icon={social.kind}>
                {social.label}
              </Button>
            ))}
          </div>
        </div>
        <HeroGraph projects={projects} />
      </div>
    </section>
  );
}
