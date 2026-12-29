import Reveal from "~/components/ui/Reveal";
import type { Project } from "~/lib/content/project-schema";
import { useMessages } from "~/lib/i18n/useLocale";

interface ProjectFactsProps {
  project: Project;
}

export default function ProjectFacts({ project }: ProjectFactsProps) {
  const { project: labels, statuses } = useMessages();
  const facts = [
    { label: labels.facts.role, value: project.role },
    { label: labels.facts.status, value: statuses[project.status] },
    { label: labels.facts.period, value: project.period },
    { label: labels.facts.engine, value: project.engine },
    { label: labels.facts.team, value: project.team },
  ].filter(({ value }) => value);

  return (
    <dl className="project-facts">
      {facts.map(({ label, value }, index) => (
        <Reveal key={label} order={index} className="project-fact">
          <dt>{label}</dt>
          <dd>{value}</dd>
        </Reveal>
      ))}
    </dl>
  );
}
