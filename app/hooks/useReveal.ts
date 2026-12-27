import { useEffect, useRef, type RefObject } from "react";

type RevealState = "pending" | "revealed";

let observer: IntersectionObserver | null = null;

function setState(element: HTMLElement, state: RevealState): void {
  element.dataset.revealState = state;
}

function getObserver(): IntersectionObserver {
  observer ??= new IntersectionObserver(
    (entries) => {
      for (const { isIntersecting, boundingClientRect, target } of entries) {
        const isAboveViewport = boundingClientRect.bottom < 0;
        if (!isIntersecting && !isAboveViewport) continue;
        setState(target as HTMLElement, "revealed");
        observer?.unobserve(target);
      }
    },
    { rootMargin: "0px 0px -12% 0px" },
  );
  return observer;
}

/** Holds an element back while it is below the viewport and marks it as revealed once it enters. */
export function useReveal<T extends HTMLElement>(): RefObject<T | null> {
  const ref = useRef<T>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || element.getBoundingClientRect().top < window.innerHeight) return;

    setState(element, "pending");
    getObserver().observe(element);
    return () => observer?.unobserve(element);
  }, []);

  return ref;
}
