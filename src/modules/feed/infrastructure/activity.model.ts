import { deserializeIcon } from "@/core/icons/icon";

import type { Activity } from "../domain/activity.entity";

export type ActivityRow = {
  id: string;
  kind: Activity["kind"];
  actor_id: string;
  owner_id: string;
  title: string;
  reason: string | null;
  price: number | null;
  photo_path: string | null;
  category_id: string | null;
  icon: string | null;
  created_at: string;
};

export const ACTIVITY_COLUMNS =
  "id, kind, actor_id, owner_id, title, reason, price, photo_path, category_id, icon, created_at";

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
      reason: row.reason,
      price: row.price,
      photoPath: row.photo_path,
      categoryId: row.category_id,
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
