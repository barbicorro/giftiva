import { deserializeIcon } from "@/core/icon";

import type { Activity } from "../domain/activity.entity";

export type ActivityRow = {
  id: string;
  kind: Activity["kind"];
  actor_id: string;
  owner_id: string;
  title: string;
  url: string | null;
  reason: string | null;
  price: number | null;
  has_price: boolean;
  photo_path: string | null;
  category_id: string | null;
  is_surprise: boolean;
  is_claimed: boolean;
  claimed_by: string | null;
  icon: string | null;
  created_at: string;
};

export const ACTIVITY_COLUMNS =
  "id, kind, actor_id, owner_id, title, url, reason, price, has_price, photo_path, category_id, is_surprise, is_claimed, claimed_by, icon, created_at";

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
