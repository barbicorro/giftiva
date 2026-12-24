import { deserializeIcon } from "@/core/icon";
import type { Db } from "@/core/supabase/client";
import { readRows, writeRow } from "@/core/supabase/rows";

import type { LikesRepository } from "../domain/likes-repository.interface";
import { LIKE_COLUMNS, toLike, toLikeRow } from "./likes.model";

const TABLE = "likes";

export function createLikesRepository(db: Db): LikesRepository {
  const table = () => db.from(TABLE);

  return {
    async findByOwner(ownerId) {
      const rows = await readRows(
        table()
          .select(LIKE_COLUMNS)
          .eq("owner_id", ownerId)
          .order("created_at"),
      );
      return rows.map(toLike);
    },

    async findIcon(id) {
      const [row] = await readRows(table().select("icon").eq("id", id));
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
