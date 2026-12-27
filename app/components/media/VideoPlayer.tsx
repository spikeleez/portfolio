import { useState } from "react";
import { resolveAsset } from "~/lib/assets";
import { resolveVideoSource } from "~/lib/video";
import EmbedPlayer from "./EmbedPlayer";
import FilePlayer from "./FilePlayer";
import VideoCover from "./VideoCover";

interface VideoPlayerProps {
  /** Path relative to `public/`, direct file URL, or YouTube/Vimeo link. */
  src: string;
  title: string;
  poster?: string;
  /** Used when neither `poster` nor the video provider supplies an image. */
  fallbackPoster?: string;
}

/** Fills its positioned parent. The player itself only loads once the user presses play. */
export default function VideoPlayer({ src, title, poster, fallbackPoster }: VideoPlayerProps) {
  const [isActive, setIsActive] = useState(false);
  const source = resolveVideoSource(resolveAsset(src));

  if (!isActive) {
    const providerPosters = source.kind === "embed" ? source.posterUrls : [];
    const posters = [poster, ...providerPosters, fallbackPoster]
      .filter((path) => path !== undefined)
      .map(resolveAsset);

    return <VideoCover source={source} title={title} posters={posters} onPlay={() => setIsActive(true)} />;
  }

  return source.kind === "embed" ? (
    <EmbedPlayer source={source} title={title} />
  ) : (
    <FilePlayer src={source.fileUrl} title={title} />
  );
}
