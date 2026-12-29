import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router";
import { useHasSavedKey } from "~/admin/auth/useHasSavedKey";
import AppLink from "~/components/ui/AppLink";
import ExternalLink from "~/components/ui/ExternalLink";
import Icon from "~/components/ui/Icon";
import { getSiteContent } from "~/lib/content/site";
import { neutralPath } from "~/lib/i18n/locale";
import { useLocale, useMessages } from "~/lib/i18n/useLocale";
import { TRANSITION } from "~/lib/motion";
import LanguageSwitcher from "./LanguageSwitcher";
import Logo from "./Logo";
import { getNavigation, isProjectPage } from "./navigation";
import ThemeSwitcher from "./ThemeSwitcher";
import { useActiveSection } from "./useActiveSection";
import { useOverOpening } from "./useOverOpening";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { pathname, hash } = useLocation();
  const messages = useMessages();
  const { site } = getSiteContent(useLocale());
  const hasEditorKey = useHasSavedKey();
  const path = neutralPath(pathname);
  const isOverOpening = useOverOpening(path);

  const navigation = useMemo(() => getNavigation(path, messages), [path, messages]);
  const sectionIds = useMemo(
    () => navigation.map((item) => item.to.split("#")[1]).filter((id) => id !== undefined),
    [navigation],
  );
  const activeSection = useActiveSection(sectionIds, pathname);

  const isActive = (to: string): boolean => {
    const [target, section] = to.split("#");
    if (section) return (target || path) === path && activeSection === section;
    return path === target;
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
    <motion.header
      layoutRoot
      className="site-header"
      data-theme={isOverOpening && !isOpen ? "dark" : undefined}
      data-over-opening={isOverOpening && !isOpen ? "" : undefined}
    >
      <nav className="container-page flex h-(--header-height) items-center gap-7" aria-label={messages.navigation.label}>
        <AppLink to="/" className="flex items-center gap-3 text-base font-medium whitespace-nowrap">
          <Logo />
          <span>{site.name}</span>
        </AppLink>

        <ul className="ml-auto hidden items-center gap-7 lg:flex">
          {navigation.map((item) => (
            <li key={item.to}>
              <AppLink to={item.to} className="nav-link" aria-current={isActive(item.to) ? "true" : undefined}>
                {item.label}
                {isActive(item.to) && (
                  <motion.span layoutId="nav-indicator" className="nav-indicator" transition={TRANSITION.base} />
                )}
              </AppLink>
            </li>
          ))}
        </ul>

        {!isProjectPage(path) && (
          <ul className="hidden items-center lg:flex">
            {site.socials.map((social) => (
              <li key={social.url}>
                <ExternalLink href={social.url} className="icon-btn icon-btn-compact">
                  <Icon name={social.kind} size={18} label={social.label} />
                </ExternalLink>
              </li>
            ))}
          </ul>
        )}

        <div className="hidden items-center gap-5 lg:flex">
          {hasEditorKey && (
            <Link to="/admin" className="icon-btn icon-btn-compact">
              <Icon name="edit" size={18} label={messages.navigation.editSite} />
            </Link>
          )}
          <LanguageSwitcher />
          <ThemeSwitcher />
        </div>

        <button
          type="button"
          className="icon-btn -mr-2.5 ml-auto lg:hidden"
          onClick={() => setIsOpen((open) => !open)}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
        >
          <Icon
            name={isOpen ? "close" : "menu"}
            size={24}
            label={isOpen ? messages.navigation.closeMenu : messages.navigation.openMenu}
          />
        </button>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            className="mobile-menu lg:hidden"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={TRANSITION.fast}
          >
            <ul className="grid gap-2 pt-6">
              {navigation.map((item) => (
                <li key={item.to}>
                  <AppLink to={item.to} className="heading-lg block py-2" onClick={() => setIsOpen(false)}>
                    {item.label}
                  </AppLink>
                </li>
              ))}
            </ul>
            <div className="mt-auto grid gap-5 pt-10">
              <div className="flex items-center justify-between border-t border-line pt-6">
                <LanguageSwitcher />
                <ThemeSwitcher />
              </div>
              <ul className="-ml-3 flex items-center gap-1">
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
                      <Icon name="edit" size={20} label={messages.navigation.editSite} />
                    </Link>
                  </li>
                )}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
