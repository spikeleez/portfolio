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
import type { Route } from "./+types/root";
import "./app.css";

export const links: Route.LinksFunction = () => [
  { rel: "icon", href: resolveAsset("favicon.ico"), sizes: "32x32" },
  { rel: "icon", href: resolveAsset("favicon.svg"), type: "image/svg+xml" },
  { rel: "apple-touch-icon", href: resolveAsset("apple-touch-icon.png") },
];

export function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#17181b" />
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
  const isNotFound = isRouteErrorResponse(error) && error.status === 404;
  const stack = import.meta.env.DEV && error instanceof Error ? error.stack : undefined;

  return (
    <main className="container-page section">
      <h1 className="heading-lg">{isNotFound ? "Page not found" : "Something went wrong"}</h1>
      <p className="mt-4 text-lg text-ink-muted">
        {isNotFound
          ? "This address does not exist or has moved."
          : "The page could not be loaded. Try again in a moment."}
      </p>
      <div className="mt-8">
        <Button to="/" variant="primary" icon="arrow-left">
          Back to home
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
