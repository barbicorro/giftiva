import type { SupabaseClient } from "@supabase/supabase-js";

import { createImageStore } from "@/core/images/supabase-image-store";

import {
  claimGift,
  type ClaimGiftInput,
} from "./application/commands/claim-gift.command";
import { deleteGift } from "./application/commands/delete-gift.command";
import {
  featureGift,
  type FeatureGiftInput,
} from "./application/commands/feature-gift.command";
import {
  receiveGift,
  type ReceiveGiftInput,
} from "./application/commands/receive-gift.command";
import {
  type SaveGiftInput,
  saveGift,
} from "./application/commands/save-gift.command";
import { listClaimedGifts } from "./application/queries/list-claimed-gifts.query";
import {
  listGifts,
  type ListGiftsInput,
} from "./application/queries/list-gifts.query";
import { summarizeGifts } from "./application/queries/summarize-gifts.query";
import { createGiftsRepository } from "./infrastructure/gifts.repository";

export { parseGiftsPage } from "./application/schemas/gifts-page.schema";

export function createGiftsModule(db: SupabaseClient) {
  const gifts = createGiftsRepository(db);
  const images = createImageStore(db);

  return {
    listGifts: (input: ListGiftsInput) => listGifts({ gifts }, input),
    listClaimedGifts: (personId: string) =>
      listClaimedGifts({ gifts }, personId),
    summarizeGifts: (ownerId: string) => summarizeGifts({ gifts }, ownerId),
    saveGift: (input: SaveGiftInput) => saveGift({ gifts, images }, input),
    featureGift: (input: FeatureGiftInput) => featureGift({ gifts }, input),
    receiveGift: (input: ReceiveGiftInput) => receiveGift({ gifts }, input),
    claimGift: (input: ClaimGiftInput) => claimGift({ gifts }, input),
    deleteGift: (id: string) => deleteGift({ gifts, images }, id),
  };
}
