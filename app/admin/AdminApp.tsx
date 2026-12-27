import { useEffect, useState } from "react";
import { Link } from "react-router";
import Logo from "~/components/layout/Logo";
import { openSession, SignInError, type AdminSession } from "./auth/session";
import { clearToken, readToken, saveToken } from "./auth/tokenStorage";
import Dashboard from "./components/Dashboard";
import SignIn from "./components/SignIn";
import { adminConfig } from "./config";
import "./admin.css";

export default function AdminApp() {
  const [session, setSession] = useState<AdminSession | null>(null);
  const [isRestoring, setIsRestoring] = useState(true);
  const [restoreError, setRestoreError] = useState<unknown>(null);

  useEffect(() => {
    const token = readToken();
    if (!token) {
      setIsRestoring(false);
      return;
    }
    openSession(token, adminConfig)
      .then(setSession, (error: unknown) => {
        const isOffline = error instanceof SignInError && error.reason === "unavailable";
        if (!isOffline) clearToken();
        setRestoreError(error);
      })
      .finally(() => setIsRestoring(false));
  }, []);

  const signIn = async (token: string, remember: boolean) => {
    const opened = await openSession(token, adminConfig);
    saveToken(token, remember);
    setSession(opened);
  };

  const signOut = () => {
    clearToken();
    setRestoreError(null);
    setSession(null);
  };

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="border-b border-line">
        <div className="container-page flex items-center gap-3 py-3">
          <Link to="/" className="flex items-center gap-3 font-semibold">
            <Logo />
            <span className="hidden sm:inline">Editor do portfólio</span>
            <span className="sm:hidden">Editor</span>
          </Link>
        </div>
      </header>
      <main className="container-page grow pt-8 pb-12">
        {isRestoring && <p className="text-ink-muted">Entrando…</p>}
        {!isRestoring && !session && <SignIn initialError={restoreError} onSignIn={signIn} />}
        {session && <Dashboard session={session} onSignOut={signOut} />}
      </main>
    </div>
  );
}
