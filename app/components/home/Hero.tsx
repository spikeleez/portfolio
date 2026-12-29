import { useRef, useState, type CSSProperties } from "react";
import BackgroundClip from "~/components/media/BackgroundClip";
import PlaybackToggle from "~/components/media/PlaybackToggle";
import AnimatedHeading from "~/components/ui/AnimatedHeading";
import Button from "~/components/ui/Button";
import { useBackgroundPlayback } from "~/hooks/useBackgroundPlayback";
import type { Project, ProjectClip } from "~/lib/content/project-schema";
import { getSiteContent } from "~/lib/content/site";
import { useLocale, useMessages } from "~/lib/i18n/useLocale";

interface HeroProps {
  projects: Project[];
}

const MAX_SOCIALS = 2;
const CLIP_SECONDS = 4.5;

function hasClip(project: Project): project is Project & { clip: ProjectClip } {
  return project.clip !== undefined;
}

/** Introduction over a silent showreel of the projects that have a clip. */
export default function Hero({ projects }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState(0);
  const { isEnabled, isPlaying, toggle } = useBackgroundPlayback(sectionRef);
  const { site } = getSiteContent(useLocale());
  const { common, home } = useMessages();

  const reel = projects.filter(hasClip);
  const next = (current + 1) % reel.length;

  return (
    <section
      ref={sectionRef}
      className="hero"
      data-opening=""
      data-theme="dark"
      style={{ "--clip-duration": `${CLIP_SECONDS}s` } as CSSProperties}
    >
      <div className="hero-stage">
        {reel.map((project, index) => (
          <BackgroundClip
            key={project.slug}
            clip={project.clip}
            isVisible={index === current}
            isUpNext={isPlaying && index === next}
            isPlaying={isPlaying}
          />
        ))}
      </div>

      <div className="hero-layout container-page">
        <div className="hero-copy">
          <AnimatedHeading as="h1" className="heading-display">
            {site.name}
          </AnimatedHeading>
          <p className="heading-md mt-5">{site.role}</p>
          <p className="mt-6 max-w-[34rem] text-lg text-ink-muted md:text-xl md:leading-normal">{site.tagline}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button to="/projects" variant="primary" trailingIcon="arrow-right">
              {common.seeProjects}
            </Button>
            {site.socials.slice(0, MAX_SOCIALS).map((social) => (
              <Button key={social.url} to={social.url}>
                {social.label}
              </Button>
            ))}
          </div>
        </div>

        {reel.length > 0 && (
          <div className="showreel" data-playing={isPlaying}>
            <ul className="showreel-clips" aria-label={home.showreel}>
              {reel.map((project, index) => (
                <li key={project.slug}>
                  <button
                    type="button"
                    className="showreel-clip"
                    aria-label={home.showClip(project.title)}
                    aria-current={index === current ? "true" : undefined}
                    onClick={() => setCurrent(index)}
                  >
                    <span className="showreel-track">
                      {index === current && (
                        <span className="showreel-progress" onAnimationEnd={() => setCurrent(next)} />
                      )}
                    </span>
                    <span className="truncate">{project.title}</span>
                  </button>
                </li>
              ))}
            </ul>
            <PlaybackToggle isPlaying={isEnabled} onToggle={toggle} />
          </div>
        )}
      </div>
    </section>
  );
}
