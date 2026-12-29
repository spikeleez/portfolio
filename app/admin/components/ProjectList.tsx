import { useState } from "react";
import Icon from "~/components/ui/Icon";
import Tag from "~/components/ui/Tag";
import { categoryIcons } from "~/lib/content/project-icons";
import { labelOf, PROJECT_CATEGORIES, PROJECT_STATUSES } from "~/lib/content/project-schema";
import type { ProjectCollection, StoredProject } from "../projects/projectStore";
import ActionButton from "./ActionButton";
import AssetImage from "./AssetImage";
import ConfirmDialog from "./ConfirmDialog";
import IconAction from "./IconAction";
import Notice from "./Notice";

interface ProjectListProps {
  collection: ProjectCollection;
  isBusy: boolean;
  onCreate: () => void;
  onEdit: (stored: StoredProject) => void;
  onRemove: (stored: StoredProject) => void;
}

export default function ProjectList({
  collection,
  isBusy,
  onCreate,
  onEdit,
  onRemove,
}: ProjectListProps) {
  const [removing, setRemoving] = useState<StoredProject | null>(null);

  return (
    <div className="grid gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="heading-md">Projetos</h1>
        <ActionButton variant="primary" icon="plus" disabled={isBusy} onClick={onCreate}>
          Novo projeto
        </ActionButton>
      </div>

      {collection.invalidPaths.map((path) => (
        <Notice key={path} tone="error">
          O arquivo {path} tem um erro e não pode ser editado aqui. Enquanto ele estiver assim, o
          site não publica novidades.
        </Notice>
      ))}

      {collection.projects.length === 0 && (
        <p className="text-ink-muted">Nenhum projeto ainda. Comece pelo botão Novo projeto.</p>
      )}

      <ul className="grid gap-3">
        {collection.projects.map((stored) => {
          const { slug, title, category, status, cover, draft, featured } = stored.project;
          return (
            <li
              key={slug}
              className="flex items-center gap-4 rounded-media border border-line bg-surface p-3"
            >
              <div className="hidden aspect-video w-32 shrink-0 overflow-hidden rounded-control bg-ground sm:block">
                {cover ? (
                  <AssetImage src={cover.src} className="size-full object-cover" />
                ) : (
                  <div className="grid size-full place-items-center text-ink-faint">
                    <Icon name={categoryIcons[category]} size={24} />
                  </div>
                )}
              </div>
              <div className="min-w-0 grow">
                <h2 className="heading-sm">{title}</h2>
                <div className="mt-2 flex flex-wrap gap-2">
                  <Tag icon={categoryIcons[category]}>{labelOf(PROJECT_CATEGORIES, category)}</Tag>
                  <Tag>{labelOf(PROJECT_STATUSES, status)}</Tag>
                  {featured && <Tag>Destaque</Tag>}
                  {draft && <Tag icon="lock">Rascunho</Tag>}
                </div>
              </div>
              <div className="flex shrink-0">
                <IconAction
                  icon="edit"
                  label={`Editar ${title}`}
                  disabled={isBusy}
                  onClick={() => onEdit(stored)}
                />
                <IconAction
                  icon="delete"
                  label={`Remover ${title}`}
                  disabled={isBusy}
                  onClick={() => setRemoving(stored)}
                />
              </div>
            </li>
          );
        })}
      </ul>

      {removing && (
        <ConfirmDialog
          title={`Remover ${removing.project.title}?`}
          message="O projeto e os arquivos enviados com ele saem do site. O histórico do GitHub guarda uma cópia."
          confirmLabel="Remover projeto"
          onConfirm={() => {
            onRemove(removing);
            setRemoving(null);
          }}
          onCancel={() => setRemoving(null)}
        />
      )}
    </div>
  );
}
