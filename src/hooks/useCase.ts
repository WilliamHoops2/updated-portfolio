import { useCallback, useState } from "react";

/** Which project's pop-up is open. Plain state: the URL and scroll position never change. */
export function useCase() {
  const [id, setId] = useState<string | null>(null);
  const close = useCallback(() => setId(null), []);
  return { id, open: setId, go: setId, close };
}
