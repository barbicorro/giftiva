import type { Gift, GiftInput } from "../domain/gift.entity";

export type GiftRow = {
  id: string;
  name: string;
  url: string | null;
  reason: string | null;
  price: number | null;
  photo_path: string | null;
  category_id: string | null;
  added_by: string | null;
};

export const GIFT_COLUMNS =
  "id, name, url, reason, price, photo_path, category_id, added_by";

export const toGift = (row: GiftRow): Gift => ({
  id: row.id,
  name: row.name,
  url: row.url,
  reason: row.reason,
  price: row.price,
  photoPath: row.photo_path,
  categoryId: row.category_id,
  addedBy: row.added_by,
});

export const toGiftRow = ({ photoPath, categoryId, ...gift }: GiftInput) => ({
  name: gift.name,
  url: gift.url,
  reason: gift.reason,
  price: gift.price,
  category_id: categoryId,
  ...(photoPath === undefined ? {} : { photo_path: photoPath }),
});
