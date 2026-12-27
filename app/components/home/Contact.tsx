import Button from "~/components/ui/Button";
import { site } from "~/lib/content/site";

export default function Contact() {
  return (
    <section id="contact" className="contact section">
      <div className="container-page">
        <h2 className="heading-xl">Looking for a gameplay programmer?</h2>
        <div className="mt-8 flex flex-wrap items-center gap-x-10 gap-y-6">
          <p className="max-w-md text-xl">
            I am open to new opportunities in C++, GAS and multiplayer. Send me a message.
          </p>
          <div className="flex flex-wrap gap-3">
            {site.socials.map((social, index) => (
              <Button
                key={social.url}
                to={social.url}
                icon={social.kind}
                variant={index === 0 ? "primary" : "secondary"}
              >
                {social.label}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
