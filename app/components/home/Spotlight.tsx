import AnimatedHeading from "~/components/ui/AnimatedHeading";
import Button from "~/components/ui/Button";
import Icon from "~/components/ui/Icon";
import Reveal from "~/components/ui/Reveal";
import { resolveAsset } from "~/lib/assets";
import { platformIcons } from "~/lib/content/project-icons";
import { labelOf, PLATFORMS, type Project } from "~/lib/content/project-schema";

interface SpotlightProps {
  project: Project;
}

/** Full-width band for the most important project. */
export default function Spotlight({ project }: SpotlightProps) {
  const { slug, title, summary, role, period, features, platforms, cover, category } = project;
  const credits = [role, period].filter(Boolean).join(", ");

  return (
    <section className="spotlight" data-category={category}>
      <div className="container-page grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        {cover && (
          <div className="spotlight-cover">
            <img
              src={resolveAsset(cover.src)}
              alt={cover.alt}
              loading="lazy"
              className="w-full rounded-node shadow-node"
            />
          </div>
        )}
        <div>
          <AnimatedHeading className="heading-lg">{title}</AnimatedHeading>
          <Reveal order={2}>
            {credits && <p className="mt-4 text-lg font-semibold">{credits}</p>}
            <p className="mt-3 text-lg">{summary}</p>
          </Reveal>
          <ul className="mt-6 grid gap-2 sm:grid-cols-2">
            {features.slice(0, 4).map((feature, index) => (
              <Reveal key={feature} as="li" effect="slide-right" order={index} className="flex gap-2.5">
                <Icon name="check" size={18} className="mt-1" />
                {feature}
              </Reveal>
            ))}
          </ul>
          <Reveal className="mt-8">
            <Button to={`/projects/${slug}`} variant="primary" trailingIcon="arrow-right">
              Open project
            </Button>
          </Reveal>
        </div>
        {platforms.length > 0 && (
          <ul className="spotlight-platforms lg:col-span-2" aria-label="Platforms">
            {platforms.map((platform, index) => (
              <Reveal key={platform} as="li" effect="pop" order={index}>
                <Icon name={platformIcons[platform]} size={24} />
                {labelOf(PLATFORMS, platform)}
              </Reveal>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
