import type { EmbedVideoSource } from "~/lib/video";

interface EmbedPlayerProps {
  source: EmbedVideoSource;
  title: string;
}

const focusOnMount = (frame: HTMLIFrameElement | null) => frame?.focus();

export default function EmbedPlayer({ source, title }: EmbedPlayerProps) {
  return (
    <iframe
      ref={focusOnMount}
      src={source.embedUrl}
      title={title}
      allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
      allowFullScreen
      referrerPolicy="strict-origin-when-cross-origin"
      className="absolute inset-0 size-full"
    />
  );
}
