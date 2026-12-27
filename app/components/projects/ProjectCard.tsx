import { Link } from "react-router";
import Icon from "~/components/ui/Icon";
import { resolveAsset } from "~/lib/assets";
import { categoryIcons, technologyIcon } from "~/lib/content/project-icons";
import {
  labelOf,
  PROJECT_CATEGORIES,
  PROJECT_STATUSES,
  type Project,
} from "~/lib/content/project-schema";
import { coverTransitionName } from "~/lib/motion";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const { slug, title, summary, category, status, cover, languages, technologies } = project;
  const stack = [...languages, ...technologies].slice(0, 3);

  return (
    <Link
      to={`/projects/${slug}`}
      viewTransition
      className="node-card group"
      data-category={category}
    >
      <div className="node-header">
        <Icon name={categoryIcons[category]} size={16} />
        <span className="truncate">{labelOf(PROJECT_CATEGORIES, category)}</span>
        <span className="ml-auto shrink-0 font-normal">{labelOf(PROJECT_STATUSES, status)}</span>
      </div>

      <div
        className="relative aspect-video overflow-hidden bg-ground"
        style={{ viewTransitionName: coverTransitionName(slug) }}
      >
        {cover ? (
          <img
            src={resolveAsset(cover.src)}
            alt={cover.alt}
            loading="lazy"
            decoding="async"
            className="size-full object-cover transition-transform duration-500 ease-out-soft group-hover:scale-[1.04]"
          />
        ) : (
          <div className="grid size-full place-items-center text-ink-faint">
            <Icon name={categoryIcons[category]} size={40} />
          </div>
        )}
      </div>

      <div className="flex grow flex-col gap-3 p-5">
        <h3 className="heading-sm">{title}</h3>
        <p className="line-clamp-2 text-ink-muted">{summary}</p>
        <ul className="mt-auto flex flex-wrap gap-x-4 gap-y-1 pt-2 text-sm text-ink-muted">
          {stack.map((item) => (
            <li key={item} className="flex items-center gap-1.5">
              <Icon name={technologyIcon(item)} size={14} />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </Link>
  );
}
