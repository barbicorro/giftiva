import type { SupabaseClient } from "@supabase/supabase-js";
import { revalidatePath } from "next/cache";

import { fail, type Result } from "@/core/result";

import { getUserId } from "./get-user-id";
import { EXPIRED } from "./rows";
import { createServerSupabase } from "./server";

type Options = {
  /** Falso cuando no cambia nada de lo que se ve, o la app se recarga entera. */
  refreshes?: boolean;
};

type Session = { db: SupabaseClient; userId: string };

/** Toda action que guarda pasa por acá: sin sesión avisa y no toca la base. */
export async function withSession<T>(
  run: (session: Session) => Promise<Result<T>>,
  { refreshes = true }: Options = {},
): Promise<Result<T>> {
  const db = await createServerSupabase();
  const userId = await getUserId(db);
  if (!userId) return fail(EXPIRED);

  const result = await run({ db, userId });
  // El navegador guarda páginas ya pedidas: sin esto mostrarían lo de antes.
  if (result.ok && refreshes) revalidatePath("/", "layout");
  return result;
}
