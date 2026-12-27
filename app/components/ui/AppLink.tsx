import type { MouseEvent, ReactNode } from "react";
import { Link, useLocation } from "react-router";

interface AppLinkProps {
  /** Route (`/projects`) or section of a route (`/#contact`). */
  to: string;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  "aria-current"?: "true" | "page";
}

/** Internal link that scrolls smoothly within the page and cross-fades between pages. */
export default function AppLink({ to, children, className, onClick, ...aria }: AppLinkProps) {
  const { pathname } = useLocation();
  const [path, section] = to.split("#");
  const isSamePage = Boolean(section) && pathname === path;

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.();
    if (!isSamePage || event.metaKey || event.ctrlKey || event.shiftKey) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document
      .getElementById(section)
      ?.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
  };

  return (
    <Link
      to={to}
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
