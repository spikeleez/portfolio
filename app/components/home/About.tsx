import AnimatedHeading from "~/components/ui/AnimatedHeading";
import Reveal from "~/components/ui/Reveal";
import { about } from "~/lib/content/site";

export default function About() {
  return (
    <section id="about" className="section bg-ground-deep">
      <div className="container-page grid gap-10 lg:grid-cols-2 lg:gap-16">
        <AnimatedHeading className="heading-lg">{about.title}</AnimatedHeading>
        <div className="space-y-5 text-lg">
          {about.paragraphs.map((paragraph, index) => (
            <Reveal key={paragraph} effect="slide-right" order={index}>
              <p>{paragraph}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
