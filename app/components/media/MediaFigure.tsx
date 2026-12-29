import Icon from "~/components/ui/Icon";
import { resolveAsset } from "~/lib/assets";
import type { ProjectMedia } from "~/lib/content/project-schema";
import { useMessages } from "~/lib/i18n/useLocale";
import { resolveVideoSource } from "~/lib/video";
import VideoPlayer from "./VideoPlayer";

interface MediaFigureProps {
  item: ProjectMedia;
  /** Names media that has no text of its own. */
  title: string;
  fallbackPoster?: string;
  onOpenImage: () => void;
}

export default function MediaFigure({ item, title, fallbackPoster, onOpenImage }: MediaFigureProps) {
  const { media } = useMessages();
  const source = item.type === "video" ? resolveVideoSource(item.src) : null;
  const embed = source?.kind === "embed" ? source : null;
  const name = item.caption || item.alt || title;

  return (
    <figure>
      <div className="media-frame">
        {item.type === "video" ? (
          <VideoPlayer src={item.src} title={name} poster={item.poster} fallbackPoster={fallbackPoster} />
        ) : (
          <button
            type="button"
            className="group absolute inset-0 cursor-zoom-in -outline-offset-4"
            aria-label={media.enlargeImage(name)}
            onClick={onOpenImage}
          >
            <img src={resolveAsset(item.src)} alt={item.alt} loading="lazy" className="media-image" />
          </button>
        )}
      </div>
      {(item.caption || embed) && (
        <figcaption className="mt-3 flex flex-wrap justify-between gap-x-6 gap-y-1 text-[0.9375rem] text-ink-faint">
          <span>{item.caption}</span>
          {embed && (
            <a
              href={embed.watchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 underline-offset-4 hover:text-ink hover:underline"
            >
              <Icon name={embed.provider} size={16} />
              {media.watchOn(embed.providerLabel)}
            </a>
          )}
        </figcaption>
      )}
    </figure>
  );
}
