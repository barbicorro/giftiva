import type { SupabaseClient } from "@supabase/supabase-js";

import { fail, type Result } from "@/core/result";

import { getUserId } from "./get-user-id";
import { EXPIRED } from "./rows";
import { createServerSupabase } from "./server";

type Session = { db: SupabaseClient; userId: string };

/** Toda action que guarda pasa por acá: sin sesión avisa y no toca la base. */
export async function withSession<T>(
  run: (session: Session) => Promise<Result<T>>,
): Promise<Result<T>> {
  const db = await createServerSupabase();
  const userId = await getUserId(db);
  return userId ? run({ db, userId }) : fail(EXPIRED);
}
