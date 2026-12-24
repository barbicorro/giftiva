import type {
  ClaimedGift,
  Gift,
  GiftInput,
  Reception,
  Visibility,
} from "../domain/gift.entity";

export type GiftRow = {
  id: string;
  created_at: string;
  name: string;
  url: string | null;
  reason: string | null;
  price: number | null;
  photo_path: string | null;
  category_id: string | null;
  added_by: string | null;
  visibility: Visibility;
  viewer_ids: string[];
  is_surprise: boolean;
  is_featured: boolean;
  is_claimed: boolean;
  claimed_by: string | null;
  received_as: Reception | null;
  received_at: string | null;
};

export const GIFT_COLUMNS =
  "id, created_at, name, url, reason, price, photo_path, category_id, added_by, visibility, viewer_ids, is_surprise, is_featured, is_claimed, claimed_by, received_as, received_at";

export const toGift = (row: GiftRow): Gift => ({
  id: row.id,
  createdAt: row.created_at,
  name: row.name,
  url: row.url,
  reason: row.reason,
  price: row.price,
  photoPath: row.photo_path,
  categoryId: row.category_id,
  addedBy: row.added_by,
  visibility: row.visibility,
  viewerIds: row.viewer_ids,
  isSurprise: row.is_surprise,
  isFeatured: row.is_featured,
  isClaimed: row.is_claimed,
  claimedBy: row.claimed_by,
  receivedAs: row.received_as,
  receivedAt: row.received_at,
});

export type ClaimedGiftRow = GiftRow & { owner_id: string };

export const toClaimedGift = (row: ClaimedGiftRow): ClaimedGift => ({
  ...toGift(row),
  ownerId: row.owner_id,
});

export const toGiftRow = ({ photoPath, categoryId, ...gift }: GiftInput) => ({
  name: gift.name,
  url: gift.url,
  reason: gift.reason,
  price: gift.price,
  category_id: categoryId,
  visibility: gift.visibility,
  viewer_ids: gift.viewerIds,
  is_surprise: gift.isSurprise,
  ...(photoPath === undefined ? {} : { photo_path: photoPath }),
});
