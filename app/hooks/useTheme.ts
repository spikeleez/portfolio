import { useCallback, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { applyTheme, DEFAULT_THEME, readTheme, subscribeToTheme, type Theme } from "~/lib/theme";

export function useTheme(): { theme: Theme; toggleTheme: () => void } {
  const theme = useSyncExternalStore(subscribeToTheme, readTheme, () => DEFAULT_THEME);

  const toggleTheme = useCallback(() => {
    const next: Theme = readTheme() === "dark" ? "light" : "dark";
    if (!document.startViewTransition) {
      applyTheme(next);
      return;
    }
    document.startViewTransition(() => flushSync(() => applyTheme(next)));
  }, []);

  return { theme, toggleTheme };
}
