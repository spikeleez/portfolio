import Icon from "~/components/ui/Icon";
import Reveal from "~/components/ui/Reveal";
import Section from "~/components/ui/Section";
import { technologyIcon } from "~/lib/content/project-icons";
import { skillGroups } from "~/lib/content/site";

export default function Skills() {
  return (
    <Section id="skills" title="What I work with">
      <div className="border-t border-line">
        {skillGroups.map((group) => (
          <Reveal key={group.title} className="skill-row">
            <h3 className="heading-sm flex items-center gap-3">
              <Icon name={group.icon} size={22} className="text-event" />
              {group.title}
            </h3>
            <ul className="flex flex-wrap gap-2.5">
              {group.skills.map((skill) => (
                <li key={skill} className="skill">
                  <Icon name={technologyIcon(skill)} size={20} />
                  {skill}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
