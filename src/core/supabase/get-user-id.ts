import type { Db } from "./client";

export async function getUserId(db: Db): Promise<string | null> {
  const { data } = await db.auth.getClaims();
  return data?.claims.sub ?? null;
}
