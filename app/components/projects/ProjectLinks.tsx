import Button from "~/components/ui/Button";
import type { ProjectLink } from "~/lib/content/project-schema";
import { useMessages } from "~/lib/i18n/useLocale";

interface ProjectLinksProps {
  links: ProjectLink[];
}

export default function ProjectLinks({ links }: ProjectLinksProps) {
  const { linkKinds } = useMessages();

  return links.map((link, index) => (
    <Button
      key={link.url}
      to={link.url}
      variant={index === 0 ? "primary" : "secondary"}
      trailingIcon={index === 0 ? "arrow-right" : undefined}
    >
      {link.label || linkKinds[link.kind]}
    </Button>
  ));
}
