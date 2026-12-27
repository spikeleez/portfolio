import Icon, { type IconName } from "~/components/ui/Icon";
import type { VideoSource } from "~/lib/video";
import FallbackImage from "./FallbackImage";

interface VideoCoverProps {
  source: VideoSource;
  title: string;
  posters: string[];
  onPlay: () => void;
}

export default function VideoCover({ source, title, posters, onPlay }: VideoCoverProps) {
  const providerIcon: IconName = source.kind === "embed" ? source.provider : "video";
  const badge = source.kind === "embed" ? source.providerLabel : "Play video";
  const accessibleName = source.kind === "embed" ? `Play video on ${badge}: ${title}` : `${badge}: ${title}`;
  const firstFrame = source.kind === "file" && (
    <video
      src={`${source.fileUrl}#t=0.1`}
      muted
      playsInline
      preload="metadata"
      tabIndex={-1}
      aria-hidden="true"
      className="size-full object-cover"
    />
  );

  return (
    <button
      type="button"
      onClick={onPlay}
      aria-label={accessibleName}
      className="group absolute inset-0 -outline-offset-4"
    >
      <FallbackImage
        sources={posters}
        alt=""
        className="size-full object-cover"
        fallback={firstFrame}
      />
      <span className="absolute inset-0 grid place-items-center bg-black/25 transition-colors group-hover:bg-black/10">
        <span className="play-badge">
          <Icon name="play" size={36} className="translate-x-0.5 fill-current" />
        </span>
      </span>
      <span className="absolute bottom-3 left-3 flex items-center gap-2 rounded-control bg-black/75 px-3 py-1.5 text-sm text-white">
        <Icon name={providerIcon} size={16} />
        {badge}
      </span>
    </button>
  );
}
