import ProjectBanner from "~/components/projects/banner/ProjectBanner";
import AppLink from "~/components/ui/AppLink";
import Icon from "~/components/ui/Icon";
import Tilt from "~/components/ui/Tilt";
import { resolveAsset } from "~/lib/assets";
import type { Project } from "~/lib/content/project-schema";
import { useMessages } from "~/lib/i18n/useLocale";

interface ProjectCardProps {
  project: Project;
}

const MAX_STACK = 3;

export default function ProjectCard({ project }: ProjectCardProps) {
  const { slug, title, summary, status, cover, media, languages, technologies } = project;
  const { projects, statuses } = useMessages();
  const hasVideo = media.some((item) => item.type === "video");
  const stack = [...languages, ...technologies].slice(0, MAX_STACK);

  return (
    <AppLink to={`/projects/${slug}`} opensNewTab className="project-card group">
      <Tilt>
        <div className="relative aspect-video overflow-hidden rounded-media bg-surface">
          {cover ? (
            <img
              src={resolveAsset(cover.src)}
              alt={cover.alt}
              loading="lazy"
              decoding="async"
              className="project-card-image size-full object-cover"
            />
          ) : (
            <ProjectBanner project={project} className="project-card-image" />
          )}
          {hasVideo && (
            <span className="video-mark">
              <Icon name="play" size={12} label={projects.hasVideo} />
            </span>
          )}
        </div>
      </Tilt>

      <div className="mt-4.5 grid gap-1.5">
        <div className="flex items-baseline gap-2.5">
          <h3 className="heading-sm min-w-0 grow wrap-anywhere">{title}</h3>
          <span className="shrink-0 text-[0.9375rem] text-ink-faint">{statuses[status]}</span>
          <Icon name="external" size={15} className="project-card-arrow" />
        </div>
        <p className="line-clamp-3 text-[1.0625rem] leading-[1.55] text-ink-muted">{summary}</p>
        <p className="text-[0.9375rem] text-ink-faint">{stack.join(", ")}</p>
      </div>
    </AppLink>
  );
}
