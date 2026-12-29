import Icon from "~/components/ui/Icon";
import { useMessages } from "~/lib/i18n/useLocale";

interface PlaybackToggleProps {
  isPlaying: boolean;
  onToggle: () => void;
}

export default function PlaybackToggle({ isPlaying, onToggle }: PlaybackToggleProps) {
  const { home } = useMessages();
  const label = isPlaying ? home.pauseVideo : home.playVideo;

  return (
    <button type="button" className="playback-toggle" aria-label={label} title={label} onClick={onToggle}>
      <Icon name={isPlaying ? "pause" : "play"} size={16} />
    </button>
  );
}
