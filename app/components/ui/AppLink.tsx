import type { MouseEvent, ReactNode } from "react";
import { Link, useLocation } from "react-router";
import { localeOf, localizePath, neutralPath } from "~/lib/i18n/locale";
import { useMessages } from "~/lib/i18n/useLocale";

interface AppLinkProps {
  /** Route (`/projects`), section of a route (`/#contact`) or of the current one (`#details`), without locale. */
  to: string;
  children: ReactNode;
  className?: string;
  opensNewTab?: boolean;
  onClick?: () => void;
  "aria-current"?: "true" | "page";
}

/** Internal link in the current language. Scrolls smoothly within the page and cross-fades between pages. */
export default function AppLink({ to, children, className, opensNewTab, onClick, ...aria }: AppLinkProps) {
  const { pathname } = useLocation();
  const { common } = useMessages();
  const currentPath = neutralPath(pathname);
  const [path = "", section] = to.split("#");
  const targetPath = path || currentPath;
  const isSamePage = Boolean(section) && currentPath === targetPath;
  const href = localizePath(targetPath, localeOf(pathname)) + (section ? `#${section}` : "");

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.();
    if (!isSamePage || event.metaKey || event.ctrlKey || event.shiftKey) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document
      .getElementById(section)
      ?.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
  };

  if (opensNewTab) {
    return (
      <Link to={href} target="_blank" rel="noopener" className={className} onClick={onClick} {...aria}>
        {children}
        <span className="sr-only"> ({common.newTab})</span>
      </Link>
    );
  }

  return (
    <Link
      to={href}
      viewTransition={!isSamePage}
      preventScrollReset={isSamePage}
      className={className}
      onClick={handleClick}
      {...aria}
    >
      {children}
    </Link>
  );
}
