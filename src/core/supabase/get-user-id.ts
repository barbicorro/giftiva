import type { SupabaseClient } from "@supabase/supabase-js";

export async function getUserId(db: SupabaseClient): Promise<string | null> {
  const { data } = await db.auth.getClaims();
  return data?.claims.sub ?? null;
}
