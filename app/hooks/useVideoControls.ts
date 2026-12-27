import { useCallback, useEffect, useState, type RefObject } from "react";

export interface VideoControls {
  isPlaying: boolean;
  isMuted: boolean;
  isFullscreen: boolean;
  currentTime: number;
  duration: number;
  bufferedTime: number;
  togglePlay: () => void;
  toggleMute: () => void;
  toggleFullscreen: () => void;
  seek: (time: number) => void;
}

type WebKitVideoElement = HTMLVideoElement & { webkitEnterFullscreen?: () => void };

export function useVideoControls(
  videoRef: RefObject<HTMLVideoElement | null>,
  containerRef: RefObject<HTMLElement | null>,
): VideoControls {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [bufferedTime, setBufferedTime] = useState(0);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const syncPlayback = () => setIsPlaying(!video.paused && !video.ended);
    const syncVolume = () => setIsMuted(video.muted || video.volume === 0);
    const syncTime = () => setCurrentTime(video.currentTime);
    const syncDuration = () => setDuration(Number.isFinite(video.duration) ? video.duration : 0);
    const syncBuffer = () => {
      const { buffered } = video;
      setBufferedTime(buffered.length > 0 ? buffered.end(buffered.length - 1) : 0);
    };

    const listeners: [string, () => void][] = [
      ["play", syncPlayback],
      ["pause", syncPlayback],
      ["ended", syncPlayback],
      ["volumechange", syncVolume],
      ["timeupdate", syncTime],
      ["seeking", syncTime],
      ["durationchange", syncDuration],
      ["progress", syncBuffer],
    ];

    listeners.forEach(([event, listener]) => {
      listener();
      video.addEventListener(event, listener);
    });
    return () => listeners.forEach(([event, listener]) => video.removeEventListener(event, listener));
  }, [videoRef]);

  useEffect(() => {
    const syncFullscreen = () =>
      setIsFullscreen(document.fullscreenElement !== null && document.fullscreenElement === containerRef.current);

    document.addEventListener("fullscreenchange", syncFullscreen);
    return () => document.removeEventListener("fullscreenchange", syncFullscreen);
  }, [containerRef]);

  const togglePlay = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) video.play().catch(() => undefined);
    else video.pause();
  }, [videoRef]);

  const toggleMute = useCallback(() => {
    const video = videoRef.current;
    if (video) video.muted = !video.muted;
  }, [videoRef]);

  const toggleFullscreen = useCallback(() => {
    const container = containerRef.current;
    const video = videoRef.current as WebKitVideoElement | null;

    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => undefined);
    } else if (container?.requestFullscreen) {
      container.requestFullscreen().catch(() => undefined);
    } else {
      // iPhone Safari only supports fullscreen on the video element itself.
      video?.webkitEnterFullscreen?.();
    }
  }, [containerRef, videoRef]);

  const seek = useCallback(
    (time: number) => {
      const video = videoRef.current;
      if (!video || !Number.isFinite(video.duration)) return;
      video.currentTime = Math.min(Math.max(time, 0), video.duration);
    },
    [videoRef],
  );

  return {
    isPlaying,
    isMuted,
    isFullscreen,
    currentTime,
    duration,
    bufferedTime,
    togglePlay,
    toggleMute,
    toggleFullscreen,
    seek,
  };
}
