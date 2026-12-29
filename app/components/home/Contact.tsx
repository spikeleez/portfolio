import AnimatedHeading from "~/components/ui/AnimatedHeading";
import Button from "~/components/ui/Button";
import Reveal from "~/components/ui/Reveal";
import { getSiteContent } from "~/lib/content/site";
import { useLocale, useMessages } from "~/lib/i18n/useLocale";

export default function Contact() {
  const { site } = getSiteContent(useLocale());
  const { home } = useMessages();

  return (
    <section id="contact" className="inverted section">
      <div className="container-page">
        <AnimatedHeading className="heading-xl max-w-[62.5rem]">{home.contactTitle}</AnimatedHeading>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-x-10 gap-y-8 md:mt-14">
          <Reveal order={2}>
            <p className="max-w-[27rem] text-xl leading-normal text-ink-muted">{home.contactText}</p>
          </Reveal>
          <div className="flex flex-wrap gap-3">
            {site.socials.map((social, index) => (
              <Reveal key={social.url} order={index + 3}>
                <Button
                  to={social.url}
                  variant={index === 0 ? "primary" : "secondary"}
                  trailingIcon={index === 0 ? "arrow-right" : undefined}
                >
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
