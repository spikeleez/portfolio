import type { CSSProperties } from "react";
import Section from "~/components/ui/Section";
import { timeline } from "~/lib/content/site";

export default function Journey() {
  return (
    <div id="journey" className="journey-track" style={{ "--steps": timeline.length } as CSSProperties}>
      <Section title="From hobby to shipped" className="journey-stage bg-ground-deep">
        <ol className="journey">
          {timeline.map((entry, index) => (
            <li
              key={`${entry.year}-${entry.title}`}
              className="journey-step"
              style={{ "--step": index } as CSSProperties}
            >
              <span className="journey-year">{entry.year}</span>
              <span className="journey-pin" aria-hidden="true" />
              <div className="journey-text">
                <h3 className="heading-sm">{entry.title}</h3>
                <p className="mt-2 text-base text-ink-muted">{entry.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>
    </div>
  );
}
