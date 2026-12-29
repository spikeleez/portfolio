import { useReducedMotion } from "framer-motion";
import { useState, type RefObject } from "react";
import { useHydrated } from "./useHydrated";
import { useInView } from "./useInView";

interface BackgroundPlayback {
  /** What the visitor asked for. Starts off when the system asks for less motion. */
  isEnabled: boolean;
  /** Whether it should move right now, which also needs the area to be on screen. */
  isPlaying: boolean;
  toggle: () => void;
}

export function useBackgroundPlayback(areaRef: RefObject<Element | null>): BackgroundPlayback {
  const [choice, setChoice] = useState<boolean | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const isHydrated = useHydrated();
  const isInView = useInView(areaRef);
  const isEnabled = choice ?? !(isHydrated && prefersReducedMotion);

  return {
    isEnabled,
    isPlaying: isHydrated && isEnabled && isInView,
    toggle: () => setChoice(!isEnabled),
  };
}
