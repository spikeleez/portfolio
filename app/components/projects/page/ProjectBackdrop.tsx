import BackgroundClip from "~/components/media/BackgroundClip";
import ProjectBanner from "~/components/projects/banner/ProjectBanner";
import { resolveAsset } from "~/lib/assets";
import type { Project } from "~/lib/content/project-schema";

interface ProjectBackdropProps {
  project: Project;
  isPlaying: boolean;
}

/** Fills the opening with the best media the project has for it. */
export default function ProjectBackdrop({ project, isPlaying }: ProjectBackdropProps) {
  const { backdrop, clip, cover } = project;

  if (backdrop) return <img src={resolveAsset(backdrop.src)} alt={backdrop.alt} className="project-backdrop" />;
  if (clip) return <BackgroundClip clip={clip} isPlaying={isPlaying} />;
  // Covers carry the logo of the project, which would compete with the title when sharp.
  if (cover) return <img src={resolveAsset(cover.src)} alt="" className="project-backdrop" data-soft="" />;
  return <ProjectBanner project={project} />;
}
