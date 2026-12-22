import type { Icon } from "@/core/icons/icon";

type Base = { id: string; actorId: string; ownerId: string; createdAt: string };

export type GiftActivity = Base & {
  kind: "gift";
  name: string;
  reason: string | null;
  price: number | null;
  photoPath: string | null;
  categoryId: string | null;
};
export type LikeActivity = Base & {
  kind: "like";
  label: string;
  icon: Icon | null;
};
/** Alguien nuevo entró a la app. */
export type PersonActivity = Base & { kind: "person" };

export type Activity = GiftActivity | LikeActivity | PersonActivity;

/** Desde dónde seguir. El id desempata lo que se guardó en el mismo momento. */
export type ActivityCursor = Pick<Base, "createdAt" | "id">;

export type ActivityPage = { items: Activity[]; next: ActivityCursor | null };
