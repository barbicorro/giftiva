import type { SupabaseClient } from "@supabase/supabase-js";

import { readRows, writeRow } from "@/core/lib/supabase/query";

import type { GiftsRepository } from "../domain/gifts-repository.interface";
import { GIFT_COLUMNS, type GiftRow, toGift, toGiftRow } from "./gifts.model";

const TABLE = "gifts";

export function createGiftsRepository(db: SupabaseClient): GiftsRepository {
  const table = () => db.from(TABLE);

  return {
    async findByOwner(ownerId) {
      const rows = await readRows<GiftRow>(
        table()
          .select(GIFT_COLUMNS)
          .eq("owner_id", ownerId)
          .order("created_at", { ascending: false }),
      );
      return rows.map(toGift);
    },

    async findPhotoPath(id) {
      const [row] = await readRows<Pick<GiftRow, "photo_path">>(
        table().select("photo_path").eq("id", id),
      );
      return row?.photo_path ?? null;
    },

    create: (ownerId, input) =>
      writeRow(db, () =>
        table()
          .insert({ ...toGiftRow(input), owner_id: ownerId })
          .select("id"),
      ),

    update: (id, input) =>
      writeRow(db, () =>
        table().update(toGiftRow(input)).eq("id", id).select("id"),
      ),

    delete: (id) =>
      writeRow(db, () => table().delete().eq("id", id).select("id")),
  };
}
