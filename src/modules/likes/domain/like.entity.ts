import type { Icon } from "@/core/icon";

export type Like = { id: string; label: string; icon: Icon | null };

/** `icon` sin definir deja el que ya tenía. */
export type LikeInput = { label: string; icon?: Icon | null };

/** Los mismos topes que tiene la base. */
export const LIKE_MAX_LENGTH = 60;
