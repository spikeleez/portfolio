import type { MouseEvent, ReactNode } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { localeOf, localizePath, neutralPath } from "~/lib/i18n/locale";
import { smoothScrollTo } from "~/lib/smooth-scroll";

interface AppLinkProps {
  /** Route (`/projects`), section of a route (`/#contact`) or of the current one (`#details`), without locale. */
  to: string;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  "aria-current"?: "true" | "page";
}

/** Internal link in the current language. Scrolls smoothly within the page and cross-fades between pages. */
export default function AppLink({ to, children, className, onClick, ...aria }: AppLinkProps) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const currentPath = neutralPath(pathname);
  const [path = "", section] = to.split("#");
  const targetPath = path || currentPath;
  const isSamePage = Boolean(section) && currentPath === targetPath;
  const href = localizePath(targetPath, localeOf(pathname)) + (section ? `#${section}` : "");

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.();
    if (!isSamePage || event.metaKey || event.ctrlKey || event.shiftKey) return;

    // The router jumps to the section as soon as the address changes, so it only changes on arrival.
    event.preventDefault();
    smoothScrollTo(section).then((hasArrived) => {
      if (hasArrived) navigate(href, { preventScrollReset: true });
    });
  };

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
