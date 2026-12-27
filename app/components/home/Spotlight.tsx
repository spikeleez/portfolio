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
          <Reveal>
            <img
              src={resolveAsset(cover.src)}
              alt={cover.alt}
              loading="lazy"
              className="w-full rounded-node shadow-node"
            />
          </Reveal>
        )}
        <Reveal>
          <h2 className="heading-lg">{title}</h2>
          {credits && <p className="mt-4 text-lg font-semibold">{credits}</p>}
          <p className="mt-3 text-lg">{summary}</p>
          <ul className="mt-6 grid gap-2 sm:grid-cols-2">
            {features.slice(0, 4).map((feature) => (
              <li key={feature} className="flex gap-2.5">
                <Icon name="check" size={18} className="mt-1" />
                {feature}
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <Button to={`/projects/${slug}`} variant="primary" trailingIcon="arrow-right">
              Open project
            </Button>
          </div>
        </Reveal>
        {platforms.length > 0 && (
          <Reveal className="lg:col-span-2">
            <ul className="spotlight-platforms" aria-label="Platforms">
              {platforms.map((platform) => (
                <li key={platform}>
                  <Icon name={platformIcons[platform]} size={24} />
                  {labelOf(PLATFORMS, platform)}
                </li>
              ))}
            </ul>
          </Reveal>
        )}
      </div>
    </section>
  );
}
