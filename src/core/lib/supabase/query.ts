import type { SupabaseClient } from "@supabase/supabase-js";

import { fail, ok, type Result } from "@/core/lib/result";

export const EXPIRED = "Tu sesión venció. Volvé a entrar.";
export const MISSING = "Ese elemento ya no existe o no es tuyo.";
export const FAILED = "No se pudo guardar. Probá de nuevo.";
export const DUPLICATED = "Ya hay uno con ese nombre.";

const UNIQUE_VIOLATION = "23505";
const UNAUTHORIZED = 401;

type Answer<T> = {
  data: T[] | null;
  error: { message: string; code?: string } | null;
  status: number;
};

export async function getUserId(db: SupabaseClient): Promise<string | null> {
  const { data } = await db.auth.getClaims();
  return data?.claims.sub ?? null;
}

export async function readRows<T>(query: PromiseLike<Answer<T>>): Promise<T[]> {
  const { data, error } = await query;
  if (error) throw new Error(error.message);
  return data ?? [];
}

/**
 * Los permisos de la base no dan error al editar o borrar algo ajeno: solo no
 * cambian nada. Por eso se piden las filas cambiadas, y ninguna es un fallo.
 */
export async function writeRow(
  db: SupabaseClient,
  run: () => PromiseLike<Answer<{ id: string }>>,
): Promise<Result<null>> {
  if (!(await getUserId(db))) return fail(EXPIRED);

  const { data, error, status } = await run();
  if (error) {
    if (status === UNAUTHORIZED) return fail(EXPIRED);
    if (error.code === UNIQUE_VIOLATION) return fail(DUPLICATED);
    console.error("No se pudo guardar:", error.message);
    return fail(FAILED);
  }
  return data?.length ? ok(null) : fail(MISSING);
}
