import { useEffect, useState, useSyncExternalStore } from "react";
import { getScrollTarget, subscribeToScrollTarget } from "~/lib/smooth-scroll";

/** Section a link is scrolling to, or else the one crossing the middle of the viewport. `null` above the first one. */
export function useActiveSection(ids: readonly string[], pathname: string): string | null {
  const [activeId, setActiveId] = useState<string | null>(null);
  const scrollTarget = useSyncExternalStore(subscribeToScrollTarget, getScrollTarget, () => null);

  useEffect(() => {
    setActiveId(null);

    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        setActiveId(ids.find((id) => visible.has(id)) ?? null);
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );

    for (const id of ids) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }

    return () => observer.disconnect();
  }, [ids, pathname]);

  return scrollTarget ?? activeId;
}
