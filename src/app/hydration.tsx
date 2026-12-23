"use client";

import {
  type DehydratedState,
  HydrationBoundary,
  useQueryClient,
} from "@tanstack/react-query";
import { type ReactNode, useMemo } from "react";

type HydrationProps = { state: DehydratedState; children: ReactNode };

/**
 * Pasa al navegador lo que cargó el servidor, salvo lo que ya está en pantalla.
 * Eso se refresca solo, y pisarlo dejaría una lista larga en su primera página.
 */
export function Hydration({ state, children }: HydrationProps) {
  const client = useQueryClient();
  const missing = useMemo(() => {
    const cache = client.getQueryCache();
    const queries = state.queries.filter(
      ({ queryHash }) => !cache.get(queryHash)?.isActive(),
    );
    return { ...state, queries };
  }, [client, state]);

  return <HydrationBoundary state={missing}>{children}</HydrationBoundary>;
}
