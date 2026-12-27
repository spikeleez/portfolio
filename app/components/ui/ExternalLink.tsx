import type { ReactNode } from "react";

interface ExternalLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
}

const WEB_URL = /^https?:/;

/** Opens websites in a new tab; `mailto:` and `tel:` go straight to their app. */
export default function ExternalLink({ href, children, className }: ExternalLinkProps) {
  const newTabProps = WEB_URL.test(href) ? { target: "_blank", rel: "noopener noreferrer" } : {};

  return (
    <a href={href} className={className} {...newTabProps}>
      {children}
    </a>
  );
}
