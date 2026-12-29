import { withStorage } from "./storage";

export type Theme = "dark" | "light";

export const DEFAULT_THEME: Theme = "dark";
export const THEME_STORAGE_KEY = "portfolio-theme";
export const THEME_COLORS: Record<Theme, string> = { dark: "#0b0b0c", light: "#f6f6f6" };

const listeners = new Set<() => void>();

export function readTheme(): Theme {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

export function subscribeToTheme(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function applyTheme(theme: Theme): void {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEME_COLORS[theme]);
  withStorage(() => localStorage.setItem(THEME_STORAGE_KEY, theme), undefined);
  listeners.forEach((listener) => listener());
}
