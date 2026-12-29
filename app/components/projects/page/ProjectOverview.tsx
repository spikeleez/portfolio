import AnimatedHeading from "~/components/ui/AnimatedHeading";
import Reveal from "~/components/ui/Reveal";
import type { Project } from "~/lib/content/project-schema";
import { useMessages } from "~/lib/i18n/useLocale";

interface ProjectOverviewProps {
  project: Project;
}

export default function ProjectOverview({ project }: ProjectOverviewProps) {
  const { navigation } = useMessages();
  const paragraphs = project.description.split(/\n{2,}/).filter(Boolean);

  return (
    <section id="overview" className="project-split">
      <AnimatedHeading className="heading-lg">{project.lead || navigation.overview}</AnimatedHeading>
      <div className="grid content-start gap-5 text-lg text-ink-muted md:text-xl md:leading-normal">
        {paragraphs.map((paragraph, index) => (
          <Reveal key={paragraph} order={index + 1}>
            <p>{paragraph}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
