import { useRef } from "react";
import PlaybackToggle from "~/components/media/PlaybackToggle";
import ProjectLinks from "~/components/projects/ProjectLinks";
import AnimatedHeading from "~/components/ui/AnimatedHeading";
import AppLink from "~/components/ui/AppLink";
import Button from "~/components/ui/Button";
import Icon from "~/components/ui/Icon";
import { useBackgroundPlayback } from "~/hooks/useBackgroundPlayback";
import type { Project } from "~/lib/content/project-schema";
import type { Messages } from "~/lib/i18n/messages";
import { useMessages } from "~/lib/i18n/useLocale";
import ProjectBackdrop from "./ProjectBackdrop";

interface ProjectOpeningProps {
  project: Project;
}

const SHORT_TITLE = 20;
const MEDIUM_TITLE = 30;

function titleSize({ length }: string): "short" | "medium" | "long" {
  if (length <= SHORT_TITLE) return "short";
  return length <= MEDIUM_TITLE ? "medium" : "long";
}

function mediaLabel({ category, media }: Project, { project }: Messages): string | null {
  if (media.length === 0) return null;
  if (!media.some((item) => item.type === "video")) return project.seeImages;
  return category === "game" ? project.watchGameplay : project.watchVideos;
}

export default function ProjectOpening({ project }: ProjectOpeningProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { isEnabled, isPlaying, toggle } = useBackgroundPlayback(sectionRef);
  const messages = useMessages();
  const { title, summary, category, status, links, clip, backdrop } = project;

  const kicker = messages.project.kicker[category];
  const watchLabel = mediaLabel(project, messages);
  const isMoving = clip !== undefined && backdrop === undefined;

  return (
    <section ref={sectionRef} className="project-opening" data-opening="" data-theme="dark">
      <div className="project-stage">
        <ProjectBackdrop project={project} isPlaying={isPlaying} />
      </div>
      <div className="project-opening-copy container-page">
        <AppLink to="/projects" className="back-link">
          <Icon name="arrow-left" size={18} />
          {messages.common.allProjects}
        </AppLink>
        <p className="heading-sm">
          {status === "in-development" ? messages.project.inDevelopment(kicker) : kicker}
        </p>
        <AnimatedHeading as="h1" className={`project-title project-title-${titleSize(title)}`}>
          {title}
        </AnimatedHeading>
        <div className="project-opening-end">
          <p className="max-w-[35rem] text-lg text-ink-muted md:text-xl md:leading-normal">{summary}</p>
          <div className="flex flex-wrap items-center gap-3">
            {links.length > 0 ? (
              <ProjectLinks links={links} />
            ) : (
              watchLabel && (
                <Button to="#highlights" variant="primary" trailingIcon="arrow-right">
                  {watchLabel}
                </Button>
              )
            )}
            {isMoving && <PlaybackToggle isPlaying={isEnabled} onToggle={toggle} />}
          </div>
        </div>
      </div>
    </section>
  );
}
