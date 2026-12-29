import { useRef, type CSSProperties } from "react";
import { useInView } from "~/hooks/useInView";
import type { Project } from "~/lib/content/project-schema";
import { getProjectBySlug } from "~/lib/content/projects";
import { DEFAULT_LOCALE } from "~/lib/i18n/locale";
import { useLocale } from "~/lib/i18n/useLocale";
import { createRandom, randomBetween, type Random } from "~/lib/random";
import { BANNER_HEIGHT, BANNER_WIDTH } from "./motif";
import { selectMotif } from "./motifRegistry";

interface ProjectBannerProps {
  project: Project;
  className?: string;
}

function bannerStyle(random: Random): CSSProperties {
  return { "--banner-light-x": `${randomBetween(random, 10, 90)}%` } as CSSProperties;
}

/** Illustration for projects without a cover, themed by what the project is about. */
export default function ProjectBanner({ project, className = "" }: ProjectBannerProps) {
  const ref = useRef<SVGSVGElement>(null);
  const isInView = useInView(ref);
  const random = createRandom(project.slug);
  // Themes are matched against the original text, so every language shows the same drawing.
  const original = useLocale() === DEFAULT_LOCALE ? undefined : getProjectBySlug(project.slug);
  const Motif = selectMotif(original ?? project);

  return (
    <svg
      ref={ref}
      viewBox={`0 0 ${BANNER_WIDTH} ${BANNER_HEIGHT}`}
      preserveAspectRatio="xMidYMid slice"
      className={`banner ${className}`}
      style={bannerStyle(random)}
      data-running={isInView}
      aria-hidden="true"
      focusable="false"
    >
      <Motif random={random} />
    </svg>
  );
}
