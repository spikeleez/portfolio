const EXTERNAL_URL = /^(?:https?:|data:|blob:)/;

/** Resolves a path relative to `public/` against the deploy base; external URLs pass through. */
export function resolveAsset(src: string): string {
  if (EXTERNAL_URL.test(src)) return src;
  return import.meta.env.BASE_URL + src.replace(/^\/+/, "");
}
