import type { ComponentType, CSSProperties } from "react";
import type { Random } from "~/lib/random";

export const BANNER_WIDTH = 640;
export const BANNER_HEIGHT = 360;

export interface MotifProps {
  random: Random;
}

export type Motif = ComponentType<MotifProps>;

export const BANNER_COLORS = {
  ink: "var(--color-ink)",
  ground: "var(--color-ground-deep)",
  base: "var(--category-color)",
  bright: "var(--banner-bright)",
  dim: "var(--banner-dim)",
  spark: "var(--banner-spark)",
} as const;

/** Starts a looping animation partway through, so repeated elements do not move in unison. */
export function loopOffset(seconds: number): CSSProperties {
  return { animationDelay: `${-seconds}s` };
}

/** Places an element on `path`; `progress` (0 to 1) is also where it rests when motion is off. */
export function travelAlong(path: string, progress: number, duration: number): CSSProperties {
  return {
    offsetPath: `path("${path}")`,
    offsetDistance: `${progress * 100}%`,
    animationDuration: `${duration}s`,
    animationDelay: `${-progress * duration}s`,
  };
}
