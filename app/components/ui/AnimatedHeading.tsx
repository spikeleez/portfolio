import { Fragment, type CSSProperties } from "react";
import { useReveal } from "~/hooks/useReveal";

interface AnimatedHeadingProps {
  children: string;
  className?: string;
  as?: "h1" | "h2";
}

/** Heading whose words rise into place one after another. */
export default function AnimatedHeading({ children, className = "", as: Heading = "h2" }: AnimatedHeadingProps) {
  const ref = useReveal<HTMLHeadingElement>();
  const words = children.split(" ");

  return (
    <Heading ref={ref} className={`animated-heading ${className}`}>
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          <span className="animated-word">
            <span style={{ "--reveal-order": index } as CSSProperties}>{word}</span>
          </span>
          {index < words.length - 1 && " "}
        </Fragment>
      ))}
    </Heading>
  );
}
