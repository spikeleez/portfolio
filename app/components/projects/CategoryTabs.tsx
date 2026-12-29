import { motion } from "framer-motion";
import { useId } from "react";
import { countByCategory } from "~/lib/content/project-queries";
import { PROJECT_CATEGORIES, type Project, type ProjectCategory } from "~/lib/content/project-schema";
import { useMessages } from "~/lib/i18n/useLocale";
import { SPRING } from "~/lib/motion";

interface CategoryTabsProps {
  projects: Project[];
  /** `null` stands for every category. */
  selected: ProjectCategory | null;
  onSelect: (category: ProjectCategory | null) => void;
}

export default function CategoryTabs({ projects, selected, onSelect }: CategoryTabsProps) {
  const indicatorId = useId();
  const { categories, projects: labels } = useMessages();
  const counts = countByCategory(projects);
  const tabs = [
    { id: null, label: labels.all, count: projects.length },
    ...PROJECT_CATEGORIES.map(({ id }) => ({ id, label: categories[id].plural, count: counts[id] })),
  ];

  return (
    <div className="category-tabs" role="group" aria-label={labels.filterLabel}>
      {tabs
        .filter(({ count }) => count > 0)
        .map(({ id, label, count }) => (
          <button
            key={label}
            type="button"
            className="category-tab"
            aria-pressed={id === selected}
            onClick={() => onSelect(id)}
          >
            {label} <span className="category-count">{count}</span>
            {id === selected && (
              <motion.span layoutId={indicatorId} className="category-indicator" transition={SPRING} />
            )}
          </button>
        ))}
    </div>
  );
}
