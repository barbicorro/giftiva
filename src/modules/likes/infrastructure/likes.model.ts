import { deserializeIcon, iconColumn } from "@/core/icon";
import type { Tables } from "@/core/supabase/database.types";

import type { Like, LikeInput } from "../domain/like.entity";

export type LikeRow = Pick<Tables<"likes">, "id" | "label" | "icon">;

export const LIKE_COLUMNS = "id, label, icon";

export const toLike = ({ id, label, icon }: LikeRow): Like => ({
  id,
  label,
  icon: deserializeIcon(icon),
});

export const toLikeRow = ({ label, icon }: LikeInput) => ({
  label,
  icon: iconColumn(icon),
});
