import { useState } from "react";
import Icon from "~/components/ui/Icon";
import { resolveAsset } from "~/lib/assets";
import type { ProjectImage, ProjectMedia } from "~/lib/content/project-schema";
import { resolveVideoSource } from "~/lib/video";
import FallbackImage from "./FallbackImage";
import Lightbox from "./Lightbox";
import VideoPlayer from "./VideoPlayer";

interface MediaGalleryProps {
  items: ProjectMedia[];
  title: string;
  /** Stands in for videos that have no poster of their own. */
  cover?: ProjectImage;
  transitionName?: string;
}

function thumbnailSources(item: ProjectMedia, cover?: ProjectImage): string[] {
  if (item.type === "image") return [resolveAsset(item.src)];

  const source = resolveVideoSource(item.src);
  const providerPosters = source.kind === "embed" ? [...source.posterUrls].reverse() : [];
  return [item.poster, ...providerPosters, cover?.src].filter((path) => path !== undefined).map(resolveAsset);
}

function MediaCaption({ item }: { item: ProjectMedia }) {
  const source = item.type === "video" ? resolveVideoSource(item.src) : null;
  const embed = source?.kind === "embed" ? source : null;
  if (!item.caption && !embed) return null;

  return (
    <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 text-ink-muted">
      <span>{item.caption}</span>
      {embed && (
        <a
          href={embed.watchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 py-1 underline-offset-4 hover:text-ink hover:underline"
        >
          <Icon name={embed.provider} size={16} />
          Watch on {embed.providerLabel}
        </a>
      )}
    </figcaption>
  );
}

export default function MediaGallery({ items, title, cover, transitionName }: MediaGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const selected = items[selectedIndex];
  if (!selected) return null;

  const images = items.filter((item) => item.type === "image");
  const labelFor = (item: ProjectMedia, index: number) =>
    item.caption || item.alt || `${title}, ${item.type} ${index + 1}`;

  return (
    <div>
      <figure>
        <div className="media-frame" style={{ viewTransitionName: transitionName }}>
          <div key={selectedIndex} className={selectedIndex > 0 ? "media-enter" : undefined}>
            {selected.type === "video" ? (
              <VideoPlayer
                src={selected.src}
                title={selected.caption ? `${title}, ${selected.caption}` : title}
                poster={selected.poster}
                fallbackPoster={cover?.src}
              />
            ) : (
              <button
                type="button"
                className="group absolute inset-0 cursor-zoom-in -outline-offset-4"
                aria-label={`Enlarge image: ${labelFor(selected, selectedIndex)}`}
                onClick={() => setIsLightboxOpen(true)}
              >
                <img src={resolveAsset(selected.src)} alt={selected.alt} className="size-full object-contain" />
                <span className="absolute right-3 bottom-3 grid size-11 place-items-center rounded-control bg-black/75 text-white">
                  <Icon name="zoom" size={20} />
                </span>
              </button>
            )}
          </div>
        </div>
        <MediaCaption item={selected} />
      </figure>

      {items.length > 1 && (
        <ul className="mt-4 flex gap-3 overflow-x-auto p-1" aria-label="Media">
          {items.map((item, index) => (
            <li key={`${item.type}-${item.src}`} className="flex">
              <button
                type="button"
                className="media-thumb"
                aria-label={`Show ${item.type}: ${labelFor(item, index)}`}
                aria-current={index === selectedIndex}
                onClick={() => setSelectedIndex(index)}
              >
                <FallbackImage
                  sources={thumbnailSources(item, cover)}
                  alt=""
                  className="size-full object-cover"
                />
                {item.type === "video" && (
                  <span className="absolute inset-0 grid place-items-center bg-black/35 text-white">
                    <Icon name="play" size={24} className="fill-current" />
                  </span>
                )}
              </button>
            </li>
          ))}
        </ul>
      )}

      {isLightboxOpen && (
        <Lightbox
          images={images}
          initialIndex={images.indexOf(selected)}
          title={title}
          onClose={() => setIsLightboxOpen(false)}
        />
      )}
    </div>
  );
}
