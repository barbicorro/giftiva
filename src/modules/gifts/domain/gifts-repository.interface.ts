import type { Cursor } from "@/core/pagination/page";
import type { Result } from "@/core/result";

import type {
  ClaimedGift,
  Gift,
  GiftInput,
  GiftsSummary,
  Reception,
} from "./gift.entity";

/** Un regalo está en uno solo. */
export type GiftGroup = "featured" | "ideas" | "received";

export type GiftsFilter = {
  ownerId: string;
  group: GiftGroup;
  /** Sin mayúsculas ni tildes. Vacío no filtra. */
  search: string;
  /** Vacío no filtra. */
  categoryIds: string[];
  before: Cursor | null;
  limit: number;
};

export interface GiftsRepository {
  /** De lo más nuevo a lo más viejo. Lo recibido, según cuándo se recibió. */
  find(filter: GiftsFilter): Promise<Gift[]>;
  /** Lo que esa persona avisó que regala y falta dar, de cualquier lista. */
  findClaimedBy(personId: string): Promise<ClaimedGift[]>;
  summarize(ownerId: string): Promise<GiftsSummary>;
  findPhotoPath(id: string): Promise<string | null>;
  create(ownerId: string, input: GiftInput): Promise<Result<null>>;
  update(id: string, input: GiftInput): Promise<Result<null>>;
  /** Solo en la lista de quien tiene la sesión. */
  feature(id: string, isFeatured: boolean): Promise<Result<null>>;
  /** Solo en la lista de quien tiene la sesión. Null lo devuelve a las ideas. */
  receive(id: string, receivedAs: Reception | null): Promise<Result<null>>;
  /** Quien tiene la sesión avisa que lo va a regalar. */
  claim(id: string): Promise<Result<null>>;
  release(id: string): Promise<Result<null>>;
  delete(id: string): Promise<Result<null>>;
}
