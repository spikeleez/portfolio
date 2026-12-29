import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { useBlocker } from "react-router";
import ProjectCard from "~/components/projects/ProjectCard";
import {
  PLATFORMS,
  PROJECT_CATEGORIES,
  PROJECT_STATUSES,
  type Project,
} from "~/lib/content/project-schema";
import { describeError } from "../messages";
import { PendingUploads } from "../projects/pendingUploads";
import { createDraft, validateDraft, type FieldErrors } from "../projects/projectDraft";
import type { ProjectCollection, ProjectStore, StoredProject } from "../projects/projectStore";
import { slugify } from "../projects/slug";
import ActionButton from "./ActionButton";
import ConfirmDialog from "./ConfirmDialog";
import CoverField from "./CoverField";
import { CheckField, SelectField, TagsField, TextAreaField, TextField } from "./fields";
import LinksField from "./LinksField";
import MediaListField from "./MediaListField";
import Notice from "./Notice";
import SnippetsField from "./SnippetsField";

interface ProjectEditorProps {
  store: ProjectStore;
  collection: ProjectCollection;
  original: StoredProject | null;
  onSaved: (commitSha: string, project: Project) => void;
  onClose: () => void;
}

export default function ProjectEditor({
  store,
  collection,
  original,
  onSaved,
  onClose,
}: ProjectEditorProps) {
  const projects = collection.projects.map(({ project }) => project);
  const formRef = useRef<HTMLFormElement>(null);
  const [uploads] = useState(() => new PendingUploads());
  const [initial] = useState(() => original?.project ?? createDraft(projects));
  const [draft, setDraft] = useState<Project>(initial);
  const [isSlugCustom, setIsSlugCustom] = useState(false);
  const [submitCount, setSubmitCount] = useState(0);
  const [failure, setFailure] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isLeaving, setIsLeaving] = useState(false);
  const isDirty = draft !== initial;
  const blocker = useBlocker(isDirty);

  const takenSlugs = original ? [] : projects.map(({ slug }) => slug);
  const result = validateDraft(uploads.resolve(draft), takenSlugs);
  const errors: FieldErrors = (submitCount > 0 && result.errors) || {};

  useEffect(() => () => uploads.dispose(), [uploads]);

  useEffect(() => {
    if (!isDirty) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [isDirty]);

  useEffect(() => {
    formRef.current?.querySelector<HTMLElement>("[aria-invalid='true']")?.focus();
  }, [submitCount]);

  const patch = (changes: Partial<Project>) => setDraft((current) => ({ ...current, ...changes }));

  const changeTitle = (title: string) =>
    patch(original || isSlugCustom ? { title } : { title, slug: slugify(title) });

  const suggestionsFor = (field: "languages" | "technologies") =>
    [...new Set(projects.flatMap((project) => project[field]))].sort();

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setSubmitCount((count) => count + 1);
    setFailure(null);
    if (!result.project) return;

    setIsSaving(true);
    try {
      onSaved(await store.save(result.project, uploads, original, collection), result.project);
    } catch (error) {
      setFailure(describeError(error));
      setIsSaving(false);
    }
  };

  const preventSubmitOnEnter = (event: KeyboardEvent) => {
    if (event.key === "Enter" && event.target instanceof HTMLInputElement) event.preventDefault();
  };

  const errorCount = Object.keys(errors).length;

  return (
    <form ref={formRef} onSubmit={handleSubmit} onKeyDown={preventSubmitOnEnter} noValidate>
      <fieldset disabled={isSaving} className="min-w-0">
        <h1 className="heading-md">{original ? original.project.title : "Novo projeto"}</h1>
        <p className="mt-2 text-ink-muted">
          Escreva os textos em inglês. Um texto novo ou alterado aparece em inglês também na versão em português, até ser traduzido.
        </p>

        <div className="mt-8 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <div className="grid min-w-0 gap-6">
            <Panel title="Principal">
              <TextField
                label="Título"
                value={draft.title}
                error={errors.title}
                onChange={changeTitle}
              />
              <TextField
                label="Endereço no site"
                hint={
                  original
                    ? "Não muda depois de publicado, para não quebrar links já enviados."
                    : `A página do projeto será /projects/${draft.slug || "..."}`
                }
                value={draft.slug}
                error={errors.slug}
                disabled={Boolean(original)}
                onChange={(slug) => {
                  setIsSlugCustom(true);
                  patch({ slug });
                }}
              />
              <div className="grid gap-5 sm:grid-cols-2">
                <SelectField
                  label="Categoria"
                  value={draft.category}
                  options={PROJECT_CATEGORIES}
                  onChange={(category) => patch({ category })}
                />
                <SelectField
                  label="Situação"
                  value={draft.status}
                  options={PROJECT_STATUSES}
                  onChange={(status) => patch({ status })}
                />
              </div>
              <TextField
                label="Resumo"
                hint="Uma frase. Aparece no cartão do projeto."
                value={draft.summary}
                onChange={(summary) => patch({ summary })}
              />
              <TextAreaField
                label="Descrição"
                rows={7}
                value={draft.description}
                onChange={(description) => patch({ description })}
              />
            </Panel>

            <Panel title="Capa">
              <CoverField
                cover={draft.cover}
                uploads={uploads}
                errors={errors}
                onChange={(cover) => patch({ cover })}
              />
            </Panel>

            <Panel title="Imagens e vídeos">
              <MediaListField
                media={draft.media}
                uploads={uploads}
                errors={errors}
                onChange={(update) =>
                  setDraft((current) => ({ ...current, media: update(current.media) }))
                }
              />
            </Panel>

            <Panel title="Detalhes técnicos">
              <TagsField
                label="Linguagens"
                hint="Aperte Enter depois de cada uma."
                values={draft.languages}
                suggestions={suggestionsFor("languages")}
                onChange={(languages) => patch({ languages })}
              />
              <TagsField
                label="Tecnologias"
                hint="Aperte Enter depois de cada uma."
                values={draft.technologies}
                suggestions={suggestionsFor("technologies")}
                onChange={(technologies) => patch({ technologies })}
              />
              <div className="grid gap-5 sm:grid-cols-2">
                <TextField
                  label="Engine"
                  value={draft.engine}
                  onChange={(engine) => patch({ engine })}
                />
                <TextField
                  label="Período"
                  placeholder="2025 - 2026"
                  value={draft.period}
                  onChange={(period) => patch({ period })}
                />
                <TextField
                  label="Seu papel"
                  value={draft.role}
                  onChange={(role) => patch({ role })}
                />
                <TextField
                  label="Equipe ou estúdio"
                  value={draft.team}
                  onChange={(team) => patch({ team })}
                />
              </div>
              <fieldset>
                <legend className="admin-label">Plataformas</legend>
                <div className="mt-1 grid gap-x-4 sm:grid-cols-2">
                  {PLATFORMS.map(({ id, label }) => (
                    <CheckField
                      key={id}
                      label={label}
                      checked={draft.platforms.includes(id)}
                      onChange={(checked) =>
                        patch({
                          platforms: checked
                            ? [...draft.platforms, id]
                            : draft.platforms.filter((platform) => platform !== id),
                        })
                      }
                    />
                  ))}
                </div>
              </fieldset>
              <TextAreaField
                label="Destaques"
                hint="Um por linha."
                rows={6}
                value={draft.features.join("\n")}
                onChange={(text) => patch({ features: text ? text.split("\n") : [] })}
              />
            </Panel>

            <Panel title="Links">
              <LinksField
                links={draft.links}
                errors={errors}
                onChange={(links) => patch({ links })}
              />
            </Panel>

            <Panel title="Trechos de código">
              <SnippetsField
                snippets={draft.codeSnippets}
                onChange={(codeSnippets) => patch({ codeSnippets })}
              />
            </Panel>
          </div>

          <aside className="grid gap-6 lg:sticky lg:top-6">
            <div>
              <h2 className="admin-label mb-2">Prévia do cartão</h2>
              <div inert>
                <ProjectCard project={{ ...draft, title: draft.title || "Título do projeto" }} />
              </div>
            </div>
            <Panel title="Exibição">
              <CheckField
                label="Destacar na página inicial"
                checked={draft.featured}
                onChange={(featured) => patch({ featured })}
              />
              <CheckField
                label="Rascunho"
                hint="Não aparece no site, mas o arquivo fica visível no repositório público."
                checked={draft.draft}
                onChange={(isDraft) => patch({ draft: isDraft })}
              />
              <TextField
                label="Posição"
                type="number"
                hint="Números menores aparecem primeiro."
                value={Number.isNaN(draft.order) ? "" : String(draft.order)}
                error={errors.order}
                onChange={(order) => patch({ order: order === "" ? Number.NaN : Number(order) })}
              />
            </Panel>
          </aside>
        </div>
      </fieldset>

      <div className="admin-savebar -mx-4 mt-8 grid gap-3 px-4 py-4">
        {failure && <Notice tone="error">{failure}</Notice>}
        {errorCount > 0 && (
          <p role="alert" className="admin-error">
            {errorCount === 1
              ? "Falta corrigir 1 campo marcado acima."
              : `Falta corrigir ${errorCount} campos marcados acima.`}
          </p>
        )}
        <div className="flex flex-wrap items-center justify-end gap-3">
          <ActionButton
            variant="ghost"
            disabled={isSaving}
            onClick={() => (isDirty ? setIsLeaving(true) : onClose())}
          >
            Voltar
          </ActionButton>
          <ActionButton
            type="submit"
            variant="primary"
            icon="upload"
            disabled={isSaving || !isDirty}
          >
            {saveLabel(isSaving, draft.draft)}
          </ActionButton>
        </div>
      </div>

      {(isLeaving || blocker.state === "blocked") && (
        <ConfirmDialog
          title="Sair sem salvar?"
          message="O que você mudou neste projeto será perdido."
          confirmLabel="Sair sem salvar"
          onConfirm={() => (blocker.state === "blocked" ? blocker.proceed() : onClose())}
          onCancel={() => {
            blocker.reset?.();
            setIsLeaving(false);
          }}
        />
      )}
    </form>
  );
}

function saveLabel(isSaving: boolean, isDraft: boolean): string {
  if (isSaving) return "Enviando…";
  return isDraft ? "Salvar rascunho" : "Salvar e publicar";
}

function Panel({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="admin-panel">
      <h2 className="heading-sm">{title}</h2>
      {children}
    </section>
  );
}
