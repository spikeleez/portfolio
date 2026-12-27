import type { ReactNode } from "react";
import AnimatedHeading from "./AnimatedHeading";
import Reveal from "./Reveal";

interface SectionProps {
  id?: string;
  title?: string;
  intro?: ReactNode;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}

export default function Section({ id, title, intro, action, children, className = "" }: SectionProps) {
  return (
    <section id={id} className={`section ${className}`}>
      <div className="container-page">
        {title && (
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6 md:mb-14">
            <div className="max-w-2xl">
              <AnimatedHeading className="heading-lg">{title}</AnimatedHeading>
              {intro && (
                <Reveal order={2}>
                  <p className="mt-4 text-lg text-ink-muted">{intro}</p>
                </Reveal>
              )}
            </div>
            {action && <Reveal effect="slide-right">{action}</Reveal>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
