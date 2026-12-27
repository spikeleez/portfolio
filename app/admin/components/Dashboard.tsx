import { useCallback, useEffect, useMemo, useState } from "react";
import type { AdminSession } from "../auth/session";
import { adminConfig } from "../config";
import { describeError } from "../messages";
import { ProjectStore, type ProjectCollection, type StoredProject } from "../projects/projectStore";
import ActionButton from "./ActionButton";
import DeployNotice from "./DeployNotice";
import Notice from "./Notice";
import ProjectEditor from "./ProjectEditor";
import ProjectList from "./ProjectList";

interface DashboardProps {
  session: AdminSession;
  onSignOut: () => void;
}

interface PublishedChange {
  commitSha: string;
  summary: string;
}

type Editing = { original: StoredProject | null };

export default function Dashboard({ session, onSignOut }: DashboardProps) {
  const store = useMemo(() => new ProjectStore(session.repository), [session]);
  const [collection, setCollection] = useState<ProjectCollection | null>(null);
  const [editing, setEditing] = useState<Editing | null>(null);
  const [lastChange, setLastChange] = useState<PublishedChange | null>(null);
  const [failure, setFailure] = useState<string | null>(null);
  const [isBusy, setIsBusy] = useState(false);

  const load = useCallback(
    async (commitSha?: string) => {
      setIsBusy(true);
      setFailure(null);
      try {
        setCollection(await store.load(commitSha));
      } catch (error) {
        setFailure(describeError(error));
      } finally {
        setIsBusy(false);
      }
    },
    [store],
  );

  useEffect(() => {
    void load();
  }, [load]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [editing]);

  const finishChange = (change: PublishedChange) => {
    setLastChange(change);
    setEditing(null);
    void load(change.commitSha);
  };

  const remove = async (stored: StoredProject) => {
    if (!collection) return;
    setIsBusy(true);
    setFailure(null);
    try {
      const commitSha = await store.remove(stored, collection);
      finishChange({ commitSha, summary: `${stored.project.title} foi removido.` });
    } catch (error) {
      setFailure(describeError(error));
      setIsBusy(false);
    }
  };

  if (editing && collection) {
    return (
      <ProjectEditor
        store={store}
        collection={collection}
        original={editing.original}
        onSaved={(commitSha, { title }) =>
          finishChange({ commitSha, summary: `${title} foi salvo.` })
        }
        onClose={() => {
          setEditing(null);
          void load();
        }}
      />
    );
  }

  return (
    <div className="grid gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3 text-ink-muted">
        <p>Você entrou como {session.login}.</p>
        <ActionButton variant="ghost" onClick={onSignOut}>
          Sair
        </ActionButton>
      </div>
      {lastChange && (
        <DeployNotice client={session.client} location={adminConfig} {...lastChange} />
      )}
      {failure && (
        <Notice tone="error">
          <p>{failure}</p>
          <ActionButton className="mt-3" onClick={() => void load(lastChange?.commitSha)}>
            Tentar de novo
          </ActionButton>
        </Notice>
      )}
      {collection ? (
        <ProjectList
          collection={collection}
          isBusy={isBusy}
          onCreate={() => setEditing({ original: null })}
          onEdit={(original) => setEditing({ original })}
          onRemove={(stored) => void remove(stored)}
        />
      ) : (
        !failure && <p className="text-ink-muted">Carregando projetos…</p>
      )}
    </div>
  );
}
