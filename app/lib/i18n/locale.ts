export const LOCALES = [
  { id: "en", label: "EN", name: "English", htmlLang: "en" },
  { id: "pt", label: "PT", name: "Português", htmlLang: "pt-BR" },
] as const;

export type Locale = (typeof LOCALES)[number]["id"];

/** Served without a prefix. Every other locale lives under `/<id>`. */
export const DEFAULT_LOCALE: Locale = "en";

export const LOCALE_STORAGE_KEY = "portfolio-locale";

function splitLocale(pathname: string): { locale: Locale; path: string } {
  const [, first, ...rest] = pathname.replace(/\/+$/, "").split("/");
  const prefixed = LOCALES.find(({ id }) => id === first && id !== DEFAULT_LOCALE);

  return prefixed
    ? { locale: prefixed.id, path: `/${rest.join("/")}` }
    : { locale: DEFAULT_LOCALE, path: pathname.replace(/\/+$/, "") || "/" };
}

export function localeOf(pathname: string): Locale {
  return splitLocale(pathname).locale;
}

/** The same path for every locale, without a prefix or a trailing slash. */
export function neutralPath(pathname: string): string {
  return splitLocale(pathname).path;
}

/** Adds the locale prefix to a neutral path such as `/projects` or `/#about`. */
export function localizePath(path: string, locale: Locale): string {
  if (locale === DEFAULT_LOCALE) return path;
  return `/${locale}${path === "/" ? "" : path}`;
}
