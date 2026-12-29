import { LOCALE_STORAGE_KEY, LOCALES, DEFAULT_LOCALE } from "./i18n/locale";
import { THEME_COLORS, THEME_STORAGE_KEY } from "./theme";

const BASE_URL = import.meta.env.BASE_URL;
const OTHER_LOCALES = LOCALES.map(({ id }) => id).filter((id) => id !== DEFAULT_LOCALE);

/**
 * Runs in the document head, before the first paint, so a returning visitor never sees
 * the default theme or language flash by.
 */
export const preferencesScript = `
try {
  var locale = localStorage.getItem(${JSON.stringify(LOCALE_STORAGE_KEY)});
  if (location.pathname === ${JSON.stringify(BASE_URL)} && ${JSON.stringify(OTHER_LOCALES)}.indexOf(locale) > -1) {
    location.replace(${JSON.stringify(BASE_URL)} + locale + "/" + location.search + location.hash);
  }
  if (localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)}) === "light") {
    document.documentElement.dataset.theme = "light";
    document.querySelector('meta[name="theme-color"]').content = ${JSON.stringify(THEME_COLORS.light)};
  }
} catch (error) {}
`.trim();
