import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";
import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";
import Button from "~/components/ui/Button";
import { resolveAsset } from "~/lib/assets";
import { LOCALES } from "~/lib/i18n/locale";
import { useLocale, useMessages } from "~/lib/i18n/useLocale";
import { preferencesScript } from "~/lib/preferences-script";
import { DEFAULT_THEME, THEME_COLORS } from "~/lib/theme";
import type { Route } from "./+types/root";
import "./app.css";

export const links: Route.LinksFunction = () => [
  { rel: "icon", href: resolveAsset("favicon.ico"), sizes: "32x32" },
  { rel: "icon", href: resolveAsset("favicon.svg"), type: "image/svg+xml" },
  { rel: "apple-touch-icon", href: resolveAsset("apple-touch-icon.png") },
];

export function Layout({ children }: { children: ReactNode }) {
  const locale = useLocale();
  const htmlLang = LOCALES.find(({ id }) => id === locale)?.htmlLang;

  return (
    <html lang={htmlLang} data-theme={DEFAULT_THEME} suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content={THEME_COLORS[DEFAULT_THEME]} suppressHydrationWarning />
        <script dangerouslySetInnerHTML={{ __html: preferencesScript }} />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Outlet />
    </MotionConfig>
  );
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  const { common, errors } = useMessages();
  const isNotFound = isRouteErrorResponse(error) && error.status === 404;
  const stack = import.meta.env.DEV && error instanceof Error ? error.stack : undefined;

  return (
    <main className="container-page section">
      <h1 className="heading-xl">{isNotFound ? errors.notFoundTitle : errors.failureTitle}</h1>
      <p className="mt-6 text-xl text-ink-muted">{isNotFound ? errors.notFoundText : errors.failureText}</p>
      <div className="mt-10">
        <Button to="/" variant="primary">
          {common.backToHome}
        </Button>
      </div>
      {stack && (
        <pre className="mt-8 overflow-x-auto rounded-control bg-surface p-4 font-mono text-sm">
          <code>{stack}</code>
        </pre>
      )}
    </main>
  );
}
