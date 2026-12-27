import Section from "~/components/ui/Section";
import { timeline } from "~/lib/content/site";

export default function Journey() {
  return (
    <Section id="journey" title="From hobby to shipped" className="bg-ground-deep">
      <ol className="journey">
        {timeline.map((entry) => (
          <li key={`${entry.year}-${entry.title}`} className="journey-step">
            <span className="journey-year">{entry.year}</span>
            <span className="journey-pin" aria-hidden="true" />
            <h3 className="heading-sm">{entry.title}</h3>
            <p className="mt-2 text-base text-ink-muted">{entry.description}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
