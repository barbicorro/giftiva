export type Gift = {
  id: string;
  name: string;
  url: string | null;
  reason: string | null;
  /** En pesos. */
  price: number | null;
  photoPath: string | null;
  categoryId: string | null;
  /** Null si quien lo anotó ya no tiene cuenta. */
  addedBy: string | null;
};

/** `photoPath` sin definir deja la foto que ya tenía. */
export type GiftInput = Pick<
  Gift,
  "name" | "url" | "reason" | "price" | "categoryId"
> & {
  photoPath?: string | null;
};
