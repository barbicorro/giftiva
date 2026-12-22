import type { SupabaseClient } from "@supabase/supabase-js";

import { deserializeIcon } from "@/core/icons/icon";
import { readRows, writeRow } from "@/core/lib/supabase/query";

import type { LikesRepository } from "../domain/likes-repository.interface";
import { LIKE_COLUMNS, type LikeRow, toLike, toLikeRow } from "./likes.model";

const TABLE = "likes";

export function createLikesRepository(db: SupabaseClient): LikesRepository {
  const table = () => db.from(TABLE);

  return {
    async findByOwner(ownerId) {
      const rows = await readRows<LikeRow>(
        table()
          .select(LIKE_COLUMNS)
          .eq("owner_id", ownerId)
          .order("created_at"),
      );
      return rows.map(toLike);
    },

    async findIcon(id) {
      const [row] = await readRows<Pick<LikeRow, "icon">>(
        table().select("icon").eq("id", id),
      );
      return deserializeIcon(row?.icon ?? null);
    },

    create: (input) =>
      writeRow(db, () => table().insert(toLikeRow(input)).select("id")),
    update: (id, input) =>
      writeRow(db, () =>
        table().update(toLikeRow(input)).eq("id", id).select("id"),
      ),
    delete: (id) =>
      writeRow(db, () => table().delete().eq("id", id).select("id")),
  };
}
