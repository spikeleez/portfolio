import AnimatedHeading from "~/components/ui/AnimatedHeading";
import Reveal from "~/components/ui/Reveal";
import { getSiteContent } from "~/lib/content/site";
import { useLocale } from "~/lib/i18n/useLocale";

export default function About() {
  const { about } = getSiteContent(useLocale());

  return (
    <section id="about" className="section">
      <div className="container-page grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.32fr)] lg:gap-18">
        <AnimatedHeading className="heading-lg">{about.title}</AnimatedHeading>
        <div className="grid gap-5 text-lg text-ink-muted md:text-xl md:leading-normal">
          {about.paragraphs.map((paragraph, index) => (
            <Reveal key={paragraph} order={index}>
              <p>{paragraph}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
