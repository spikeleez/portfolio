import { motion } from "framer-motion";
import { useMemo, useRef, useState } from "react";
import { Link } from "react-router";
import Icon from "~/components/ui/Icon";
import { resolveAsset } from "~/lib/assets";
import { categoryIcons, technologyIcon } from "~/lib/content/project-icons";
import { labelOf, PROJECT_CATEGORIES, type Project } from "~/lib/content/project-schema";
import { useFinePointer } from "./useFinePointer";
import { pinId, useWires, type Wire } from "./useWires";

interface HeroGraphProps {
  projects: Project[];
}

const MAX_PROJECTS = 3;
const MAX_SKILLS = 4;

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
    <div ref={containerRef} className="hero-graph" data-active={activeSkill ? "" : undefined}>
      <svg className="hero-wires" aria-hidden="true">
        {wires.map((wire) => (
          <path
            key={wire.id}
            ref={setWireRef(wire.id)}
            className="hero-wire"
            data-pin={wire.colorIndex}
            data-highlighted={wire.group === activeSkill ? "" : undefined}
            pathLength={1}
          />
        ))}
      </svg>

      <ul className="hero-skills" aria-label="Main skills">
        {skills.map((skill, index) => (
          <motion.li
            key={skill}
            className="hero-skill"
            data-pin={index}
            onPointerEnter={() => setActiveSkill(skill)}
            onPointerLeave={() => setActiveSkill(null)}
            {...dragProps}
          >
            <Icon name={technologyIcon(skill)} size={18} />
            {skill}
            <span className="hero-pin" data-pin-id={pinId("out", skill)} />
          </motion.li>
        ))}
      </ul>

      <ul className="hero-projects" aria-label="Featured projects">
        {nodes.map((project) => (
          <motion.li key={project.slug} data-category={project.category} {...dragProps}>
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
              {project.cover && (
                <img
                  src={resolveAsset(project.cover.src)}
                  alt=""
                  draggable={false}
                  className="aspect-video w-full object-cover"
                />
              )}
              <span className="hero-project-title">{project.title}</span>
            </Link>
            <span className="hero-pin" data-pin-id={pinId("in", project.slug)} />
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
