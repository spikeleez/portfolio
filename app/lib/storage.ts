/** Browsers throw on any storage access when the visitor blocks site data. */
export function withStorage<T>(access: () => T, fallback: T): T {
  try {
    return access();
  } catch {
    return fallback;
  }
}
