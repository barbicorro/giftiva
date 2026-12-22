import type { Icon } from "@/core/icons/icon";

/** Son fijas y las mismas para todos: las cargan las migraciones. */
export type Category = { id: string; name: string; icon: Icon | null };
