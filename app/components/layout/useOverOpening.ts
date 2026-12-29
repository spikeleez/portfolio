import { useEffect, useState } from "react";
import { hasImmersiveOpening } from "./navigation";

const HEADER_LINE = "0px 0px -99% 0px";

/** Whether the top of the viewport is still over the `[data-opening]` of the page. */
export function useOverOpening(path: string): boolean {
  const [isOver, setIsOver] = useState(() => hasImmersiveOpening(path));

  useEffect(() => {
    const opening = document.querySelector("[data-opening]");
    if (!opening) {
      setIsOver(false);
      return;
    }

    const observer = new IntersectionObserver(([entry]) => setIsOver(entry.isIntersecting), {
      rootMargin: HEADER_LINE,
    });
    observer.observe(opening);
    return () => observer.disconnect();
  }, [path]);

  return isOver;
}
