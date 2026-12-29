import AnimatedHeading from "~/components/ui/AnimatedHeading";
import Button from "~/components/ui/Button";
import Icon from "~/components/ui/Icon";
import Reveal from "~/components/ui/Reveal";
import { resolveAsset } from "~/lib/assets";
import { platformIcons } from "~/lib/content/project-icons";
import { labelOf, PLATFORMS, type Project } from "~/lib/content/project-schema";
import { useMessages } from "~/lib/i18n/useLocale";

interface SpotlightProps {
  project: Project;
}

const MAX_FEATURES = 4;

/** Wide presentation of the most important project. */
export default function Spotlight({ project }: SpotlightProps) {
  const { slug, title, summary, role, period, features, platforms, cover } = project;
  const { common } = useMessages();
  const credits = [role, period].filter(Boolean).join(", ");

  return (
    <section className="section">
      <div className="container-page">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.435fr)_minmax(0,1fr)] lg:gap-18">
          {cover && (
            <div className="spotlight-cover">
              <img
                src={resolveAsset(cover.src)}
                alt={cover.alt}
                loading="lazy"
                className="w-full rounded-media"
              />
            </div>
          )}
          <div>
            <AnimatedHeading className="heading-lg">{title}</AnimatedHeading>
            <Reveal order={1}>
              {credits && <p className="mt-5 text-base font-medium">{credits}</p>}
              <p className="mt-5 text-xl leading-normal">{summary}</p>
            </Reveal>
            <ul className="mt-5 grid gap-1.5 text-ink-muted">
              {features.slice(0, MAX_FEATURES).map((feature, index) => (
                <Reveal key={feature} as="li" order={index + 2}>
                  {feature}
                </Reveal>
              ))}
            </ul>
            <Reveal className="mt-8">
              <Button to={`/projects/${slug}`} variant="primary" trailingIcon="arrow-right" opensNewTab>
                {common.openProject}
              </Button>
            </Reveal>
          </div>
        </div>
        {platforms.length > 0 && (
          <ul className="spotlight-platforms" aria-label={common.platforms}>
            {platforms.map((platform) => (
              <li key={platform}>
                <Icon name={platformIcons[platform]} size={18} />
                {labelOf(PLATFORMS, platform)}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
