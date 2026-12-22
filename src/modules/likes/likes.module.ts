import type { SupabaseClient } from "@supabase/supabase-js";

import { createImageStore } from "@/core/images/supabase-image-store";

import { deleteLike } from "./application/commands/delete-like.command";
import {
  saveLike,
  type SaveLikeInput,
} from "./application/commands/save-like.command";
import { listLikes } from "./application/queries/list-likes.query";
import { createLikesRepository } from "./infrastructure/likes.repository";

export function createLikesModule(db: SupabaseClient) {
  const likes = createLikesRepository(db);
  const images = createImageStore(db);

  return {
    listLikes: (ownerId: string) => listLikes({ likes }, ownerId),
    saveLike: (input: SaveLikeInput) => saveLike({ likes, images }, input),
    deleteLike: (id: string) => deleteLike({ likes, images }, id),
  };
}
