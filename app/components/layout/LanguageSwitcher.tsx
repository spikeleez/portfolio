import { Link, useLocation } from "react-router";
import { LOCALE_STORAGE_KEY, LOCALES, localeOf, localizePath, neutralPath, type Locale } from "~/lib/i18n/locale";
import { useMessages } from "~/lib/i18n/useLocale";
import { withStorage } from "~/lib/storage";

function rememberLocale(locale: Locale): void {
  withStorage(() => localStorage.setItem(LOCALE_STORAGE_KEY, locale), undefined);
}

/** Links to the same page in each language. */
export default function LanguageSwitcher() {
  const { pathname, search } = useLocation();
  const { preferences } = useMessages();
  const current = localeOf(pathname);

  return (
    <ul className="language-switcher" aria-label={preferences.language}>
      {LOCALES.map(({ id, label, name, htmlLang }) => (
        <li key={id}>
          <Link
            to={{ pathname: localizePath(neutralPath(pathname), id), search }}
            replace
            viewTransition
            preventScrollReset
            lang={htmlLang}
            hrefLang={htmlLang}
            aria-label={name}
            aria-current={id === current ? "true" : undefined}
            onClick={() => rememberLocale(id)}
          >
            {label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
