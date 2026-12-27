import AnimatedHeading from "~/components/ui/AnimatedHeading";
import Button from "~/components/ui/Button";
import Reveal from "~/components/ui/Reveal";
import { site } from "~/lib/content/site";

export default function Contact() {
  return (
    <section id="contact" className="contact section">
      <div className="container-page">
        <AnimatedHeading className="heading-xl">Looking for a gameplay programmer?</AnimatedHeading>
        <div className="mt-8 flex flex-wrap items-center gap-x-10 gap-y-6">
          <Reveal order={2}>
            <p className="max-w-md text-xl">
              I am open to new opportunities in C++, GAS and multiplayer. Send me a message.
            </p>
          </Reveal>
          <div className="flex flex-wrap gap-3">
            {site.socials.map((social, index) => (
              <Reveal key={social.url} effect="pop" order={index + 3}>
                <Button to={social.url} icon={social.kind} variant={index === 0 ? "primary" : "secondary"}>
                  {social.label}
                </Button>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
