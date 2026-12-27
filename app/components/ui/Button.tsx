import type { ReactNode } from "react";
import AppLink from "./AppLink";
import ExternalLink from "./ExternalLink";
import Icon, { type IconName } from "./Icon";

interface ButtonProps {
  /** Internal route (`/projects`), in-page target (`/#contact`) or external URL. */
  to: string;
  children: ReactNode;
  icon?: IconName;
  trailingIcon?: IconName;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
}

const EXTERNAL_URL = /^(?:https?:|mailto:|tel:)/;

export default function Button({
  to,
  children,
  icon,
  trailingIcon,
  variant = "secondary",
  className = "",
}: ButtonProps) {
  const classes = `btn btn-${variant} ${className}`;
  const content = (
    <>
      {icon && <Icon name={icon} size={18} />}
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
    <AppLink to={to} className={classes}>
      {content}
    </AppLink>
  );
}
