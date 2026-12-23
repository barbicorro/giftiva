import type { Cursor } from "@/core/pagination/page";
import type { Result } from "@/core/result";

import type { ClaimedGift, Gift, GiftInput, GiftsSummary } from "./gift.entity";

export type GiftsFilter = {
  ownerId: string;
  isFeatured: boolean;
  /** Sin mayúsculas ni tildes. Vacío no filtra. */
  search: string;
  /** Vacío no filtra. */
  categoryIds: string[];
  before: Cursor | null;
  limit: number;
};

export interface GiftsRepository {
  /** De lo más nuevo a lo más viejo. */
  find(filter: GiftsFilter): Promise<Gift[]>;
  /** Lo que esa persona avisó que regala, de cualquier lista. */
  findClaimedBy(personId: string): Promise<ClaimedGift[]>;
  summarize(ownerId: string): Promise<GiftsSummary>;
  findPhotoPath(id: string): Promise<string | null>;
  create(ownerId: string, input: GiftInput): Promise<Result<null>>;
  update(id: string, input: GiftInput): Promise<Result<null>>;
  /** Solo en la lista de quien tiene la sesión. */
  feature(id: string, isFeatured: boolean): Promise<Result<null>>;
  /** Quien tiene la sesión avisa que lo va a regalar. */
  claim(id: string): Promise<Result<null>>;
  release(id: string): Promise<Result<null>>;
  delete(id: string): Promise<Result<null>>;
}
