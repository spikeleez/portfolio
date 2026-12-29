import { withStorage } from "~/lib/storage";

const STORAGE_KEY = "portfolio-editor-token";

export function readToken(): string | null {
  return withStorage(
    () => sessionStorage.getItem(STORAGE_KEY) ?? localStorage.getItem(STORAGE_KEY),
    null,
  );
}

export function saveToken(token: string, remember: boolean): void {
  clearToken();
  withStorage(() => (remember ? localStorage : sessionStorage).setItem(STORAGE_KEY, token), undefined);
}

export function clearToken(): void {
  withStorage(() => {
    sessionStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(STORAGE_KEY);
  }, undefined);
}
