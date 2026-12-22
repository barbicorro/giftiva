import type { SupabaseClient } from "@supabase/supabase-js";

import { createImageStore } from "@/core/images/supabase-image-store";

import { deleteGift } from "./application/commands/delete-gift.command";
import {
  type SaveGiftInput,
  saveGift,
} from "./application/commands/save-gift.command";
import { listGifts } from "./application/queries/list-gifts.query";
import { createGiftsRepository } from "./infrastructure/gifts.repository";

export function createGiftsModule(db: SupabaseClient) {
  const gifts = createGiftsRepository(db);
  const images = createImageStore(db);

  return {
    listGifts: (ownerId: string) => listGifts({ gifts }, ownerId),
    saveGift: (input: SaveGiftInput) => saveGift({ gifts, images }, input),
    deleteGift: (id: string) => deleteGift({ gifts, images }, id),
  };
}
