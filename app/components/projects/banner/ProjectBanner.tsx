import { useRef, type CSSProperties } from "react";
import { useInView } from "~/hooks/useInView";
import type { Project } from "~/lib/content/project-schema";
import { createRandom, pickRandom, randomBetween, type Random } from "~/lib/random";
import { BANNER_HEIGHT, BANNER_WIDTH } from "./motif";
import { selectMotif } from "./motifRegistry";

interface ProjectBannerProps {
  project: Project;
  className?: string;
}

const SPARK_COLORS = ["#f7b84b", "#ff9d76", "#8fe0cf"] as const;

function bannerStyle(random: Random): CSSProperties {
  return {
    "--banner-spark": pickRandom(random, SPARK_COLORS),
    "--banner-light-x": `${randomBetween(random, 10, 90)}%`,
  } as CSSProperties;
}

/** Illustration for projects without a cover, themed by what the project is about. */
export default function ProjectBanner({ project, className = "" }: ProjectBannerProps) {
  const ref = useRef<SVGSVGElement>(null);
  const isInView = useInView(ref);
  const random = createRandom(project.slug);
  const Motif = selectMotif(project);

  return (
    <svg
      ref={ref}
      viewBox={`0 0 ${BANNER_WIDTH} ${BANNER_HEIGHT}`}
      preserveAspectRatio="xMidYMid slice"
      className={`banner ${className}`}
      style={bannerStyle(random)}
      data-category={project.category}
      data-running={isInView}
      aria-hidden="true"
      focusable="false"
    >
      <Motif random={random} />
    </svg>
  );
}
