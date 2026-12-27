import type { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  className?: string;
}

/** Eases its content in as it enters the viewport. Always visible without scroll-timeline support. */
export default function Reveal({ children, className = "" }: RevealProps) {
  return <div className={`reveal ${className}`}>{children}</div>;
}
