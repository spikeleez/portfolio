import type { ButtonHTMLAttributes } from "react";
import Icon, { type IconName } from "~/components/ui/Icon";

interface ActionButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon?: IconName;
  variant?: "primary" | "secondary" | "ghost";
}

export default function ActionButton({
  icon,
  variant = "secondary",
  type = "button",
  className = "",
  children,
  ...props
}: ActionButtonProps) {
  return (
    <button type={type} className={`btn btn-${variant} ${className}`} {...props}>
      {icon && <Icon name={icon} size={18} />}
      <span>{children}</span>
    </button>
  );
}
