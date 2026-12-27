import Button from "~/components/ui/Button";
import { linkIcons } from "~/lib/content/project-icons";
import { labelOf, LINK_KINDS, type ProjectLink } from "~/lib/content/project-schema";

interface ProjectLinksProps {
  links: ProjectLink[];
}

export default function ProjectLinks({ links }: ProjectLinksProps) {
  if (links.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-3">
      {links.map((link, index) => (
        <Button
          key={link.url}
          to={link.url}
          variant={index === 0 ? "primary" : "secondary"}
          icon={linkIcons[link.kind]}
          trailingIcon="external"
        >
          {link.label || labelOf(LINK_KINDS, link.kind)}
        </Button>
      ))}
    </div>
  );
}
