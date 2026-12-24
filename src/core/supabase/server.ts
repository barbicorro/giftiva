import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

import { supabaseEnv } from "@/core/env";

import type { Db } from "./client";
import { sessionCookieOptions } from "./cookie-options";
import { withClockSkewRetry } from "./retry-fetch";

export async function createServerSupabase(): Promise<Db> {
  const { url, key } = supabaseEnv();
  const cookieStore = await cookies();

  return createServerClient(url, key, {
    global: { fetch: withClockSkewRetry(fetch) },
    cookieOptions: sessionCookieOptions,
    cookies: {
      getAll: () => cookieStore.getAll(),
      setAll: (updates) => {
        try {
          for (const { name, value, options } of updates) {
            cookieStore.set(name, value, options);
          }
        } catch {
          // Una página no puede escribir cookies. No importa: proxy.ts ya
          // renovó la sesión antes de llegar acá.
        }
      },
    },
  });
}
