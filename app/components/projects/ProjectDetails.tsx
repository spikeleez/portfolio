import type { ReactNode } from "react";
import Icon, { type IconName } from "~/components/ui/Icon";
import Tag from "~/components/ui/Tag";
import { categoryIcons, platformIcons, statusIcons, technologyIcon } from "~/lib/content/project-icons";
import {
  labelOf,
  PLATFORMS,
  PROJECT_CATEGORIES,
  PROJECT_STATUSES,
  type Project,
} from "~/lib/content/project-schema";

interface ProjectDetailsProps {
  project: Project;
}

interface DetailRow {
  label: string;
  value: string;
  icon: IconName;
}

function DetailGroup({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="border-t border-line p-5">
      <h3 className="mb-3 font-semibold">{label}</h3>
      <ul className="flex flex-wrap gap-2">{children}</ul>
    </div>
  );
}

export default function ProjectDetails({ project }: ProjectDetailsProps) {
  const { category, status, period, role, team, engine, languages, technologies, platforms } = project;

  const rows: DetailRow[] = [
    { label: "Status", value: labelOf(PROJECT_STATUSES, status), icon: statusIcons[status] },
    { label: "Role", value: role, icon: "user" },
    { label: "Team", value: team, icon: "team" },
    { label: "Period", value: period, icon: "calendar" },
    { label: "Engine", value: engine, icon: technologyIcon(engine) },
  ];

  const stacks = [
    { label: "Languages", items: languages },
    { label: "Technologies", items: technologies },
  ];

  return (
    <div className="overflow-hidden rounded-node border border-line bg-surface shadow-node" data-category={category}>
      <h2 className="node-header">
        <Icon name={categoryIcons[category]} size={16} />
        {labelOf(PROJECT_CATEGORIES, category)} details
      </h2>

      <dl className="grid gap-3 p-5">
        {rows
          .filter((row) => row.value)
          .map((row) => (
            <div key={row.label} className="flex items-start gap-3">
              <Icon name={row.icon} size={18} className="mt-1 text-ink-muted" />
              <dt className="w-16 text-ink-muted">{row.label}</dt>
              <dd className="min-w-0 flex-1 font-medium">{row.value}</dd>
            </div>
          ))}
      </dl>

      {stacks
        .filter((stack) => stack.items.length > 0)
        .map((stack) => (
          <DetailGroup key={stack.label} label={stack.label}>
            {stack.items.map((item) => (
              <li key={item}>
                <Tag icon={technologyIcon(item)}>{item}</Tag>
              </li>
            ))}
          </DetailGroup>
        ))}

      {platforms.length > 0 && (
        <DetailGroup label="Platforms">
          {platforms.map((platform) => (
            <li key={platform}>
              <Tag icon={platformIcons[platform]}>{labelOf(PLATFORMS, platform)}</Tag>
            </li>
          ))}
        </DetailGroup>
      )}
    </div>
  );
}
