import type { Icon } from "@/core/icons/icon";

export type Category = {
  id: string;
  name: string;
  icon: Icon | null;
  /** La cambia solo quien la creó. Null si ya no tiene autor. */
  createdBy: string | null;
};

/** `icon` sin definir deja el que ya tenía. */
export type CategoryInput = { name: string; icon?: Icon | null };
