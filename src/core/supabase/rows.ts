import type { SupabaseClient } from "@supabase/supabase-js";

import { fail, ok, type Result } from "@/core/result";

import { getUserId } from "./get-user-id";

export const EXPIRED = "Tu sesión venció. Volvé a entrar.";
export const MISSING = "Ese elemento ya no existe o no es tuyo.";
export const FAILED = "No se pudo guardar. Probá de nuevo.";

const UNAUTHORIZED = 401;
const CONFLICT = 409;

type Answer<T> = {
  data: T[] | null;
  error: { message: string } | null;
  status: number;
};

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
  /** Lo que se dice si alguien llegó antes a algo que no se repite. */
  conflict = FAILED,
): Promise<Result<null>> {
  if (!(await getUserId(db))) return fail(EXPIRED);

  const { data, error, status } = await run();
  if (error) {
    if (status === UNAUTHORIZED) return fail(EXPIRED);
    if (status === CONFLICT) return fail(conflict);
    console.error("No se pudo guardar:", error.message);
    return fail(FAILED);
  }
  return data?.length ? ok(null) : fail(MISSING);
}
