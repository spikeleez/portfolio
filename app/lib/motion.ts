import type { Transition } from "framer-motion";

export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export const DURATION = {
  fast: 0.18,
  base: 0.32,
  slow: 0.6,
} as const;

export const TRANSITION: Record<keyof typeof DURATION, Transition> = {
  fast: { duration: DURATION.fast, ease: EASE_OUT },
  base: { duration: DURATION.base, ease: EASE_OUT },
  slow: { duration: DURATION.slow, ease: EASE_OUT },
};

export const SPRING: Transition = { type: "spring", stiffness: 380, damping: 26 };

/** Shared name that morphs a project cover from its card into its page. */
export function coverTransitionName(slug: string): string {
  return `cover-${slug}`;
}
