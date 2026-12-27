import type { CSSProperties, ReactNode } from "react";
import { useReveal } from "~/hooks/useReveal";

export type RevealEffect = "rise" | "pop" | "slide-left" | "slide-right";

interface RevealProps {
  children: ReactNode;
  className?: string;
  effect?: RevealEffect;
  /** Position within a group. Later items start a little after the earlier ones. */
  order?: number;
  as?: "div" | "li";
}

/** Animates its content once, when it enters the viewport. Content stays visible without JavaScript. */
export default function Reveal({
  children,
  className,
  effect = "rise",
  order = 0,
  as: Element = "div",
}: RevealProps) {
  const ref = useReveal<HTMLDivElement & HTMLLIElement>();

  return (
    <Element
      ref={ref}
      className={className}
      data-reveal={effect}
      style={{ "--reveal-order": order } as CSSProperties}
    >
      {children}
    </Element>
  );
}
