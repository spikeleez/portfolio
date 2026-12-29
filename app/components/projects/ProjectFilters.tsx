import Icon from "~/components/ui/Icon";
import type { Project, ProjectCategory } from "~/lib/content/project-schema";
import { useMessages } from "~/lib/i18n/useLocale";
import CategoryTabs from "./CategoryTabs";

interface ProjectFiltersProps {
  projects: Project[];
  category: ProjectCategory | null;
  query: string;
  onCategoryChange: (category: ProjectCategory | null) => void;
  onQueryChange: (query: string) => void;
}

export default function ProjectFilters({
  projects,
  category,
  query,
  onCategoryChange,
  onQueryChange,
}: ProjectFiltersProps) {
  const { projects: labels } = useMessages();

  return (
    <div className="flex flex-col-reverse gap-x-10 gap-y-6 md:flex-row md:items-end">
      <div className="min-w-0 grow">
        <CategoryTabs projects={projects} selected={category} onSelect={onCategoryChange} />
      </div>
      <label className="search-field">
        <span className="sr-only">{labels.searchLabel}</span>
        <Icon name="search" size={18} className="text-ink-faint" />
        <input
          type="search"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder={labels.searchPlaceholder}
        />
      </label>
    </div>
  );
}
