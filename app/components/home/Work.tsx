import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import ProjectCard from "~/components/projects/ProjectCard";
import Button from "~/components/ui/Button";
import Icon, { type IconName } from "~/components/ui/Icon";
import Reveal from "~/components/ui/Reveal";
import Section from "~/components/ui/Section";
import Tilt from "~/components/ui/Tilt";
import { categoryIcons } from "~/lib/content/project-icons";
import { PROJECT_CATEGORIES, type Project, type ProjectCategory } from "~/lib/content/project-schema";
import { SPRING, TRANSITION } from "~/lib/motion";

interface WorkProps {
  projects: Project[];
}

type Filter = ProjectCategory | "all";

const MAX_CARDS = 6;
const CARDS_PER_ROW = 3;

export default function Work({ projects }: WorkProps) {
  const [filter, setFilter] = useState<Filter>("all");

  const filters = useMemo(() => {
    const categories = PROJECT_CATEGORIES.map(({ id, pluralLabel }) => ({
      id: id as Filter,
      label: pluralLabel as string,
      icon: categoryIcons[id] as IconName,
      count: projects.filter((project) => project.category === id).length,
    })).filter(({ count }) => count > 0);

    return [{ id: "all" as Filter, label: "All", icon: "grid" as IconName, count: projects.length }, ...categories];
  }, [projects]);

  const visible = projects
    .filter((project) => filter === "all" || project.category === filter)
    .slice(0, MAX_CARDS);

  return (
    <Section
      id="work"
      title="Games, plugins and tools"
      action={
        <Button to="/projects" trailingIcon="arrow-right">
          All projects
        </Button>
      }
    >
      <div className="filter-bar" role="group" aria-label="Filter by category">
        {filters.map(({ id, label, icon, count }) => (
          <button
            key={id}
            type="button"
            className="filter"
            aria-pressed={filter === id}
            onClick={() => setFilter(id)}
          >
            {filter === id && (
              <motion.span layoutId="filter-active" className="filter-active" transition={SPRING} />
            )}
            <Icon name={icon} size={18} />
            {label}
            <span className="filter-count">{count}</span>
          </button>
        ))}
      </div>

      <ul className="card-grid relative">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((project, index) => (
            <motion.li
              key={project.slug}
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, transition: TRANSITION.fast }}
              transition={SPRING}
            >
              <Reveal className="h-full" order={index % CARDS_PER_ROW}>
                <Tilt className="h-full">
                  <ProjectCard project={project} />
                </Tilt>
              </Reveal>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </Section>
  );
}
