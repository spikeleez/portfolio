import { useEffect, useRef } from "react";
import { resolveAsset } from "~/lib/assets";
import type { ProjectClip } from "~/lib/content/project-schema";

interface BackgroundClipProps {
  clip: ProjectClip;
  isPlaying: boolean;
  isVisible?: boolean;
  /** Starts the download before the clip is needed. */
  isUpNext?: boolean;
}

const FADE_MS = 600;
const PHONE = "(max-width: 40rem)";

/** Silent looping video that sits behind text. Its poster shows until it can play. */
export default function BackgroundClip({
  clip,
  isPlaying,
  isVisible = true,
  isUpNext = false,
}: BackgroundClipProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !isVisible) return;

    video.muted = true;
    video.currentTime = 0;
    return () => {
      window.setTimeout(() => video.pause(), FADE_MS);
    };
  }, [isVisible]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !isVisible) return;

    if (isPlaying) video.play().catch(() => undefined);
    else video.pause();
  }, [isPlaying, isVisible]);

  return (
    <video
      ref={videoRef}
      className="background-clip"
      data-visible={isVisible}
      poster={resolveAsset(clip.poster)}
      preload={isUpNext ? "auto" : "none"}
      muted
      loop
      playsInline
      disablePictureInPicture
      tabIndex={-1}
      aria-hidden="true"
    >
      {clip.mobileSrc && <source src={resolveAsset(clip.mobileSrc)} media={PHONE} type="video/mp4" />}
      <source src={resolveAsset(clip.src)} type="video/mp4" />
    </video>
  );
}
