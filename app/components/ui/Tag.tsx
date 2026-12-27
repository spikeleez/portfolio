import type { ReactNode } from "react";
import Icon, { type IconName } from "./Icon";

interface TagProps {
  children: ReactNode;
  icon?: IconName;
  className?: string;
}

export default function Tag({ children, icon, className = "" }: TagProps) {
  return (
    <span className={`tag ${className}`}>
      {icon && <Icon name={icon} size={14} />}
      {children}
    </span>
  );
}
