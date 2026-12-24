import type { Icon } from "@/core/icon";

type Base = { id: string; actorId: string; ownerId: string; createdAt: string };

export type GiftActivity = Base & {
  kind: "gift";
  name: string;
  url: string | null;
  reason: string | null;
  /** Null si no tiene, o si está oculto porque ya lo regala otra persona. */
  price: number | null;
  hasPrice: boolean;
  photoPath: string | null;
  categoryId: string | null;
  isSurprise: boolean;
  /** Alguien lo va a regalar. */
  isClaimed: boolean;
  /** Quién, si quien mira lo puede saber. */
  claimedBy: string | null;
};
export type LikeActivity = Base & {
  kind: "like";
  label: string;
  icon: Icon | null;
};
/** Alguien nuevo entró a la app. */
export type PersonActivity = Base & { kind: "person" };

export type Activity = GiftActivity | LikeActivity | PersonActivity;
