import { useState } from "react";
import Lightbox from "~/components/media/Lightbox";
import MediaFigure from "~/components/media/MediaFigure";
import AnimatedHeading from "~/components/ui/AnimatedHeading";
import Reveal from "~/components/ui/Reveal";
import { getGalleryItems, getHighlightMedia, hasShowcase } from "~/lib/content/project-queries";
import type { Project, ProjectHighlight, ProjectMedia } from "~/lib/content/project-schema";
import { useMessages } from "~/lib/i18n/useLocale";

interface ProjectHighlightsProps {
  project: Project;
}

type HighlightLayout = "wide" | "grid" | "media-first" | "text-first";

/** The first one gets the full width, groups become a grid and the rest alternate sides. */
function layoutOf(index: number, mediaCount: number): HighlightLayout {
  if (mediaCount > 1) return "grid";
  if (index === 0 || mediaCount === 0) return "wide";
  return index % 2 === 0 ? "media-first" : "text-first";
}

function HighlightText({ highlight, isWide }: { highlight: ProjectHighlight; isWide: boolean }) {
  return (
    <div className={isWide ? "project-split" : "grid content-center gap-4"}>
      <AnimatedHeading className="heading-lg">{highlight.title}</AnimatedHeading>
      {highlight.text && (
        <Reveal order={2}>
          <p className="text-lg text-ink-muted md:text-xl md:leading-normal">{highlight.text}</p>
        </Reveal>
      )}
    </div>
  );
}

export default function ProjectHighlights({ project }: ProjectHighlightsProps) {
  const [openImage, setOpenImage] = useState<ProjectMedia | null>(null);
  const { project: labels } = useMessages();
  const { title, highlights, cover } = project;

  const sections = highlights.map((highlight) => ({ highlight, media: getHighlightMedia(project, highlight) }));
  const gallery = getGalleryItems(project);
  const images = [...sections.flatMap(({ media }) => media), ...gallery].filter((item) => item.type === "image");
  if (!hasShowcase(project)) return null;

  const renderMedia = (items: ProjectMedia[]) =>
    items.map((item, index) => (
      <Reveal key={item.src} order={index} className="min-w-0">
        <MediaFigure item={item} title={title} fallbackPoster={cover?.src} onOpenImage={() => setOpenImage(item)} />
      </Reveal>
    ));

  return (
    <div id="highlights" className="project-sections">
      {sections.map(({ highlight, media }, index) => {
        const layout = layoutOf(index, media.length);
        const isStacked = layout === "wide" || layout === "grid";
        return (
          <section key={highlight.title} className="project-highlight" data-layout={layout}>
            <HighlightText highlight={highlight} isWide={isStacked} />
            {media.length > 0 && (
              <div className="project-media-grid" data-count={media.length}>
                {renderMedia(media)}
              </div>
            )}
          </section>
        );
      })}

      {gallery.length > 0 && (
        <section className="project-highlight" data-layout="grid" aria-label={labels.gallery}>
          {sections.length > 0 && gallery.length > 1 && (
            <AnimatedHeading className="heading-lg">{labels.gallery}</AnimatedHeading>
          )}
          <div className="project-media-grid" data-count={gallery.length}>
            {renderMedia(gallery)}
          </div>
        </section>
      )}

      {openImage && (
        <Lightbox
          images={images}
          initialIndex={images.indexOf(openImage)}
          title={title}
          onClose={() => setOpenImage(null)}
        />
      )}
    </div>
  );
}
