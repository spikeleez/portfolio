import About from "~/components/home/About";
import Contact from "~/components/home/Contact";
import Hero from "~/components/home/Hero";
import Journey from "~/components/home/Journey";
import Skills from "~/components/home/Skills";
import Spotlight from "~/components/home/Spotlight";
import Work from "~/components/home/Work";
import { getFeaturedProjects, getProjects } from "~/lib/content/projects";
import { useLocale } from "~/lib/i18n/useLocale";
import { pageMeta } from "~/lib/meta";
import "~/components/home/home.css";

export const meta = ({ location }: { location: { pathname: string } }) => pageMeta({ pathname: location.pathname });

export default function Home() {
  const locale = useLocale();
  const featured = getFeaturedProjects(locale);
  const [spotlight] = featured;

  return (
    <>
      <Hero projects={featured} />
      {spotlight && <Spotlight project={spotlight} />}
      <Work projects={getProjects(locale)} />
      <About />
      <Skills />
      <Journey />
      <Contact />
    </>
  );
}
