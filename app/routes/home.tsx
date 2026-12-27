import About from "~/components/home/About";
import Contact from "~/components/home/Contact";
import Hero from "~/components/home/Hero";
import Journey from "~/components/home/Journey";
import Skills from "~/components/home/Skills";
import Spotlight from "~/components/home/Spotlight";
import Work from "~/components/home/Work";
import { getFeaturedProjects, getProjects } from "~/lib/content/projects";
import { pageMeta } from "~/lib/meta";
import "~/components/home/home.css";

export const meta = () => pageMeta();

export default function Home() {
  const featured = getFeaturedProjects();
  const [spotlight] = featured;

  return (
    <>
      <Hero projects={featured} />
      {spotlight && <Spotlight project={spotlight} />}
      <Work projects={getProjects()} />
      <About />
      <Skills />
      <Journey />
      <Contact />
    </>
  );
}
