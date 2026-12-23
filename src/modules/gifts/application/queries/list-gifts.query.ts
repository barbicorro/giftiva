import { limitFor, type Page, toPage } from "@/core/pagination/page";
import { normalizeText } from "@/shared/search/normalize-text";

import { FEATURED_MAX, type Gift } from "../../domain/gift.entity";
import type {
  GiftsFilter,
  GiftsRepository,
} from "../../domain/gifts-repository.interface";

export const PAGE_SIZE = 24;

type Deps = { gifts: Pick<GiftsRepository, "find"> };

export type ListGiftsInput = Omit<GiftsFilter, "limit" | "isFeatured">;

/** Los destacados son pocos: van enteros al principio de la primera página. */
export async function listGifts(
  { gifts }: Deps,
  input: ListGiftsInput,
): Promise<Page<Gift>> {
  const filter = { ...input, search: normalizeText(input.search) };
  const [featured, others] = await Promise.all([
    input.before
      ? []
      : gifts.find({ ...filter, isFeatured: true, limit: FEATURED_MAX }),
    gifts.find({ ...filter, isFeatured: false, limit: limitFor(PAGE_SIZE) }),
  ]);
  const page = toPage(others, PAGE_SIZE);
  return { ...page, items: [...featured, ...page.items] };
}
