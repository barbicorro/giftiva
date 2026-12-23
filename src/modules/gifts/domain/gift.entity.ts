/**
 * El dueño de la lista y quien lo anotó lo ven siempre. Esto dice quién más:
 * todos los amigos del dueño, los de `viewerIds` o nadie.
 */
export const VISIBILITIES = ["friends", "chosen", "private"] as const;

export type Visibility = (typeof VISIBILITIES)[number];

export type Gift = {
  id: string;
  createdAt: string;
  name: string;
  url: string | null;
  reason: string | null;
  /** En pesos. */
  price: number | null;
  photoPath: string | null;
  categoryId: string | null;
  /** Null si quien lo anotó ya no tiene cuenta. */
  addedBy: string | null;
  visibility: Visibility;
  viewerIds: string[];
  /** El dueño de la lista no lo ve. */
  isSurprise: boolean;
  /** Lo eligió el dueño entre lo que más quiere. */
  isFeatured: boolean;
  /** Alguien lo va a regalar. */
  isClaimed: boolean;
  /** Quién. Para el dueño siempre es null, porque es un secreto. */
  claimedBy: string | null;
};

/** La base tiene el mismo tope. */
export const FEATURED_MAX = 6;

/** `photoPath` sin definir deja la foto que ya tenía. */
export type GiftInput = Pick<
  Gift,
  | "name"
  | "url"
  | "reason"
  | "price"
  | "categoryId"
  | "visibility"
  | "viewerIds"
  | "isSurprise"
> & {
  photoPath?: string | null;
};

/** Lo que se sabe de la lista entera sin traer todos los regalos. */
export type GiftsSummary = { total: number; categoryIds: string[] };

/** Con qué empieza un regalo nuevo. */
export type GiftTemplate = Partial<
  Pick<Gift, "name" | "url" | "price" | "photoPath" | "categoryId">
>;

/** Alguien lo va a regalar, y hace falta saber a quién. */
export type ClaimedGift = Gift & { ownerId: string };

/** Los mismos topes que tiene la base. */
export const GIFT_NAME_MAX_LENGTH = 120;
export const GIFT_REASON_MAX_LENGTH = 500;
