import type { SupabaseClient } from "@supabase/supabase-js";

import type { SizeField } from "./sizes";
import type { GiftInput, Result, SettingsInput } from "./validation";

export type Person = {
  id: string;
  name: string;
  color: string | null;
  about: string | null;
} & Record<SizeField, string | null>;
/** `added_by` es null si quien lo anotó ya no tiene cuenta. */
export type Gift = GiftInput & { id: string; added_by: string | null };
export type Like = { id: string; label: string };

const EXPIRED = "Tu sesión venció. Volvé a entrar.";
const MISSING = "Ese elemento ya no existe o no es tuyo.";
const FAILED = "No se pudo guardar. Probá de nuevo.";

type Answer<T> = {
  data: T[] | null;
  error: { message: string } | null;
  status: number;
};

export async function getPeople(db: SupabaseClient): Promise<Person[]> {
  return read(
    await db
      .from("people")
      .select(
        "id, name, color, about, size_top, size_pants, size_shoes, size_ring",
      )
      .order("created_at")
      // Las cuentas anteriores a la app comparten fecha. Sin desempate, el
      // orden y los colores por defecto podrían cambiar entre visitas.
      .order("id"),
  );
}

export async function getLists(
  db: SupabaseClient,
  personId: string,
): Promise<{ gifts: Gift[]; likes: Like[] }> {
  const [gifts, likes] = await Promise.all([
    db
      .from("gifts")
      .select("id, name, url, reason, added_by")
      .eq("owner_id", personId)
      .order("created_at", { ascending: false }),
    db
      .from("likes")
      .select("id, label")
      .eq("owner_id", personId)
      .order("created_at"),
  ]);
  return { gifts: read(gifts), likes: read(likes) };
}

/** Con `id` edita ese regalo. Sin `id`, lo suma a la lista de `ownerId`. */
export function saveGift(
  db: SupabaseClient,
  id: string | null,
  ownerId: string,
  input: GiftInput,
): Promise<Result<null>> {
  return write(db, () =>
    id
      ? db.from("gifts").update(input).eq("id", id).select("id")
      : db.from("gifts").insert({ ...input, owner_id: ownerId }).select("id"),
  );
}

export function deleteGift(
  db: SupabaseClient,
  id: string,
): Promise<Result<null>> {
  return write(db, () => db.from("gifts").delete().eq("id", id).select("id"));
}

export function addLike(
  db: SupabaseClient,
  label: string,
): Promise<Result<null>> {
  return write(db, () => db.from("likes").insert({ label }).select("id"));
}

export function deleteLike(
  db: SupabaseClient,
  id: string,
): Promise<Result<null>> {
  return write(db, () => db.from("likes").delete().eq("id", id).select("id"));
}

/** Guarda en el perfil de quien tiene la sesión. */
export function saveProfile(
  db: SupabaseClient,
  input: { about: string | null } | SettingsInput,
): Promise<Result<null>> {
  return write(db, (userId) =>
    db.from("people").update(input).eq("id", userId).select("id"),
  );
}

function read<T>({ data, error }: Answer<T>): T[] {
  if (error) throw new Error(error.message);
  return data ?? [];
}

/**
 * Los permisos de la base no dan error al editar o borrar algo ajeno: solo no
 * cambian nada. Por eso se piden las filas cambiadas, y ninguna es un fallo.
 */
async function write(
  db: SupabaseClient,
  run: (userId: string) => PromiseLike<Answer<{ id: string }>>,
): Promise<Result<null>> {
  const { data: session } = await db.auth.getClaims();
  if (!session) return { ok: false, error: EXPIRED };

  const { data, error, status } = await run(session.claims.sub);
  if (error) {
    if (status === 401) return { ok: false, error: EXPIRED };
    console.error("No se pudo guardar:", error.message);
    return { ok: false, error: FAILED };
  }
  return data?.length
    ? { ok: true, data: null }
    : { ok: false, error: MISSING };
}
