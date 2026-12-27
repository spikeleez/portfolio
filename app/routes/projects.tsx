import { useState } from "react";
import { useSearchParams, type NavigateOptions } from "react-router";
import ProjectCard from "~/components/projects/ProjectCard";
import ProjectFilters from "~/components/projects/ProjectFilters";
import Icon from "~/components/ui/Icon";
import { useHydrated } from "~/hooks/useHydrated";
import { categoryIcons } from "~/lib/content/project-icons";
import { countByCategory, groupByCategory, matchesQuery, parseCategory } from "~/lib/content/project-queries";
import { getProjects } from "~/lib/content/projects";
import { pageMeta } from "~/lib/meta";

const CATEGORY_PARAM = "category";
const QUERY_PARAM = "q";

export const meta = () =>
  pageMeta({ title: "Projects", description: "Games, plugins and projects built by Cauã Mattos." });

export default function Projects() {
  const [searchParams, setSearchParams] = useSearchParams();
  const isHydrated = useHydrated();

  const category = isHydrated ? parseCategory(searchParams.get(CATEGORY_PARAM)) : null;
  const urlQuery = isHydrated ? (searchParams.get(QUERY_PARAM) ?? "") : "";
  const [typedQuery, setTypedQuery] = useState<string | null>(null);
  const query = typedQuery ?? urlQuery;

  const matches = getProjects().filter((project) => matchesQuery(project, query.trim()));
  const visible = category ? matches.filter((project) => project.category === category) : matches;
  const groups = groupByCategory(visible);

  const updateParam = (name: string, value: string | null, options?: NavigateOptions) => {
    // The address bar is ahead of `searchParams` while a view transition is running.
    const next = new URLSearchParams(window.location.search);
    if (value) next.set(name, value);
    else next.delete(name);
    setSearchParams(next, { replace: true, preventScrollReset: true, ...options });
  };

  const changeQuery = (value: string) => {
    setTypedQuery(value);
    updateParam(QUERY_PARAM, value);
  };

  const clearFilters = () => {
    setTypedQuery("");
    setSearchParams({}, { replace: true, preventScrollReset: true });
  };

  return (
    <div className="section">
      <div className="container-page">
        <h1 className="heading-lg">Projects</h1>
        <p className="mt-4 mb-10 max-w-2xl text-lg text-ink-muted">
          Games I worked on, plugins I publish and systems I built to study.
        </p>

        <ProjectFilters
          category={category}
          query={query}
          counts={countByCategory(getProjects())}
          onCategoryChange={(value) => updateParam(CATEGORY_PARAM, value, { viewTransition: true })}
          onQueryChange={changeQuery}
        />

        <p className="sr-only" role="status">
          {visible.length} {visible.length === 1 ? "project" : "projects"} shown
        </p>

        {groups.map((group) => (
          <section key={group.id} className="mt-14" aria-labelledby={`category-${group.id}`}>
            <h2 id={`category-${group.id}`} className="heading-md mb-6 flex items-center gap-3">
              <Icon name={categoryIcons[group.id]} size={28} className="text-ink-muted" />
              {group.label}
            </h2>
            <div className="card-grid">
              {group.projects.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          </section>
        ))}

        {groups.length === 0 && (
          <div className="mt-14 rounded-node border border-line bg-surface p-8">
            <h2 className="heading-sm">No projects match this search</h2>
            <p className="mt-2 mb-6 text-ink-muted">Try another name or technology, or clear the filters.</p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={clearFilters}
            >
              Show all projects
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
