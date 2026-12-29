import { useLocation } from "react-router";
import { localeOf, type Locale } from "./locale";
import { getMessages, type Messages } from "./messages";

/** The address decides the language, so each page is prerendered once per locale. */
export function useLocale(): Locale {
  return localeOf(useLocation().pathname);
}

export function useMessages(): Messages {
  return getMessages(useLocale());
}
