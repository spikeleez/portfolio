import Icon from "~/components/ui/Icon";
import { useMessages } from "~/lib/i18n/useLocale";
import type { VideoSource } from "~/lib/video";
import FallbackImage from "./FallbackImage";

interface VideoCoverProps {
  source: VideoSource;
  title: string;
  posters: string[];
  onPlay: () => void;
}

export default function VideoCover({ source, title, posters, onPlay }: VideoCoverProps) {
  const { media } = useMessages();
  const firstFrame = source.kind === "file" && (
    <video
      src={`${source.fileUrl}#t=0.1`}
      muted
      playsInline
      preload="metadata"
      tabIndex={-1}
      aria-hidden="true"
      className="media-image"
    />
  );

  return (
    <button
      type="button"
      onClick={onPlay}
      aria-label={media.playVideo(title)}
      className="group absolute inset-0 -outline-offset-4"
    >
      <FallbackImage sources={posters} alt="" className="media-image" fallback={firstFrame} />
      <span className="play-badge">
        <Icon name="play" size={18} />
      </span>
    </button>
  );
}
