import type { Result } from "@/core/lib/result";

import type { Gift, GiftInput } from "./gift.entity";

export interface GiftsRepository {
  findByOwner(ownerId: string): Promise<Gift[]>;
  findPhotoPath(id: string): Promise<string | null>;
  create(ownerId: string, input: GiftInput): Promise<Result<null>>;
  update(id: string, input: GiftInput): Promise<Result<null>>;
  delete(id: string): Promise<Result<null>>;
}
