import { useState } from "react";
import { useSearchParams, type NavigateOptions } from "react-router";
import ProjectGrid from "~/components/projects/ProjectGrid";
import ProjectFilters from "~/components/projects/ProjectFilters";
import AnimatedHeading from "~/components/ui/AnimatedHeading";
import { useHydrated } from "~/hooks/useHydrated";
import { groupByCategory, matchesQuery, parseCategory } from "~/lib/content/project-queries";
import { getProjects } from "~/lib/content/projects";
import { localeOf } from "~/lib/i18n/locale";
import { getMessages } from "~/lib/i18n/messages";
import { useLocale, useMessages } from "~/lib/i18n/useLocale";
import { pageMeta } from "~/lib/meta";

const CATEGORY_PARAM = "category";
const QUERY_PARAM = "q";

export const meta = ({ location: { pathname } }: { location: { pathname: string } }) => {
  const { title, metaDescription } = getMessages(localeOf(pathname)).projects;
  return pageMeta({ pathname, title, description: metaDescription });
};

export default function Projects() {
  const [searchParams, setSearchParams] = useSearchParams();
  const isHydrated = useHydrated();
  const { categories, projects: labels } = useMessages();
  const projects = getProjects(useLocale());

  const category = isHydrated ? parseCategory(searchParams.get(CATEGORY_PARAM)) : null;
  const urlQuery = isHydrated ? (searchParams.get(QUERY_PARAM) ?? "") : "";
  const [typedQuery, setTypedQuery] = useState<string | null>(null);
  const query = typedQuery ?? urlQuery;

  const matches = projects.filter((project) => matchesQuery(project, query.trim()));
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
        <AnimatedHeading as="h1" className="heading-xl">
          {labels.title}
        </AnimatedHeading>
        <p className="mt-5 mb-14 max-w-2xl text-xl leading-normal text-ink-muted">{labels.intro}</p>

        <ProjectFilters
          projects={projects}
          category={category}
          query={query}
          onCategoryChange={(value) => updateParam(CATEGORY_PARAM, value, { viewTransition: true })}
          onQueryChange={changeQuery}
        />

        <p className="sr-only" role="status">
          {labels.shown(visible.length)}
        </p>

        {groups.map((group) => (
          <section key={group.id} className="mt-16" aria-labelledby={`category-${group.id}`}>
            <h2 id={`category-${group.id}`} className="heading-md mb-8">
              {categories[group.id].plural}
            </h2>
            <ProjectGrid projects={group.projects} />
          </section>
        ))}

        {groups.length === 0 && (
          <div className="mt-16">
            <h2 className="heading-md">{labels.emptyTitle}</h2>
            <p className="mt-3 mb-8 text-ink-muted">{labels.emptyText}</p>
            <button type="button" className="btn btn-primary" onClick={clearFilters}>
              {labels.showAll}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
