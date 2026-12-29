import Icon from "~/components/ui/Icon";
import Reveal from "~/components/ui/Reveal";
import Section from "~/components/ui/Section";
import { getSiteContent } from "~/lib/content/site";
import { useLocale, useMessages } from "~/lib/i18n/useLocale";

export default function Skills() {
  const { skillGroups } = getSiteContent(useLocale());
  const { home } = useMessages();

  return (
    <Section id="skills" title={home.skillsTitle}>
      <div>
        {skillGroups.map((group) => (
          <div key={group.title} className="skill-row">
            <Reveal>
              <h3 className="flex items-center gap-3 text-base text-ink-muted md:text-xl md:leading-normal">
                <Icon name={group.icon} size={20} className="text-ink" />
                {group.title}
              </h3>
            </Reveal>
            <ul className="word-list">
              {group.skills.map((skill, index) => (
                <Reveal key={skill} as="li" order={index * 0.5}>
                  {skill}
                </Reveal>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
