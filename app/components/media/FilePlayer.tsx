import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import Icon, { type IconName } from "~/components/ui/Icon";
import { useIdle } from "~/hooks/useIdle";
import { useVideoControls } from "~/hooks/useVideoControls";
import { useMessages } from "~/lib/i18n/useLocale";
import { formatVideoTime } from "~/lib/video";

interface FilePlayerProps {
  src: string;
  title: string;
}

interface ControlButtonProps {
  icon: IconName;
  label: string;
  onClick: () => void;
}

const SEEK_STEP_SECONDS = 5;
const CONTROLS_IDLE_DELAY = 2500;

function ControlButton({ icon, label, onClick }: ControlButtonProps) {
  return (
    <button type="button" className="icon-btn" aria-label={label} title={label} onClick={onClick}>
      <Icon name={icon} size={20} />
    </button>
  );
}

function PlaybackError({ src }: { src: string }) {
  const { media } = useMessages();

  return (
    <div role="alert" className="absolute inset-0 grid place-content-center justify-items-center gap-4 p-6 text-center">
      <Icon name="video" size={40} className="text-ink-faint" />
      <p className="text-ink-muted">{media.loadError}</p>
      <a href={src} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
        {media.openFile}
        <Icon name="external" size={18} />
      </a>
    </div>
  );
}

export default function FilePlayer({ src, title }: FilePlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { media } = useMessages();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasError, setHasError] = useState(false);
  const { isIdle, wake } = useIdle(CONTROLS_IDLE_DELAY);
  const controls = useVideoControls(videoRef, containerRef);
  const { isPlaying, isMuted, isFullscreen, currentTime, duration, bufferedTime } = controls;

  useEffect(() => {
    containerRef.current?.focus({ preventScroll: true });
  }, []);

  if (hasError) return <PlaybackError src={src} />;

  const shortcuts: Record<string, () => void> = {
    " ": controls.togglePlay,
    k: controls.togglePlay,
    m: controls.toggleMute,
    f: controls.toggleFullscreen,
    ArrowLeft: () => controls.seek(currentTime - SEEK_STEP_SECONDS),
    ArrowRight: () => controls.seek(currentTime + SEEK_STEP_SECONDS),
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    wake();
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    if (event.key === " " && event.target instanceof HTMLButtonElement) return;

    const shortcut = shortcuts[event.key];
    if (!shortcut) return;
    event.preventDefault();
    shortcut();
  };

  const toPercent = (time: number) => `${duration > 0 ? (time / duration) * 100 : 0}%`;
  const seekStyle = {
    "--played": toPercent(currentTime),
    "--buffered": toPercent(Math.max(bufferedTime, currentTime)),
  } as CSSProperties;

  return (
    <div
      ref={containerRef}
      role="group"
      aria-label={media.player(title)}
      tabIndex={-1}
      onKeyDown={handleKeyDown}
      onPointerMove={wake}
      onPointerDown={wake}
      className={`absolute inset-0 bg-black outline-none ${isPlaying && isIdle ? "cursor-none" : ""}`}
    >
      <video
        ref={videoRef}
        src={src}
        autoPlay
        playsInline
        onClick={controls.togglePlay}
        onError={() => setHasError(true)}
        className="size-full object-contain"
      />
      <div className="video-controls" data-hidden={isPlaying && isIdle}>
        <input
          type="range"
          className="video-seek"
          aria-label={media.seek}
          aria-valuetext={media.seekPosition(formatVideoTime(currentTime), formatVideoTime(duration))}
          min={0}
          max={duration || 1}
          step="any"
          value={currentTime}
          style={seekStyle}
          onChange={(event) => controls.seek(Number(event.target.value))}
        />
        <div className="flex items-center gap-1">
          <ControlButton
            icon={isPlaying ? "pause" : "play"}
            label={isPlaying ? media.pause : media.play}
            onClick={controls.togglePlay}
          />
          <ControlButton
            icon={isMuted ? "volume-off" : "volume"}
            label={isMuted ? media.unmute : media.mute}
            onClick={controls.toggleMute}
          />
          <span className="px-2 text-sm tabular-nums">
            {formatVideoTime(currentTime)} / {formatVideoTime(duration)}
          </span>
          <span className="ml-auto">
            <ControlButton
              icon={isFullscreen ? "fullscreen-exit" : "fullscreen"}
              label={isFullscreen ? media.exitFullscreen : media.fullscreen}
              onClick={controls.toggleFullscreen}
            />
          </span>
        </div>
      </div>
    </div>
  );
}
