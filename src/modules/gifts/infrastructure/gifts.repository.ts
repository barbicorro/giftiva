import type { SupabaseClient } from "@supabase/supabase-js";

import { olderThan } from "@/core/supabase/older-than";
import { readRows, writeRow } from "@/core/supabase/rows";

import type {
  GiftGroup,
  GiftsRepository,
} from "../domain/gifts-repository.interface";
import {
  type ClaimedGiftRow,
  GIFT_COLUMNS,
  type GiftRow,
  toClaimedGift,
  toGift,
  toGiftRow,
} from "./gifts.model";

const TABLE = "gifts";
const CLAIMS_TABLE = "gift_claims";
/** `writeRow` cuenta las filas por su id. */
const CLAIM_ID = "id:gift_id";
const ALREADY_CLAIMED = "Ya lo va a regalar alguien.";

/** Lo que alguien se compró sigue ahí, para que quien lo iba a regalar se entere. */
const NOT_GIVEN_YET = "received_as.is.null,received_as.eq.purchase";

type GiftsSummaryRow = {
  total: number;
  category_ids: string[];
  received_total: number;
  received_category_ids: string[];
};

/** Según qué fecha se ordena y se pide cada página. */
const dateColumnOf = (group: GiftGroup) =>
  group === "received" ? "received_at" : "created_at";

/**
 * En `like`, el % y el _ son comodines: acá se buscan tal cual. El * no se puede
 * escapar en PostgREST, así que vale por una letra cualquiera.
 */
const containing = (text: string) =>
  `%${text.replaceAll(/[\\%_]/g, String.raw`\$&`).replaceAll("*", "_")}%`;

export function createGiftsRepository(db: SupabaseClient): GiftsRepository {
  const table = () => db.from(TABLE);
  const claims = () => db.from(CLAIMS_TABLE);

  return {
    async find({ ownerId, group, search, categoryIds, before, limit }) {
      const date = dateColumnOf(group);
      let query = table()
        .select(GIFT_COLUMNS)
        .eq("owner_id", ownerId)
        .eq("is_featured", group === "featured")
        .filter("received_at", group === "received" ? "not.is" : "is", null)
        .order(date, { ascending: false })
        .order("id", { ascending: false })
        .limit(limit);
      if (search) query = query.like("search_text", containing(search));
      if (categoryIds.length > 0) query = query.in("category_id", categoryIds);
      if (before) query = query.or(olderThan(before, date));
      return (await readRows<GiftRow>(query)).map(toGift);
    },

    async findClaimedBy(personId) {
      const rows = await readRows<ClaimedGiftRow>(
        table()
          .select(`${GIFT_COLUMNS}, owner_id, ${CLAIMS_TABLE}!inner()`)
          .eq(`${CLAIMS_TABLE}.person_id`, personId)
          .or(NOT_GIVEN_YET)
          .order("created_at", { ascending: false }),
      );
      return rows.map(toClaimedGift);
    },

    async summarize(ownerId) {
      const [row] = await readRows<GiftsSummaryRow>(
        db.rpc("summarize_gifts", { owner: ownerId }),
      );
      return {
        ideas: { total: row.total, categoryIds: row.category_ids },
        received: {
          total: row.received_total,
          categoryIds: row.received_category_ids,
        },
      };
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

    feature: (id, isFeatured) =>
      writeRow(db, () =>
        db.rpc("feature_gift", { gift: id, featured: isFeatured }),
      ),

    receive: (id, receivedAs) =>
      writeRow(db, () =>
        db.rpc("receive_gift", { gift: id, received: receivedAs }),
      ),

    claim: (id) =>
      writeRow(
        db,
        () => claims().insert({ gift_id: id }).select(CLAIM_ID),
        ALREADY_CLAIMED,
      ),
    release: (id) =>
      writeRow(db, () => claims().delete().eq("gift_id", id).select(CLAIM_ID)),

    delete: (id) =>
      writeRow(db, () => table().delete().eq("id", id).select("id")),
  };
}
