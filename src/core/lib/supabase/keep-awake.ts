import type { SupabaseClient } from "@supabase/supabase-js";

/** Un error acá deja la visita como fallida en el historial de Vercel. */
export async function keepAwake(db: SupabaseClient): Promise<void> {
  const { error } = await db.rpc("ping");
  if (error) throw new Error(error.message);
}
