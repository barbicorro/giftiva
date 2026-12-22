import { deserializeIcon, iconColumn } from "@/core/icons/icon";

import type { Like, LikeInput } from "../domain/like.entity";

export type LikeRow = { id: string; label: string; icon: string | null };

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
