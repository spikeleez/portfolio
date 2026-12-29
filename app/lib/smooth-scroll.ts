import { animate } from "framer-motion";

const EASE_IN_OUT = [0.65, 0, 0.35, 1] as const;
const MIN_SECONDS = 0.5;
const MAX_SECONDS = 1.3;
const PIXELS_PER_SECOND = 3200;
const TAKEOVER_EVENTS = ["wheel", "touchstart", "pointerdown", "keydown"] as const;

const listeners = new Set<() => void>();
let targetId: string | null = null;
let stopCurrent: (() => void) | null = null;

function setTarget(id: string | null) {
  targetId = id;
  listeners.forEach((notify) => notify());
}

/** Where `scrollIntoView` would leave the page. */
function scrollPositionOf(element: Element): number {
  const { scrollHeight, clientHeight } = document.documentElement;
  const padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
  const margin = parseFloat(getComputedStyle(element).scrollMarginTop) || 0;
  const top = element.getBoundingClientRect().top + window.scrollY - padding - margin;
  return Math.min(Math.max(top, 0), scrollHeight - clientHeight);
}

export function subscribeToScrollTarget(notify: () => void): () => void {
  listeners.add(notify);
  return () => listeners.delete(notify);
}

export function getScrollTarget(): string | null {
  return targetId;
}

/** Glides to a section, following it if the layout moves. Resolves to `false` when the visitor takes over. */
export function smoothScrollTo(id: string): Promise<boolean> {
  stopCurrent?.();

  const element = document.getElementById(id);
  if (!element) return Promise.resolve(false);

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    element.scrollIntoView();
    return Promise.resolve(true);
  }

  const start = window.scrollY;
  const distance = Math.abs(scrollPositionOf(element) - start);
  const duration = Math.min(Math.max(distance / PIXELS_PER_SECOND, MIN_SECONDS), MAX_SECONDS);

  return new Promise((resolve) => {
    const finish = (hasArrived: boolean) => {
      animation.stop();
      TAKEOVER_EVENTS.forEach((event) => window.removeEventListener(event, stop));
      stopCurrent = null;
      setTarget(null);
      resolve(hasArrived);
    };
    const stop = () => finish(false);

    const animation = animate(0, 1, {
      duration,
      ease: EASE_IN_OUT,
      onUpdate: (progress) =>
        window.scrollTo({ top: start + (scrollPositionOf(element) - start) * progress, behavior: "instant" }),
      onComplete: () => finish(true),
    });

    stopCurrent = stop;
    setTarget(id);
    TAKEOVER_EVENTS.forEach((event) => window.addEventListener(event, stop, { passive: true }));
  });
}
