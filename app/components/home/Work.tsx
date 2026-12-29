import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import CategoryTabs from "~/components/projects/CategoryTabs";
import ProjectCard from "~/components/projects/ProjectCard";
import AppLink from "~/components/ui/AppLink";
import Icon from "~/components/ui/Icon";
import Reveal from "~/components/ui/Reveal";
import Section from "~/components/ui/Section";
import type { Project, ProjectCategory } from "~/lib/content/project-schema";
import { useMessages } from "~/lib/i18n/useLocale";
import { SPRING, TRANSITION } from "~/lib/motion";

interface WorkProps {
  projects: Project[];
}

const MAX_CARDS = 6;
const CARDS_PER_ROW = 3;

export default function Work({ projects }: WorkProps) {
  const [category, setCategory] = useState<ProjectCategory | null>(null);
  const { common, home } = useMessages();

  const visible = projects
    .filter((project) => category === null || project.category === category)
    .slice(0, MAX_CARDS);

  return (
    <Section
      id="work"
      title={home.workTitle}
      action={
        <AppLink to="/projects" className="arrow-link">
          {common.allProjects}
          <Icon name="arrow-right" size={18} />
        </AppLink>
      }
    >
      <CategoryTabs projects={projects} selected={category} onSelect={setCategory} />

      <ul className="card-grid relative mt-10">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((project, index) => (
            <motion.li
              key={project.slug}
              layout
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96, transition: TRANSITION.fast }}
              transition={SPRING}
            >
              <Reveal order={index % CARDS_PER_ROW}>
                <ProjectCard project={project} />
              </Reveal>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </Section>
  );
}
