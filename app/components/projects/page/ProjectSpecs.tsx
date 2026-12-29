import type { ReactNode } from "react";
import Icon from "~/components/ui/Icon";
import Reveal from "~/components/ui/Reveal";
import { platformIcons } from "~/lib/content/project-icons";
import { labelOf, PLATFORMS, type Project } from "~/lib/content/project-schema";
import type { Messages } from "~/lib/i18n/messages";
import { useMessages } from "~/lib/i18n/useLocale";

interface ProjectSpecsProps {
  project: Project;
}

function featuresTitle({ category, highlights }: Project, { project }: Messages): string {
  const hasHighlights = highlights.length > 0;
  if (category === "game") return hasHighlights ? project.alsoMyWork : project.myWork;
  return hasHighlights ? project.alsoIncludes : project.includes;
}

function SpecGroup({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="heading-md mb-6">{title}</h2>
      {children}
    </section>
  );
}

export default function ProjectSpecs({ project }: ProjectSpecsProps) {
  const messages = useMessages();
  const { features, languages, technologies, platforms } = project;
  const stack = [...languages, ...technologies];

  return (
    <div id="details" className="grid gap-x-24 gap-y-16 lg:grid-cols-2">
      {features.length > 0 && (
        <SpecGroup title={featuresTitle(project, messages)}>
          <ul>
            {features.map((feature, index) => (
              <Reveal key={feature} as="li" order={index} className="feature-row">
                {feature}
              </Reveal>
            ))}
          </ul>
        </SpecGroup>
      )}
      <div className="grid content-start gap-14">
        {stack.length > 0 && (
          <SpecGroup title={messages.project.builtWith}>
            <ul className="word-list border-t border-line pt-5">
              {stack.map((item, index) => (
                <Reveal key={item} as="li" order={index * 0.5}>
                  {item}
                </Reveal>
              ))}
            </ul>
          </SpecGroup>
        )}
        {platforms.length > 0 && (
          <SpecGroup title={messages.common.platforms}>
            <ul className="flex flex-wrap gap-x-8 gap-y-3 border-t border-line pt-5 text-xl">
              {platforms.map((platform) => (
                <li key={platform} className="flex items-center gap-2.5">
                  <Icon name={platformIcons[platform]} size={20} className="text-ink-muted" />
                  {labelOf(PLATFORMS, platform)}
                </li>
              ))}
            </ul>
          </SpecGroup>
        )}
      </div>
    </div>
  );
}
