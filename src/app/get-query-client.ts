import type { QueryClient } from "@tanstack/react-query";

import { ApiError } from "@/core/tanstack-query/api-error";
import { createQueryClient } from "@/core/tanstack-query/create-query-client";
import { LOGIN_PATH } from "@/modules/auth/auth.routes";

/** Con una hoja abierta no redirige: se perdería lo que la persona escribió. */
function leaveIfExpired(error: Error): void {
  const expired = error instanceof ApiError && error.isExpiredSession;
  if (!expired || document.querySelector("dialog[open]")) return;
  window.location.assign(LOGIN_PATH);
}

let browserClient: QueryClient | undefined;

/** En el servidor hay uno por visita, para no mezclar datos entre personas. */
export function getQueryClient(): QueryClient {
  if (typeof window === "undefined") return createQueryClient();
  browserClient ??= createQueryClient(leaveIfExpired);
  return browserClient;
}
