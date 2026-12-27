import { useSyncExternalStore } from "react";

const subscribe = () => () => undefined;

/** False while prerendering and hydrating, so client-only state never mismatches the static HTML. */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
