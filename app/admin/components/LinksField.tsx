import { LINK_KINDS, type ProjectLink } from "~/lib/content/project-schema";
import type { FieldErrors } from "../projects/projectDraft";
import ActionButton from "./ActionButton";
import { SelectField, TextField } from "./fields";
import ListItemActions from "./ListItemActions";

interface LinksFieldProps {
  links: ProjectLink[];
  errors: FieldErrors;
  onChange: (links: ProjectLink[]) => void;
}

export default function LinksField({ links, errors, onChange }: LinksFieldProps) {
  const patch = (index: number, changes: Partial<ProjectLink>) =>
    onChange(links.map((link, position) => (position === index ? { ...link, ...changes } : link)));

  return (
    <div className="grid gap-4">
      {links.map((link, index) => (
        <div key={index} className="admin-item">
          <div className="flex items-center justify-between gap-3">
            <span className="admin-label">Link {index + 1}</span>
            <ListItemActions
              items={links}
              index={index}
              itemName={`link ${index + 1}`}
              onChange={onChange}
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <SelectField
              label="Tipo"
              value={link.kind}
              options={LINK_KINDS}
              onChange={(kind) => patch(index, { kind })}
            />
            <TextField
              label="Texto do botão"
              hint="Opcional. Vazio usa o nome do tipo."
              value={link.label}
              onChange={(label) => patch(index, { label })}
            />
          </div>
          <TextField
            label="Endereço"
            type="url"
            placeholder="https://"
            value={link.url}
            error={errors[`links.${index}.url`]}
            onChange={(url) => patch(index, { url })}
          />
        </div>
      ))}
      <div>
        <ActionButton
          icon="plus"
          onClick={() => onChange([...links, { kind: "github", label: "", url: "" }])}
        >
          Adicionar link
        </ActionButton>
      </div>
    </div>
  );
}
