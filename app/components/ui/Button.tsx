import type { ReactNode } from "react";
import AppLink from "./AppLink";
import ExternalLink from "./ExternalLink";
import Icon, { type IconName } from "./Icon";

interface ButtonProps {
  /** Internal route (`/projects`), in-page target (`#details`) or external URL. */
  to: string;
  children: ReactNode;
  trailingIcon?: IconName;
  variant?: "primary" | "secondary";
  opensNewTab?: boolean;
  className?: string;
}

const EXTERNAL_URL = /^(?:https?:|mailto:|tel:)/;

export default function Button({
  to,
  children,
  trailingIcon,
  variant = "secondary",
  opensNewTab,
  className = "",
}: ButtonProps) {
  const classes = `btn btn-${variant} ${className}`;
  const content = (
    <>
      <span>{children}</span>
      {trailingIcon && <Icon name={trailingIcon} size={18} className="btn-trailing" />}
    </>
  );

  if (EXTERNAL_URL.test(to)) {
    return (
      <ExternalLink href={to} className={classes}>
        {content}
      </ExternalLink>
    );
  }

  return (
    <AppLink to={to} opensNewTab={opensNewTab} className={classes}>
      {content}
    </AppLink>
  );
}
