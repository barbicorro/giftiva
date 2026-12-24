/**
 * El dueño de la lista y quien lo agregó lo ven siempre. Esto dice quién más:
 * todos los amigos del dueño, los de `viewerIds` o nadie.
 */
export const VISIBILITIES = ["friends", "chosen", "private"] as const;

export type Visibility = (typeof VISIBILITIES)[number];

/** Se lo regalaron o se lo compró. */
export const RECEPTIONS = ["gift", "purchase"] as const;

export type Reception = (typeof RECEPTIONS)[number];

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
  /** Null si quien lo agregó ya no tiene cuenta. */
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
  /** Null mientras es una idea. Lo marca el dueño. */
  receivedAs: Reception | null;
  receivedAt: string | null;
};

/** Ya no hace falta regalarlo. */
export const isTaken = ({
  isClaimed,
  receivedAs,
}: Pick<Gift, "isClaimed" | "receivedAs">): boolean =>
  isClaimed || receivedAs !== null;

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
export type GiftsGroupSummary = { total: number; categoryIds: string[] };

export type GiftsSummary = {
  ideas: GiftsGroupSummary;
  received: GiftsGroupSummary;
};

/** Con qué empieza un regalo nuevo. */
export type GiftTemplate = Partial<
  Pick<Gift, "name" | "url" | "price" | "photoPath" | "categoryId">
>;

/** Alguien lo va a regalar, y hace falta saber a quién. */
export type ClaimedGift = Gift & { ownerId: string };

/** Los mismos topes que tiene la base. */
export const GIFT_NAME_MAX_LENGTH = 120;
export const GIFT_REASON_MAX_LENGTH = 500;
