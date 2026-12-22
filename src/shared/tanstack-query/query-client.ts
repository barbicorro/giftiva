import { QueryCache, QueryClient } from "@tanstack/react-query";

import { ROUTES } from "@/core/routes";
import { ApiError } from "@/shared/tanstack-query/api-error";

const STALE_TIME_MS = 30_000;
const MAX_RETRIES = 2;

/** Con una hoja abierta no redirige: se perdería lo que la persona escribió. */
function leaveIfExpired(error: Error): void {
  const expired = error instanceof ApiError && error.isExpiredSession;
  if (!expired || document.querySelector("dialog[open]")) return;
  window.location.assign(ROUTES.login);
}

function shouldRetry(failures: number, error: Error): boolean {
  if (error instanceof ApiError && !error.isRetryable) return false;
  return failures < MAX_RETRIES;
}

const createQueryClient = () =>
  new QueryClient({
    queryCache: new QueryCache({
      onError: (error) => {
        if (typeof window !== "undefined") leaveIfExpired(error);
      },
    }),
    defaultOptions: {
      // "always": sin conexión falla y avisa, en vez de esperar en silencio.
      queries: {
        staleTime: STALE_TIME_MS,
        networkMode: "always",
        retry: shouldRetry,
      },
      mutations: { networkMode: "always" },
    },
  });

let browserClient: QueryClient | undefined;

/** En el servidor hay uno por visita, para no mezclar datos entre personas. */
export function getQueryClient(): QueryClient {
  if (typeof window === "undefined") return createQueryClient();
  browserClient ??= createQueryClient();
  return browserClient;
}
