import { useState, type FormEvent } from "react";
import Button from "~/components/ui/Button";
import { adminConfig, buildTokenCreationUrl } from "../config";
import { describeError } from "../messages";
import ActionButton from "./ActionButton";
import { CheckField, TextField } from "./fields";
import Notice from "./Notice";

interface SignInProps {
  initialError?: unknown;
  onSignIn: (token: string, remember: boolean) => Promise<void>;
}

export default function SignIn({ initialError, onSignIn }: SignInProps) {
  const [token, setToken] = useState("");
  const [remember, setRemember] = useState(false);
  const [isBusy, setIsBusy] = useState(false);
  const [error, setError] = useState<unknown>(initialError);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setIsBusy(true);
    setError(null);
    try {
      await onSignIn(token.trim(), remember);
    } catch (failure) {
      setError(failure);
      setIsBusy(false);
    }
  };

  return (
    <div className="mx-auto grid w-full max-w-2xl gap-6">
      <h1 className="heading-md">Entrar no editor</h1>
      <p className="text-ink-muted">
        Só o dono do repositório consegue publicar. O GitHub confere a sua chave a cada gravação.
      </p>

      <form className="admin-panel" onSubmit={handleSubmit}>
        <TextField
          label="Chave do GitHub"
          type="password"
          autoComplete="off"
          placeholder="github_pat_..."
          value={token}
          onChange={setToken}
        />
        <CheckField
          label="Lembrar neste navegador"
          hint="Marque só no seu computador. Sem marcar, a chave some quando você fecha a aba."
          checked={remember}
          onChange={setRemember}
        />
        {Boolean(error) && <Notice tone="error">{describeError(error)}</Notice>}
        <ActionButton type="submit" variant="primary" icon="lock" disabled={isBusy || !token.trim()}>
          {isBusy ? "Conferindo…" : "Entrar"}
        </ActionButton>
      </form>

      <section className="admin-panel">
        <h2 className="heading-sm">Ainda não tem a chave?</h2>
        <ol className="grid list-decimal gap-2 pl-5">
          <li>Abra a página de criação pelo botão abaixo. Nome, validade e permissão já vêm preenchidos.</li>
          <li>
            Em <strong>Repository access</strong>, escolha <strong>Only select repositories</strong> e
            marque <strong>{adminConfig.repo}</strong>.
          </li>
          <li>
            Em <strong>Permissions</strong>, confira se <strong>Contents</strong> está como{" "}
            <strong>Read and write</strong>.
          </li>
          <li>
            Clique em <strong>Generate token</strong>, copie a chave e cole no campo acima.
          </li>
        </ol>
        <div>
          <Button to={buildTokenCreationUrl()} icon="github" trailingIcon="external">
            Criar chave no GitHub
          </Button>
        </div>
      </section>
    </div>
  );
}
