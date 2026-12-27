import { useSyncExternalStore } from "react";
import { readToken } from "./tokenStorage";

function subscribe(onChange: () => void): () => void {
  window.addEventListener("storage", onChange);
  return () => window.removeEventListener("storage", onChange);
}

/** Only decides whether editor shortcuts are shown. GitHub checks the key on every write. */
export function useHasSavedKey(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => readToken() !== null,
    () => false,
  );
}
