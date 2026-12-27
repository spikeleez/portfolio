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

/** Browsers throw on any storage access when the visitor blocks site data. */
function withStorage<T>(access: () => T, fallback: T): T {
  try {
    return access();
  } catch {
    return fallback;
  }
}
