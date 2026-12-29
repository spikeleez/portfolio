import type { CSSProperties } from "react";
import Section from "~/components/ui/Section";
import { getSiteContent } from "~/lib/content/site";
import { useLocale, useMessages } from "~/lib/i18n/useLocale";

export default function Journey() {
  const { timeline } = getSiteContent(useLocale());
  const { home } = useMessages();

  return (
    <div id="journey" className="journey-track" style={{ "--steps": timeline.length } as CSSProperties}>
      <Section title={home.journeyTitle} className="journey-stage">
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
                <h3 className="text-base font-medium">{entry.title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-normal text-ink-muted">{entry.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>
    </div>
  );
}
