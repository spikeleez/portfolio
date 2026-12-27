import { motion, useInView, useReducedMotion } from "framer-motion";
import { useMemo, useRef, useState, type CSSProperties } from "react";
import { Link } from "react-router";
import ProjectBanner from "~/components/projects/banner/ProjectBanner";
import Icon from "~/components/ui/Icon";
import { resolveAsset } from "~/lib/assets";
import { categoryIcons, technologyIcon } from "~/lib/content/project-icons";
import { labelOf, PROJECT_CATEGORIES, type Project } from "~/lib/content/project-schema";
import { useFinePointer } from "./useFinePointer";
import { useParallaxLayer, usePointerParallax } from "./usePointerParallax";
import { pinId, useWires, type Wire } from "./useWires";

interface HeroGraphProps {
  projects: Project[];
}

const MAX_PROJECTS = 3;
const MAX_SKILLS = 4;
const SKILLS_DEPTH = -7;
const PROJECTS_DEPTH = 12;

function usesSkill(project: Project, skill: string): boolean {
  return project.languages.includes(skill) || project.technologies.includes(skill);
}

function pickSkills(projects: Project[]): string[] {
  const usage = new Map<string, number>();
  for (const skill of projects.flatMap((project) => [...project.languages, ...project.technologies])) {
    usage.set(skill, (usage.get(skill) ?? 0) + 1);
  }
  return [...usage.entries()]
    .sort(([, a], [, b]) => b - a)
    .slice(0, MAX_SKILLS)
    .map(([skill]) => skill);
}

/** Blueprint-style graph wiring each skill to the featured projects that use it. */
export default function HeroGraph({ projects }: HeroGraphProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const wasDragged = useRef(false);
  const [activeSkill, setActiveSkill] = useState<string | null>(null);
  const canDrag = useFinePointer();
  const isOnScreen = useInView(containerRef);
  const prefersReducedMotion = useReducedMotion();
  const pointer = usePointerParallax(containerRef, canDrag && !prefersReducedMotion);
  const skillsOffset = useParallaxLayer(pointer, SKILLS_DEPTH);
  const projectsOffset = useParallaxLayer(pointer, PROJECTS_DEPTH);

  const nodes = useMemo(() => projects.slice(0, MAX_PROJECTS), [projects]);
  const skills = useMemo(() => pickSkills(nodes), [nodes]);
  const wires = useMemo<Wire[]>(
    () =>
      skills.flatMap((skill, skillIndex) =>
        nodes
          .filter((project) => usesSkill(project, skill))
          .map((project) => ({
            id: `${skill}:${project.slug}`,
            from: pinId("out", skill),
            to: pinId("in", project.slug),
            group: skill,
            colorIndex: skillIndex,
          })),
      ),
    [nodes, skills],
  );
  const { setWireRef, updateWires } = useWires(containerRef, wires);
  const isHeldBack = (wire: Wire) => activeSkill !== null && wire.group !== activeSkill;

  const dragProps = {
    drag: canDrag,
    dragConstraints: containerRef,
    dragElastic: 0.08,
    dragMomentum: false,
    onUpdate: updateWires,
    onPointerDownCapture: () => {
      wasDragged.current = false;
    },
    onDragStart: () => {
      wasDragged.current = true;
    },
  };

  return (
    <div ref={containerRef} className="hero-graph" data-offscreen={isOnScreen ? undefined : ""} onAnimationEnd={updateWires}>
      <svg className="hero-wires" aria-hidden="true">
        {wires.map((wire, index) => (
          <g
            key={wire.id}
            ref={setWireRef(wire.id)}
            className="hero-wire"
            data-pin={wire.colorIndex}
            data-highlighted={wire.group === activeSkill ? "" : undefined}
            data-dimmed={isHeldBack(wire) ? "" : undefined}
            style={{ "--order": index } as CSSProperties}
          >
            <path className="hero-wire-line" pathLength={1} />
            <path className="hero-wire-pulse" pathLength={1} />
          </g>
        ))}
      </svg>

      <motion.ul className="hero-skills" aria-label="Main skills" style={skillsOffset} onUpdate={updateWires}>
        {skills.map((skill, index) => (
          <motion.li
            key={skill}
            className="hero-skill"
            data-pin={index}
            style={{ "--order": index } as CSSProperties}
            onPointerEnter={() => setActiveSkill(skill)}
            onPointerLeave={() => setActiveSkill(null)}
            {...dragProps}
          >
            <Icon name={technologyIcon(skill)} size={18} />
            {skill}
            <span className="hero-pin" data-pin-id={pinId("out", skill)} />
          </motion.li>
        ))}
      </motion.ul>

      <motion.ul
        className="hero-projects"
        aria-label="Featured projects"
        style={projectsOffset}
        onUpdate={updateWires}
      >
        {nodes.map((project, index) => (
          <motion.li
            key={project.slug}
            data-category={project.category}
            style={{ "--order": index } as CSSProperties}
            {...dragProps}
          >
            <Link
              to={`/projects/${project.slug}`}
              viewTransition
              draggable={false}
              className="node-card"
              onClick={(event) => {
                if (wasDragged.current) event.preventDefault();
              }}
            >
              <span className="node-header">
                <Icon name={categoryIcons[project.category]} size={16} />
                {labelOf(PROJECT_CATEGORIES, project.category)}
              </span>
              {project.cover ? (
                <img
                  src={resolveAsset(project.cover.src)}
                  alt=""
                  draggable={false}
                  className="aspect-video w-full object-cover"
                />
              ) : (
                <span className="relative block aspect-video">
                  <ProjectBanner project={project} />
                </span>
              )}
              <span className="hero-project-title">{project.title}</span>
            </Link>
            <span className="hero-pin" data-pin-id={pinId("in", project.slug)} />
          </motion.li>
        ))}
      </motion.ul>
    </div>
  );
}
