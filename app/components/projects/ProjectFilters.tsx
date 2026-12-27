import Icon, { type IconName } from "~/components/ui/Icon";
import { categoryIcons } from "~/lib/content/project-icons";
import { PROJECT_CATEGORIES, type ProjectCategory } from "~/lib/content/project-schema";

interface ProjectFiltersProps {
  category: ProjectCategory | null;
  query: string;
  counts: Record<ProjectCategory, number>;
  onCategoryChange: (category: ProjectCategory | null) => void;
  onQueryChange: (query: string) => void;
}

interface CategoryOption {
  id: ProjectCategory | null;
  label: string;
  icon: IconName;
  count: number;
}

export default function ProjectFilters({
  category,
  query,
  counts,
  onCategoryChange,
  onQueryChange,
}: ProjectFiltersProps) {
  const total = Object.values(counts).reduce((sum, count) => sum + count, 0);
  const options: CategoryOption[] = [
    { id: null, label: "All", icon: "grid", count: total },
    ...PROJECT_CATEGORIES.map(({ id, pluralLabel }) => ({
      id,
      label: pluralLabel,
      icon: categoryIcons[id],
      count: counts[id],
    })),
  ];

  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
        {options
          .filter((option) => option.id === null || option.count > 0)
          .map((option) => (
            <button
              key={option.label}
              type="button"
              aria-pressed={option.id === category}
              onClick={() => onCategoryChange(option.id)}
              className={`btn ${option.id === category ? "btn-primary" : "btn-secondary"}`}
            >
              <Icon name={option.icon} size={18} />
              {option.label}
              <span className="font-normal tabular-nums">{option.count}</span>
            </button>
          ))}
      </div>

      <label className="relative w-full sm:w-72">
        <span className="sr-only">Search projects</span>
        <Icon
          name="search"
          size={18}
          className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-ink-muted"
        />
        <input
          type="search"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="Name or technology"
          className="min-h-12 w-full rounded-control border border-line bg-surface pr-4 pl-11 placeholder:text-ink-muted hover:border-ink-faint"
        />
      </label>
    </div>
  );
}
