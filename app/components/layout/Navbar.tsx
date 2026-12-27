import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";
import { useHasSavedKey } from "~/admin/auth/useHasSavedKey";
import AppLink from "~/components/ui/AppLink";
import ExternalLink from "~/components/ui/ExternalLink";
import Icon from "~/components/ui/Icon";
import { site } from "~/lib/content/site";
import { TRANSITION } from "~/lib/motion";
import Logo from "./Logo";
import { navigation } from "./navigation";
import { useActiveSection } from "./useActiveSection";

const SECTION_IDS = navigation
  .map((item) => item.to.split("#")[1])
  .filter((id): id is string => Boolean(id));

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { pathname, hash } = useLocation();
  const hasEditorKey = useHasSavedKey();
  const activeSection = useActiveSection(SECTION_IDS, pathname);

  const isActive = (to: string): boolean => {
    const [path, section] = to.split("#");
    if (section) return pathname === "/" && activeSection === section;
    return pathname.startsWith(path);
  };

  useEffect(() => setIsOpen(false), [pathname, hash]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen]);

  return (
    <header className="site-header">
      <nav className="container-page flex h-16 items-center gap-6" aria-label="Main">
        <AppLink to="/" className="flex items-center gap-3 font-semibold whitespace-nowrap">
          <Logo />
          <span>{site.name}</span>
        </AppLink>

        <ul className="ml-auto hidden items-center gap-1 lg:flex">
          {navigation.map((item) => (
            <li key={item.to}>
              <AppLink
                to={item.to}
                className="nav-link"
                aria-current={isActive(item.to) ? "true" : undefined}
              >
                {item.label}
                {isActive(item.to) && (
                  <motion.span layoutId="nav-indicator" className="nav-indicator" transition={TRANSITION.base} />
                )}
              </AppLink>
            </li>
          ))}
        </ul>

        <ul className="hidden items-center gap-1 lg:flex">
          {site.socials.map((social) => (
            <li key={social.url}>
              <ExternalLink href={social.url} className="icon-btn">
                <Icon name={social.kind} size={20} label={social.label} />
              </ExternalLink>
            </li>
          ))}
          {hasEditorKey && (
            <li>
              <Link to="/admin" className="icon-btn">
                <Icon name="edit" size={20} label="Edit site" />
              </Link>
            </li>
          )}
        </ul>

        <button
          type="button"
          className="icon-btn ml-auto lg:hidden"
          onClick={() => setIsOpen((open) => !open)}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
        >
          <Icon name={isOpen ? "close" : "menu"} size={24} label={isOpen ? "Close menu" : "Open menu"} />
        </button>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-b border-line bg-ground lg:hidden"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={TRANSITION.fast}
          >
            <ul className="container-page py-3">
              {navigation.map((item) => (
                <li key={item.to}>
                  <AppLink
                    to={item.to}
                    className="flex items-center gap-4 py-3 text-lg font-medium"
                    onClick={() => setIsOpen(false)}
                  >
                    <Icon name={item.icon} size={20} className="text-ink-muted" />
                    {item.label}
                  </AppLink>
                </li>
              ))}
              {site.socials.map((social) => (
                <li key={social.url}>
                  <ExternalLink
                    href={social.url}
                    className="flex items-center gap-4 py-3 text-lg font-medium"
                  >
                    <Icon name={social.kind} size={20} className="text-ink-muted" />
                    {social.label}
                  </ExternalLink>
                </li>
              ))}
              {hasEditorKey && (
                <li>
                  <Link to="/admin" className="flex items-center gap-4 py-3 text-lg font-medium">
                    <Icon name="edit" size={20} className="text-ink-muted" />
                    Edit site
                  </Link>
                </li>
              )}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
