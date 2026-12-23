import { limitFor, type Page, toPage } from "@/core/pagination/page";
import { normalizeText } from "@/shared/search/normalize-text";

import type { Gift } from "../../domain/gift.entity";
import type {
  GiftsFilter,
  GiftsRepository,
} from "../../domain/gifts-repository.interface";

export const PAGE_SIZE = 24;

type Deps = { gifts: Pick<GiftsRepository, "find"> };

export type ListGiftsInput = Omit<GiftsFilter, "limit">;

export async function listGifts(
  { gifts }: Deps,
  input: ListGiftsInput,
): Promise<Page<Gift>> {
  const found = await gifts.find({
    ...input,
    search: normalizeText(input.search),
    limit: limitFor(PAGE_SIZE),
  });
  return toPage(found, PAGE_SIZE);
}
