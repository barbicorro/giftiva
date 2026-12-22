import { QueryCache, QueryClient } from "@tanstack/react-query";

import { ApiError } from "./api-error";

const STALE_TIME_MS = 30_000;
const MAX_RETRIES = 2;

function shouldRetry(failures: number, error: Error): boolean {
  if (error instanceof ApiError && !error.isRetryable) return false;
  return failures < MAX_RETRIES;
}

export const createQueryClient = (onError?: (error: Error) => void) =>
  new QueryClient({
    queryCache: new QueryCache({ onError }),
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
