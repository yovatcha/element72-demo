import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

// Returns false during SSR and the first client render, true thereafter.
// Hydration-safe alternative to a useState+useEffect mount flag — lets us gate
// client-only state (persisted cart) without a hydration mismatch.
export function useHasMounted(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
}
