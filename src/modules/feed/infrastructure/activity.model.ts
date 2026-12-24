import { deserializeIcon } from "@/core/icon";
import type { Tables } from "@/core/supabase/database.types";
import type { Reception } from "@/modules/gifts";

import type { Activity } from "../domain/activity.entity";

type View = Tables<"activity">;

type AlwaysFilled =
  | "id"
  | "actor_id"
  | "owner_id"
  | "title"
  | "has_price"
  | "is_surprise"
  | "is_claimed"
  | "created_at";

/**
 * Lo que la base asegura y los tipos generados no saben: en una vista, para
 * ellos cualquier columna puede ser null.
 */
export type ActivityFacts = {
  [Column in AlwaysFilled]: NonNullable<View[Column]>;
} & { kind: Activity["kind"]; received_as: Reception | null };

export type ActivityRow = Omit<View, keyof ActivityFacts> & ActivityFacts;

export const ACTIVITY_COLUMNS =
  "id, kind, actor_id, owner_id, title, url, reason, price, has_price, photo_path, category_id, is_surprise, is_claimed, claimed_by, received_as, icon, created_at";

export function toActivity(row: ActivityRow): Activity {
  const base = {
    id: row.id,
    actorId: row.actor_id,
    ownerId: row.owner_id,
    createdAt: row.created_at,
  };

  if (row.kind === "gift") {
    return {
      ...base,
      kind: "gift",
      name: row.title,
      url: row.url,
      reason: row.reason,
      price: row.price,
      hasPrice: row.has_price,
      photoPath: row.photo_path,
      categoryId: row.category_id,
      isSurprise: row.is_surprise,
      isClaimed: row.is_claimed,
      claimedBy: row.claimed_by,
      receivedAs: row.received_as,
    };
  }
  if (row.kind === "like") {
    return {
      ...base,
      kind: "like",
      label: row.title,
      icon: deserializeIcon(row.icon),
    };
  }
  return { ...base, kind: "person" };
}
