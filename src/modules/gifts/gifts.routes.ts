import { personPath } from "@/modules/users";

export const NEW_GIFT_PARAM = "nuevo";

export const giftAnchor = (id: string) => `regalo-${id}`;

export const newGiftPath = (ownerId: string) =>
  `${personPath(ownerId)}?${NEW_GIFT_PARAM}`;

export const giftPath = (ownerId: string, id: string) =>
  `${personPath(ownerId)}#${giftAnchor(id)}`;
